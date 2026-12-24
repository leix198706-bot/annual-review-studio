// 1920 × 1080 design space. All projected meshes use the same depth and camera.
const S=config.theme,PI=Math.PI,T=2*PI,{cos,sin,abs,max,min,sqrt,pow}=Math
const clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(x,y,t)=>x+(y-x)*t
const hsv=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
const blend=(h,j,x)=>'#'+hsv(h).map((k,i)=>Math.round(mix(k,hsv(j)[i],clamp(x))).toString(16).padStart(2,'0')).join('')
const lum=h=>hsv(h).reduce((v,a,i)=>v+[.2126,.7152,.0722][i]*(a/255)**2.2,0)
const light=lum(S.bg)>.27,ink=light?'#111b29':'#f5f9ff',sub=blend(S.bg,ink,.72),lineColor=blend(S.bg,ink,.17)
function readable(a){for(let i=0;i<8&&(max(lum(a),lum(S.bg))+.05)/(min(lum(a),lum(S.bg))+.05)<3;i++)a=blend(a,ink,.24);return a}
const A=readable(S.a),B=readable(S.b),tones=[A,B,blend(A,'#36d9a5',.58),blend(B,'#ee6078',.53),blend(A,'#ad7cf4',.65),blend(B,ink,.45),sub].map(readable)
const num=v=>Number.isFinite(v)?v.toLocaleString('en-US',{maximumFractionDigits:5}):String(v??'')
let c,d,it,L,M,K,time,u,entry,emph,focus,compact,gloss
const layer=f=>{c.save();f();c.restore()},alpha=(a,f)=>{if(a>.001)layer(()=>{c.globalAlpha*=clamp(a);f()})}
function at(x,y,s,f,angle=0,sy=s){layer(()=>{c.translate(x,y);c.rotate(angle);c.scale(s,sy);f()})}
function path(ps,fill,stroke,w=1,close=true){if(!ps.length)return;c.beginPath();ps.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
const line=(ps,col,w=2)=>path(ps,null,col,w,false)
function box(x,y,w,h,fill,r=0,border=null){if(w<=0||h<=0)return;c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,min(r,w/2,h/2));else c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(border){c.strokeStyle=border;c.lineWidth=1.6;c.stroke()}}
function clip(x,y,w,h,f){layer(()=>{c.beginPath();c.rect(x,y,max(0,w),max(0,h));c.clip();f()})}
function grad(x,y,x2,y2,...st){let g=c.createLinearGradient(x,y,x2,y2);st.forEach((v,i)=>g.addColorStop(i/(st.length-1),v));return g}
function dot(x,y,r,col,ry=r){if(r<=0||ry<=0)return;c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,ry,0,0,T);c.fill()}
function glow(x,y,r,col,a=.25){if(r<=0||compact)return;alpha(a,()=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');dot(x,y,r,g)})}
function arc(x,y,r,start,delta,col,w=2){if(r<=0||abs(delta)<.00001)return;c.beginPath();c.arc(x,y,r,start,start+delta,delta<0);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function font(size,weight){c.font=weight+' '+size+'px "'+(S.font||(S.surface==='paper'||S.surface==='formal'?'Songti SC':'PingFang SC'))+'", "Helvetica Neue", "Microsoft YaHei",sans-serif'}
function text(v,x,y,size,col=ink,align='center',width=1600,weight=560){
 const s=String(v??'');if(!s)return
 font(size,weight);let actual=c.measureText(s).width
 if(actual>width){size*=width/actual;font(size,weight)}
 if(window.__reviewTrace)window.__reviewTrace({text:s,size,x,y,width,matrix:c.getTransform().toJSON()})
 c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,width)
}
function multiline(v,x,y,size,col,w,align='left'){
 if(!v)return
 const arr=[...String(v)];font(size,500)
 if(c.measureText(v).width<=w)return text(v,x,y,size,col,align,w,500)
 let n=Math.ceil(arr.length/2)
 text(arr.slice(0,n).join(''),x,y-size*.58,size,col,align,w,500);text(arr.slice(n).join(''),x,y+size*.61,size,col,align,w,500)
}
const imageCache=new Map()
async function loadArt(){
 for(const src of new Set([S.logo?.uri,...pages.flatMap(p=>[p.data.photo,...p.data.items.map(v=>v.image)])].filter(Boolean))){
  const im=new Image();im.src=src;await im.decode();imageCache.set(src,im)
 }
}
function photo(src,x,y,w,h,fit=false){
 let im=imageCache.get(src);if(!im)return
 const s=(fit?min:max)(w/im.width,h/im.height)
 clip(x,y,w,h,()=>c.drawImage(im,x+(w-im.width*s)/2,y+(h-im.height*s)/2,im.width*s,im.height*s))
}
function bg(){
 const [m,a]=[M[5],time],b=S.bg
 box(0,0,1920,1080,b)
 if(S.surface==='formal'&&!S.logo){
 box(0,0,1920,10,A);box(0,1066,1920,14,B)
 for(let j=0;j<4;j++)alpha(.09,()=>line(Array.from({length:90},(_,i)=>[i*22,995+30*sin(i/11+a*.13+j*.17)-j*9]),B,2))
 }
 if(S.surface==='race')for(let j=0;j<7;j++)alpha(.08,()=>line([[870+j*133,1120],[1610+j*133,-20]],A,j===1?105:6))
 if(S.surface==='wire'||S.surface==='stone')alpha(.32,()=>{for(let x=0;x<1940;x+=80)line([[x,0],[x,1080]],lineColor,1);for(let y=0;y<1100;y+=80)line([[0,y],[1920,y]],lineColor,1)})
 if(S.surface==='paper')for(let i=0;i<2;i++)box(92,126+i*844,1736,2,sub)
 if(S.surface==='glass'||S.surface==='wire'){
  glow(1287,430,712,A,.17);glow(328,883,540,B,.095)
  for(let i=0;i<106;i++)dot((i*721)%1920,(i*i*311+740-time*3%675)%1080,1+(i%4)*.25,A+'42')
 }
 if(compact)return
 const ax=1250+210*cos(a*.22),ay=620+140*sin(a*.2)
 glow(m===9?ax:1300,ay,1050,A,m===6?.12+.07*sin(a):light?.065:.115)
 glow(m===7?ax-830:300,890,760,B,.058)
 if(m===3||m===2)for(let i=0;i<64;i++){let x=(i*373+a*(m===2?45:8))%1920,y=(i*i*117+5000-a*6%1080)%1080;line([[x,y],[x+(m===2?36:2),y]],A+'50',1.8)}
 if(m===4||m===5)for(let i=0;i<4;i++)alpha(.11,()=>line(Array.from({length:100},(_,j)=>[j*20,930+i*28+(m===5?42:12)*sin(a*.4+j/12+i*.6)]),A,2))
 if(m===1)glow(ax,590,344,A,.08)
 if(m===0||m===10){let x=1450+450*cos(a*.25),y=510+430*sin(a*.25);arc(1450,510,445,0,T,A+'14');glow(x,y,38,A,.7)}
 if(m===8||m===11)dot(1280,903+sin(a)*11,340,A+'0c',25+cos(a)*4)
}
function title(str,x,y,w,size,align,p){
 let k=M[0],z=1-p
 const paint=()=>text(str,0,0,size,ink,align,w,700)
 alpha(p*1.9,()=>at(x+([7,11,14].includes(k)?-85*z:0),y+([0,1,5,12].includes(k)?55*z:0),k===8?1+1.3*z:k===9?.7+.3*p:k===15?1+.2*sin(PI*p):1,()=>{
 if([2,6,14].includes(k))clip(align==='left'?0:-w/2,-size,w*p,size*2,paint)
 else if([1,3,4,5,12,13].includes(k)&&z>.001){
   font(size,700);const chars=[...str],scale=min(1,w/c.measureText(str).width)
   let x0=align==='left'?0:-c.measureText(str).width*scale/2
   chars.forEach((v,i)=>{font(size,700);let l=c.measureText(v).width*scale,q=1-ease((p-i/chars.length*.45)/.55)
    at(x0+l/2+q*([5,13].includes(k)?110*sin(i*79):k===3?i*8:0),q*(k===12?-130:k===1?36:80*cos(i*7)),1,()=>text(k===4&&q>.35?(i+floorTime())%10:v,0,0,size*scale,ink,'center',l+1,700),k===13?q*.7:0)
    x0+=l})
 }else if(k===7&&p<.7){font(size,700);c.textBaseline='middle';c.textAlign=align;c.strokeStyle=A;c.strokeText(str,0,0,w)}
 else paint()
 if(k===6&&p<1)glow(w*(p-(align==='left'?0:.5)),0,70,A,.58)
 },0,k===10?max(.01,cos(z*PI*.5)):1))
}
function floorTime(){return Math.floor(time*20)}
function camera(k,z,w,h,f){
 const x=[0,0,-.25,0,0,.16,-.12,0,0,0,-.18,0,-.36,0,0,.14,-.45,0,0,.25][k]
 const y=[0,0,0,.3,0,0,.18,-.36,.29,-.22,0,0,0,0,.21,0,0,0,0,-.13][k]
 const sc=[-.24,.38,0,0,0,-.1,.24,1.3,.12,0,1.4,2,.14,.2,.68,.65,0,0,3,.16][k]
 const rot=[0,0,0,0,0,.08,.33,-.07,0,0,0,-.16,0,0,-.14,.12,.18,-.32,.08,0][k]
 if(k===13&&z>.03&&!compact)c.filter='blur('+Math.round(z*12)+'px)'
 at(w*(.5+x*z),h*(.5+y*z),1+z*sc,()=>{c.translate(-w/2,-h/2);f()},z*rot,1+z*sc-(k===9?.48*z:0))
}
function arrival(k,w,h,p,draw){
 const z=1-p
 if(k===7||k===11||k===13||k===15){
 const count=k===7?6:k===15?2:k===11?10:7
 for(let j=0;j<count;j++)clip(w*j/count,0,w/count+1,h,()=>{c.translate(0,z*h*(j%2?1:-1)*(k===11?.5+abs(cos(j*41)):.65));draw()})
 }else if(k===12||k===9||k===10||k===8){
 const y=h*z;if(k===8)layer(()=>{c.beginPath();c.arc(w*.5,h*.57,p*w*.79,0,T);c.clip();draw()});else clip(0,y,w,h*p,draw)
 if(k!==12&&z>0){line([[0,y],[w,y]],k===10?B:A,3);glow(w*.55,y,180,k===10?B:A,.5)}
 }else at(w*(.5+(k===1?z*.44:0)),h*(.5+(k===3?.32*z:k===14?-z*z*.6:0)),k===2?1-z*.65:k===4?1+z*.7:k===5?1-z:1,()=>{c.translate(-w/2,-h/2);draw()},k===4?.21*z:0,k===6?1-z:1)
}
function highlight(x,y,r,index){
 const f=M[4],z=emph
 if(z<.01)return
 const col=f===10?A:B
 alpha(z,()=>{
 if([1,4,5,9].includes(f))glow(x,y,r*2,col,.42)
 if([3,6,7].includes(f))arc(x,y,r*(1.15-.12*z),-PI/2,T*z,col,3)
 if(f===2||f===11)dot(x,y,r,col+'20')
 if(f===0||f===8||f===10)line([[x-r*.6,y+r*.82],[x+r*.6,y+r*.82]],col,5)
 })
}
function surface(x,y,w,h,color,z=12,r=6){
 if(w<=0||h<=0)return
 const v=d.aux!==d.group&&d.aux===10?"clay":S.surface,shine=blend(color,'#ffffff',light?.56:.78)
 if(v==='clay')r=min(w,h)*.2
 if(v==='formal'||v==='paper')z=0
 if(z){
 path([[x,y],[x+z,y-z],[x+w+z,y-z],[x+w,y]],grad(x,y,x+w,y,shine,color,shine))
 path([[x+w,y],[x+w+z,y-z],[x+w+z,y+h-z],[x+w,y+h]],blend(color,S.bg,.46))
 }
 const core=blend(color,S.bg,v==='glass'?.72:.32)
 const fill=v==='glass'?grad(x,y,x+w,y,color,core,blend(color,S.bg,.52),core,color):v==='metal'?grad(x,y,x+w,y,core,shine,color,core,shine):v==='wire'?color+'28':grad(x,y,x+w*.4,y+h,blend(color,shine,.24),color,core)
 box(x,y,w,h,fill,r,v==='wire'?color:shine+'88')
 if(gloss&&v==='glass'&&w>20){box(x+5,y+6,w-10,2,shine+'bb');glow(x+w,y,42,color,.47)}
}
function object(x,y,scale,boxes,rx=.43,ry=-.6){
 // Rotate every vertex in model space, project with a pinhole lens and depth-sort faces.
 const faces=[],cs=cos(ry),sn=sin(ry),cx=cos(rx),sx=sin(rx)
 function project([X,Y,Z]){
  const a=X*cs-Z*sn,b=X*sn+Z*cs,f=b*cx-Y*sx,k=scale*1650/(1650-f)
  return [x+a*k,y+(Y*cx+b*sx)*k,f]
 }
 for(const [X,Y,Z,W,H,D,color] of boxes){
  const v=Array.from({length:8},(_,i)=>project([X+W*((i&1)-.5),Y+H*(((i>>1)&1)-.5),Z+D*(((i>>2)&1)-.5)]))
  for(const [i,f] of [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]].entries()){
   let ps=f.map(j=>v[j]);const [[a,b],[j,k],[r,s]]=ps
   if((j-a)*(s-b)-(k-b)*(r-a)>=0)continue
   faces.push([ps.reduce((z,v)=>z+v[2],0),ps,i,color])
  }
 }
 faces.sort((a,b)=>a[0]-b[0])
 for(const [,ps,i,col] of faces){
   const sh=blend(col,'#ffffff',i===2?.62:.31),lo=blend(col,S.bg,i===2?.1:i===1?.3:.62)
   const g=grad(...ps[0].slice(0,2),...ps[2].slice(0,2),sh,lo,gloss?blend(col,S.bg,.51):lo,i===2?sh:col)
   path(ps,S.surface==='wire'?col+'36':g,sh+'aa',max(.6,1.5*scale))
   if(S.surface==='glass'&&gloss)line(ps.slice(0,2),sh,1.9)
 }
}
function sculpture(x,y,r,k,p){
 const boxes=[],a=time*.11,z=1-p
 if(k===7&&typeof campusModel==='function')return campusModel(c,x,y,r,time,p)
 if(k===35)return globe(x,y,r,p,[])
 if([7,12,36,64].includes(k)){
  for(let j=0;j<25;j++){let h=32+(1+sin(j*24.7))*80+(j===12?197:0);boxes.push([(j%5-2)*90,142-h*p/2,(Math.floor(j/5)-2)*90,72,h*p,70,j===12?B:A])}
  boxes.push([0,152,0,507,14,507,sub])
 }else if(k===51||k===54||k===61){
  for(let j=0;j<10;j++)boxes.push([0,(j-4.5)*(38+z*47),0,340-j*11,17,280-j*12,j===3?B:A])
 }else if(k===47){
   for(let j=0;j<12;j++)boxes.push([sin(j*T/12)*161,cos(j*T/12)*161,0,51,54,80,j%3?A:B])
 }else{
   for(let i=0;i<4;i++){
    let ang=a*(i%2?-1:1)+i*1.26+z*2
    at(x,y,r/360,()=>{
     for(let j=0;j<(compact?5:24);j++){
      c.beginPath();c.ellipse(0,j-12,288-i*21,76+31*i,0,0,T)
      c.lineWidth=3;c.strokeStyle=grad(-266,0,266,0,A,ink,i%2?B:A,S.bg,A);c.stroke()
     }
     glow(280-i*21,0,92,i%2?B:A,.7)
    },ang)
   }
   glow(x,y,r*.6,A,.72);return
 }
 glow(x,y,r,A,.22);object(x,y,r/350,boxes,.46+.14*sin(a)+z*.53,-.76+.23*sin(a)+z*1.9)
}
