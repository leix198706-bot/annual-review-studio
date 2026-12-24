function compress({scene,cam,render,put,screen}){
 const left=-622,span=158,h=156,A=.47,half=span*.5/Math.cos(A),trackY=[134,-163]
 const shell=group(scene)
 const lanes=trackY.map((y,j)=>{
   const root=group(shell,0,y,0),col=j?'#38e6cd':'#ff674a'
   const glaze=glass(col,[half,h,8],.86)
   const caps=plain(j?'#90fff3':'#ffc39c')
   const parts=list(16,i=>{
    let wrap=group(root)
    const parent=group(wrap,half/2)
    const pane=mesh(parent,new T.BoxGeometry(half,h,8),glaze)
    const edge=new T.LineSegments(new T.EdgesGeometry(pane.geometry),new T.LineBasicMaterial({color:j?0xd3fff8:0xffd7b8,opacity:.84,transparent:true}))
    parent.add(edge)
    for(let sign of [-1,1]){
     mesh(parent,new T.BoxGeometry(half,3,10),caps,0,sign*h/2,0)
    }
    if(i%2===0)mesh(parent,new T.BoxGeometry(2.6,h,11),caps,-half/2,0,0)
    return wrap
   })
   return {root,glaze,col,parts}
 })
 const gates=list(9,i=>{
  const gate=group(shell,left+span*i,trackY[0],0)
  const beam=plain('#ffe1bf')
  const side=new T.MeshBasicMaterial({color:0xff572d,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false})
  const frame=(w,h,b,m)=>{
   for(let dir of [-1,1]){
    mesh(gate,new T.BoxGeometry(5,h,b),m,0,0,w*dir)
    mesh(gate,new T.BoxGeometry(5,b,2*w),m,0,h*dir/2)
   }
  }
  frame(196,262,14,side);frame(196,262,3,beam)
  return {gate,side,beam}
 })
 for(let d of [-1,1]){
  wire(shell,[[-1150,4,196*d],[1200,4,196*d]],'#ff6c46',.5)
  wire(shell,[[-1150,264,196*d],[1200,264,196*d]],'#ffd0b0',.5)
 }
 return (s,t)=>{
  const fly=ease(s,-.45,2.56),turn=ease(s,1.43,4.12),compress=ease(s,3.68,6.35)
  const angle=mix(A,Math.acos(cos(A)*after/8),compress)
  const pathX=-1210+1130*fly,pan=turn*PI*.5
  const R=mix(380,4600,turn),py=mix(135,644,turn)
  const alt=sin(PI*turn)
  cam(pathX*cos(pan)-230*alt,py-88*alt,18+R*sin(pan),mix(pathX+280,0,turn),mix(135,-25,turn),0,mix(747,4600,turn),-.125*sin(fly*PI))
  fog(t,'#080e19','#030612','#22354a',1050,432)
  lumin(794,350,1250,360,'#e44826',.22+.17*alt)
  lumin(528,779,1154,338,'#119f92',.25*turn)
  for(let j=0;j<2;j++){
    const {col,glaze,root,parts}=lanes[j]
    let an=j?angle:A
    root.visible=turn>.25
    glaze.uniforms.age.value=t-j
    glaze.uniforms.alpha.value=.89*g(turn,.25,.56)
    for(let f=0;f<16;f++){
      const p=parts[f]
      p.rotation.y=f%2?-an:an
      p.position.set(left+f*half*cos(an),0,half*sin(an)*(f%2?-1:0))
      p.scale.y=.02+.98*g(turn,.25,.60)
    }
  }
  for(let i=0;i<gates.length;i++){
   const {gate,side,beam}=gates[i]
   const fade=g(turn,.06,.62)
   gate.visible=fade<1&&gate.position.x>pathX-250
   gate.scale.set(1,1-.38*fade,1-.995*fade)
   side.opacity=.54*(1-fade);beam.transparent=true;beam.opacity=1-fade
  }
  for(let q of shell.children)if(q.isLine)q.visible=turn<.21
  render()
  const at=(x,y,z=0)=>screen(null,x,y,z)
  if(turn<.32){
   const star=at(869,132,0)
   flare(...star,248,'#ff643f',.85*(1-g(turn,0,.32)))
  }
  const cA=g(turn,.68,1)
  opacity(cA,()=>{
    for(let i=0;i<=8;i++){
      let x=left+i*span
      const top=at(x,244),bot=at(x,-343)
      c.setLineDash([4,10]);line([top,bot],'#b9c9ea53',1.2);c.setLineDash([])
      line([bot,[bot[0],bot[1]+11]],'#afc5de',2)
      txt(i,bot[0],bot[1]+55,30,ice)
    }
    const end=at(left+8*span,-343)
    txt('小时',end[0]+51,end[1]+55,27,ice,'left')
  })
  put()
  titleIn(g(s,2.97,3.86),()=>txt('单批质检用时',116,127,67,ink,'left',610,-1))
  const mid=at(left+after*span,trackY[1])
  titleIn(g(s,5.43,6.78),()=>{
    txt('每批节省',1491,136,36,ice,'right',540,2)
    txt(8-after,1551,122,122,'#62f9d8','left',650)
    txt('小时',1642,140,48,'#62f9d8','left',530)
  })
  for(let i=0;i<2;i++){
    let col=i?'#7cfff0':'#ffb194',pos=at(left,trackY[i]),size=i?mix(8,after,compress):8
    let fin=at(left+span*size,trackY[i])
    opacity(cA,()=>{
      txt(i?'优化后':'优化前',pos[0]-43,pos[1],36,col,'right',560)
      opacity(i?g(s,5.95,6.53):1,()=>txt((i?after:'8')+' 小时',fin[0]+47,fin[1],44,col,'left',610))
      const p=at(left+span*size,trackY[i]+h/2)
      flare(...p,i?126:81,i?'#43e4cb':'#ff804e',.85)
    })
  }
  opacity(g(s,5.3,6.29),()=>{
   const start=mid[0]+270,end=at(left+8*span,trackY[1])[0],y=mid[1]
   const x=mix(end,start,g(s,5.28,6.37))
   for(let i=0;i<5;i++){
     const dx=x+(i*23)
     line([[dx+10,y-11],[dx,y],[dx+10,y+11]],'rgba(91,253,223,'+(.9-i*.155)+')',3.7)
   }
   line([[x+120,y],[end,y]],'#78f5d273',2);line([[end,y-31],[end,y+31]],'#78f5d293',2)
  })
 }
}
