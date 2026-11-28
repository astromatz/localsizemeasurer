"use strict";
// Bewusst separater Live-Test: nutzt die echte App-Abfrage und deren Parser,
// sendet nur öffentliche Objektnamen. Kein Bestandteil der Offline-CI.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {createApp}=require('../tests/app-harness.cjs');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const a=createApp(html);
async function probe(ep,name){
 const start=Date.now();
 const url=ep.url+'?REQUEST=doQuery&LANG=ADQL&FORMAT=json&MAXREC=60&QUERY='+encodeURIComponent(a.LSMObjects.query(name));
 try{
  const r=await fetch(url,{headers:{Origin:'null'},signal:AbortSignal.timeout(15000)});
  const cors=r.headers.get('access-control-allow-origin');
  if(!r.ok)return {server:ep.name,name,status:r.status,cors,ms:Date.now()-start};
  assert.ok(cors==='*'||cors==='null','CORS muss lokale HTML-Dateien zulassen');
  const result=a.LSMObjects.parse(await r.json(),ep.name);
  if(name!=='LSM-NOT-AN-OBJECT-983761')assert.ok(result.candidates.length,'Mindestens eine geeignete Entfernung erwartet');
  else assert.equal(result.known.length,0);
  return {server:ep.name,name,status:r.status,cors,ms:Date.now()-start,candidates:result.candidates.length,id:result.candidates[0]?.id,ly:result.candidates[0]?.ly};
 }catch(e){return {server:ep.name,name,error:e.message,ms:Date.now()-start}}
}
(async()=>{
 const jobs=a.LSMObjects.endpoints.map(ep=>[ep,'M31']);
 // Zusätzlich: Sternparallaxe, offener Haufen, unterschiedliche Literaturwerte und Nichttreffer.
 jobs.push([a.LSMObjects.endpoints[0],'Melotte 15'],[a.LSMObjects.endpoints[1],'Vega'],[a.LSMObjects.endpoints[1],'NGC7000'],[a.LSMObjects.endpoints[0],'LSM-NOT-AN-OBJECT-983761']);
 const results=await Promise.all(jobs.map(([ep,name])=>probe(ep,name)));
 results.forEach(r=>console.log(JSON.stringify(r)));
 // Straßburg ist derzeit ausgefallen und wird dokumentiert, kein grüner Live-Test vorgetäuscht.
 if(results.some(r=>r.error||r.server!=='SIMBAD · Straßburg'&&r.status!==200))process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1});
