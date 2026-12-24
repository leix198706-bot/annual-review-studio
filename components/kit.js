const mint='#74ffcf',violet='#a98bff',sky='#65bfff',fire='#ff8061',lemon='#ecf766',navy='#14203a',lilac='#babbff'
function back(t,a='#08182d',b='#030610',glow='#105592'){
 fog(t,a,b,glow,1170,615)
 lumin(227,193,854,613,glow,.14)
}
function paper(col='#cdd8eb'){bg(0,0,W,H,lin(0,0,1800,1214,'#fff','#f4f6fc',col))}
function box2(x,y,w,h,r,fill,stroke,sw=2){
 c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}
}
function shadow(x,y,rx,ry,op=.3,col='#111836'){
 layer(()=>{c.translate(x,y);c.scale(rx,ry);opacity(op,()=>bg(-1,-1,2,2,blend(c.createRadialGradient(0,0,0,0,0,1),[col,col+'6a',col+'00'])))})
}
function note(s,title,side='',fg=ink,t=.5){
 titleIn(g(s,t,t+.95),()=>{txt(title,112,111,64,fg,'left',640,-1.6);if(side)opacity(.78,()=>txt(side,1808,116,32,fg,'right',510,1))})
}
function illuminate(scene){
 const h=new T.HemisphereLight(0xffffff,0x99adce,1.48),a=new T.DirectionalLight(0xfffafe,2.09),b=new T.DirectionalLight(0x87cfff,1.38)
 a.position.set(-660,1300,940);b.position.set(940,280,-430);scene.add(a,b,h)
}
function paint3(col,shine=58){return new T.MeshPhongMaterial({color:col,shininess:shine,specular:0x555568,side:T.DoubleSide})}
function brick(a,x,y,z,w,h,d,m,r=0){
 const geo=r?rounded(w,h,d,r):new T.BoxGeometry(w,h,d)
 return mesh(a,geo,typeof m==='string'?paint3(m):m,x,y,z)
}
function rounded(w,h,d,r){
 r=min(r,.44*w,.44*h)
 const s=new T.Shape(),a=w/2,b=h/2
 s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b)
 const be=min(3,d/5,r/5)
 const geo=new T.ExtrudeGeometry(s,{depth:d-2*be,bevelSize:be,bevelThickness:be,bevelSegments:3,curveSegments:8})
 geo.translate(0,0,-d/2+be);return geo
}
function marble(a,x,y,z,r,col){return mesh(a,new T.SphereGeometry(r,32,19),typeof col==='string'?paint3(col):col,x,y,z)}
function cylinder(a,x,y,z,r,h,col,r2=r){return mesh(a,new T.CylinderGeometry(r,r2,h,64),typeof col==='string'?paint3(col):col,x,y,z)}
function rim3(a,x,y,z,r,w,col){return mesh(a,new T.TorusGeometry(r,w,12,110),typeof col==='string'?paint3(col):col,x,y,z)}
function canvasMap(w,h,render,k=1){
 const v=cv(round(w*k),round(h*k)),old=c;c=v.getContext('2d');c.scale(k,k);render(w,h);c=old
 const map=new T.CanvasTexture(v);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
function plaque(a,x,y,z,w,h,render,k=1.5){
 const mat=new T.MeshBasicMaterial({map:canvasMap(w,h,render,k),alphaTest:.035,transparent:true,side:T.FrontSide})
 return mesh(a,new T.PlaneGeometry(w,h),mat,x,y,z)
}
function home(cam,theta=0,pitch=0,d=4500,scale=1,x=0,y=0,z=0,roll=0){
 cam(x+d*sin(theta)*cos(pitch),y+d*sin(pitch),z+d*cos(theta)*cos(pitch),x,y,z,d*scale,roll)
}
function gridFloor(screen,h=-325,col='#73c4ff20',wid=140){
 for(let j=-14;j<=14;j++){
  line([screen(null,j*wid,h,-2100),screen(null,j*wid,h,630)],col,1.45)
  if(j<6)line([screen(null,-2700,h,j*wid),screen(null,2700,h,j*wid)],col,1.45)
 }
}
function scatterBox(root,n,shape,paint){
 const m=new T.InstancedMesh(shape,paint,n),dummy=new T.Object3D();root.add(m);m.frustumCulled=false
 return {m,dummy,set(i,x,y,z,scale=1,rx=0,ry=0,rz=0){dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.setScalar(scale);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)},ready(){m.instanceMatrix.needsUpdate=true}}
}
function numberMask(step=4){
 const ref=cv(1480,570),ctx=ref.getContext('2d');ctx.font='bold 612px "Helvetica Neue",Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('50%',740,316,1400)
 const data=ctx.getImageData(0,0,1480,570).data,pts=[]
 for(let v=0;v<570;v+=step)for(let u=0;u<1480;u+=step)if(data[4*(u+1480*v)+3]>100)pts.push([u-740,277-v])
 return pts
}
function tag50(s,col=ink){
 titleIn(g(s,3.85,5.1),()=>{
  txt('交付周期缩短约',960,133,59,col,'center',600,6)
  txt(rangeL+' 个月     →     '+rangeR+' 个月',960,920,50,col,'center',560,1.5)
  opacity(.72,()=>txt('2 个已验收项目   /   按区间中值估算',960,1004,28,col,'center',470,1))
 })
}
function fieldStars(t,opacityFactor=1){
 const rand=random(181)
 for(let k=0;k<140;k++){let x=rand()*1920,y=rand()*1080,j=rand();opacity((.4+.39*cos(k+t))*opacityFactor,()=>disk(x,y+12*sin(t*.4+k),j*2+.4,ink))}
}
function labelCell(x,y,w,h,n,v,accent,op=1){
 opacity(op,()=>{
  box2(x,y,w,h,23,lin(x,y,x+w,y+h,'#11243d','#0a1128'),accent+'65',1.8)
  txt(n,x+35,y+49,31,'#cddbf8','left',520)
  txt(v,x+32,y+h*.65,68,accent,'left',640,-1)
 })
}
function rowData(){return [['客户需求',staff[1]+' 项'],['完成设计',staff[2]+' 项'],['优化模块',staff[3]+' 个'],['版本发布',staff[4]+' 次']]}
function ringshape(parent,r1,r2,a,b,depth,mat){
 const shape=new T.Shape()
 shape.absarc(0,0,r2,PI/2-b,PI/2-a,false)
 if(r1>0)shape.absarc(0,0,r1,PI/2-a,PI/2-b,true)
 else shape.lineTo(0,0)
 shape.closePath()
 const geo=new T.ExtrudeGeometry(shape,{depth,bevelSize:3,bevelThickness:4,bevelSegments:4,curveSegments:64})
 geo.translate(0,0,-depth*.5)
 return mesh(parent,geo,mat)
}
function roundPoint(x,y,r,a){return [x+r*sin(a),y-r*cos(a)]}
function pathCurve(p,v){return [mix(p[0][0],p[1][0],v),mix(p[0][1],p[1][1],v)]}
