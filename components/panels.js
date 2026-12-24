function panels({scene,cam,render,put,screen}){
 const specs=[
  [-472,-27,711,704,'参与医院项目','10','个'],
  [146,158,463,334,'收集客户需求','180','项'],
  [638,158,463,334,'完成需求设计',String(staff[2]),'项'],
  [146,-210,463,334,'优化功能模块',String(staff[3]),'个'],
  [638,-210,463,334,'发布产品版本',String(staff[4]),'次']
 ]
 function design(k){
   const [x,y,w,h,tag,value,unit]=specs[k]
   const card=cv(2*w,2*h),m=card.getContext('2d')
   const old=c;c=m;c.scale(2,2)
   c.beginPath();c.roundRect(2,2,w-4,h-4,k===0?57:41);c.clip()
   if(!k){
    bg(0,0,w,h,lin(0,0,w,h,'#15143d','#1a2ca3','#4840d2','#15145c'))
    lumin(160,284,400,374,'#174bd3',.6)
    txt(tag,w/2,80,44,'#f1f6ff','center',580,1)
    txt(value,w/2-20,344,131,'#ffffff','center',655,-5)
    txt(unit,w/2+70,370,40,'#deeaff','left',520)
    line([[102,565],[609,565]],'#ffffff4d',2)
    disk(88,628,10,'#95f7ff');txt(closed+' 个已验收',116,629,34,'#ffffff','left',559)
    disk(355,628,10,'#ffc69b');txt((10-closed)+' 个实施或试运行',384,629,33,'#ffffff','left',559)
   }else{
    const cols=['','#aeceff','#e9dcff','#b3efec','#ffcdbc'],colors=['','#145bff','#8543ea','#008891','#f56633']
    bg(0,0,w,h,lin(0,48,w*.81,h*1.16,'#ffffff','#fafbff',cols[k]))
    txt(tag,40,59,31,'#303652','left',545,.7)
    txt(value,33,151,101,'#11172b','left',670,-4)
    let q=c.measureText(value).width
    txt(unit,49+q,169,31,colors[k],'left',620)
    if(k===1){
      for(let i=0;i<180;i++){
       const j=i%30,row=Math.floor(i/30),x=40+13.2*j,y=216+15*row
       const a=.70+.24*Math.cos(j*.24-row*.55)
       opacity(a,()=>disk(x,y,5.05,'#1361e5'))
      }
    }else if(k===2){
      for(let h=0;h<staff[2]/10;h++){
       const y=253+h*6,x=211+h*7
       layer(()=>{c.translate(x,y);c.rotate(-.38-h*.019);bg(-72,6,358,98,lin(-65,0,220,80,'#b097ff','#5b34dd','#e3daff'));line([[-72,93],[-72,6],[284,6]],'#fcfaff',1.9)})
      }
    }else if(k===3){
      for(let h=0;h<staff[3];h++){
       const x=45+42*h,y=273-4.2*h
       const a=lin(x,y-24,x+19,y+20,'#07778e','#13bbca','#a4fdff')
       poly([[x,y-17],[x+18,y-6],[x+18,y+15],[x,y+26],[x-18,y+15],[x-18,y-6]],a,'#fbffff',1.5)
       line([[x-18,y-6],[x,y+5],[x+18,y-6]],'#c2ffff',2)
       line([[x,y+6],[x,y+26]],'#e1ffff',1.4)
      }
    }else{
     for(let i=0;i<staff[4];i++){
       const x=39+27*i,y=250-5*i,r=27+i*2
       c.save();c.translate(x,y);c.rotate(.35)
       c.fillStyle=lin(-8,-r,8,18,'#ef4410','#ff9c5e','#ffb08888')
       c.beginPath();c.roundRect(-8,-r*.3,18,r*1.42,9);c.fill();c.restore()
     }
    }
   }
   c.restore();c=old
   const tex=new T.CanvasTexture(card);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   return tex
 }
 const groups=specs.map(([x,y,w,h],i)=>{
   const obj=group(scene,x,y,0)
   let m=new T.MeshBasicMaterial({map:design(i),transparent:true,side:T.DoubleSide,depthWrite:true,alphaTest:.055})
   const mat=plain(i===0?'#281d88':'#cad1e3')
   const r=i?40:56,x0=w/2-4,y0=h/2-4
   let q=new T.Shape()
   q.moveTo(r-x0,-y0);q.lineTo(x0-r,-y0);q.quadraticCurveTo(x0,-y0,x0,-y0+r);q.lineTo(x0,y0-r);q.quadraticCurveTo(x0,y0,x0-r,y0);q.lineTo(r-x0,y0);q.quadraticCurveTo(-x0,y0,-x0,y0-r);q.lineTo(-x0,r-y0);q.quadraticCurveTo(-x0,-y0,r-x0,-y0)
   const body=new T.ExtrudeGeometry(q,{depth:20,bevelThickness:2,bevelSize:2,bevelSegments:3})
   mesh(obj,body,mat,0,0,-24)
   const surface=mesh(obj,new T.PlaneGeometry(w,h),m)
   surface.renderOrder=2
   return obj
 })
 const ring=group(groups[0],0,13,19)
 const pieces=list(10,i=>{
   const a=TAU*(1-i/10)+PI/2+.034,r=166,outer=201
   const shape=new T.Shape()
   shape.absarc(0,0,outer,a-TAU*.1,a-.068,false)
   shape.absarc(0,0,r,a-.068,a-TAU*.1,true);shape.closePath()
   const geo=new T.ExtrudeGeometry(shape,{depth:18,bevelSize:4,bevelThickness:5,bevelSegments:4,curveSegments:44})
   const tone=i<closed?'#60e9ff':'#ff9855'
   const mat=material(`uniform vec3 color;void main(){vec3 N=normalize(nrm);float wave=cos(p.y*.016+age*1.5+p.x*.01);
   gl_FragColor=vec4(mix(color,vec3(1.),.19+.18*wave)*(.48+.6*abs(N.z))+.35*max(N.y,0.),1.);}`,{color:{value:rgb(tone)}})
   let arc=mesh(ring,geo,mat)
   return arc
 })
 return (s,t)=>{
  const f=ease(s,0,4.65)
  bg(0,0,W,H,lin(0,0,W,H,'#f0f3ff','#e9efff','#bccaf0'))
  const va=g(s,2.4,4.72)
  for(let i=0;i<5;i++){
    const [x,y,w,h]=specs[i]
    const k=1-ease(s,.04+.389*i,3.14+i*.49),obj=groups[i]
    obj.position.set(x*(1+k*.4)+360*k*sin(1.4+i),y*(1+.75*k)-95*k*cos(i),k*[-565,137,810,405,-340][i])
    obj.rotation.set([-.31,.6,.57,-.53,.23][i]*k,k*[.93,-.68,1.1,-1.15,.89][i],-.22*k*cos(i*2))
    opacity(g(k,.25,0)*.87,()=>{layer(()=>{
      c.shadowOffsetY=15;c.shadowBlur=46;c.shadowColor='#45538f63'
      c.fillStyle=i?'#f8faff':'#1d2e9e';c.beginPath();c.roundRect(960+x-w/2+3,540-y-h/2+6,w-6,h-5,i?41:56);c.fill()
    })})
  }
  cam(-620*(1-f),147*(1-f),mix(2380,3900,f),-150*(1-f),0,0,mix(1970,3820,f),.051*(1-f))
  for(let i=0;i<pieces.length;i++){
    const k=1-ease(s,1+i*.24,2.72+i*.238),piece=pieces[i]
    piece.position.z=182*k+3*sin(t*1.3+i*.68);piece.rotation.z=.66*k
    piece.scale.setScalar(1+.35*k)
    piece.material.uniforms.age.value=t
  }
  render();put()
  titleIn(va,()=>{
    txt('年度工作总览',117,102,60,'#12172f','left',660,-.8)
    txt('智慧医院后勤综合管理平台   /   产品经理',1805,109,31,'#454f78','right',510,.75)
  })
 }
}
