function tracePlot(){return(s,t)=>{
  back(t,'#041e25','#010c18','#015047')
  const end=1-ease(s,1.17,5.59),at=g(s,.15,5.6)
  note(s,'年末月活达到年初的 '+users[11]/10+' 倍','月活用户  /  万',ink,2.9)
  const pts=users.map((v,i)=>[152+146*i,897-v*6.24]),track=path(pts,at),head=track.at(-1)
  layer(()=>{
   c.translate(960,540);c.scale(1+end*.99,1+end*.99)
   c.translate(-mix(960,head[0],end),-mix(540,head[1],end))
   for(let i=0;i<6;i++)line([[132,897-i*124.8],[1794,897-i*124.8]],'#84c4cf35',1.7)
   poly([...track,[head[0],897],[152,897]],lin(0,265,0,897,'#1afec270','#12a6bb03'))
   beam(track,mint,5,.98);flare(...head,123,mint)
   pts.forEach(([x,y],i)=>{
     if(at*11+.002<i)return
     disk(x,y,11,mint);disk(x,y,6,'#0c2734')
     opacity(g(s,3.35,5.5),()=>{txt(users[i],x,y-50,i===11?63:41,ink,'center',620);txt((i+1)+'月',x,959,30,'#9fcbc8')})
   })
  })
}}
function silk({scene,render,cam,screen,put}){
 const ps=users.map((v,i)=>new V(-793+i*144.2,-324+v*5.8,0))
 const curve=new T.CatmullRomCurve3(ps,false,'catmullrom',.38)
 const bands=list(18,j=>{
  let points=[]
  for(let i=0;i<=222;i++){
    const f=i/222,{x,y}=curve.getPoint(f),a=sin(PI*7*f+.3),z=cos(PI*7*f+.3),off=(j-9)*8
    points.push(new V(x,y-abs(off*a),off*z))
  }
  const geo=new T.TubeGeometry(new T.CatmullRomCurve3(points),222,3.39,6,false)
  const m=paint3(new T.Color().setHSL(.57+j*.011,.91,.47+j*.015));m.transparent=true;m.opacity=.81
  return mesh(scene,geo,m)
 })
 illuminate(scene)
 return(s,t)=>{
    paper('#ecdff7')
    const k=1-ease(s,.56,5.17),p=g(s,.02,4.8)
    home(cam,1.18*k,.55*k,5220-3470*k,1+.27*k,-460*k,0,0,-.43*k)
    for(let a of bands)a.geometry.setDrawRange(0,36*floor(222*p))
    shadow(999,926,918,73,.14)
    render();put();note(s,'月活用户增长至 '+users[11]+' 万','一月至十二月',navy,2.84)
    titleIn(g(s,4.39,5.51),()=>{
      ps.forEach(({x,y},i)=>{const [a,b]=screen(null,x,y,0);disk(a,b,9,'#4733b9');txt(users[i],a,b-47,44,'#31256d','center',610);txt(i+1+'月',a,968,30,navy)})
    })
 }
}
function duet(){
 const plan=users.map((v,i)=>10+5*i)
 return(s,t)=>{
   back(t,'#17101f','#090810','#52203c')
   const p=g(s,.21,5.56),a=g(s,4.26,5.9)
   const A=users.map((v,i)=>[123+i*130,893-v*6.19]),B=plan.map((v,i)=>[123+i*130,893-v*6.19])
   for(let i=0;i<12;i++){
    line([[A[i][0],258],[A[i][0],915]],'#fff2',1)
    txt((i+1)+'月',A[i][0],963,30,'#c5b0bf')
   }
   let p1=path(A,p),p2=path(B,p)
   poly([...p1,...p2.slice().reverse()],lin(0,195,0,890,'#f54a8870','#634db005'))
   for(let [i,v] of [p1,p2].entries()){
    let col=i?'#8b9aff':'#ff9455'
    beam(v,col,5);flare(...v.at(-1),112,col,.8)
    for(let node of v)disk(...node,7,col)
    const last=v.at(-1)
    opacity(a,()=>{txt(i?'计划 65 万':'实际 '+users[11]+' 万',last[0]+60,last[1],36,col,'left',650)})
   }
   note(s,'年末月活超出计划 '+(users[11]-65)+' 万','月活用户   /   实际与计划',ink,3.2)
 }
}
function ratioRing(w){return composition(w,0)}
function splitDisc(w){return composition(w,1)}
function composition({scene,cam,render,put},split){
 illuminate(scene)
 const colors=split?['#6d4ff6','#ffa140']:[mint,'#6171ff']
 const m=closed/10*TAU,root=group(scene)
 let arcs=[0,1].map(i=>ringshape(root,split?0:236,split?270:327,i?m+.014:.009,i?TAU-.009:m-.014,split?109:74,split?paint3(colors[i]):chrome(colors[i],1.25)))
 return(s,t)=>{
  let f=1-ease(s,.29,4.21),q=1-ease(s,.21,3.3)
  split?paper('#f5decd'):back(t,'#030d21','#030712','#223276')
  root.rotation.set(split?-.56-.65*f:1.3*f,split?.8*f:.53*f,5.7*f)
  root.position.set(split?-326:0,split?-66:0,0)
  arcs.forEach((a,i)=>{
    const angle=i?m/2+PI:m/2,d=split?40+71*g(s,2.52,4.9):322*q
    a.position.set(sin(angle)*d,cos(angle)*d,split?((i?62:-62)+q*420):q*(i?420:-420))
    if(!split)a.material.uniforms.age.value=t+i
  })
  home(cam,split?1.2*f:-f,.42*f,4620-2410*f,1.04+f*.26)
  if(split)shadow(630,858,581,116,.26)
  render();put()
  if(split){
    note(s,'项目验收进展','参与项目共 10 个',navy,2.6)
    for(let i of [0,1])titleIn(g(s,3.5+i*.48,4.5+i*.48),()=>{
      const y=375+i*290
      disk(1217,y,15,colors[i]);txt(i?'实施或试运行':'已交付验收',1255,y,41,navy,'left',560)
      txt((i?10-closed:closed)+' 个',1191,y+116,93,navy,'left',660)
      txt((i?10-closed:closed)*10+'%',1750,y+119,64,i?'#ab5103':'#5421cf','right',580)
    })
  }else{
    const p=g(s,3.04,4.37)
    opacity(p,()=>{
      txt('项目验收率',960,457,38,ice);txt(closed*10+'%',960,576,116,ink,'center',620,-2)
      flare(...roundPoint(960,540,365,t*1.2),85,mint)
      for(let i=0;i<2;i++){
        let x=i?1531:381
        txt(i?'实施或试运行':'已验收',x,457,35,colors[i]);txt((i?10-closed:closed)+' 个',x,562,90,ink,'center',640)
      }
      txt('全年参与 10 个医院项目',960,970,38,ink)
    })
  }
 }
}
function matrix({scene,cam,render,put,screen}){
 illuminate(scene)
 const cells=list(100,i=>{let b=brick(scene,(i%20-9.5)*82,107-floor(i/20)*88,0,67,72,38,i<closed*10?'#0267fc':'#a2aec6',10);return b})
 return (s,t)=>{
   paper();const k=1-ease(s,.08,4.65)
   home(cam,.9*k,.82*k,4590-2605*k,1+.51*k)
   cells.forEach((a,i)=>{
     let j=1-ease(s,i*.032,1.8+i*.032)
     a.position.z=770*j+i%4*j*66;a.rotation.y=j*2.46
     a.scale.setScalar(1-.84*j)
   })
   render();put()
   note(s,'交付验收占比 '+closed*10+'%','总计 10 个项目   /   每格 1%',navy,2.16)
   titleIn(g(s,3.77,4.82),()=>{
     for(let i=0;i<2;i++){
      const x=231+i*860
      disk(x,939,19,i?'#a2aec6':'#0267fc')
      txt(i?'实施或试运行   '+(10-closed)+' 个':'已验收   '+closed+' 个',x+48,943,45,navy,'left',560)
     }
   })
 }
}
