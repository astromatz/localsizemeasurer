"use strict";
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createApp}=require('./app-harness.cjs');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const columns=['main_id','otype','plx_value','plx_err','dist','unit','minus_err','plus_err','qual','method','bibcode'];
const table={metadata:columns.map(name=>({name})),data:[['M 31','G',null,null,761,'kpc',-11,11,null,'Cep','2021ApJ...920...84L']]};
const moon={solved:true,verdict:'verified',width:2048,height:1366,scale_km_px:1737.4/400,view:{R:400}};
const response=data=>({ok:true,status:200,headers:{get:()=>null},json:async()=>data});
function app(options={}){
 const a=createApp(html,{fetch:async url=>url.includes('simbad.')?response(table):response({solved:true,width:3000,height:2000,scale_arcsec:3.24}),...options});
 a.image();a.S.orig=null;a.upd();a.go(1);return a;
}
async function ready(){const a=app();await a.solverStart();a.set('cat','M31');await a.objectSearch();a.objectApply();return a}

test('Bild laden erfordert keine Optik- oder Bearbeitungsangaben und sendet nichts',()=>{
 const a=app();a.go(1);assert.equal(a.S.step,1);assert.equal(a.requests.length,0);assert.equal(a.elements.manualScale.open,false);assert.equal(a.elements.manualDistance.open,false);
 assert.equal(a.elements.nx.disabled,true);assert.match(a.elements.prepProgress.textContent,/Maßstab noch bestimmen/);
 assert.equal((a.elements.st.innerHTML.match(/data-g=/g)||[]).length,3);
});
test('Solving allein bestätigt den Maßstab und erklärt die überflüssigen Leerfelder',async()=>{
 const a=app();a.go(1);await a.solverStart();assert.equal(a.elements.fl.value,'');assert.equal(a.elements.pxd.value,'');assert.equal(a.elements.ps.value,'');
 assert.equal(a.elements.scaleControls.classList.contains('hide'),true);assert.equal(a.elements.manualScale.open,false);assert.equal(a.elements.imageQuestions.classList.contains('hide'),true);
 assert.match(a.elements.scaleSummaryHint.textContent,/Keine Kamera- oder Optikangaben erforderlich/);assert.match(a.elements.prepProgress.textContent,/Entfernung noch bestimmen/);assert.equal(a.elements.nx.disabled,true);
 assert.ok(!a.checks().some(c=>c.l==='r'));
});
test('Gefundene Entfernung ist bis zum Übernehmen sichtbar unbestätigt',async()=>{
 const a=app();a.go(1);await a.solverStart();a.set('cat','M31');await a.objectSearch();
 assert.equal(a.elements.d.value,'');assert.match(a.elements.prepProgress.textContent,/auswählen und übernehmen/);assert.equal(a.elements.nx.disabled,true);
 a.objectApply();assert.equal(a.elements.distanceControls.classList.contains('hide'),true);assert.match(a.elements.distanceSummaryValue.textContent,/M 31/);assert.match(a.elements.distanceSummarySource.textContent,/SIMBAD/);
 assert.match(a.elements.prepTitle.textContent,/Bereit zum Messen/);assert.match(a.elements.prepProgress.textContent,/Keine weiteren Eingaben/);assert.equal(a.elements.nx.disabled,false);
 assert.equal(a.S.step,1);a.elements.nx.click();assert.equal(a.S.step,2);
});
test('Ändern öffnet die passenden Werte ohne automatische Datenänderung oder Netzwerkzugriff',async()=>{
 const a=await ready(),d=a.elements.d.value,n=a.requests.length;a.elements.scaleEdit.click();assert.equal(a.elements.scaleControls.classList.contains('hide'),false);
 a.elements.distanceEdit.click();assert.equal(a.elements.distanceControls.classList.contains('hide'),false);assert.equal(a.elements.d.value,d);assert.equal(a.requests.length,n);
 a.elements.distanceEdit.click();assert.equal(a.elements.distanceControls.classList.contains('hide'),true);
});
test('Manuelle Korrektur entfernt die Onlinequelle, Bestätigen klappt das Formular zu',async()=>{
 const a=await ready();a.elements.distanceEdit.click();a.elements.manualDistance.open=true;a.set('d','3000').fire('input');
 assert.equal(a.elements.distanceControls.classList.contains('hide'),false);assert.equal(a.objectApplied(),null);a.elements.distanceDone.click();
 assert.equal(a.elements.distanceControls.classList.contains('hide'),true);assert.match(a.elements.distanceSummarySource.textContent,/Eingabe von dir/);assert.match(a.elements.distanceSummaryValue.textContent,/3.000/);
});
test('Unbekannte Unsicherheit steht ausdrücklich in der Ergebnisanzeige',async()=>{
 const a=app();a.set('ps','1,62');a.elements.psUse.checked=true;a.set('d','3000');a.set('er','');a.upd();
 assert.match(a.elements.distanceSummaryUncertainty.textContent,/Unsicherheit unbekannt/);assert.match(a.elements.prepProgress.textContent,/Hinweis/);assert.equal(a.measurementReady(a.calc()),true);
});
test('Onlinefehler öffnen den manuellen Maßstabsweg',async()=>{
 const a=app({fetch:async()=>{throw new TypeError('offline')}});await a.solverStart();assert.equal(a.elements.manualScale.open,true);assert.equal(a.elements.knownScale.open,true);assert.equal(a.elements.nx.disabled,true);
});
test('Ein manueller Plate-Solve benötigt keine Antwort zum Originalzustand',()=>{
 const a=app();a.set('ps','1,62');a.elements.psUse.checked=true;a.set('d','3000');a.upd();a.go(2);
 assert.equal(a.S.step,2);assert.ok(a.measurementReady(a.calc()));assert.equal(a.S.orig,null);assert.ok(!a.checks().some(c=>c.l==='r'));
});
test('Offline-Optikweg verlangt Bildzustand und bleibt ohne Netz vollständig nutzbar',()=>{
 const a=app();a.go(1);a.set('fl','480');a.set('pxd','3,76');a.set('cat','M42');a.catPick();
 a.go(2);assert.equal(a.S.step,1);assert.equal(a.elements.nx.disabled,true);
 a.S.orig='crop';a.upd();a.go(2);assert.equal(a.S.step,2);assert.equal(a.requests.length,0);assert.ok(a.size(a.calc(),100).k>0);
});
test('Fehlender Skalierungsfaktor bei zusätzlichem Zuschnitt sperrt den Optikweg',()=>{
 const a=app();a.set('fl','480');a.set('pxd','3,76');a.set('d','3000');a.S.orig='no';a.set('chgT','bin');a.elements.cropToo.checked=true;a.upd();
 assert.equal(a.measurementReady(a.calc()),false);a.set('fF','2');a.upd();assert.equal(a.measurementReady(a.calc()),true);
});
test('Automatische Skala übergeht unvollständige alte Optikangaben',async()=>{
 const a=app();a.S.orig='no';a.elements.cropToo.checked=true;a.set('d','3000');await a.solverStart();
 assert.equal(a.measurementReady(a.calc()),true);assert.ok(!a.checks().some(c=>c.l==='r'));assert.equal(a.elements.imageQuestions.classList.contains('hide'),true);
});
test('Abgewählte Kalibrierung öffnet den fehlenden Maßstab wieder',async()=>{
 const a=await ready();a.elements.scaleEdit.click();a.elements.svUse.checked=false;a.elements.svUse.fire('change');
 assert.equal(a.elements.scaleSummary.classList.contains('hide'),true);assert.equal(a.elements.scaleControls.classList.contains('hide'),false);assert.equal(a.elements.nx.disabled,true);
});
test('Mondkalibrierung ermöglicht Kilometerwerte und Export ohne Entfernung',async()=>{
 const a=app({fetch:async()=>response(moon)});a.set('svKind','moon').fire('change');await a.solverStart();a.set('dkm','').fire('input');a.set('dau','');a.upd();
 assert.ok(a.measurementReady(a.calc()));assert.match(a.elements.prepTitle.textContent,/Bereit zum Messen in Kilometern/);assert.match(a.elements.distanceSummaryValue.textContent,/Keine Entfernung/);
 assert.equal(a.elements.distanceControls.classList.contains('hide'),true);a.go(2);assert.equal(a.S.step,2);
 a.S.shapes=[{t:'l',a:{x:0,y:0},b:{x:100,y:0},col:'#fff'}];a.results([]);assert.match(a.elements.res.innerHTML,/km/);assert.doesNotMatch(a.elements.gl.innerHTML,/Kein gültiger Maßstab/);
 assert.match(a.basis(a.calc()).dist,/nicht erforderlich/);assert.ok(Number.isFinite(a.size(a.calc(),100).k));assert.ok(Number.isNaN(a.size(a.calc(),100).as));
 const canvas=a.exportCanvas({ban:true,bar:true,leg:true,lab:true});assert.ok(canvas.height>a.S.img.h);a.exOpen();assert.equal(a.elements.exS.disabled,false);
});
test('Optionale Mondentfernung bleibt über Ändern erreichbar',async()=>{
 const a=app({fetch:async()=>response(moon)});a.set('svKind','moon').fire('change');await a.solverStart();const km=a.size(a.calc(),100).k;
 a.elements.distanceEdit.click();assert.equal(a.elements.distanceControls.classList.contains('hide'),false);assert.equal(a.elements.manualDistance.open,true);
 a.set('dkm','400000').fire('input');assert.equal(a.size(a.calc(),100).k,km);assert.ok(a.size(a.calc(),100).as>0);
});
test('Sonne und Planeten öffnen direkte manuelle Eingaben ohne Mondvorbelegung',()=>{
 const a=app();a.set('svKind','other').fire('change');a.go(1);
 assert.equal(a.elements.manualScale.open,true);assert.equal(a.elements.manualDistance.open,true);assert.equal(a.elements.sb.value,'-1');assert.equal(a.elements.dkm.value,'');assert.equal(a.elements.svStart.disabled,true);
 assert.equal(a.measurementReady(a.calc()),false);assert.equal(a.requests.length,0);
});
test('Ein neuer Himmelskörper entwertet die bisherige Mondkalibrierung',async()=>{
 const a=app({fetch:async()=>response(moon)});a.set('svKind','moon').fire('change');await a.solverStart();a.set('sb','2').fire('change');
 assert.equal(a.calc().moonUse,false);assert.equal(a.measurementReady(a.calc()),false);assert.equal(a.elements.nx.disabled,true);
});
test('Neues Bild löscht alte Zielentfernung, Quellen und Bestätigungen',async()=>{
 const a=await ready();a.image();assert.equal(a.elements.d.value,'');assert.equal(a.objectApplied(),null);assert.equal(a.elements.distanceSummary.classList.contains('hide'),true);assert.equal(a.elements.scaleSummary.classList.contains('hide'),true);assert.equal(a.elements.nx.disabled,true);
});
test('Direkter Sprung zum Messen ist bei fehlenden Angaben gesperrt',()=>{
 const a=app();a.go(2);assert.equal(a.S.step,1);assert.equal(a.elements.prepDetails.open,true);assert.match(a.elements.st.innerHTML,/data-g="2" disabled/);
});
test('Zurück und Hinweise erhalten den jeweiligen Arbeitsstand',async()=>{
 const a=await ready();a.go(1);a.elements.infoButton.click();assert.equal(a.S.step,3);a.elements.bk.click();assert.equal(a.S.step,1);
 a.go(2);a.elements.infoButton.click();a.elements.bk.click();assert.equal(a.S.step,2);a.elements.bk.click();assert.equal(a.S.step,1);assert.ok(a.objectApplied());
});
test('Abbruch einer Suche stellt die Bereitschaft mit bisherigen Werten wieder her',async()=>{
 const a=await ready();a.elements.distanceEdit.click();a.OB.working=true;a.upd();assert.equal(a.elements.nx.disabled,true);a.objectCancel(false);assert.equal(a.elements.nx.disabled,false);
});
test('Manuelle Optikangaben lassen sich ausdrücklich bestätigen und einklappen',()=>{
 const a=app();a.elements.manualScale.open=true;a.elements.opticsFields.open=true;a.S.orig='yes';a.set('fl','480');a.set('pxd','3,76');a.upd();
 assert.equal(a.elements.scaleDone.disabled,false);a.elements.scaleDone.click();assert.equal(a.elements.manualScale.open,false);assert.match(a.elements.scaleSummaryHint.textContent,/deinen Kamera-/);assert.equal(a.requests.length,0);
});
test('Bildartwechsel verwirft alte Suchentfernung und zeigt passende Formulare',async()=>{
 const a=await ready();a.set('svKind','other').fire('change');assert.equal(a.elements.d.value,'');assert.equal(a.objectApplied(),null);assert.equal(a.elements.scaleSummary.classList.contains('hide'),true);
 assert.equal(a.elements.scaleControls.classList.contains('hide'),true);assert.equal(a.elements.noSolverHint.classList.contains('hide'),false);assert.equal(a.elements.manualDistance.open,true);
 a.set('svKind','stars').fire('change');assert.equal(a.elements.objSearch.classList.contains('hide'),false);assert.equal(a.elements.distanceSummary.classList.contains('hide'),true);assert.equal(a.elements.manualDistance.open,false);
});
test('Ändern öffnet beim manuellen Maßstab die tatsächlich verwendeten Eingaben',()=>{
 const a=app();a.set('ps','1,62');a.elements.psUse.checked=true;a.upd();a.elements.scaleEdit.click();
 assert.equal(a.elements.manualScale.open,true);assert.equal(a.elements.knownScale.open,true);assert.equal(a.elements.ps.value,'1,62');
 a.elements.scaleEdit.click();assert.equal(a.elements.manualScale.open,false);
});
test('Ändern öffnet bei manueller Entfernung direkt deren Formular',()=>{
 const a=app();a.set('d','3000');a.elements.distanceDone.click();a.elements.distanceEdit.click();assert.equal(a.elements.manualDistance.open,true);assert.equal(a.elements.d.value,'3000');
});
test('Statusleiste erst ab Schritt 2, Objektname und Offline-Katalog nur bei Deep-Sky',()=>{
 const a=app();a.go(0);assert.equal(a.elements.prepBar.classList.contains('hide'),true);
 a.go(1);assert.equal(a.elements.prepBar.classList.contains('hide'),false);
 assert.equal(a.elements.objName.classList.contains('hide'),false);assert.equal(a.elements.catOffline.classList.contains('hide'),false);
 a.set('ot','s').fire('change');a.upd();
 assert.equal(a.elements.objName.classList.contains('hide'),true);assert.equal(a.elements.catOffline.classList.contains('hide'),true);
 assert.match(a.elements.manualDistanceTitle.textContent,/Himmelskörper/);
});
test('Vergleichswerte mit zwei signifikanten Stellen, Ergebnis mit Hinweis auf die Grenzen',async()=>{
 const a=await ready();a.go(2);a.S.shapes.push({t:'l',a:{x:0,y:0},b:{x:500,y:0},col:'#fff'});a.upd();
 const res=a.elements.res.innerHTML;assert.match(res,/Spanne berücksichtigt nur die Unsicherheit der Entfernung/);assert.match(res,/data-g="3"/);
 assert.match(a.elements.sum.innerHTML,/Bildzustand/);assert.doesNotMatch(a.elements.sum.innerHTML,/Aktuell geladenes Bild/);
 const cmp=res.match(/≈ ([0-9.,]+(?: Tsd\.| Mio\.| Mrd\.)?) × Sonnensystem/);assert.ok(cmp,'Vergleich fehlt');
 assert.ok(cmp[1].replace(/[^0-9]/g,'').replace(/^0+/,'').replace(/0+$/,'').length<=2,'mehr als 2 signifikante Stellen: '+cmp[1]);
});
