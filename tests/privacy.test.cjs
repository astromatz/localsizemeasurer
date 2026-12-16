"use strict";
// Schutz vor fremden Servern: Beim Öffnen darf die Web-App nur sich selbst laden.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createApp}=require('./app-harness.cjs');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
// Nur nach bewusster Aktion angesprochene Server. Änderungen hier immer zusammen mit den Datenschutzhinweisen.
const ALLOWED=['simbad.cds.unistra.fr','simbad.cfa.harvard.edu','simbad.idia.ac.za','skysolver.app'];
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
async function tick(){for(let i=0;i<15;i++)await Promise.resolve()}

test('Markup und CSS laden beim Öffnen nichts von fremden Servern',()=>{
 const remote=String.raw`\s*["']?\s*(?:https?:)?//`;
 for(const [name,re] of Object.entries({
  'src, srcset, poster, data oder action':new RegExp(String.raw`\s(?:src|srcset|poster|data|action)\s*=`+remote,'i'),
  'link (Schriften, Stylesheets, preconnect)':new RegExp(String.raw`<link\b[^>]*\shref\s*=`+remote,'i'),
  'url() in CSS':new RegExp(String.raw`url\(`+remote,'i'),
  '@import in CSS':/@import\b/i,
  'automatische Weiterleitung':/http-equiv\s*=\s*["']?refresh/i
 }))assert.doesNotMatch(html,re,'Fremder Server über '+name);
});
test('Skript kennt nur die in den Hinweisen genannten Server',()=>{
 const hosts=[...new Set([...scripts.matchAll(/["'`](?:https?:)?\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)].map(m=>m[1].toLowerCase()))].sort();
 assert.deepEqual(hosts,ALLOWED);
 assert.doesNotMatch(scripts,/XMLHttpRequest|sendBeacon|WebSocket|EventSource|importScripts|\bimport\s*\(/);
});
test('App-Start löst keine Anfrage aus',async()=>{
 const a=createApp(html);await tick();for(const t of [...a.timers.values()])t.fn();await tick();
 assert.equal(a.requests.length,0);
});
test('Objektsuche: Tippen sendet nichts, Enter sendet und steht in den Hinweisen',async()=>{
 const a=createApp(html);a.image();a.set('cat','M31').fire('input');
 const key=k=>a.elements.cat.listeners.keydown.forEach(fn=>fn({key:k,preventDefault(){}}));
 key('1');await tick();assert.equal(a.requests.length,0);
 key('Enter');await tick();assert.ok(a.requests.length>0);
 for(const r of a.requests)assert.ok(ALLOWED.includes(new URL(r.url).hostname));
 assert.equal((html.match(/Enter-Taste im Objektfeld/g)||[]).length,2);
});
