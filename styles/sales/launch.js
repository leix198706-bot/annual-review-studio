function premiere(){
 const z=1+.108*(1-E(0,3.25))
 place(1130,635,z,()=>{c.drawImage(coverArt,-1130,-635,1920,1080)})
 bg(0,0,1920,1080,lin(0,0,1370,750,'#0106137d','#01051312','#00000000'))
 const u=S(.3,2.65),X=220+1640*u,Y=790-170*u-520*pow(u,5)
 flare(X,Y,139, gold, sin(u*PI)*.82);lumin(1600,455,410,690,'#ff650e',.11*sin(u*PI))
 fadeIn(.1,()=>{c.globalAlpha*=fgGain;line([[114,185],[182,185]],gold,3);txt('华东区域     /     年度销售复盘',207,186,27,ice,'left',500,3)})
 title('全年销售额',108,313,78,'left',.27)
 const t=E(.42,2.02)
 opacity(t,()=>{place(107,496,.89+.11*t,()=>{
 big(num(3200*t),0,0,253,true,'left',670)
 let w=c.measureText('3,200').width
 txt('万元',w+21,50,52,ink,'left',550)})})
 fadeIn(1.26,()=>txt('第四季度首次突破千万',116,664,33,ink,'left',480))
}
function quarters(travel=null){
 const intro=travel?1:S(0,1.75),angle=-.19+spin-.69*(1-intro),h= -(.17+.22*(1-intro)),stageCam=camera(955,840,2130-420*(1-intro),angle,h,2040)
 sky(.15,855,590)
 floorLines(735,(1-intro)*530)
 lumin(940,850,920,108,'#1469ff',.35)
 const values=[500,700,800,1200]
 const items=values.map((v,i)=>{
 const x=(i-1.5)*402
 const t=travel?1:E(.08+i*.26,1.22+i*.35)
 const P=travel?travel.lens(stageCam,i,x,v):stageCam
 return {x,v,i,t,P,pos:P(x,0,0),col:i===3?'#ff9d32':'#3384ff'}
 }).sort((a,b)=>a.pos[2]-b.pos[2])
 for(const o of items){
 const {x,v,i,t,P,pos,col}=o
 let H=2+v*.421*t
 if(t<.01)continue
 const [X,Y]=pos
 lumin(X,Y,250,56,col,.62);lumin(X,Y-H*.54,248,H*.92,col,.17+t*.08)
 const bars=prism(P,x,0,0,221,H,149,col,travel?travel.sweep(i):-.4+1.68*S(.35+i*.3,1.95+i*.28),i===3)
 const bottom=bars.base.reduce((a,b)=>a[1]>b[1]?a:b)
 layer(()=>{
 c.translate(X,Y);c.scale(1,-.56);c.translate(-X,-Y)
 opacity(.18,()=>{const w=165;bg(X-w*.5,Y-304,w,304,lin(0,Y-304,0,Y,col+'00',col+'82'));for(const p of bars.top)line([[p[0],Y],[p[0],Y-H*.43]],col+'bb',4)})
 })
 const pt=P(x,-H,0)
 fadeIn(.5+.3*i,()=>{txt(num(v*t),pt[0],min(...bars.top.map(p=>p[1]))-51,i===3?76:60,i===3?'#ffcd81':ink,'center',630,-2)})
 fadeIn(.24+.24*i,()=>txt(['一季度','二季度','三季度','四季度'][i],X,bottom[1]+57,28,i===3?'#ffd494':ice,'center',560,2.7))
 }
 const knot=items.find(p=>p.i===3)
 flare(knot.pos[0],knot.pos[1],195,gold,.76*sin(PI*S(1.55,2.64)))
 kicker('季度销售额     /     万元',960,83)
 title('第四季度，首次突破千万',960,167,73)
 fadeIn(1.32,()=>txt('环比增长 50%      ·      占全年销售额 37.5%',960,249,30,ice,'center',510))
}
// The reveal and both neighbouring transitions share one projection.
// On the resting front view the scale is identical on the two axes.
const dial={x:960,y:470,scale:.683,r:583,period:6,origin:-PI/2+TAU*.066667}
let orbitPhase=0,emitOrbit=true
function dialCam(pulse=0,flight=0){
 return camera(dial.x,dial.y,2020-880*flight+72*pulse,-.30*flight,-1.05*flight,2020*dial.scale)
}
function beacon(phase=0,turn=0,alpha=1){
 const a=dial.origin+turn+phase,r=dial.r*dial.scale
 const point=(az,dr=0)=>[dial.x+(r+dr)*cos(az),dial.y+(r+dr)*sin(az)]
 const head=point(a)
 opacity(alpha,()=>{
   c.save();c.globalCompositeOperation='lighter'
   for(let i=0;i<52;i++){
    const t=i/52,v=1-t,az=a-.73*t
    const tail=[point(az),point(az-.016)]
    opacity(v*v*.25,()=>line(tail,'#ff8e28',3+v*15))
    opacity(v*v*.94,()=>line(tail,'#ffb64d',1.4+v*5.7))
    opacity(v**4,()=>line(tail,'#fff8cb',.7+v*2.6))
   }
   c.restore()
   lumin(...head,64,64,'#ff8c21',.6)
   flare(...head,83,gold,.96)
   disk(...head,7.7,'#fff8cc');disk(...head,5.1,'#ffffff')
 })
}
function over(focus=0){
 const inF=focus?1:E(0,1.93),boom=S(1.63,2.38),peak=sin(PI*S(1.58,2.32))
 const frac=S(.16,1.32)+.066667*boom
 const bx=dial.x,by=dial.y
 sky(.11,bx,by,1.14)
 const P=dialCam(peak,1-inF)
 function locus(a,r,depth=0){return P(r*cos(a+spin),r*sin(a+spin),depth)}
 function kurve(a,b,r,z=0,n=155){return seq(n,u=>locus(mix(a,b,u),r,z))}
 const a0=-PI/2
 const f=E(.02,1.6)
 lumin(bx,by,1000,550,'#005ad6',.37)
 for(let n=0;n<17;n++){
  let r=478+n*8,a=a0+n*.17+inF*.62
  line(kurve(a,a+(TAU-.05)*f,r,(n-4)*3),n%5===0?'#3978fb93':'#2f68fa39',n%5===0?2.1:1)
 }
 for(let j=0;j<120;j++){let a=a0+j*TAU/120
 let pp=locus(a,610),s=locus(a,610+(j%5?9:23)+peak*58)
 if(j/120<=frac)line([pp,s],j%5?'#73bfff8a':'#effaffbd',j%5?1.7:3)}
 const mainRing=kurve(a0,a0+TAU*min(frac,1),564,0,250)
 beam(mainRing,'#2796ff',7)
 let end=mainRing[mainRing.length-1];flare(end[0],end[1],87,blue,.77*(1-boom))
 for(let i=0;i<30;i++){let a=a0+i/30*TAU+.012,b=min(a0+(i+1)/30*TAU-.012,a0+TAU*frac);if(b<=a)continue
 let inner=kurve(a,b,495,0,15),outer=kurve(a,b,548,0,15)
 poly([...inner,...outer.reverse()],lin(...inner[0].slice(0,2),...inner.at(-1).slice(0,2),'#469fff85','#206aff0e','#4eb7ffbf'),'#95d4ff70',1.5)
 }
 let tail=a0+TAU*.066667*boom
 if(boom>0){
 const goldLine=kurve(a0,tail,dial.r,0,50)
 // Feather the fixed surplus mark without clipping its glow at the top edge.
 for(let k=10;k>0;k--)opacity(.058*(1-k/11),()=>line(goldLine,gold,15+k*8))
 line(goldLine,gold,14);line(goldLine,'#fff4ce',4.6)
 const tip=goldLine.at(-1);flare(tip[0],tip[1],130+peak*110,gold,.95*(1-S(2.13,2.38)))
 for(let j=0;j<70;j++){
 let a=a0+boom*.28+.39*sin(j*33),r=577+boom*(210+195*sin(32*j))
 line([locus(a,r),locus(a,r+peak*55)],'#ffae5f'+(peak>.1?'8d':'17'),1.5)}
 }
 for(let j=0;j<116;j++){
 const a=j*2.4,r=620+490*(.5+.5*sin(43*j)),k=1-inF+peak*.46
 opacity(k*.6,()=>line([locus(a,r),locus(a,r+552*k)],j%7?blue:gold,j%4?1:2))}
 if(emitOrbit&&boom>0)beacon(orbitPhase,spin,S(2.13,2.38))
 lumin(960,470,465,245,'#196cff',.16+.25*peak)
 fadeIn(.55,()=>txt('全年目标达成率',960,317,34,ice,'center',500,6))
 const v=(frac*100).toFixed(1)
 opacity(E(.21,.87),()=>place(960,468,1+peak*.038,()=>{
 big(v,-36,0,179,boom>.44,'center',660)
 txt('%',c.measureText(v).width/2-20,33,61,boom>.44?gold:ink,'left',560)}))
 fadeIn(1.72,()=>txt('超额完成 200 万元',960,624,38,'#ffcc81','center',570,1))
 fadeIn(1.83,()=>{
 txt('年初目标    3,000 万元',904,962,30,soft,'right')
 txt('全年销售额    3,200 万元',1016,962,30,ink,'left')
 opacity(fgGain,()=>line([[960,942],[960,982]],'#aaccff80',1.4))})
}
function income(sweep=0,orbit=false){
 const focus=E(0,1.37),ang=.62+1.04*(1-focus)+spin
 const P=camera(960,546,2360-510*(1-focus)-1310*sweep,ang-.54*sweep,-.195-.34*(1-focus)+.195*sweep,2070)
 sky(.06,823,617)
 lumin(925,877,508,85,'#116bff',.54)
 const plates=[
 {y:310,h:115,col:'#ff9f40',a:'新增签约',b:'1,280',pct:'40%',ix:0},
 {y:60,h:43,col:'#46d9ed',a:'存量增购',b:'480',pct:'15%',ix:1},
 {y:-94,h:129,col:'#438bff',a:'存量续约',b:'1,440',pct:'45%',ix:2}]
 const focusTop=S(.29,1.79)
 for(const d of plates){
 const {h,col,ix}=d
 const y=d.y+(1-focusTop)*(1-ix)*-140
 const t=E(.18*ix,1.3+.2*ix)
 const z=(1-t)*(orbit?95:520)
 const ring=prism(P,0,8+(y-8)*(1-sweep*.98),z,606+135*sweep,h*(1-.985*sweep),424,col,1.08*S(.3+ix*.26,1.63+ix*.3)+.07,true)
 const edge=ring.top.reduce((a,b)=>ix===1?(a[0]>b[0]?a:b):(a[0]<b[0]?a:b))
 const endX=ix===1?1460:438
 const yy=ix===2?381:ix===1?537:786
 const right=ix===1
 const end=[endX,yy]
 fadeIn(.94+(2-ix)*.22,()=>{if(fgGain<.98)c.globalAlpha*=fgGain;
 const join=[right?1371:537,yy],start=[edge[0],edge[1]+h*.42]
 line(path([start,join,end],E(.86+(2-ix)*.2,1.52+(2-ix)*.2)),col+'cb',1.75)
 disk(...start,5,ink);lumin(...start,25,25,col,.87)
 const X=right?1485:414,al=right?'left':'right'
 txt(d.a+'   '+d.pct,X,yy-34,32,col,al,560)
 txt(d.b+' 万元',X,yy+32,47,ink,al,610,-1)},.56,9)
 }
 kicker('销售额构成     /     按年初签约状态划分',960,79)
 title('老客户贡献了六成销售额',960,165,70)
 fadeIn(1.86,()=>txt('续约与增购合计 1,920 万元',960,979,34,ice,'center',520))
}

