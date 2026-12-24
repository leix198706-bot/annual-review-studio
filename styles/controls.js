let hudTimer,noteTimer
function show(){hud.classList.add('open');clearTimeout(hudTimer);hudTimer=setTimeout(()=>hud.classList.remove('open'),2100)}
function toast(t){const node=$('#message');node.textContent=t;node.classList.add('visible');clearTimeout(noteTimer);noteTimer=setTimeout(()=>node.classList.remove('visible'),3200)}
function images(){
 arm()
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
function install(){
 let down=null,suppress=false
 const pos=e=>{let r=lens.getBoundingClientRect();return [(e.clientX-r.x)*1920/r.width,(e.clientY-r.y)*1080/r.height]}
 lens.onpointerdown=e=>{if(e.button!==0)return;down=[...pos(e),angle];suppress=false;lens.setPointerCapture(e.pointerId)}
 lens.onpointermove=e=>{if(!down)return;const dx=pos(e)[0]-down[0];if(abs(dx)<7)return
 if(isModel(idx)||isRing(idx)){suppress=true;lens.style.cursor='grabbing';let limit=isModel(idx)?3.1:.75;angle=min(limit,max(-limit,down[2]+dx*.004));freeze()}}
 lens.onpointerup=e=>{if(!down)return;let dx=pos(e)[0]-down[0]
 if(!suppress&&abs(dx)>102){suppress=true;jump(idx+(dx>0?-1:1))}
 lens.style.cursor='pointer';down=null}
 lens.onpointercancel=()=>{down=null;suppress=false}
 lens.onclick=e=>{if(suppress){suppress=false;return}

 next()}
 hud.onclick=e=>{const b=e.target.closest('button');if(b){b.blur();cmd(b.dataset.c,true);show()}}
 for(const d of [menu,notesBox])d.onclick=e=>{let b=e.target.closest('button');if(!b)return;d.close();if(b.dataset.k!==undefined){const j=+b.dataset.k;jump(j,j===idx)}}
 window.addEventListener('pointermove',e=>{const b=main.getBoundingClientRect();if(e.clientY>b.bottom-b.height*.13||e.clientY>innerHeight*.88)show()})
 document.addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='BUTTON'&&[' ','Enter'].includes(e.key))return;if(cmd(e.key.toLowerCase()))e.preventDefault()})
 window.addEventListener('resize',size)
 reduce.addEventListener?.('change',()=>{freeze()})
 const fs=()=>{$('[data-c=f]').textContent=(document.fullscreenElement||document.webkitFullscreenElement)?'退出全屏':'全屏';size()}
 document.addEventListener('fullscreenchange',fs);document.addEventListener('webkitfullscreenchange',fs)
}

