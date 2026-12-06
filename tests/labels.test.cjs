"use strict";
// Regressionen v1.6.3: Platzierung der Messbeschriftung (Web-App).
// Die Harness misst Text mit 6 px pro Zeichen, die Ergebnisse sind damit reproduzierbar.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createApp}=require('./app-harness.cjs');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const LABEL='rgba(8,9,11,.78)';
const noop=()=>{};
const ctx={strokeStyle:'',lineWidth:1,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,arc:noop};
function R(W,H,k){return {g:ctx,v:{s:1,x:0,y:0},W:W||900,H:H||500,k:k||1}}
function inside(px,py,b,m){return px>b.x-m&&px<b.x+b.w+m&&py>b.y-m&&py<b.y+b.h+m}
// Prüft Strecke, beide Endpunkte und die Endpunkt-Marken (5 px quer) gegen die Box.
function touchesLine(an,b,k){const dx=an.bx-an.ax,dy=an.by-an.ay,l=Math.hypot(dx,dy),n=l>.5?[-dy/l,dx/l]:[0,1],steps=Math.max(2,Math.ceil(l*4));
 for(let i=0;i<=steps;i++){const t=i/steps;if(inside(an.ax+t*dx,an.ay+t*dy,b,1*k))return true}
 for(const p of [[an.ax,an.ay],[an.bx,an.by]])for(let j=-5;j<=5;j++)if(inside(p[0]+j*k*n[0],p[1]+j*k*n[1],b,1*k))return true;
 return false}
function shape(x0,y0,x1,y1,t){return {t:t||'l',a:{x:x0,y:y0},b:{x:x1,y:y1},col:'#fff'}}

test('Fertige Linie: Beschriftung berührt weder Strecke noch Endpunkte (kurz, flach ansteigend, alle Richtungen)',()=>{
 const a=createApp(html),r=R();
 for(const L of [12,20,35,60,150])for(let deg=0;deg<360;deg+=7.5){
  const rad=deg*Math.PI/180,x0=450,y0=250,s=shape(x0,y0,x0+L*Math.cos(rad),y0-L*Math.sin(rad));
  const an=a.shp(r,s,'#fff'),b=a.tagBox(r,an,140,18,0);
  assert.equal(touchesLine(an,b,1),false,`L=${L} Winkel=${deg}`);
 }
});
test('Fertige Linie: Mond-Beispiel ca. 35 px flach ansteigend, Box liegt oberhalb und frei',()=>{
 const a=createApp(html),r=R(),an=a.shp(r,shape(400,300,433,288),'#fff'),b=a.tagBox(r,an,110,18,0);
 assert.equal(touchesLine(an,b,1),false);assert.ok(b.y+b.h<=Math.min(an.ay,an.by)+1,'Box oberhalb der Linie');
});
test('Fertige Linie am Bildrand: Gegenseite statt Überdecken',()=>{
 const a=createApp(html),r=R();
 for(const [x0,y0,x1,y1] of [[300,4,335,2],[300,10,340,10],[880,200,895,170],[5,250,5,280],[450,496,480,490]]){
  const an=a.shp(r,shape(x0,y0,x1,y1),'#fff'),b=a.tagBox(r,an,120,18,0);
  assert.equal(touchesLine(an,b,1),false,`${x0},${y0}→${x1},${y1}`);
  assert.ok(b.x>=0&&b.y>=0&&b.x+b.w<=r.W&&b.y+b.h<=r.H,'Box im Bild');
 }
});
test('Fertiger Kreis: Beschriftung oberhalb, bei Randpunkt oben unterhalb',()=>{
 const a=createApp(html),r=R();
 let an=a.shp(r,shape(450,250,480,260,'c'),'#fff'),b=a.tagBox(r,an,120,18,0);assert.ok(b.y+b.h<=250-an.r);
 an=a.shp(r,shape(450,250,470,225,'c'),'#fff');b=a.tagBox(r,an,120,18,0);assert.ok(b.y>=250+an.r);
});
test('Laufende Messung: Live-Beschriftung oben links, weicht nach oben rechts aus',()=>{
 const a=createApp(html),r=R();
 let an=a.shp(r,shape(400,300,433,288),'#59d668'),b=a.tagBox(r,an,150,18,1);assert.deepEqual([b.x,b.y],[8,8]);
 an=a.shp(r,shape(20,40,90,12),'#59d668');b=a.tagBox(r,an,150,18,1);assert.deepEqual([b.x,b.y],[900-150-8,8]);assert.equal(touchesLine(an,b,1),false);
 // Mauszeiger (Endpunkt B) knapp unter der Ecke oben links
 an=a.shp(r,shape(300,200,60,30),'#59d668');b=a.tagBox(r,an,150,18,1);assert.equal(b.x,900-150-8);
 // Kreis, dessen Rand durch die Ecke oben links läuft
 an=a.shp(r,shape(120,120,120,30,'c'),'#59d668');b=a.tagBox(r,an,150,18,1);assert.equal(b.x,900-150-8);
});
test('Export: Beschriftung neben der Linie, gleiche Platzierung wie im Bildfenster',()=>{
 const a=createApp(html,{imageWidth:6000,imageHeight:4000});a.image(6000,4000);
 a.S.shapes=[shape(1000,1000,1035,988),shape(3000,8,3200,6),shape(5000,2000,5050,1900,'c')];a.S.shapes.forEach((s,i)=>s.col=['#e3b341','#4cc2e8','#e8863d'][i]);
 a.rects.length=0;a.exportCanvas({ban:false,bar:false,leg:false,lab:true});
 const boxes=a.rects.filter(x=>x.style===LABEL),k=Math.max(1,6000/1400);
 assert.equal(boxes.length,3);
 a.S.shapes.forEach((s,i)=>{const an=a.shp({g:ctx,v:{s:1,x:0,y:0},W:6000,H:4000,k:k},s,'#fff');
  if(s.t==='l')assert.equal(touchesLine(an,boxes[i],k),false,'Export-Box '+i);
  const exp=a.tagBox({g:ctx,v:{s:1,x:0,y:0},W:6000,H:4000,k:k},an,boxes[i].w,boxes[i].h,0);
  assert.deepEqual([boxes[i].x,boxes[i].y],[exp.x,exp.y]);
 });
});
