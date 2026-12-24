const menu=$('#menu'),notesBox=$('#info'),hud=$('#hud'),out=$('output'),main=$('main')
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),params=new URLSearchParams(location.search),entry=location.hash.slice(1),small=params.has('contact')
let idx=-1,rf=0,angle=0,thumbs=[],phaseNow=0,animating=false,run=null,plate=null,armed=false
function clockFrame(){
 const z=run
 if(z.restore&&z.t<.2){c=lens.getContext('2d');opacity(1-gate(z.t,0,.2),()=>c.drawImage(z.restore,0,0,lens.width,lens.height))}
 else z.restore=null
}
function transition(){
 const {t,back,edge,spin0,q0}=run
 if(edge)fly(lens,edge,back?1-t:t,spin0,q0)
 else render(lens,idx,t*2)
 clockFrame()
}
function animate(ms){
 const r=run
 r.t=fit((ms-r.start)/(r.length*1000))
 transition()
 if(r.t<1)rf=requestAnimationFrame(animate)
 else {animating=false;run=null;phaseNow=0;hold()}
}
function hold(){
 cancelAnimationFrame(rf)
 if(reduce.matches){render(lens,idx,2,angle,phaseNow);return}
 if(!plate)plate=document.createElement('canvas')
 if(plate.width!==lens.width||plate.height!==lens.height){plate.width=lens.width;plate.height=lens.height}
 capture=true;overlays=[];try{render(plate,idx,2,angle,phaseNow)}finally{capture=false}
 let base=performance.now(),origin=phaseNow,last=-300
 const slow=id===9?9:isRing(idx)?6:id===5||id===7?8:6.2
 function tick(ms){
  if(animating)return
  if(ms-last>=(isModel(idx)?32:24)){
   phaseNow=(origin+max(0,ms-base)*TAU/(slow*1000))%TAU;last=ms
   c=lens.getContext('2d',{alpha:false})
   c.drawImage(plate,0,0)
   c.save();c.lineJoin='round';c.lineCap='round';spin=angle
   for(const f of overlays)f(phaseNow)
   c.restore()
  }
  if(overlays.length)rf=requestAnimationFrame(tick)
 }
 tick(base)
}
function freeze(){cancelAnimationFrame(rf);animating=false;run=null;hold()}
function size(){
 const rect=main.getBoundingClientRect(),w=16*round(min(2304,max(896,rect.width*min(1.6,window.devicePixelRatio||1)))/16)
 if(lens.width!==w){lens.width=w;lens.height=w/16*9;if(idx>=0){if(animating)transition();else hold()}}
}
function arm(){
 if(!armed&&typeof studio==='function'){
  armed=true;try{modelView=studio(modelKind)}catch{modelView=null}
  if(modelView)main.dataset.model=modelKind
 }
}
function jump(i,replay=false){
 if(i<0||i>7||(!replay&&i===idx))return
 cancelAnimationFrame(rf)
 const last=idx,adjacent=abs(i-last)===1&&last>=0,back=adjacent&&i<last
 const edge=adjacent?max(i,last):replay&&i>0?i:0
 if(isModel(i)||isModel(edge-1))arm()
 let restore=null
 if(idx>=0&&!reduce.matches&&!replay&&(animating||!adjacent||(back&&angle!==0))){
   restore=document.createElement('canvas');restore.width=lens.width;restore.height=lens.height
   restore.getContext('2d').drawImage(lens,0,0)
 }
 run={edge,back,t:0,restore,start:performance.now(),length:back?1.87:edge?durations[edge-1]:1.79,spin0:back||replay?0:angle,q0:back||replay?0:phaseNow}
 idx=i;angle=0
 if(i!==last)phaseNow=0
 main.dataset.slide=i+1
 lens.setAttribute('aria-label',time[i]+'。'+notes[i])
 out.textContent=two(i+1)+' / 08'
 $('[data-c=arrowright]').textContent=i===7?'回首页':'下一页'
 $('[data-c=arrowleft]').disabled=i===0
 if(reduce.matches){freeze();return}
 animating=true;transition();rf=requestAnimationFrame(animate)
}
async function init(){
 await Promise.all(Object.values(imagesMap).map(a=>a.decode()))
 await document.fonts.ready
 if(small){document.documentElement.classList.add('overview');arm();images();return}
 size();install();jump(/^[1-8]$/.test(entry)?+entry-1:0)
 if(entry==='all')grid();else show()
}
window.addEventListener('load',()=>init().catch(e=>{console.error(e);toast('载入失败，请重新打开完整的离线文件。')}))
