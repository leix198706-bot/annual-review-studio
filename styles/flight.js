// Each path connects a pair of actual picture coordinates. The reel is reversible.
// [outgoing focal x/y, incoming focal x/y, travel depth, transition, camera roll]
const tracks={
1:[[1243,529,960,563,2.7,'diaphragm',-.118],[960,563,965,510,2.24,'coil',.18],[1077,520,1166,378,1.4,'frequency',-.045],[1164,371,1714,445,1.43,'signal',.057],[1710,441,961,344,1.78,'diaphragm',-.08],[957,733,257,540,1.15,'frequency',.049],[1267,547,964,527,1.48,'coil',.05]],
2:[[607,846,1036,374,1.8,'check',.086],[1042,371,964,611,1.41,'windows',-.078],[1466,597,1574,607,2.3,'check',-.041],[1574,603,1712,444,1.22,'signal',.038],[1711,443,1287,566,1.48,'halo',-.086],[1284,563,960,366,1.9,'windows',.1],[956,358,961,246,2.14,'check',-.1]],
4:[[1497,838,1468,340,1.85,'tape',-.135],[1338,542,1442,714,1.6,'lanes',.068],[1465,686,1450,569,1.1,'sprint',-.128],[1555,648,691,565,1.64,'halo',-.18],[687,561,1165,378,2.22,'tape',.16],[1176,485,1557,130,1.35,'flag',-.064],[1567,134,961,952,1.26,'lanes',.046]],
5:[[930,598,986,649,1.84,'canal',-.012],[1387,641,392,515,1.17,'silk',.035],[1523,526,1167,398,1.36,'lantern',-.04],[1162,393,1293,559,1.77,'canal',-.025],[1269,549,1210,562,1.52,'ripple',.041],[1208,559,368,534,1.55,'silk',-.032],[350,491,1217,543,1.23,'lantern',.029]],
6:[[1495,507,1713,441,2.3,'airway',-.075],[1715,442,1492,505,1.96,'radar',.11],[826,792,830,412,1.69,'airway',-.109],[1310,516,1573,379,1.41,'freight',-.062],[1587,381,960,558,1.65,'radar',.063],[960,559,899,420,2.04,'airway',.11],[1560,439,965,506,1.33,'signal',.058]],
7:[[1220,663,1444,470,2.19,'bean',-.056],[1436,470,968,520,1.51,'film',.041],[963,505,344,385,1.75,'bean',-.102],[342,383,218,779,1.36,'film',-.045],[1714,439,636,568,1.92,'lens',.093],[636,567,502,500,2.24,'bean',-.052],[470,512,960,522,1.32,'film',.029]],
8:[[737,233,1135,370,1.59,'roof',-.048],[1210,436,1165,538,1.6,'draft',.015],[1144,385,840,549,1.39,'layers',.092],[882,537,963,565,1.22,'draft',-.081],[960,566,955,671,1.71,'layers',.023],[1703,830,1541,448,1.33,'roof',.08],[1550,445,1224,379,1.19,'draft',-.017]],
9:[[1447,809,285,325,.75,'brocade',0],[1708,753,1546,389,.56,'golden',0],[1569,377,675,566,.57,'seal',0],[671,573,966,444,.82,'brocade',0],[1451,688,1203,528,.58,'golden',0],[1060,849,373,537,.52,'scroll',0],[1672,754,950,632,.48,'brocade',0]],
10:[[1456,594,634,525,1.66,'parcel',.109],[652,589,1571,371,1.8,'toys',-.12],[1557,437,960,570,1.44,'halo',.048],[961,557,965,370,1.81,'parcel',-.16],[1566,409,1718,780,1.3,'road',.085],[1702,787,355,692,1.22,'toys',.04],[328,697,956,246,1.82,'parcel',-.125]]
}[id]
const durations=tracks.map(([x,y,u,v,d,n])=>id===9?2.25:d>1.85?3.16:id===5||id===7?2.96:2.72)
function outline(points){c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);c.closePath()}
function flightShape(kind,x,y,u,edge=false){
 const r=2110*u*u+220*u,angle=TAU*u
 const circles=['diaphragm','coil','halo','ripple','radar','lens','check','seal','bean','lantern']
 if(circles.includes(kind)){
  let rr=r*(kind==='bean'?.99:1)
  if(!edge){c.beginPath();c.arc(x,y,rr,0,TAU);c.closePath();return}
  let z=id===1?'#8ed5fc':id===4?'#ff392a':id===6?cyan:id===7?'#db9b48':id===5?'#f2c774':accent
  if(kind==='coil')z='#e28841'
  if(kind==='check'||kind==='seal'||kind==='halo'||kind==='bean'){
    for(let i=0;i<3;i++)arc(x,y,rr+i*25,0,TAU,z+(i?'61':'cb'),i?4:19)
    if(id===2)arc(x,y,rr+14,.2+angle,2.3+angle,white,5)
    if(kind==='bean')for(let j=0;j<18;j++){let t=j/18*TAU+u*.97;place(x+rr*cos(t),y+rr*sin(t),.72+u,()=>{ellipse(0,0,19,35,'#713220');line([[-2,-25],[3,0],[-1,23]],'#ba8051',3)},t)}
  }else{
    for(let m=0;m<9;m++)arc(x,y,rr+4+pow(m,1.68)*3.8,0,TAU,z+(m===0?'b6':m%2?'54':'33'),m===0?8:2)
    if(kind==='lens'||kind==='diaphragm'||kind==='radar'||kind==='coil'){
     for(let j=0;j<96;j++){let a=TAU*j/96+u*.69
      line([[x+rr*cos(a),y+rr*sin(a)],[x+(rr+58)*cos(a+.022),y+(rr+58)*sin(a+.022)]],z+'82',j%6===0?4:1.6)}
    }
  }
  for(let j=0;j<2;j++){
   let theta=angle+j*PI-1.5
   arc(x,y,rr,theta-1.12,theta,'#fff9d7bf',3)
   flare(x+rr*cos(theta),y+rr*sin(theta),104,z)
  }
  return
 }
 if(['windows','layers','film','silk','scroll','flag','freight'].includes(kind)){
  const N=kind==='silk'?10:kind==='film'?4:kind==='layers'?6:kind==='scroll'?1:5
  c.beginPath()
  for(let j=0;j<N;j++){
   const a=j*1920/N,b=(j+1)*1920/N,v=gate(u,j*.32/N,.68+j*.32/N),w=b-a
   const plus=kind==='scroll'||kind==='silk'||kind==='film'
   const h=1084*v,top=plus?0:1080-h,yb=plus?h:top
   if(!edge){c.rect(a-.6,top-1,w+1.2,h+1);continue}
   if(kind==='flag'){
    for(let i=0;i<5;i++)bg(a+i*w/5,yb-78,w/5+.3,78,(i+j)%2?white:'#080808')
   }else if(kind==='film'){
    bg(a,yb-69,w,69,'#25190f');for(let k=0;k<9;k++)box(a+k*w/9+10,yb-50,28,26,3,'#f2dfb5')
   }else if(kind==='silk'){
    bg(a,yb-12,w,26,lin(a,0,b,0,'#244a68','#85c4d7','#16416c'))
    for(let k=0;k<9;k++)disk(a+12+k*w/9,yb,3,'#fff7dc')
   }else{const col=id===9?'#9a191a':accent
    bg(a,yb-6,w,14,col);bg(a,yb+10,w,3,id===9?'#deb25b':white)
    if(kind==='windows'||kind==='layers')bg(a,yb-47,w,40,lin(0,yb-50,0,yb,col+'00',col+'58'))
   }
  }
  return
 }
 let dir=['road','frequency','draft','golden','signal','airway','canal'].includes(kind)
 let ribbon=['tape','brocade','lanes','roof','road'].includes(kind)
 let points=seq(120,t=>{
  const r=sin(t*TAU+(u-.5)*3)
  if(dir)return [mix(-620,2550,u)+r*(kind==='frequency'?158:67)+(t-.5)*(kind==='airway'?-740:360),1080*t]
  return [1920*t,mix(1502,-416,u)+(id===9?52:131)*r+(kind==='sprint'?-1:1)*(t-.5)*337]
 })
 if(!edge)return outline(points.concat(dir?[[0,1081],[0,-1]]:[[1921,1081],[-1,1081]]))
 let col=id===4||id===9?'#d71e20':id===6?gold:id===5?'#f7d488':accent
 if(ribbon){
   const band=points.map(([a,b],j)=>{let width=74+42*sin(j*.058+u*6.2);return dir?[a+width,b]:[a,b+width]})
   const fill=id===9||id===4?lin(0,0,1920,0,'#940008','#f93927','#94000c','#ef3625','#a30113'):lin(0,0,1920,0,secondary,'#efd4aa',col)
   poly(points.concat([...band].reverse()),fill)
   line(points,id===9?'#ffdf89':'#ffe8c9',3)
   line(band,'#ffffff7f',2)
   if(kind==='lanes'||kind==='road')layer(()=>{c.setLineDash([21,16]);line(band,white,7)})
   if(kind==='roof')for(let j=0;j<119;j+=2)line([points[j],band[j]],'#623b1d',3)
 }else{
   for(let j=0;j<6;j++){let v=(j-2.5)*17;line(points.map(([a,b])=>dir?[a+v,b]:[a,b+v]),col+'48',1.6)}
   if(dark||id===5)beam(points,col,5)
   else line(points,col,id===9?3:6)
 }
 if(['toys','parcel'].includes(kind)){
  for(let k=0;k<12;k++){
    const [a,b]=points[floor((k+.5)*10)]
    place(a,b,1,()=>parcel(0,0,130,94,colours[k%3]),(u-.5)*3+k*.22)
  }
 }
 if(kind==='draft')for(let i=0;i<40;i++){let [a,b]=points[i*3];line([[a-27,b],[a+(i%4?18:54),b]],accent,2)}
 if(kind==='frequency')for(let j=0;j<116;j++){let [a,b]=points[j];line([[a-57*sin(j*.3),b],[a+83*sin(j*.3),b]],ice+'91',1.7)}
 if(kind==='airway'||kind==='signal'||kind==='canal')trail(points,col,u,15)
}
function fly(canvas,i,t,rotation=0,q=0){
 if(t<=0)return render(canvas,i-1,2,rotation,q)
 if(t>=1)return render(canvas,i,2)
 context(canvas)
 const [ax,ay,bx,by,depth,kind,theta]=tracks[i-1]
 const depart=gate(t,0,.596),arrive=1-gate(t,.255,.92)
 const u=gate(t,.196,.604)
 const pan=(a,d,z)=>a+max(-(d-a)*z*.78,min(a*z*.78,(d/2-a)*min(1,z*.89)))
 const x=mix(pan(ax,1920,depart*depth),pan(bx,1920,arrive*depth*.49),u),y=mix(pan(ay,1080,depart*depth),pan(by,1080,arrive*depth*.49),u)
 // An optical centre travels between the two anchors. Magnification is independent of the shutter.
 function push(a,b,amount,roll,draw){
   let z=1+amount
   layer(()=>{
    c.translate(pan(a,1920,amount),pan(b,1080,amount));c.rotate(roll);c.scale(z,z);c.translate(-a,-b);draw()
   })
 }
 bg(0,0,1920,1080,paper)
 fgGain=1-gate(t,.01,.256)
 if(u<1)push(ax,ay,depth*depart,theta*depart,()=>paint(i-1,1,q,rotation))
 fgGain=gate(t,.45,.73)
 if(u>0)layer(()=>{
  if(u<1){flightShape(kind,x,y,u);c.clip()}
  push(bx,by,arrive*depth*.49,-theta*.8*arrive,()=>paint(i,gate(t,.104,.978),0,0))
 })
 fgGain=1
 if(u>0&&u<1)opacity(gate(u,0,.072)*(1-gate(u,.78,1)),()=>flightShape(kind,x,y,u,true))
 const k=gate(t,.08,.33)*(1-gate(t,.44,.68))
 // Intermediate geometry ties the UI motion, voiced coil and dispatch beacon to the destination.
 if(id===2&&i===2&&t>.16&&t<.735){
  let converge=gate(t,.26,.683)
  opacity(gate(t,.16,.312)*(1-gate(t,.56,.735)),()=>{
   for(let j=0;j<7;j++){
    const slot=[0,0,1,1,1,2,2][j],d=cos(j*1.15),x=mix(232+242*j,457+503*slot,converge)
    const y=mix(502+165*d,616,converge)-128*sin(PI*converge)
    place(x,y,.96+.18*sin(PI*converge),()=>{
     c.transform(1,-.075*(1-converge),0,.88+.12*converge,0,0)
     for(let m=5;m>0;m--)box(-96+m*1.4,-112+m*2.4,192,224,26,'#9687de')
     box(-96,-112,192,224,26,lin(-96,-112,50,94,'#ffffff','#e4e0ff'),'#f9f8ff',4)
     disk(-45,-59,19,'#7655e5');line([[-54,-60],[-48,-53],[-36,-66]],'#ffffff',4)
     for(let m=0;m<3;m++)box(-61,-8+m*32,126-27*m,12,6,m?'#c5bae8':'#9784d3')
    },(1-converge)*d*.196)
   }
  })
 }
 if(id===1&&(i===1||i===2||i===5)&&t<.647){
  let u=gate(t,.06,.646),A=mix(i===1?1243:ax,960,u),B=mix(ay,563,u)
  opacity(sin(PI*u),()=>{
   let proj=camera(A,B,1980,mix(-.95,0,u),.1*(1-u),1990)
   for(let j=0;j<8;j++){
    let r=155+u*167+j*9
    let pts=seq(97,a=>proj(r*cos(a*TAU),r*sin(a*TAU),sin(PI*u)*j*26-65))
    let col=j%3===0?'#ffae66':'#82c5fb'
    line(pts,col+'6f',1.6);trail(pts,col,(u*1.1+j*.094)%1,5,true)
   }
  })
 }
 if(id===6&&i<=3&&t>.1&&t<.71){
  const v=gate(t,.1,.71)
  const path=quad([ax,ay],[732,74],[bx,by])
  opacity(sin(v*PI),()=>{
   let h=path[floor(v*(path.length-1))]
   for(let j=0;j<4;j++){let r=(v*312+j*71)%284
    opacity(1-r/284,()=>arc(h[0],h[1],r,0,TAU,'#ffd688',2))}
   flare(h[0],h[1],113,gold)
  })
 }
 if(k>0)opacity(k,()=>{
  let a=gate(t,.05,.72)
  if(kind==='parcel'){
   place(x,y-164*sin(PI*a),.8+.45*sin(PI*a),()=>parcel(0,0,264,191,'#f28e23'),sin(PI*2*a)*.35)
  }else if(kind==='airway'||kind==='signal'||kind==='golden'){
   const pts=quad([ax,ay],[960,143],[bx,by]);line(pts,accent+'85',1.6);trail(pts,accent,a,id===9?7:15)
  }else if(kind==='check'&&i!==7){
   const X=x,Y=y;place(X,Y,1+sin(PI*a)*.65,()=>{disk(0,0,85,'#7555ef');line([[-42,-8],[-9,27],[39,-32]],white,15)},-.12+sin(a*TAU)*.2)
  }else if(kind==='lantern'||kind==='canal'){
   for(let j=0;j<22;j++){let [sx,sy,r]=motes[j];lumin(sx,sy-220*a,r*42+7,r*42+7,'#ffc15a',.42)}
  }
 })
 c.restore()
}
