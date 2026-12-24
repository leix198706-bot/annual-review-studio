// One time coordinate per flight. The same path is sampled backwards when returning.
const flightLength=[0,2.85,3.50,3.05,3.25,3.12,3.44,3.25]
let voyage=null
const gate=(v,a,b)=>smooth(fit((v-a)/(b-a)))
const ease5=(v,a,b)=>{let t=fit((v-a)/(b-a));return t*t*t*(t*(t*6-15)+10)}
const tween=(a,b,p)=>[mix(a[0],b[0],p),mix(a[1],b[1],p)]
function sceneAt(t,words,angle,draw,skyAlpha=0){
 const settings=[clock,fgGain,spin,skyGain,clockInk,detail]
 clock=t;fgGain=fit(words);spin=angle;skyGain=skyAlpha
 layer(draw)
 ;[clock,fgGain,spin,skyGain,clockInk,detail]=settings
}
function around(point,dest,zoom,angle,draw){
 place(dest[0],dest[1],zoom,()=>{c.translate(-point[0],-point[1]);draw()},angle)
}
function tintedSky(t,a,b,p){
 clock=t;sky(...a);if(p>0)opacity(p,()=>sky(...b))
}
const skies=[null,[.15,855,590],[.11,dial.x,dial.y,1.14],[.06,823,617],[.07,610,476,1.2],[.12,640,522,1.26],[.035,544,520],[.13,812,688,1.15]]
function projectFlight(canvas,i,t,angle=0,pick=-1){
 if(t<=0)return render(canvas,i-1,dur[i-1],angle,pick)
 if(t>=flightLength[i])return render(canvas,i,dur[i])
 c=canvas.getContext('2d',{alpha:false})
 c.save();c.setTransform(canvas.width/1920,0,0,canvas.height/1080,0,0);c.lineJoin='round';c.lineCap='round'
 spin=0;detail=-1;skyGain=fgGain=clockInk=1
 const f=gate(t,.35,1.56),b=1-gate(t,0,.37)
 if(i===1){clock=dur[1];sky(...skies[1])}
 else tintedSky(mix(dur[i-1],dur[i],f),skies[i-1],skies[i],f)
 ;[null,glassRun,thirtyTwo,orbitStack,edgeToLine,throughPoint,toBezel,lastLight][i](t,angle,pick)
 fgGain=skyGain=clockInk=1
 opacity(.78,()=>{txt('模拟案例',75,1022,18,'#b6ceef','left',430,2)
 opacity(b+gate(t,1.6,2.14),()=>txt('0'+(t<1?i:i+1)+'    /    08',1846,1022,20,'#d2e5ff','right',530,1))})
 c.restore()
}
// Four marked ribs at the cold/warm boundary of the cover, in native artwork coordinates.
const ribX=[1179,1220,1260,1300,1343],ribTop=[412,386,358,326],ribBase=[749,751,753,755]
function glassRun(t){
 const move=ease5(t,.02,1.39),wide=gate(t,.6,1.29),open=ease5(t,.76,2.42)
 const scale=Math.exp(Math.log(5.78)*move)
 const shiftX=960-(1261*1920/1672-960)*move,shiftY=540-(529*1080/941-540)*move
 const map=(x,y)=>[960+(x*1920/1672-(1920-shiftX))*scale,540+(y*1080/941-(1080-shiftY))*scale]
 const origin=map(0,0)
 if(wide<1)opacity(1-wide,()=>{place(...origin,scale,()=>sceneAt(dur[0],1-gate(t,.02,.32),0,premiere))})
 // The foreground extrusions acquire actual depth as the camera clears the original facade.
 const travel={
  sweep:i=>mix(-.26,1.28,gate(t,.54+.16*i,1.95+.14*i)),
  lens:(stageCam,i,x,value)=>{
   const b=gate(t,.72+i*.035,2.14+i*.084),near=sin(PI*b),W=ribX[i+1]-ribX[i]
   return (u,m,z)=>{
    const y=m/(2+value*.421),sx=ribX[i]+W*(.5+(u-x)/224)+z/149*(2+19*near)
    const front=map(sx,mix(ribBase[i],ribTop[i],-y)+z/149*(2+20*near))
    const q=stageCam(u,m,z)
    // Perspective orbit along the row, with a gentle rise above the upper edges.
    const g=b*b*(3-2*b),v=mix(b,g,.35)
    return [mix(front[0],q[0],v)+near*(i-1.5)*68,mix(front[1],q[1],v)-near*(118+z*.12),mix(80*i+z*.96,q[2],v),1]
   }
  }
 }
 if(t>.26)opacity(gate(t,.26,1.06),()=>sceneAt(dur[1],gate(t,1.88,2.47),0,()=>quarters(travel)))
 const bright=sin(PI*gate(t,.1,1.97))
 if(bright>0){
  const head=map(1300,358+gate(t,.2,1.25)*233)
  const q=tween(head,[1544,365],open)
  flare(q[0],q[1],139+94*move,gold,bright*.9)
  for(let i=0;i<4;i++){
   const a=map(ribX[i],ribTop[i]),b=map(ribX[i],ribBase[i])
   const p=gate(t,.31+i*.066,1.21+i*.056)
   const beamPt=tween(a,b,p),tone=i===3?gold:blue
   opacity(bright*(1-gate(t,.78,1.31)),()=>{beam([a,beamPt],tone,2.1*scale);flare(...beamPt,65*scale,tone,.55)})
  }
 }
}
// 500+700+800+1200 split into 32 slices of 100. The last two wrap beyond 100%.
function thirtyTwo(t,rotation){
 const take=gate(t,0,.79),arrive=gate(t,.55,2.15),colours=['#459fff','#ffae40']
 const yaw=-.19+rotation*(1-take)
 const stage=camera(955,840,2130,yaw,-.17,2040)
 const flightCenter=stage(603,-257,0)
 const aim=tween(flightCenter,[1450,539],take)
 const z=1+.14*take
 const columnsFade=1-gate(t,.24,.93)
 if(columnsFade>0)opacity(columnsFade,()=>around(flightCenter,aim,z,0,()=>sceneAt(dur[1],1-gate(t,0,.32),rotation*(1-take),quarters)))
 const clockR=max(0,t-1.05)
 const ringP=dialCam(sin(PI*gate(clockR,1.58,2.32)))
 if(t>.78)opacity(gate(t,.78,1.58),()=>sceneAt(clockR,gate(t,1.58,2.04),0,()=>over(1)))
 const ring=(a,r)=>ringP(r*cos(a),r*sin(a),0)
 const count=[5,7,8,12],blocks=[]
 count.forEach((n,i)=>{
  for(let j=0;j<n;j++){
   const k=[0,5,12,20][i]+j,spot=29-k
   const late=k>=30
   const a=-PI/2+TAU*(late?k-30:spot)/30+.014
   const dep=.13+.017*k+.021*(n-1-j)
   const land=late?2.85+(k-30)*.27:1.25+spot*.038
   const p=gate(t,dep,land),air=sin(p*PI),fade=gate(t,.06,.43)*(1-gate(t,land-.07,land+.19))
   if(!fade)continue
   const col=late?gold:k>=20&&p<.4?'#ffb962':colours[0]
   const srcX=402*(i-1.5),height=42.1+2/n,rad=late?581:521
   const at=(x,y)=>{
    let w=stage(srcX+109*x,-(j+.5-y*.445)*height,74.5)
    const from=[aim[0]+(w[0]-flightCenter[0])*z,aim[1]+(w[1]-flightCenter[1])*z]
    let target=ring(a+.091*(x+1),rad-y*(late?8:25))
    const dx=from[0]-960,dy=from[1]-dial.y
    const mid=a-.28,depth=1+air*.072
    const X=mix(dx,target[0]-960,p)+air*cos(mid)*(167+47*cos(k*.37))
    const Y=mix(dy,target[1]-dial.y,p)+air*sin(mid)*(89+38*cos(k*.29))-air*19
    return [960+X*depth+air*y*20,dial.y+Y*depth+air*x*29]
   }
   const pts=[at(-1,-1),at(1,-1),at(1,1),at(-1,1)]
   blocks.push({k,p,pts,col,fade,air,mid:at(0,0)})
  }
 })
 blocks.sort((a,b)=>a.air-b.air)
 for(const {k,p,pts,col,fade,air,mid} of blocks)opacity(fade,()=>{
  const [a,b,d,e]=pts,under=pts.map(([x,y])=>[x+air*4,y+air*12+3])
  poly([e,d,under[2],under[3]],col+'86',col+'9e')
  poly(pts,lin(...a,...d,col+'fc','#0a2268cc',col+'da'),col,1.7)
  line([a,b,d],'#d9f3ffdf',1.1)
  if(k%4===0||k>=30)flare(...mid,35+air*28,col,air*.8)
 })
}
// The gauge tilts into an orbit. Each path settles around the corresponding glass layer.
function orbitStack(t,rotation){
 const u=ease5(t,.02,1.52),z=1+.21*sin(u*PI),lead=gate(t,.22,1.1)
 const w=gate(t,.26,1.48)
 if(w<1)opacity(1-w,()=>layer(()=>{
  c.translate(dial.x,mix(dial.y,564,u));c.rotate(-.26*sin(PI*u));c.scale(z,z*(1-.84*u));c.translate(-dial.x,-dial.y)
  sceneAt(dur[2],1-gate(t,0,.34),rotation*(1-u),over)
 }))
 const inT=max(0,t-.64)*1.12
 const v=gate(t,.5,1.32)
 if(v)opacity(v,()=>sceneAt(inT,gate(t,1.57,2.25),0,()=>income(0,true)))
 const top=dialCam()
 for(let j=0;j<3;j++){
  const f=gate(t,.28+j*.07,1.94+j*.092)
  const center=[329,563,749][j],col=['#469eff','#54edff',gold][j]
  let at=a=>{
   const m=top((523+j*41)*cos(a),(523+j*41)*sin(a),0)
   return tween(m,[960+(376+150*sin(f*PI))*cos(a+f*.58),center+74*sin(a+f*.58)],f)
  }
  const phase=TAU*(.69+j/3+.78*f),g=lead*(1-gate(t,1.43+j*.14,2.16+j*.12))
  opacity(g,()=>{
    for(let a=1;a<=6;a++)line(seq(55,k=>at(phase-k*TAU*a/6)),col+'3f',1.4)
    beam(seq(52,k=>at(phase-k*2.4)),col,2.9);flare(...at(phase),97,col)
  })
 }
}


// Change elevation until the top, middle and bottom slabs resolve into the same horizon.
function edgeToLine(t,rotation){
 const tilt=ease5(t,.02,1.36),fade=1-gate(t,1.22,1.61),k=gate(t,.81,1.79)
 const theta=mix(0,.275,k)
 if(fade>0)opacity(fade,()=>around([960,546],[960,546],1+.22*tilt,theta,()=>{
 sceneAt(dur[3],1-gate(t,.02,.34),rotation*(1-tilt),()=>income(tilt))}))
 const beamAlpha=gate(t,.72,1.23)*(1-gate(t,1.72,2.81))
 const temp=min(dur[4],max(0,t-1.21)*1.49)
 const {xy}=cycleModel(),y=x=>xy((x-167)/1585)[1]
 if(beamAlpha>0){
 const b=lin(80,0,1810,0,'#4ea2ff','#75e7ff','#447eff','#ffa544')
 opacity(beamAlpha,()=>{
 for(let j=-24;j<=24;j++){
  const pts=seq(61,u=>{
   const x=1920*u,dx=x-960
   const ripple=sin(u*8+t*3+j*.07)*35*k
   const lock=gate(t,1.01+u*.41,1.35+u*.56)
   return [x,mix(546+dx*Math.tan(theta)+j*(.63+1.12*sin(k*PI)*sin(3*u))+ripple,y(x)+j*.37,lock)]
  })
  opacity(j===0?1:.25,()=>line(pts,b,j===0?5:1.25))
 }
 let turn=gate(t,.98,1.35),head=mix(1609,167,gate(t,.82,1.38))
 flare(head,mix((head-960)*Math.tan(theta)+546,y(head),turn),132,blue,.9*(1-gate(t,1.27,1.48)))
 })
 }
 if(temp>0)opacity(gate(t,1.29,1.58),()=>sceneAt(temp,gate(t,1.49,1.92),0,()=>cycle(1)))
}
const gateX=[231,732,1220,1680],gateR=[251,167,109,77]
// Drive into the December data point. The mark and the first portal share a centre.
function throughPoint(t){
 const push=ease5(t,0,1.33),fan=ease5(t,.92,2.24)
 const spot=tween([1752,769],[970,550],push),z=1+push*push*6.8
 const firstCenter=mix(spot[0],231,fan),midY=spot[1]
 const r=mix(12+push*push*334,251,fan),ratio=mix(1,.315,fan)
 const pathFade=1-gate(t,.44,1.15)
 if(pathFade>0)opacity(pathFade,()=>around([1752,769],spot,z,-.27*push,()=>{
  sceneAt(dur[4],1-gate(t,.01,.31),0,()=>cycle(1))}))
 const handoff=gate(t,.61,1.25)
 const state={x:gateX.map((val,i)=>mix(spot[0]+i*11,val,fan)),r:gateR.map((v,i)=>i===0?r:mix(r*(1-.218*i),v,fan)),center:midY,aspect:ratio}
 const temp=max(0,(t-.78)*1.15)
 if(handoff)opacity(handoff,()=>sceneAt(temp,gate(t,1.66,2.25),0,()=>flow(state)))
 if(t>0&&t<2.15)opacity(gate(t,.04,.51)*(1-gate(t,1.23,2.15)),()=>{
 for(let j=0;j<9;j++){
 const a=1+j*.035*push
 const ring=seq(99,u=>[firstCenter+ratio*a*r*cos(TAU*u),midY+a*r*sin(TAU*u)])
 if(j===0)beam(ring,gold,4);else line(ring,j%2?'#ffb447aa':'#6198ff88',1.35)
 }
 const phase=-PI*.5-.91*(1-push)
 flare(firstCenter+ratio*r*cos(phase),midY+r*sin(phase),123+sin(PI*push)*83,gold)
 })
}
// Camera travels parallel to the sales pipeline before it yaws to face the last gate.
function toBezel(t){
 const u=ease5(t,0,1.48),d=gate(t,.33,1.43)
 const x=mix(1680,508,u),y=mix(550,535,u),r=mix(77,379,d)
 const w=mix(.315,1,d),swell=1+3.1*u
 const portals={x:gateX.map((v,i)=>x+(v-1680)*swell),r:gateR.map((v,i)=>i===3?r:v*(1+u*2)),center:y,aspect:w}
 const f=1-gate(t,.86,1.62)
 if(f>0)opacity(f,()=>sceneAt(dur[5],1-gate(t,.02,.35),0,()=>flow(portals)))
 const temp=max(0,(t-.96)*1.18)
 if(t>.72)opacity(gate(t,.72,1.54),()=>layer(()=>{
   c.translate(x,y);c.scale(w*r/379,r/379);c.translate(-508,-535)
   sceneAt(temp,gate(t,1.25,1.87),0,()=>{clockInk=0;renewal()})
 }))
 if(t<2.09)opacity(gate(t,.1,.63)*(1-gate(t,1.44,2.09)),()=>{
   beam(seq(115,u=>[x+w*r*cos(TAU*u),y+r*sin(TAU*u)]),gold,4)
   for(let i=0;i<60;i++){
    let a=i*TAU/60-PI*.5-(1-d)*.86
    line([[x+(r-18*d)*w*cos(a),y+(r-18*d)*sin(a)],[x+r*w*cos(a),y+r*sin(a)]],ice,1.65)
   }
   flare(x,y-r,100+125*sin(u*PI),gold,.97)
 })
}
// Rotate the selected deadline to six o'clock and follow the glint into next year's horizon.
function lastLight(t,rotation,pick){
 const sel=pick<0?2:pick
 const value=60-min(1,sel)*30-max(0,sel-1)*23
 const startA=-PI/2+TAU*(1-value/60)
 const rotate=gate(t,.01,1.35),pull=ease5(t,.12,1.68)
 const theta=mix(startA,PI/2,rotate),mag=1+8.7*pull**2
 const contact=[mix(508+379*cos(startA),960,rotate),mix(535+379*sin(startA),714,rotate)]
 const cx=contact[0]-379*mag*cos(theta),cy=contact[1]-379*mag*sin(theta)
 const exit=1-gate(t,.8,1.66)
 if(exit)opacity(exit,()=>around([508,535],[cx,cy],mag,theta-startA,()=>{
  sceneAt(dur[6],1-gate(t,0,.32),0,()=>{detail=sel;renewal()})
 }))
 const temp=max(0,t-.57)*1.065
 if(temp>0)opacity(gate(t,.61,1.63),()=>sceneAt(temp,gate(t,1.38,1.95),0,newGoal))
 const pulse=gate(t,.02,.6)*(1-gate(t,1.34,2.39))
 if(pulse>0)opacity(pulse,()=>{
  const a=contact[0],b=contact[1],len=(70+rotate*1000)
  place(a,b,1,()=>{
   const beamTone=lin(-len,0,len,0,'#469cff00','#6bbaff','#fff5d9','#ffa84d','#f3922200')
   line([[-len,0],[len,0]],beamTone,3)
   flare(0,0,132+sin(PI*pull)*156,gold,.97)
  },(theta-PI/2)*(1-rotate))
 })
}

