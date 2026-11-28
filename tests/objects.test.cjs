"use strict";
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createApp}=require('./app-harness.cjs');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const columns=['main_id','otype','plx_value','plx_err','plx_bibcode','dist','unit','minus_err','plus_err','qual','method','bibcode'];
function table(rows){return {metadata:columns.map(name=>({name})),data:rows.map(r=>columns.map(k=>r[k]??null))}}
function row(extra={}){return {main_id:'M  31',otype:'AGN',dist:761,unit:'kpc ',minus_err:-11,plus_err:15,method:'Cep',bibcode:'2021ApJ...920...84L',...extra}}
function response(data){return {ok:true,status:200,json:async()=>data}}
function deferred(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {resolve,reject,promise}}
async function tick(){for(let i=0;i<15;i++)await Promise.resolve()}
function app(options={}){const a=createApp(html,options);a.set('cat','M31');return a}

test('Start, Eingabe und Offline-Katalog senden keine Anfrage',()=>{
 const a=app();a.set('cat','M42').fire('input');assert.equal(a.elements.d.value,'');a.elements.obLocal.click();assert.ok(a.calc().dly>0);assert.equal(a.requests.length,0);
});
test('Online-Suche sendet nur den Objektnamen und sichere GET-Optionen',async()=>{
 const a=app({fetch:async()=>response(table([row()]))});a.image();a.set("cat","M31");await a.objectSearch();const r=a.requests[0];
 assert.match(r.url,/^https:\/\/simbad.cfa.harvard.edu/);assert.match(decodeURIComponent(r.url),/M31/);assert.equal(r.init.method,'GET');assert.equal(r.init.body,undefined);
 for(const [key,value] of Object.entries({mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}))assert.equal(r.init[key],value);
 assert.equal(a.elements.d.value,'');assert.equal(a.OB.candidates.length,1);assert.equal(a.elements.obResult.classList.contains('hide'),false);
});
test('HTTP-Ausfall schaltet von Harvard auf IDIA um',async()=>{
 let count=0;const a=app({fetch:async()=>++count===1?{ok:false,status:503}:response(table([row()]))});await a.objectSearch();
 assert.equal(a.requests.length,2);assert.match(a.requests[1].url,/simbad.idia.ac.za/);assert.match(a.elements.obLog.innerHTML,/HTTP 503/);assert.match(a.OB.candidates[0].source,/IDIA/);
});
test('Netzwerk- oder CORS-Fehler schaltet auf weiteren offiziellen Server um',async()=>{
 let count=0;const a=app({fetch:async()=>{if(++count<3)throw new TypeError('Failed to fetch');return response(table([row()]))}});await a.objectSearch();
 assert.equal(a.requests.length,3);assert.match(a.requests[2].url,/simbad.cds.unistra.fr/);assert.match(a.elements.obLog.innerHTML,/CORS/);
});
test('HTML, TAP-Fehler oder fehlerhafte JSON-Tabellen lösen Failover aus',async()=>{
 for(const bad of [{json:async()=>{throw new SyntaxError('HTML')}},{json:async()=>({error:'TAP ERROR'})},{json:async()=>table([{main_id:'bad'}])}]){
  let count=0;const a=app({fetch:async()=>++count===1?{ok:true,status:200,...bad}:response(table([row()]))});await a.objectSearch();
  assert.equal(a.requests.length,2);assert.equal(a.OB.candidates.length,1);
 }
});
test('Objekt ohne Distanz versucht Spiegel und bleibt von nicht gefunden unterscheidbar',async()=>{
 const a=app({fetch:async()=>response(table([row({dist:null,plx_value:null})]))});await a.objectSearch();
 assert.equal(a.requests.length,3);assert.match(a.elements.obStatus.textContent,/Objekt gefunden/);assert.match(a.elements.obStatus.textContent,/keine geeignete Entfernung/);
});
test('Leere Trefferliste ist kein Verbindungsfehler',async()=>{
 const a=app({fetch:async()=>response(table([]))});await a.objectSearch();assert.equal(a.requests.length,3);assert.match(a.elements.obStatus.textContent,/Kein Objekt gefunden/);
});
test('Totalsausfall verändert weder Entfernung noch Kalibrierung',async()=>{
 const a=app({fetch:async()=>{throw new TypeError('offline')}});a.set('d','1234');a.set('ps','1,62');a.elements.psUse.checked=true;await a.objectSearch();
 assert.equal(a.elements.d.value,'1234');assert.equal(a.calc().sc,1.62);assert.equal(a.elements.obSearch.disabled,false);assert.equal(a.elements.obCancel.disabled,true);assert.match(a.elements.obStatus.textContent,/nicht vollständig erreichbar/);
});
test('Zuletzt erfolgreicher Spiegel wird bevorzugt, ausgefallener zurückgestellt',async()=>{
 let count=0;const a=app({fetch:async()=>++count===1?{ok:false,status:500}:response(table([row()]))});await a.objectSearch();await a.objectSearch();
 assert.match(a.requests[2].url,/simbad.idia.ac.za/);assert.equal(a.requests.length,3);
});
test('Timeout wechselt Server, auch wenn Fetch den Abort ignoriert',async()=>{
 const late=deferred();let count=0;const a=app({fetch:async()=>++count===1?late.promise:response(table([row()]))});const pending=a.objectSearch();await tick();
 a.runTimers(12000);await pending;assert.equal(a.requests[0].init.signal.aborted,true);assert.equal(a.requests.length,2);assert.match(a.elements.obLog.innerHTML,/Zeitüberschreitung/);
 late.resolve(response(table([row({dist:999})])));await tick();assert.ok(Math.abs(a.OB.candidates[0].ly-761000*3.2615638)<1e-6);
});
test('Abbruch beendet Suche sofort und späte Antwort bleibt wirkungslos',async()=>{
 const late=deferred();const a=app({fetch:()=>late.promise});const pending=a.objectSearch();await tick();a.objectCancel(false);await pending;
 assert.equal(a.requests[0].init.signal.aborted,true);assert.equal(a.OB.working,false);late.resolve(response(table([row()])));await tick();assert.equal(a.OB.candidates.length,0);assert.match(a.elements.obStatus.textContent,/abgebrochen/);
});
test('Bildwechsel verwirft ausstehende Suche und bereits sichtbare Ergebnisse',async()=>{
 const late=deferred();const a=app({fetch:()=>late.promise});const pending=a.objectSearch();await tick();a.image();await pending;late.resolve(response(table([row()])));await tick();assert.equal(a.OB.candidates.length,0);assert.equal(a.elements.obResult.classList.contains('hide'),true);
});
test('Neue Suchbegriffe können nicht von einer älteren Antwort überschrieben werden',async()=>{
 const late=deferred();let count=0;const a=app({fetch:()=>++count===1?late.promise:Promise.resolve(response(table([row({main_id:'NGC 7000',dist:809,unit:'pc'})]))) });
 const first=a.objectSearch();await tick();a.set('cat','NGC7000').fire('input');await a.objectSearch();await first;late.resolve(response(table([row()])));await tick();assert.equal(a.OB.candidates[0].id,'NGC 7000');
});
test('Moduswechsel verwirft ausstehende Objektsuche',async()=>{
 const late=deferred();const a=app({fetch:()=>late.promise});const pending=a.objectSearch();await tick();a.set('ot','s').fire('change');await pending;
 assert.equal(a.OB.candidates.length,0);assert.equal(a.elements.objSearch.classList.contains('hide'),true);
});
test('pc, kpc und Mpc werden richtig umgerechnet; negative SIMBAD-minus_err erkannt',()=>{
 const a=app();for(const [unit,factor] of [['pc',1],['kpc',1e3],['Mpc',1e6]]){const c=a.LSMObjects.parse(table([row({unit,dist:100,minus_err:-5,plus_err:8})]),'SIMBAD').candidates[0];assert.ok(Math.abs(c.ly/(100*3.2615638*factor)-1)<1e-14);assert.ok(Math.abs(c.error-8)<1e-12)}
});
test('Unbekannte, nichtnumerische oder fehlende Entfernungen und Grenzen werden verworfen',()=>{
 const a=app();for(const extra of [{unit:'mag'},{dist:null},{dist:'100'},{dist:0},{dist:-3},{dist:Infinity},{dist:1e20},{qual:'<'},{qual:'>'},{method:'redshift'}])assert.equal(a.LSMObjects.parse(table([row(extra)]),'SIMBAD').candidates.length,0);
});
test('Fehlende Fehler werden niemals als Null oder pauschale zehn Prozent übernommen',async()=>{
 const a=app({fetch:async()=>response(table([row({minus_err:null,plus_err:null})]))});a.image();a.set("cat","M31");await a.objectSearch();a.objectApply();assert.equal(a.elements.er.value,'');
 assert.equal(a.calc().distUnknown,true);assert.ok(Number.isNaN(a.calc().dLo));assert.match(a.basis(a.calc()).dist,/Unsicherheit nicht beziffert/);
 a.set('fl','480');a.set('pxd','3,76');a.S.shapes.push({t:'l',a:{x:0,y:0},b:{x:100,y:0},col:'#fff'});a.results([]);assert.match(a.elements.res.innerHTML,/keine bezifferte Unsicherheit/);assert.doesNotMatch(a.elements.res.innerHTML,/± 0/);
});
test('Mehrere Quellen bleiben separat, Duplikate werden entfernt und Streuung sichtbar',()=>{
 const a=app(),r=a.LSMObjects.parse(table([row(),row(),row({dist:1800,bibcode:'1990A'})]),'SIMBAD');assert.equal(r.candidates.length,2);assert.match(r.candidates[0].warn,/streuen stark/);
});
test('Unterschiedliche Objekt-IDs werden niemals zu einer Entfernung gemischt',()=>{
 const a=app(),r=a.LSMObjects.parse(table([row(),row({main_id:'M 32',dist:800})]),'SIMBAD');assert.equal(r.candidates.length,2);assert.equal(r.candidates[0].id,'M 31');assert.equal(r.candidates[1].id,'M 32');
});
test('Parallaxen nur für Sterne mit genügend Signal, keine Nachbarstern-Schätzung',()=>{
 const a=app();for(const t of ['HII','OpC','Cl*','G'])assert.equal(a.LSMObjects.parse(table([row({otype:t,dist:null,plx_value:.449,plx_err:.003})]),'SIMBAD').candidates.length,0);
 for(const e of [null,0,30])assert.equal(a.LSMObjects.parse(table([row({otype:'dS*',dist:null,plx_value:130,plx_err:e})]),'SIMBAD').candidates.length,0);
 const c=a.LSMObjects.parse(table([row({main_id:'* alf Lyr',otype:'dS*',dist:null,plx_value:130.23,plx_err:.36})]),'SIMBAD').candidates[0];assert.ok(Math.abs(c.ly-25.045)<.001);assert.equal(c.ot,'x');
});
test('Übernehmen setzt Entfernung, Typ, Fehler und Herkunft auch für Export',async()=>{
 const a=app({fetch:async()=>response(table([row()]))});await a.objectSearch();a.objectApply();assert.equal(a.elements.ot.value,'g');assert.ok(Math.abs(a.calc().dly-761000*3.2615638)<.000001);
 assert.ok(a.calc().dHi>a.calc().dkm);assert.match(a.basis(a.calc()).dist,/SIMBAD · Harvard/);assert.match(a.basis(a.calc()).dist,/2021ApJ/);assert.ok(a.objectApplied());
 a.set('d','3000').fire('input');assert.equal(a.objectApplied(),null);assert.doesNotMatch(a.basis(a.calc()).dist,/SIMBAD/);
});
test('Neue Offline-Katalogwahl ersetzt die Online-Herkunft',async()=>{
 const a=app({fetch:async()=>response(table([row()]))});await a.objectSearch();a.objectApply();a.set('cat','M42');a.catPick();assert.equal(a.objectApplied(),null);assert.match(a.basis(a.calc()).dist,/Katalogwert/);assert.equal(a.requests.length,1);
});
test('Manuell geänderte Objektart verliert die Online-Herkunft',async()=>{
 const a=app({fetch:async()=>response(table([row()]))});await a.objectSearch();a.objectApply();a.set('ot','n').fire('change');assert.equal(a.objectApplied(),null);
});
test('Suchbegriffe werden normalisiert und ADQL-Strings sicher maskiert',()=>{
 const a=app();for(const name of ['M31','NGC7000','Sh2-132','Melotte15','Vega',"Barnard's Star"])assert.ok(a.LSMObjects.query(name).includes('WHERE i.id IN ('));
 assert.match(a.LSMObjects.query("a' OR 1=1 --"),/a'' OR 1=1 --/);assert.match(a.LSMObjects.query('Melotte15'),/Mel 15/);assert.match(a.LSMObjects.query('Vega'),/NAME Vega/);
 for(const name of ['', ' '.repeat(5),'x'.repeat(121),'a\u0001b'])assert.throws(()=>a.LSMObjects.query(name));
});
test('Leere oder zu lange Suche sendet nichts',async()=>{
 const a=app();for(const name of ['', 'x'.repeat(121)]){a.set('cat',name);await a.objectSearch();assert.equal(a.requests.length,0)}
});
test('Fremde Textfelder werden als Text gerendert, nie als ausführbares HTML',async()=>{
 const a=app({fetch:async()=>response(table([row({main_id:'<img src=x onerror=alert(1)>',method:'<script>bad</script>',bibcode:'<b>bad</b>'})]))});await a.objectSearch();a.objectApply();
 for(const id of ['obChoice','obDetail','catInfo'])assert.doesNotMatch(a.elements[id].innerHTML,/<img|<script|<b>bad/);a.results([]);assert.doesNotMatch(a.elements.sum.innerHTML,/<img|<script/);
});
test('Keine Timer bleiben nach erfolgreicher Suche oder Abbruch zurück',async()=>{
 const a=app({fetch:async()=>response(table([row()]))});await a.objectSearch();assert.equal(a.timers.size,0);
});

test('Vollständige Katalogvorschläge und bekannte deutsche Namen werden online aufgelöst',async()=>{
 for(const name of ['Orionnebel','M42 – Orionnebel']){const a=app({fetch:async()=>response(table([row()]))});a.set('cat',name);await a.objectSearch();assert.match(decodeURIComponent(a.requests[0].url),/'M42'/)}
});
test('Timeout umfasst auch einen hängenden Antwortkörper',async()=>{
 const late=deferred();let count=0;const a=app({fetch:async()=>++count===1?{ok:true,status:200,json:()=>late.promise}:response(table([row()]))});const pending=a.objectSearch();await tick();a.runTimers(12000);await pending;
 assert.equal(a.requests.length,2);late.resolve(table([row({main_id:'alter Treffer'})]));await tick();assert.equal(a.OB.candidates[0].id,'M 31');
});
test('Null-Fehler und unvollständige Fehlerpaare bleiben unbekannt',()=>{
 const a=app();for(const extra of [{minus_err:0,plus_err:0},{minus_err:null,plus_err:3},{minus_err:-3,plus_err:null}])assert.equal(a.LSMObjects.parse(table([row(extra)]),'SIMBAD').candidates[0].error,null);
});
test('Übernommene Suchentfernung und Sternfeldkalibrierung arbeiten zusammen',async()=>{
 const a=app({fetch:async url=>url.includes('skysolver.app')?response({solved:true,width:3000,height:2000,scale_arcsec:3.24}):response(table([row()]))});
 a.image();a.set("cat","M31");await a.solverStart();await a.objectSearch();a.objectApply();assert.equal(a.calc().sc,1.62);assert.equal(a.calc().psUse,true);assert.equal(a.calc().auto.kind,'stars');assert.ok(a.size(a.calc(),100).k>0);assert.match(a.basis(a.calc()).dist,/SIMBAD/);
});
