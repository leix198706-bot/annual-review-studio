;(()=>{
const main=$('#canvas'),stage=$('#stage'),seek=$('#seek'),play=$('#play'),sample=$('#sample'),materialSelect=$('#material'),grp=$('#group')
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const rows=catalog.map((v,i)=>details.map((a,k)=>a[1]===i?k:-1).filter(k=>k>=0))
const famIndex=g=>families.findIndex(x=>x[1].includes(g))
const order=families.flatMap(([name,gs])=>gs.flatMap(g=>rows[g]))
const icon=['M5 3 2 21M16 3l-3 18M3 9h17M2 15h17','M4 19V9m8 10V4m8 15v-7M2 21h20','M3 7h17l-5-5m6 15H4l5 5','M4 4h6v6H4zM14 14h6v6h-6zm-4-7h7v7','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10','M2 5l7-2 6 3 7-2v15l-7 2-6-3-7 2zM9 3v15m6-12v15','M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5Q17 2 12 6v14','M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0']
let selected=11,comparison=false,running=false,time=0,phase=0,last=0,hold=0,looped=false,touring=false,gen=0,exitTimer=0,drag=false,wantPlay=false,notice=0,still=0
let active=[],videoMode=false,limited=false,repeatAfterHidden=false,ready=false,hiding=0,refresh=true,chosen=null,tourLeft=0
const loopBtn=$('#cycleBtn'),tourBtn=$('#tour'),compareBtn=$('#compare')
const hash=()=>{const m=location.hash.slice(1).match(/^(\d+)(-all)?$/);return m&&+m[1]<details.length?[Number(m[1]),!!m[2]]:[11,false]}
const nav=families.map(([title,gs],i)=>{
 const b=document.createElement('button')
 b.className='tab';b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icon[i]+'"/></svg><span>'+title+'</span><b>'+gs.flatMap(g=>rows[g]).length+'</b>'
 b.onclick=()=>{const g=i===1?2:gs[0];switchTo(rows[g][0],false)}
 $('nav').append(b);return b
})
const options=names.map((name,i)=>{
 const item=document.createElement('option');item.textContent=code(i)+'  '+name;item.value=i;grp.add(item);return item
})
const poster=id=>'data:image/jpeg;base64,'+(variant?altPosters:posters)[id]
function tip(s,ms=2000){
 clearTimeout(notice);$('#toast').hidden=false;$('#toast').textContent=s
 notice=setTimeout(()=>$('#toast').hidden=true,ms)
}
function clean(){
 for(let a of active){
   if(a.video){a.video.pause();a.video.removeAttribute('src');a.video.load();URL.revokeObjectURL(a.url)}
   if(a.world){
     let gone=new Set()
     a.world.scene.traverse(x=>{
       if(x.geometry)gone.add(x.geometry)
       if(x.material){gone.add(x.material);if(x.material.map)gone.add(x.material.map)}
     });gone.forEach(x=>x.dispose())
   }
 }
 active=[];renderOne=null;sceneIndex=-1;if(R)R.renderLists.dispose()
 main.replaceChildren()
}
function stageSize(a){
 const w=max(512,min(comparison?880:1920,round(a.button.getBoundingClientRect().width*devicePixelRatio/16)*16))
 if(a.canvas.width!==w){a.canvas.width=w;a.canvas.height=w*9/16}
}
function create(id){
 let button=document.createElement('button')
 const name=details[id][0],item={button,id}
 button.className='card';button.setAttribute('aria-label',name+(comparison?'，单独播放':'，下一款'))
 button.onclick=()=>{
  if(comparison)switchTo(id,false,(!running&&time<7.99)?time:0,!running&&time<7.99)
  else if(id===38&&!touring&&time<7.04){advanceNode()}
  else next(1,true)
 }
 const img=new Image();img.alt=name;img.src=poster(id);button.append(img);item.cover=img
 if(videoMode){
   let v=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='auto';v.hidden=true
   const data=atob($('#v'+id).textContent),bytes=new Uint8Array(data.length)
   for(let k=0;k<data.length;k++)bytes[k]=data.charCodeAt(k)
   item.url=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));v.src=item.url
   item.video=v;button.append(v)
   v.onloadeddata=()=>{if(time<8&&item.video===v){v.hidden=false;img.hidden=true}}
   v.onerror=()=>{v.hidden=true;img.hidden=false}
 }else{
   let canvas=cv(960,540);button.append(canvas);item.canvas=canvas
 }
 const label=document.createElement('em');label.textContent=name;button.append(label)
 main.append(button);return item
}
function paint(force=false){
 for(const a of active){
   if(a.canvas){
     if(force||refresh)stageSize(a)
     sceneIndex=a.world?a.id:-1;renderOne=a.world
     try{
       generate(a.canvas,a.id,time,time+phase)
       a.world=renderOne
       a.cover.hidden=true
     }catch(e){
       if(!limited){limited=true;changeData(0);matMode=0;sample.selectedIndex=materialSelect.selectedIndex=0;refreshPage();tip('已切换到内嵌动画，使用模拟数据 A');return}
     }
   }else if(a.video){
     const v=a.video
     if(!v.error&&v.readyState>=2){v.hidden=false;a.cover.hidden=true}
     if(force&&!v.error)v.currentTime=min(7.955,time)
   }
 }
 refresh=false
}
function loadStrip(){
 const row=details[selected][1],ids=rows[row],family=famIndex(row)
 nav.forEach((el,i)=>el.setAttribute('aria-pressed',i===family))
 grp.value=String(row)
 $('#name').textContent=comparison?ids.length+' 款同屏':details[selected][0]
 $('#desc').textContent=dataText(row)+(selected===38&&!comparison?'　单击画面推进到下一节点。':'')
 $('#sub').textContent=names[row]+' · '+ids.length+' 款'
 $('#status').textContent=(videoMode?'内嵌动画':'实时渲染')+'  /  '+(order.indexOf(selected)+1)+' · 65'
 compareBtn.querySelector('span').textContent=comparison?'返回单看':'同组对比'
 compareBtn.classList.toggle('on',comparison)
 compareBtn.setAttribute('aria-pressed',comparison)
 sample.disabled=limited||(!comparison&&[46,47,48,49,50,51,52,54,55,56,58,59,60,61,62,63,64].includes(selected))||[14,17].includes(row)
 materialSelect.disabled=limited||(!comparison&&[13,16,25,27,31,37,40,41,44,49].includes(selected))
 const strip=$('#strip');strip.replaceChildren()
 for(let id of ids){
  let b=document.createElement('button');b.className='tile'
  b.setAttribute('aria-pressed',!comparison&&id===selected)
  let img=new Image();img.alt='';img.src=poster(id);b.append(img)
  const span=document.createElement('span');span.textContent=details[id][0]
  b.append(span);b.onclick=()=>switchTo(id,false)
  strip.append(b)
  if(id===selected)requestAnimationFrame(()=>{if(b.isConnected&&strip.clientWidth<strip.scrollWidth)strip.scrollLeft=b.offsetLeft-strip.offsetLeft})
 }
 const filters=$('#variants')
 filters.replaceChildren()
 const gs=families[family][1];filters.hidden=gs.length<=1&&family!==5
 for(let g of gs){
   const b=document.createElement('button')
   b.textContent=names[g];b.setAttribute('aria-pressed',g===row)
   b.onclick=()=>switchTo(rows[g][0],comparison)
   filters.append(b)
 }
 if(family===5){
  for(let [index,title] of [[12,'立体建筑群'],[7,'医院园区']]){
    const b=document.createElement('button');b.textContent=title+' ↗';b.onclick=()=>switchTo(index)
    filters.append(b)
  }
 }
}
function updateTime(){
 seek.value=round(time*30);seek.style.setProperty('--p',100*time/8+'%')
 let z=time.toFixed(1);if($('#time').textContent!==z){$('#time').textContent=z;seek.setAttribute('aria-valuetext',z+' 秒')}
}
function ui(){
 play.querySelector('use').setAttribute('href',running?'#wait':time>=8?'#again':'#go')
 play.setAttribute('aria-label',running?'暂停':time>=8?'重播':'播放')
 tourBtn.querySelector('span').textContent=touring?'停止连播':'全库连播'
 tourBtn.setAttribute('aria-label',touring?'停止连播':'全库连播')
 tourBtn.setAttribute('aria-pressed',touring)
 loopBtn.classList.toggle('on',looped);loopBtn.setAttribute('aria-pressed',looped)
 updateTime()
}
function pause(){
 ++gen;ready=false;running=false;last=0;hold=0
 for(let a of active)if(a.video){a.video.pause();a.video.playbackRate=1}
 ui()
}
async function begin(){
 const token=++gen
 if(time>=8){time=0;phase=0;paint(true)}
 running=true;last=0;hold=0;ready=!videoMode;ui()
 if(videoMode){
   const videos=active.map(a=>a.video)
   const res=await Promise.allSettled(videos.map(v=>v.play()))
   if(gen!==token)return
   if(res.every(r=>r.status==='rejected')){pause();tip('点击播放按钮开始预览');return}
   ready=true
 }
}
function jump(t,start=false){
 pause();time=clamp(t/8)*8;phase=0;paint(true);ui();if(start&&time<8)begin()
}
function toggle(){if(running)pause();else begin()}
function endTour(){touring=false;hold=0}
function cancelExit(){clearTimeout(exitTimer);exitTimer=0;main.classList.remove('leaving')}
function switchTo(id,many=false,at=0,paused=false,keep=false){
 cancelExit();pause();clean()
 if(!keep)endTour()
 if(document.activeElement?.tagName==='SELECT')document.activeElement.blur()
 selected=id;comparison=many
 time=at;phase=0;hold=0;last=0;chosen=null
 const ids=many?rows[details[id][1]]:[id]
 videoMode=limited||(comparison&&variant===0&&matMode===0)
 main.className=many?'compare '+(ids.length===5?'wide':ids.length===2?'duo':''):''
 active=ids.map(create)
 loadStrip();refresh=true
 try{history.replaceState(null,'','#'+id+(many?'-all':''))}catch{}
 paint(true);ui()
 if(!paused&&time<8)begin()
 if(touring||stage.classList.contains('full'))tip((order.indexOf(id)+1)+' / 65     '+details[id][0],1450)
}
function refreshPage(){switchTo(selected,comparison,time,!running,true)}
function next(dir,animate=false,keep=false){
 const row=details[selected][1]
 let id=comparison?rows[(row+dir+rows.length)%rows.length][0]:order[(order.indexOf(selected)+dir+65)%65]
 if(!keep)endTour()
 if(keep&&--tourLeft===0){endTour();ui();tip('65 款已全部播完');return}
 if(animate&&!reduced&&!exitTimer){
    pause();main.classList.add('leaving')
    exitTimer=setTimeout(()=>switchTo(id,comparison,0,false,keep),795)
 }else switchTo(id,comparison,0,false,keep)
}
function advanceNode(){
 const pauseAt=[1.35,2.68,3.98,5.22,7.14]
 if(running&&chosen!==null){const v=chosen;chosen=null;jump(v)}
 else{chosen=pauseAt.find(x=>x>time+.065)||7.14;if(!running)begin()}
}
function tick(ms){
 requestAnimationFrame(tick)
 if(document.hidden||exitTimer||pool.open)return
 if(refresh)paint(true)
 if(!running&&time<8)return
 if(!ready&&running)return
 const delta=last?Math.min((ms-last)/1000,.22):0
 if(last&&delta<(running?(comparison&&!videoMode?.035:.012):.052))return
 last=ms
 if(running){
  if(videoMode){
    const a=active.find(v=>!v.video.error)
    if(!a){pause();return}
    const v=a.video
    time=v.ended?8:min(8,v.currentTime)
    for(const other of active){
      const o=other.video
      if(o===v||o.error||o.seeking||time>=7.91)continue
      const dt=time-o.currentTime
      if(abs(dt)>.105)o.currentTime=time
      else o.playbackRate=abs(dt)>.025?1+dt*.65:1
    }
  }else time=min(8,time+delta)
  if(chosen!==null&&time>=chosen){const n=chosen;chosen=null;jump(n);return}
  updateTime()
  if(time>=8){
    const moving=touring||looped
    pause();time=8;last=ms;paint();ui()
    if(!moving)hold=0
  }
 }else{
  phase+=delta;hold+=delta
  if(looped&&hold>.55){begin();return}
  if(touring&&hold>.77){next(1,true,true);return}
  if(reduced||videoMode)return
 }
 if(!videoMode)paint()
}
function stopAll(){endTour();looped=false;chosen=null;cancelExit()}
function seeEnd(){stopAll();jump(8)}
function replay(){cancelExit();chosen=null;jump(0,true)}
function cycle(){endTour();looped=!looped;if(looped&&time>=8)begin();ui()}
function compare(){switchTo(selected,!comparison,time>=8?0:time,!running&&time<8)}
function tour(){
 if(touring){endTour();cancelExit();pause();return}
 touring=true;looped=false;tourLeft=65;switchTo(order[0],false,0,false,true)
}
function watch(){
 stage.classList.remove('sleepy');clearTimeout(hiding)
 if(stage.classList.contains('full'))hiding=setTimeout(()=>stage.classList.add('sleepy'),1910)
}
function fullMode(on){
 stage.classList.toggle('full',on);document.body.style.overflow=on?'hidden':''
 $('#enlarge').setAttribute('aria-label',on?'退出全屏':'全屏');watch();refresh=true
}
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
async function expand(){
 if(isFull()){await (document.exitFullscreen||document.webkitExitFullscreen).call(document);fullMode(false)}
 else if(stage.classList.contains('full'))fullMode(false)
 else{try{await (stage.requestFullscreen||stage.webkitRequestFullscreen).call(stage)}catch{}fullMode(true)}
}
for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>fullMode(isFull()))
stage.addEventListener('pointermove',watch);stage.addEventListener('pointerdown',watch)
document.addEventListener('click',e=>{if(e.detail>0)e.target.closest('button')?.blur()})
grp.onchange=()=>switchTo(rows[Number(grp.value)][0],comparison)
sample.onchange=()=>{changeData(sample.selectedIndex);refreshPage()}
materialSelect.onchange=()=>{matMode=materialSelect.selectedIndex;refreshPage()}
$('#color').onchange=e=>{e.target.blur();main.style.filter=['none','hue-rotate(47deg) saturate(.88)','hue-rotate(-51deg) saturate(.94)','grayscale(1)'][e.target.selectedIndex]}
compareBtn.onclick=compare;play.onclick=toggle;tourBtn.onclick=tour;$('#last').onclick=()=>next(-1);$('#forward').onclick=()=>next(1)
$('#restart').onclick=replay;$('#still').onclick=seeEnd;loopBtn.onclick=cycle;$('#enlarge').onclick=expand
seek.addEventListener('pointerdown',e=>{drag=true;wantPlay=running;pause();seek.setPointerCapture(e.pointerId)})
seek.addEventListener('input',()=>{let v=+seek.value;chosen=null;jump(v/30)})
function release(){if(!drag)return;drag=false;seek.blur();if(wantPlay&&time<8)begin()}
seek.addEventListener('pointerup',release);seek.addEventListener('pointercancel',release)
document.addEventListener('keydown',e=>{
 if(pool.open)return
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||e.target.tagName==='SELECT')return
 if(e.target===seek&&e.key.startsWith('Arrow'))return
 if(e.code==='Space'&&e.target.closest('button:focus-visible'))return
 const a=e.key.toLowerCase()
 if(a===' ')toggle()
 else if(a==='r')replay()
 else if(a==='l')cycle()
 else if(a==='g')compare()
 else if(a==='f')expand()
 else if(a==='e')seeEnd()
 else if(a==='escape'&&!isFull()){if(stage.classList.contains('full'))fullMode(false);else if(comparison)compare()}
 else if(a==='arrowright')next(1)
 else if(a==='arrowleft')next(-1)
 else if(/^[1-5]$/.test(a)&&+a<=rows[details[selected][1]].length)switchTo(rows[details[selected][1]][+a-1])
 else return
 e.preventDefault();watch()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){repeatAfterHidden=running;if(running)pause()}else if(repeatAfterHidden){repeatAfterHidden=false;begin()}})
window.addEventListener('hashchange',()=>{if(location.hash==='#overview'){$('#browse').click();return}if(pool.open){previousPlayback=false;pool.close()}let [id,many]=hash();switchTo(id,many)})
new ResizeObserver(()=>refresh=true).observe(main)
const pool=$('#pool'),find=$('#find'),album=$('#album')
let previousPlayback=false
function catalogView(){
 album.replaceChildren()
 const q=find.value.trim().toLowerCase()
 let count=0
 for(let f=0;f<families.length;f++){
    const [title,groups]=families[f]
    const ids=groups.flatMap(g=>rows[g]).filter(id=>{
        const [n,i]=details[id]
        const keys=[title,code(i),names[i],n,dataText(i),names[i].slice(0,2)+'图']
        if(id===13||id===14||id===15||id===16)keys.push('折线图','增长')
        if(id===19)keys.push('矩阵图')
        if(id===2)keys.push('数字滚轮')
        if(id===51)keys.push('3d模型')
        if(id===4)keys.push('多指标数据看板')
        if(id===56)keys.push('照片墙')
        if(id===11)keys.push('c','02c')
        if(id===7||id===12)keys.push('建筑','空间展示')
        if(id===36)keys.push('场景沙盘')
        if(id===38)keys.push('时间走廊')
        if(id===0)keys.push('大数字')
        return !q||keys.join(' ').toLowerCase().includes(q)
    })
    if(!ids.length)continue
    count+=ids.length
    const h=document.createElement('h3');h.textContent=title+'  ·  '+ids.length;album.append(h)
    ids.forEach(id=>{
       const b=document.createElement('button');b.className='tile'
       b.setAttribute('aria-pressed',id===selected)
       let pic=new Image();pic.loading='lazy';pic.alt='';pic.src=poster(id);b.append(pic)
       const span=document.createElement('span')
       span.textContent=code(details[id][1])+'  ·  '+details[id][0];b.append(span)
       b.onclick=()=>{previousPlayback=false;pool.close();switchTo(id)}
       album.append(b)
    })
 }
 $('#matches').textContent=count+' 款'
 if(!count){let h=document.createElement('h3');h.textContent='没有找到匹配的款式';album.append(h)}
 pool.scrollTop=0
}
$('#browse').onclick=()=>{
 previousPlayback=running;cancelExit();pause();try{history.replaceState(null,'','#overview')}catch{}
 find.value='';catalogView();pool.showModal();find.focus()
}
find.oninput=catalogView
$('#return').onclick=()=>pool.close()
pool.onclose=()=>{if(location.hash==='#overview')try{history.replaceState(null,'','#'+selected+(comparison?'-all':''))}catch{};if(previousPlayback)begin()}
const openPool=location.hash==='#overview'
const [id,many]=hash()
switchTo(id,many,(reduced||openPool)?8:0,reduced||openPool)
if(openPool)$('#browse').click()
requestAnimationFrame(tick)
})()
