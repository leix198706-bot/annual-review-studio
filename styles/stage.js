// 1920 x 1080. Projection, image framing, and characteristics of each report.
const [code,name,area,coverTitle,role,paper,pen,accent,secondary,muted,modelKind]=theme
const dark=[1,4,6].includes(id),serif=[5,7,9].includes(id),white='#ffffff'
const isModel=i=>i===(id===10?1:2)&&[1,8,10].includes(id),isRing=i=>pages[i]?.kind==='ring'
const sum=a=>a.reduce((u,v)=>u+v,0),fmt=x=>x.toLocaleString('en-US',{maximumFractionDigits:2})
const gate=(x,a=0,b=1)=>smooth(fit((x-a)/(b-a)))
const rise=(x,a=0,b=1)=>eout(fit((x-a)/(b-a)))
const two=x=>String(x).padStart(2,'0')
const time=pages.map(s=>s.title)
const notes=pages.map((s,i)=>i?[s.sub,s.v?s.l.map((l,k)=>l+' '+fmt(s.v[k])+s.unit).join('，')+'。':'',s.rows?s.rows.map(a=>a.join('，').replace(/。(?=，)/g,'')).join('。')+'。':'',s.note].filter(Boolean).join('').replace(/。+/g,'。'):role+'　／　'+s.title+'。'+intro)
let scene=0,p=1,wave=0,modelView=null,overlays=[],capture=false
const colours=({1:['#69cfff','#faab60','#8196ce','#7c828e'],2:['#694df0','#21a796','#f99d57'],4:['#ff4335','#ffaf42','#f7f2ef'],5:['#efb669','#75c7b9','#bad1e5'],6:['#ffbd58','#49dfed','#4578ce'],7:['#953920','#568765','#d9ac64'],8:['#b5622a','#dca76c','#439591','#575864'],9:['#af2228','#dcad65'],10:['#fc843e','#268ecd','#25b999']})[id]
const original=id===5?'w0':'art'+id
function textLine(v,x,y,size,col=pen,a='center',wt=600,cap=1720,space=0,family=''){
 const t=String(v),letters=/[\u3400-\u9fff]/.test(t),font=family||(letters&&serif&&size>47?'"Songti SC","STSong","SimSun",serif':id===6&&!letters?'"SFMono-Regular","Menlo","Courier New",monospace':id===10?'"Arial Rounded MT Bold","PingFang SC","Microsoft YaHei",sans-serif':'"Helvetica Neue","PingFang SC","Microsoft YaHei",Arial,sans-serif')
 c.letterSpacing=space+'px';c.font=wt+' '+size+'px '+font
 const mw=c.measureText(t).width
 if(mw>cap)c.font=wt+' '+size*cap/mw+'px '+font
 c.textBaseline='middle';c.textAlign=a;c.fillStyle=col;c.fillText(t,x,y);c.letterSpacing='0px'
}
function T(...args){if(fgGain>=.999)textLine(...args);else opacity(fgGain,()=>textLine(...args))}
function bigNumber(v,x,y,size,col,cap=720,align='center'){
 T(v,x,y,size,col,align,id===4||id===10?900:680,cap,-size*.033)
}
function arrival(k,fn,up=48,until=.74){let u=rise(p,k,until);opacity(u,()=>{c.translate(0,(1-u)*up);fn(u)})}
function box(x,y,w,h,r,fill,edge,lw=1){
 c.beginPath();c.roundRect(x,y,w,h,min(r,w/2,h/2))
 if(fill){c.fillStyle=fill;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}
}
function shade(x=0,y=0,r=0,col='#08193833'){c.shadowOffsetX=x;c.shadowOffsetY=y;c.shadowColor=col;c.shadowBlur=r}
function ellipse(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fillStyle=color;c.fill()}
function frame(x,y,w,h,fn,r=0){layer(()=>{c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn()})}
function art(k,x=0,y=0,w=1920,h=1080,f=.5,g=.5,z=1){
 const img=imagesMap[k],s=max(w/img.width,h/img.height)*z,sw=w/s,sh=h/s
 c.drawImage(img,(img.width-sw)*f,(img.height-sh)*g,sw,sh,x,y,w,h)
}
function haze(col,alpha=.9,right=false){const a=right?1920:0,b=right?460:1460;opacity(alpha,()=>bg(0,0,1920,1080,lin(a,0,b,0,col,col+'ba',col+'00')))}
function glow(x,y,r,col,alpha=.7){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
 opacity(alpha,()=>bg(x-r,y-r,r*2,r*2,g))
}
function loop(f){
 if(capture){const mat=c.getTransform(),a=c.globalAlpha;overlays.push(t=>layer(()=>{c.setTransform(mat.a,mat.b,mat.c,mat.d,mat.e,mat.f);c.globalAlpha=a;f(t)}))}
 else f(wave)
}
function trail(points,col,t,rad=8,thin=false){
 const tail=fit(t)*.99,seg=path(points,tail),q=seg.at(-1)
 if(seg.length>1)line(seg.slice(-max(2,round(points.length*.15))),col,thin?2:4)
 if(dark||id===5)flare(q[0],q[1],rad*6,col,.92)
 else{disk(q[0],q[1],rad*1.9,col+'28');disk(q[0],q[1],rad,col);disk(q[0],q[1],rad*.45,white)}
}
function quad(a,b,d,n=96){return seq(n,t=>a.map((q,k)=>q*(1-t)**2+2*b[k]*t*(1-t)+d[k]*t*t))}
function blueprint(col='#755c3a',spacing=64){
 for(let i=0;i<1920;i+=spacing){const tone=col+(i%(spacing*5)?'0d':'17');bg(i,0,1,1080,tone);bg(0,i,1920,1,tone)}
}
function hills(y,amp,col,n=6){
 for(let j=0;j<n;j++){
 const z=seq(122,t=>[1920*t,y+j*23+amp*(.54*sin(t*9+j*.51)+.25*cos(t*15-j*.38)+.075*sin(t*77+j)+.14*cos(t*26+j))])
 line(z,col,1.3)}
}
function fabric(y,amp,col,speed=0){
 const edge=(t,h)=>[1920*t,y+sin(t*TAU+speed)*amp+h*(.6+.46*sin(t*TAU+1.1+speed))]
 for(let j=0;j<3;j++){let z=seq(85,t=>edge(t,j*24)),b=seq(85,t=>edge(t,j*24+45))
 poly(z.concat(b.reverse()),lin(0,0,1920,0,col,'#c71920','#ff6a4e',col,'#db1723'))
 line(z,j===0?'#ffdfa2':'#ff806562',j===0?3:1)}
}
function backdrop(k){
 bg(0,0,1920,1080,paper)
 switch(id){
 case 1:
 bg(0,0,1920,1080,lin(0,0,1470,1080,'#05070c','#141d29','#020409'))
 glow(870,575,810,'#174984',.32)
 for(let j=0;j<24;j++)line(seq(94,t=>[t*1920,870+sin(t*8+j*.05+k)*cos(t*5+j*.05)*135+j*6]),'#86c4ff13',1)
 break
 case 2:
 bg(0,0,1920,1080,lin(0,0,1350,1050,'#e0dafa','#fcfcff','#e3e6ff'))
 glow(1420,220,680,'#f4c3fd',.35);glow(146,886,720,'#b2e6ff',.6)
 for(let j=1;j<15;j++)arc(1760,1070,370+j*26,0,TAU,'#ffffff64',2)
 break
 case 4:
 art('s4',0,0,1920,1080,.78,.63,1.09);bg(0,0,1920,1080,'#050405df')
 for(let j=0;j<5;j++)line([[1265+j*57,1080],[1945+j*57,0]],'#ef3d3021',24)
 break
 case 5:
 art(['w0','w3','w4','w0','w2','w1','w5','w0'][k],0,0,1920,1080)
 bg(0,0,1920,1080,'#082024c6');break
 case 6:
 bg(0,0,1920,1080,lin(0,0,1470,1080,'#05101e','#103049','#031222'))
 blueprint('#92cbe3',70)
 for(let i=0;i<170;i++){let [x,y,r]=motes[i];disk(x,y,r*1.5,'#79cef67a')}
 hills(885,148,'#5ccedf27',10)
 break
 case 7:
 bg(0,0,1920,1080,lin(30,0,1880,1080,'#fbefd1','#fffbec','#eee1c2'))
 hills(921,90,'#5459341e',10);break
 case 8:
 bg(0,0,1920,1080,lin(0,0,1610,1000,'#f5ead9','#fdfbf6','#efe8db'))
 blueprint();for(const x of [60,1860])for(const y of [55,1025]){bg(x-11,y,22,1,'#94765d');bg(x,y-11,1,22,'#94765d')}
 break
 case 9:
 bg(0,0,1920,1080,lin(0,0,0,1080,'#fffaf0','#fffefd','#f9f1e4'))
 bg(0,0,1920,9,'#921820')
 hills(980,60,'#bd8a3236');fabric(1056,24,'#85020b',k*.38);break
 case 10:
 bg(0,0,1920,1080,lin(0,0,0,850,'#abdeff','#f4f6e5','#ffefbe'))
 for(let x of [90,1660,1810]){let y=x===1660?180:311
 for(let j=0;j<3;j++)disk(x+j*55,y-j%2*18,45+j%2*27,'#ffffff92')}
 ellipse(940,1170,1300,266,'#efce864a')
 }
}
function footer(i){
 if(fgGain<.85)return
 let painted=(id===5&&![2,6].includes(i))||dark||([1,7].includes(i)&&[7,8].includes(id))||(id===7&&i===4),cl=painted?'#ffffff':'#2b3641'
 if(!i)return
 opacity(.76,()=>{
 if(id===9){T('综合业务科　·　模拟案例',105,974,20,muted,'left',500);T(two(i+1)+'   /   08',1810,974,22,muted,'right');return}
 if(painted)bg(0,989,1920,91,lin(0,989,0,1080,'#00000000','#00000060'))
 T(area+'   /   模拟案例'+(id===6?'  ·  路线示意':''),94,1029,21,cl,'left',520)
 T(two(i+1)+'    /    08',1827,1029,23,cl,'right',550,220,1.8)})
}
function heading(s,x=960,y=131,size=68,a='center',col=null){
 const tone=col||(id===5?'#fff6e0':pen)
 arrival(.12,()=>{
 if(id===9){bg(112,y-38,9,73,accent);bg(112,y+76,1696,1.6,'#d9c39d')}
 if(id===4)layer(()=>{c.translate(x,y);c.transform(1,0,-.14,1,0,0);T(s,0,0,size,tone,a,900,1670,-1)})
 else T(s,x,y,size,tone,a,id===9?700:650,1640,serif?2:-.7)
 },35,.6)
}
function lineLabel(s,y=924,col){
 arrival(.47,()=>T(s,960,y,31,col||(id===5?'#e7dfc9':muted),'center',500,1650,1.4),19,.93)
}
function cover(){
 const u=rise(p,0,.87)
 place(960,540,1+.096*(1-u),()=>art(original,-960,-540))
 if(id===5){
 haze('#041b22',.82)
 arrival(.04,()=>{T('文旅运营年度述职',136,169,33,'#ffe7ab','left',540,750,8);bg(138,227,72,3,'#edb862')})
 arrival(.13,()=>T('水乡夜游',125,405,157,'#fffaef','left',660,820,9))
 arrival(.24,()=>T('乌镇入夜',125,601,157,'#fbd69a','left',660,820,9))
 arrival(.34,()=>T('全年接待 38.6 万人次　 /　夜间客流增长 27%',139,805,34,white,'left',500))
 }else if(id===9){
 arrival(.05,()=>{T('综合业务科　 /　年度述职',162,167,37,'#926235','left',550,950,4);bg(163,238,165,4,accent)})
 arrival(.13,()=>T('政务服务中心',150,375,120,'#651516','left',730,1130,7))
 arrival(.21,()=>T('年度工作报告',150,536,120,accent,'left',730,1130,7))
 arrival(.36,()=>T('综合窗口服务与流程优化',163,718,44,'#70412b','left',550,980,2))
 }else if(id===10){
 arrival(.05,()=>T('社区配送站　·　年度故事',128,183,36,'#725133','left',700))
 arrival(.14,()=>{T('橘子快递员',113,391,136,pen,'left',900,870,-2);T('的这一年',115,557,136,'#c8511b','left',900,810,-2)})
 arrival(.26,()=>T('8.4 万件包裹，3 个小区',128,730,49,pen,'left',700,880))
 }
 const A=([null,[1243,525],[608,850],null,[1490,829],[1316,755],[1490,507],[1402,534],[732,394],[1468,969],[1458,606]])[id]
 const [x,y]=A
 opacity(gate(p,.3,.78),()=>loop(q=>{
  if(id===1||id===2){const r=id===1?161:170
   let t=q-1.5,u=id===1?.61:1
   let points=seq(29,z=>[x+u*r*cos(t-.65+z*.65),y+r*sin(t-.65+z*.65)])
   beam(points,id===1?'#84ceff':'#a889ff',3,.79);flare(...points.at(-1),65,id===1?ice:'#d4baff')}
  if(id===4){const path=seq(100,t=>[1920*t,764+85*sin(9*t-1.93)+32*cos(6*t)]);flare(...path[min(99,floor(q/TAU*100))],73,'#ff4330',sin(q*.5)**2)}
  if(id===6){
   for(let j=0;j<2;j++){const t=(q/TAU+j*.5)%1,points=quad([1492,508],j?[1040,560]:[972,39],j?[838,799]:[414,203])
   opacity(sin(PI*t),()=>trail(points,gold,t,12))}}
  if(id===5){for(let k=0;k<19;k++)lumin(1025+38*k,771+k*57%229,21,2,'#ffc16e',.36+.32*sin(q*3+k*17))}
  if(id===7||id===10){for(let j=0;j<17;j++){const [sx,sy,r]=motes[j];opacity(.32+.27*sin(q+j),()=>disk(950+sx*.5+18*sin(q+j),sy+22*cos(q+j),r*4+1,'#ffe89a'))}}
  if(id===8){const t=.5-.5*cos(q);line([[140+t*1190,221],[140+t*1190,935]],'#d5844460',1.8);flare(140+t*1190,389+48*sin(t*5),73,'#ffc578',.77)}
  if(id===9)flare(155+1600*q/TAU,991+43*sin(q),66,'#ffda8d',sin(q*.5)**2*.7)
 }))
}
