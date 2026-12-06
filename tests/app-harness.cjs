"use strict";
function createApp(html,options){
 options=options||{};
 var markup=html.slice(0,html.lastIndexOf("<script>")).replace(/<script>[\s\S]*?<\/script>/g,"").replace(/<style>[\s\S]*?<\/style>/g,"");
 var elements={},all=[],draws=[],rects=[],timers=new Map(),nextTimer=0,requestLog=[];
 var micro=function(fn){Promise.resolve().then(fn)};
 function setTimer(fn,ms){var id=++nextTimer;timers.set(id,{fn:fn,ms:ms});if(ms<=30)micro(function(){if(timers.has(id)){timers.delete(id);fn()}});return id}
 function clearTimer(id){timers.delete(id)}
 function attrs(s){var out={},re=/([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+)))?/g,m;
  while((m=re.exec(s)))out[m[1]]=m[2]!=null?m[2]:m[3]!=null?m[3]:m[4]!=null?m[4]:"";return out}
 function element(tag,at){
  at=at||{};var list=new Set((at.class||"").split(/\s+/).filter(Boolean)),val=at.value||"",inner="";
  var e={tagName:tag.toUpperCase(),id:at.id||"",attributes:at,dataset:{},style:{},checked:"checked" in at,disabled:"disabled" in at,textContent:"",width:300,height:150,clientWidth:900,listeners:{},
   classList:{add:function(n){list.add(n)},remove:function(n){list.delete(n)},contains:function(n){return list.has(n)},toggle:function(n,force){var active=force==null?!list.has(n):force;active?list.add(n):list.delete(n);return active}},
   addEventListener:function(t,fn){(e.listeners[t]||(e.listeners[t]=[])).push(fn)},
   setAttribute:function(k,v){at[k]=v},getAttribute:function(k){return at[k]},removeAttribute:function(k){delete at[k]},
   scrollIntoView:function(){},click:function(){e.fire("click")},remove:function(){},appendChild:function(){},setPointerCapture:function(){},
   getBoundingClientRect:function(){return {left:0,top:0,width:e.width,height:e.height}},
   fire:function(t){var ev={target:e,type:t,preventDefault:function(){},stopPropagation:function(){}};if(e["on"+t])e["on"+t].call(e,ev);(e.listeners[t]||[]).forEach(function(fn){fn.call(e,ev)})}
  };
  Object.keys(at).filter(function(k){return k.indexOf("data-")===0}).forEach(function(k){e.dataset[k.slice(5)]=at[k]});
  Object.defineProperty(e,"value",{get:function(){return val},set:function(v){val=String(v)}});
  Object.defineProperty(e,"innerHTML",{get:function(){return inner},set:function(s){
   inner=s;if(tag.toLowerCase()==="select"){var opts=[...s.matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/g)].map(function(m){var a=attrs(m[1]);return {value:a.value==null?m[2]:a.value,selected:"selected" in a}});
    val=opts.length?(opts.find(function(o){return o.selected})||opts[0]).value:"";
   }
  }});
  if(tag.toLowerCase()==="canvas"){
   var ctx={fillRect:function(x,y,w,h){rects.push({x:x,y:y,w:w,h:h,style:this.fillStyle})},clearRect:function(){},beginPath:function(){},moveTo:function(){},lineTo:function(){},stroke:function(){},arc:function(){},fill:function(){},fillText:function(){},putImageData:function(){},
    drawImage:function(){draws.push([...arguments])},measureText:function(t){return {width:String(t).length*6}},
    createRadialGradient:function(){return {addColorStop:function(){}}},
    createImageData:function(w,h){return {data:new Uint8ClampedArray(w*h*4)}}
   };
   e.getContext=function(){return ctx};
   e.toBlob=function(cb,type){if(options.toBlob)return options.toBlob(cb,type,e);micro(function(){cb({size:options.blobSize||100,type:type})})};
  }
  if(e.id){if(elements[e.id])throw Error("Duplicate id: "+e.id);elements[e.id]=e}all.push(e);return e;
 }
 var m,re=/<([a-zA-Z][\w-]*)\b([^<>]*)>/g;
 while((m=re.exec(markup))){var at=attrs(m[2]);if(at.id||at["data-o"]||at["data-t"]||m[1]==="input")element(m[1],at)}
 for(var sm of markup.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/g)){var sa=attrs(sm[1]);if(sa.id)elements[sa.id].innerHTML=sm[2]}
 var root=element("html"),document={
  getElementById:function(id){if(!elements[id])throw Error("Missing DOM element: "+id);return elements[id]},
  createElement:function(tag){return element(tag)},
  documentElement:root,body:element("body"),addEventListener:function(){},
  querySelectorAll:function(selector){
   if(selector===".in,#fF,#fW,#chgT,#cropToo")return all.filter(function(e){return e.classList.contains("in")||["fF","fW","chgT","cropToo"].includes(e.id)});
   if(selector==="[data-o]")return all.filter(function(e){return "o" in e.dataset});
   if(selector==="[data-t]")return all.filter(function(e){return "t" in e.dataset});
   throw Error("Unhandled selector: "+selector);
  },
  querySelector:function(selector){if(selector==='input[name=exF]:checked')return all.find(function(e){return e.attributes.name==="exF"&&e.checked})||null;throw Error("Unhandled selector "+selector)}
 };
 class Controller{
  constructor(){var callbacks=[];this.signal={aborted:false,addEventListener:function(type,fn){if(type==="abort")callbacks.push(fn)}};this.callbacks=callbacks}
  abort(){if(this.signal.aborted)return;this.signal.aborted=true;this.callbacks.forEach(function(fn){fn()});if(this.onabort)this.onabort()}
 }
 class Reader{
  readAsDataURL(blob){
   var self=this;function finish(){if(options.fileReaderError){if(self.onerror)self.onerror();return}self.result=blob.dataURL||"data:image/png;base64,TEST_COPY";if(self.onload)self.onload()}
   if(options.reader)options.reader(blob,finish);else micro(finish);
  }
  readAsArrayBuffer(blob){var self=this;blob.arrayBuffer().then(function(b){self.result=b;if(self.onload)self.onload()})}
 }
 class Img{
  constructor(){this.naturalWidth=options.imageWidth||6000;this.naturalHeight=options.imageHeight||4000}
  set src(v){this._src=v;var self=this;micro(function(){if(options.imageError){if(self.onerror)self.onerror()}else if(self.onload)self.onload()})}
 }
 var storage={},localStorage={getItem:function(k){return storage[k]||null},setItem:function(k,v){storage[k]=v}};
 var matchMedia=function(){return {matches:false,addEventListener:function(){}}};
 var window={innerHeight:1000,addEventListener:function(){},matchMedia:matchMedia};window.self=window.top=window;
 var fetcher=async function(url,init){requestLog.push({url:url,init:init});if(options.fetch)return options.fetch(url,init);return {ok:true,status:200,headers:{get:function(){return null}},json:async function(){return options.response||{solved:true,width:3000,height:2000,scale_arcsec:3.24,stats:{matches:30,rms_px:.3}}}}};
 var script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];
 var api=Function("document","window","localStorage","matchMedia","Image","FileReader","AbortController","fetch","setTimeout","clearTimeout",
  script+"\nreturn {UI:UI,measurementReady:measurementReady,scaleReady:scaleReady,prepRender:prepRender,exOpen:exOpen,OB:OB,LSMObjects:LSMObjects,objectSearch:objectSearch,objectCancel:objectCancel,objectApply:objectApply,objectDetail:objectDetail,objectApplied:objectApplied,catPick:catPick,S:S,SV:SV,LSMSolver:LSMSolver,calc:calc,size:size,checks:checks,basis:basis,upd:upd,go:go,sample:sample,loadFile:loadFile,solverStart:solverStart,solverCancel:solverCancel,solverNewImage:solverNewImage,solverPrepare:solverPrepare,solverCurrent:solverCurrent,results:results,exportCanvas:exportCanvas,shp:shp,tag:tag,tagBox:tagBox,drawAll:drawAll};"
 )(document,window,localStorage,matchMedia,Img,Reader,Controller,fetcher,setTimer,clearTimer);
 return Object.assign(api,{elements:elements,draws:draws,rects:rects,requests:requestLog,document:document,
  timers:timers,runTimers:function(ms){for(var t of [...timers])if(t[1].ms===ms){timers.delete(t[0]);t[1].fn()}},
  set:function(id,value){elements[id].value=value;return elements[id]},
  image:function(w,h){api.solverNewImage();api.S.img={w:w||6000,h:h||4000,el:element("canvas"),name:"Test.png"};api.S.orig="unk";api.upd();return api.S.img}
 });
}

module.exports={createApp};
