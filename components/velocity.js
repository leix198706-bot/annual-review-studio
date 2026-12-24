function breach({scene,cam,render,put,screen}){
 const core=prismObject(scene,281,760,237,'#20dbce',12)
 const gates=list(3,i=>{let a=rim3(scene,-345,219,0,251+i*35,3,plain(i?gold:ink));a.rotation.x=-PI/2;return a})
 return(s,t)=>{
   back(t,'#002128','#030a0c','#145848')
   let k=1-ease(s,.2,3.66),p=g(s,.21,4.11)*3000+(amount-3000)*g(s,4.16,5.22),h=p*.202
   home(cam,-.85*k,.2+.15*k,5000-k*3030,1+.43*k,-353*k,0,0,.13*k)
   core.scale.y=max(.001,h/760);core.position.set(-345,-387+h/2,0);core.userData.mat.uniforms.age.value=t
   gridFloor(screen,-387,'#64ffe52c');render();put()
   let pos=screen(null,-345,219,0),v=screen(null,-345,-387+h,0)
   lumin(...pos,432,130,'#ffa742',sin(g(s,3.96,5.59)*PI));flare(...v,118,mint)
   titleIn(g(s,3,4.07),()=>{
     txt('目标 3,000 万元',pos[0],pos[1]-167,42,'#fcd49e')
     txt('年度销售目标达成率',1170,320,41,ice,'left')
     txt((p/30).toFixed(1)+'%',1155,481,143,mint,'left',670,-4)
     titleIn(g(s,4.94,5.75),()=>{txt('实际完成  '+num(amount)+' 万元',1171,667,43,ink,'left',550);txt('超额  '+(amount-3000)+' 万元',1171,766,43,'#ffcf7e','left',550)})
   })
 }
}
function dial({scene,cam,render,put}){
 const body=group(scene,0,-64),m=chrome('#78b1dd')
 for(let i=0;i<5;i++)rim3(body,0,0,-i*13,423+i*11,6,m)
 const plate=ringshape(body,148,416,-2.3,2.3,25,plain('#0d1725'))
 return (s,t)=>{
   let k=1-ease(s,.05,3.56),p=g(s,.98,4.26)*100+g(s,4.29,5.73)*(score-100)
   back(t,'#07131f','#030408','#15366a')
   m.uniforms.age.value=t
   body.rotation.x=k*1.57
   home(cam,k,.1*k,8110-k*4802,1+.7*k,0,0,0,.53*k);render();put()
   opacity(g(s,1.86,3.81),()=>{
     const needle=-2.25+p/120*4.5,pt=(radius,a)=>roundPoint(960,604,radius,a)
     arc(960,604,385,-2.25-PI/2,needle-PI/2,lin(500,130,1350,130,sky,mint,fire),14)
     for(let j=0;j<=120;j++){
       let a=-2.25+j/120*4.5,col=j>=100?'#ff9f6e':ice
       line([pt(366,a),pt(j%10?357:328,a)],col,j%10?2:5)
       if(j%20===0)txt(j,...pt(286,a),31,col)
     }
     poly([pt(326,needle),pt(18,needle+PI/2),pt(51,needle+PI),pt(18,needle-PI/2)],fire)
     disk(960,604,38,'#43587c');disk(960,604,18,'#ffdfbb');flare(...pt(350,needle),73,'#ff7848')
     txt(p.toFixed(1)+'%',960,765,78,ink,'center',640,-1)
     txt('目标达成率',960,849,30,mint)
     for(let i=0;i<2;i++){let x=i?1670:250;txt(i?'实际完成':'年度目标',x,454,36,ice);txt(num(i?amount:3000),x,562,91,i?mint:ink,'center',660);txt('万元',x,658,32,ice)}
   })
 }
}
function twoTracks({scene,cam,render,put,screen}){
 const a=[8,after].map((n,i)=>list(n,j=>prismObject(scene,148,88,130,i?'#149fd9':'#6e5bee',10)))
 return (s,t)=>{
   paper('#d1e5f4')
   let k=1-ease(s,0,4.59)
   a.forEach((v,i)=>v.forEach((m,j)=>{
    const q=1-ease(s,.08+j*.34+.36*i,1.91+.33*j+i*.6)
    m.position.set(-513+158*j,93-269*i+530*q,-691*q);m.rotation.x=q*5
    m.userData.mat.uniforms.age.value=t+j*.184
   }))
   home(cam,1.28*k,.26+.54*k,6900-4790*k,1+.63*k,-433*k);render();put()
   note(s,'单批质检用时','每格 1 小时',navy,2.92)
   titleIn(g(s,3.7,4.98),()=>{
     for(let i=0;i<2;i++){
       let y=screen(null,0,93-i*269,0)[1]
       txt(i?'优化后':'优化前',299,y,39,navy,'right',560)
       txt((i?after:8)+' 小时',420+158*(i?after:8),y,59,i?'#005e9d':'#4937c9','left',650)
     }
     txt('同样一批任务，每批节省 '+(8-after)+' 小时',960,945,52,navy,'center',600)
   })
 }
}
function splitClock(){
 return (s,t)=>{
  const now=8*g(s,.12,5.8),fin=g(s,4.87,6.29)
  bg(0,0,960,H,'#10192d');bg(960,0,960,H,'#d6f9e5')
  ;[8,after].forEach((v,i)=>{
    const x=i?1440:480,elapsed=min(now,v),fg=i?'#0b352b':ink,col=i?'#03795f':'#ff9560'
    place(x,527-101*fin,g(s,0,.98)*(1-fin*.26),()=>{
      for(let k=0;k<80;k++){
       const a=k*TAU/80
       line([roundPoint(0,0,304,a),roundPoint(0,0,k%10?290:271,a)],fg,k%10?1.9:4)
      }
      arc(0,0,237,0,TAU,fg+'1c',13);arc(0,0,237,-PI/2,elapsed/8*TAU-PI/2,col,14)
      disk(...roundPoint(0,0,237,elapsed/8*TAU),16,col)
      txt(i?'优化后':'优化前',0,-100,44,fg)
      txt(elapsed.toFixed(1)+' h',0,4,95,col,'center',660,-2)
      txt(elapsed>=v?'已完成':'质检中',0,110,36,fg)
    })
  })
  titleIn(fin,()=>{
   box2(410,762,1100,217,110,'#101a2d','#c5ead491')
   txt('每批节省 '+(8-after)+' 小时',960,875,102,mint,'center',650,-2)
  })
 }
}
function balance({scene,cam,render,put}){
 illuminate(scene)
 const bar=group(scene,0,54),metal0=chrome('#ffad48')
 cylinder(scene,0,-140,0,9,405,metal0,38);cylinder(scene,0,-359,0,239,39,metal0)
 brick(bar,0,0,0,1228,23,54,metal0,8);marble(bar,0,0,22,39,metal0)
 const trays=[8,after].map((n,i)=>{
   const basket=group(bar,(i?1:-1)*547,0,0)
   for(let j of [-1,1])wire(basket,[[0,0,0],[j*236,-234,0]],'#dfbc8b',.88)
   cylinder(basket,0,-239,0,271,28,metal0,219)
   for(let j=0;j<n;j++)cylinder(basket,0,-211+j*20,0,112,16,i?'#3bd6bd':'#ef6640')
   return basket
 })
 return (s,t)=>{
  back(t,'#291a19','#080611','#6c2c28')
  const k=1-ease(s,0,4.8),a=.22*g(s,1.84,4.81)+k*.13*sin(t*4.22)
  bar.rotation.z=a;trays.forEach(o=>o.rotation.z=-a);metal0.uniforms.age.value=t
  home(cam,-1.12*k,.12+.3*k,6300-k*4380,1+.65*k)
  render();put();note(s,'同一批质检，节省 '+(8-after)+' 小时','每枚砝码 1 小时',ink,3.45)
  titleIn(g(s,3.14,4.67),()=>{txt('优化前   8 小时',406,413,51,'#ffb590');txt('优化后   '+after+' 小时',1506,248,51,mint)})
 }
}
function slider(){
 return(s,t)=>{
  const z=1-g(s,2,5.3),x=960+689*z*cos(t*1.91)
  for(let i=0;i<2;i++)layer(()=>{
    c.beginPath();c.rect(i?x:0,0,i?1920-x:x,H);c.clip()
    bg(0,0,W,H,i?'#18356b':'#f4e5d3')
    const fg=i?ink:navy,xx=i?1440:480
    txt(i?'优化后':'优化前',xx,230,55,fg)
    const n=i?after:8
    txt(n+' h',xx,477,298,i?mint:'#ad3d14','center',720,-12)
    for(let j=0;j<8;j++)box2(xx-326+j*83,711,69,78,9,j<n?fg:fg+'22')
    txt(i?'每批用时下降 '+(100-12.5*after)+'%':'原单批质检用时',xx,903,42,fg)
  })
  bg(x-4,0,8,H,ink);disk(x,543,58,ink);txt('‹  ›',x,539,50,navy)
 }
}
function distanceLab({scene,cam,render,put,screen}){
 illuminate(scene)
 const markers=[8,after].map((v,i)=>{
    const col=i?'#0ba87f':'#d74c36',path=group(scene,0,0,i?213:-197)
    brick(path,0,0,0,1350,24,188,'#b5c6e0',9)
    for(let j=0;j<=8;j++)brick(path,-620+155*j,14,0,4,3,172,plain(ink))
    let a=group(path)
    cylinder(a,0,98,0,12,162,col);marble(a,0,205,0,61,col)
    return {a,v}
 })
 return(s,t)=>{
    paper('#e2eef6');const k=1-ease(s,.12,4.96)
    markers.forEach(({a,v})=>a.position.x=-620+155*v*g(s,0,1.13+v*.52))
    home(cam,-1.35*k,.75+.4*k,6340-4380*k,1+.58*k,-397*k,24)
    render();put();note(s,'相同质检量，少用 '+(8-after)+' 小时','一格 1 小时',navy,3.6)
    titleIn(g(s,4.77,5.72),()=>{
     for(let i=0;i<2;i++){let y=screen(null,0,0,i?213:-197)[1]
      txt(i?'优化后':'优化前',207,y,39,navy,'right',550);txt((i?after:8)+' h',1734,y,62,i?'#057c60':'#c53624','center',670)}
    })
 }
}
