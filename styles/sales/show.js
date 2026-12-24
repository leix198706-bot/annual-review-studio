const shots=[premiere,quarters,over,income,cycle,flow,renewal,newGoal],dur=[3.28,2.98,2.82,2.70,2.94,2.69,2.92,2.85]
const menu=$('#menu'),notesBox=$('#info'),hud=$('#hud'),out=$('output'),main=$('main')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const params=new URLSearchParams(location.search),entry=location.hash.slice(1),small=params.has('contact')
let idx=-1,start=0,raf=0,oldImage,animating=false,angle=0,shown=-1,thumbs=[],hd=false,access=false
function render(canvas,i,secs,rotation=0,pick=-1){
 c=canvas.getContext('2d',{alpha:false})
 c.save();c.setTransform(canvas.width/1920,0,0,canvas.height/1080,0,0);c.lineJoin='round';c.lineCap='round';clock=secs;spin=rotation;detail=pick
 shots[i]()
 opacity(.78,()=>{txt('模拟案例',75,1022,18,'#b6ceef','left',430,2);txt('0'+(i+1)+'    /    08',1846,1022,20,'#d2e5ff','right',530,1)})
 c.restore()
}
function runTime(){
 return voyage?voyage.back?1.7:flightLength[voyage.edge]:dur[idx]
}
function current(s){
 if(voyage){
  let t=voyage.back?(1-s/1.7)*flightLength[voyage.edge]:s
  projectFlight(lens,voyage.edge,Math.max(0,t),voyage.angle,voyage.selection)
 }else render(lens,idx,s,angle,shown)
 if(oldImage&&s<.225){
 c.save();c.globalAlpha=1-gate(s,0,.225);c.drawImage(oldImage,0,0,lens.width,lens.height);c.restore()
 }else oldImage=null
}
// At rest the numeric layer stays bitmap-identical. Only the orbit runs.
let orbitBase=null, orbitStart=0, initialPhase=0, orbitRAF=0
function stopOrbit(){
 cancelAnimationFrame(orbitRAF);orbitRAF=0;orbitBase=null
}
function beginOrbit(){
 stopOrbit()
 if(idx!==2||reduce.matches||animating)return
 orbitBase=document.createElement('canvas');orbitBase.width=lens.width;orbitBase.height=lens.height
 emitOrbit=false
 try{render(orbitBase,2,dur[2],angle)}finally{emitOrbit=true}
 initialPhase=orbitPhase;orbitStart=performance.now()
 function tickOrbit(now){
  if(idx!==2||animating||!orbitBase)return
  orbitPhase=(initialPhase+TAU*Math.max(0,now-orbitStart)/(dial.period*1000))%TAU
  c=lens.getContext('2d',{alpha:false});c.save();c.setTransform(1,0,0,1,0,0)
  c.drawImage(orbitBase,0,0)
  c.setTransform(lens.width/1920,0,0,lens.height/1080,0,0)
  c.lineCap='round';c.lineJoin='round';beacon(orbitPhase,angle)
  c.restore()
  orbitRAF=requestAnimationFrame(tickOrbit)
 }
 tickOrbit(orbitStart)
}
function size(){
 const view=main.getBoundingClientRect(),w=round(min(2304,max(1152,view.width*min(1.6,window.devicePixelRatio||1))))
 if(lens.width!==w){lens.width=w;lens.height=round(w*9/16);if(idx>=0)current(animating?min((performance.now()-start)/1000,runTime()):runTime());if(!animating&&idx===2)beginOrbit()}
}
function loop(ms){let s=min(runTime(),max(0,(ms-start)/1000))
 current(s)
 if(s<runTime())raf=requestAnimationFrame(loop)
 else {animating=false;voyage=null;beginOrbit()}
}
function jump(i,replay=false,snap=false){
 if(i<0||i>7||(!replay&&i===idx))return
 cancelAnimationFrame(raf);stopOrbit()
 if(idx!==2||i===2)orbitPhase=0
 oldImage=null
 const sequential=idx>=0&&Math.abs(i-idx)===1&&!replay
 const back=i<idx
 const animate=!reduce.matches&&!snap
 const reverse=(back&&sequential)
 const route=animate&&(sequential||(replay&&i>0))
 if(idx>=0&&animate&&!replay&&(animating||!route||(reverse&&(angle!==0||shown>=0)))){
  oldImage=document.createElement('canvas');oldImage.width=lens.width;oldImage.height=lens.height;oldImage.getContext('2d').drawImage(lens,0,0)}
 voyage=route?{edge:reverse?idx:i,back:reverse,angle:reverse||replay?0:angle,selection:reverse||replay?-1:shown}:null
 idx=i;angle=0;shown=-1;start=performance.now();animating=true
 lens.setAttribute('aria-label',time[i]+'。'+notes[i])
 main.dataset.slide=i+1
 out.textContent='0'+(i+1)+' / 08'
 $('[data-c=arrowright]').textContent=i===7?'回首页':'下一页'
 $('[data-c=arrowleft]').disabled=i===0
 if(reduce.matches||snap){current(dur[i]);animating=false}
 else {current(0);raf=requestAnimationFrame(loop)}
}
function freeze(){cancelAnimationFrame(raf);animating=false;oldImage=null;voyage=null;current(dur[idx]);beginOrbit()}
let hudTimer,noteTimer
function show(){hud.classList.add('open');clearTimeout(hudTimer);hudTimer=setTimeout(()=>hud.classList.remove('open'),2100)}
function toast(t){const node=$('#message');node.textContent=t;node.classList.add('visible');clearTimeout(noteTimer);noteTimer=setTimeout(()=>node.classList.remove('visible'),3200)}
function images(){
 if(thumbs.length)return
 let box=document.createElement('canvas');box.width=small?960:640;box.height=box.width*9/16
 for(let j=0;j<8;j++){
 render(box,j,dur[j]);let img=new Image();img.src=box.toDataURL('image/jpeg',.95);img.alt=time[j]
 let b=document.createElement(small?'a':'button')
 if(!small){b.dataset.k=j;b.append(img);let label=document.createElement('span');label.innerHTML='<b>0'+(j+1)+'</b>'+time[j];b.append(label);$('#cards').append(b)}
 else{b.href=location.pathname+'#'+(j+1);b.append(img);$('#atlas').append(b)}
 thumbs.push(b)
 }
}
function grid(){
 images();thumbs.forEach((el,j)=>el.classList.toggle('sel',idx===j))
 menu.showModal();menu.scrollTop=0
}
function note(){
 notesBox.querySelector('h2').textContent='0'+(idx+1)+'　'+time[idx];notesBox.querySelector('p').textContent=notes[idx];notesBox.showModal()
}
async function full(){
 try{let d=document.documentElement
 if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
 else await(d.requestFullscreen||d.webkitRequestFullscreen).call(d)}
 catch{toast('请用浏览器菜单进入全屏，Mac 可按 ⌃ ⌘ F，Windows 可按 F11。')}
}
function next(){if(idx<7)jump(idx+1);else show()}
function cmd(k,button=false){
 if(menu.open||notesBox.open){
 if((k==='g'&&menu.open)||(k==='h'&&notesBox.open)){(menu.open?menu:notesBox).close();return true}
 if(menu.open&&/^[1-8]$/.test(k)){menu.close();jump(Number(k)-1);return true}
 return false}
 if(/^[1-8]$/.test(k))jump(Number(k)-1)
 else if(['arrowright','arrowdown',' ','enter','pagedown'].includes(k))button&&idx===7?jump(0):next()
 else if(['arrowleft','arrowup','backspace','pageup'].includes(k))jump(idx-1)
 else if(k==='g')grid()
 else if(k==='r')jump(idx,true)
 else if(k==='h')note()
 else if(k==='f')full()
 else if(k==='home')jump(0)
 else if(k==='end')jump(7)
 else return false
 return true
}
function choose(j){
 cancelAnimationFrame(raf);animating=false;oldImage=null;voyage=null
 let from=shown>=0?shown:2,t=performance.now()
 function rotate(now){
 let p=reduce.matches?1:fit((now-t)/630)
 shown=mix(from,j,smooth(p));current(dur[idx]);if(p<1)raf=requestAnimationFrame(rotate)
 }
 raf=requestAnimationFrame(rotate)
}
function install(){
 let down=null,suppress=false
 const pos=e=>{let r=lens.getBoundingClientRect();return [(e.clientX-r.x)*1920/r.width,(e.clientY-r.y)*1080/r.height]}
 lens.onpointerdown=e=>{if(e.button!==0)return;down=[...pos(e),angle];suppress=false;lens.setPointerCapture(e.pointerId)}
 lens.onpointermove=e=>{if(!down)return;const dx=pos(e)[0]-down[0];if(abs(dx)<7)return
 if(idx>=1&&idx<=3){suppress=true;lens.style.cursor='grabbing';let limit=[0,.28,.42,.46][idx];angle=min(limit,max(-limit,down[2]+dx*.0009));freeze()}}
 lens.onpointerup=e=>{if(!down)return;let dx=pos(e)[0]-down[0]
 if(!suppress&&abs(dx)>102){suppress=true;jump(idx+(dx>0?-1:1))}
 lens.style.cursor='pointer';down=null}
 lens.onpointercancel=()=>{down=null;suppress=false}
 lens.onclick=e=>{if(suppress){suppress=false;return}
 const [x,y]=pos(e)
 if(idx===6&&x>993&&x<1830&&y>=346&&y<=904){choose(min(2,max(0,floor((y-346)/184))));return}
 next()}
 hud.onclick=e=>{const b=e.target.closest('button');if(b){b.blur();cmd(b.dataset.c,true);show()}}
 for(const d of [menu,notesBox])d.onclick=e=>{let b=e.target.closest('button');if(!b)return;d.close();if(b.dataset.k!==undefined){const j=+b.dataset.k;jump(j,j===idx)}}
 window.addEventListener('pointermove',e=>{const b=main.getBoundingClientRect();if(e.clientY>b.bottom-b.height*.13||e.clientY>innerHeight*.88)show()})
 document.addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='BUTTON'&&[' ','Enter'].includes(e.key))return;if(cmd(e.key.toLowerCase()))e.preventDefault()})
 window.addEventListener('resize',size)
 reduce.addEventListener?.('change',()=>{if(idx===2)freeze()})
 const fs=()=>{$('[data-c=f]').textContent=(document.fullscreenElement||document.webkitFullscreenElement)?'退出全屏':'全屏';size()}
 document.addEventListener('fullscreenchange',fs);document.addEventListener('webkitfullscreenchange',fs)
}
async function init(){
 await coverArt.decode()
 await document.fonts.ready
 if(small){document.documentElement.classList.add('overview');images();return}
 size();install();jump(/^[1-8]$/.test(entry)?+entry-1:0)
 if(entry==='all')grid();else show()
}
init().catch(e=>{console.error(e);toast('未能载入画面，请在桌面浏览器中重新打开完整的 HTML 文件。')})

