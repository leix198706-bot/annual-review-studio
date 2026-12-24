function glass(tint,extents,ghost=.96){
 return material(`
 uniform vec3 col;uniform vec3 sizes;uniform float alpha;
 float b(float u,float m,float w){return exp(-pow(abs(u-m)/w,2.));}
 void main(){
  vec3 N=normalize(nrm),V=normalize(seen),R=reflect(-V,N);
  vec3 q=p/sizes;
  float u=q.x+.5,vv=q.y+.5;
  float side=step(.55,abs(N.x)),top=step(.55,abs(N.y));
  if(abs(q.x)>.48)u=mix(u,q.z+.5,side);
  float ed=min(u,1.-u);
  float d=min(vv,1.-vv);
  float axis=sin(age*.83)*.23+.43+.2*R.y;
  float gleam=.36*b(u,axis+.16*vv,.065)+.72*b(u,axis+.061+.16*vv,.009);
  float caustic=.17*b(u,.21+sin(vv*5.+age*.64)*.16,.08)+.36*b(u,.36+sin(vv*3.+age*.4)*.3,.024);
  float edge=.48*exp(-ed*23.)+.32*exp(-d*27.);
  float fres=pow(1.-abs(dot(V,N)),1.9);
  vec3 rgb=vec3(.012,.035,.085)+col*(.14+edge+gleam+.42*side+.28*fres+caustic+.4*vv*vv+.4*b(vv,.055,.085));
  rgb+=vec3(.86,.94,1.)*(.89*exp(-ed*125.)+.48*exp(-d*113.)+.36*b(u,.073,.011)+.13*b(u,.90,.026));
  rgb+=top*(col*.34+vec3(.18)+b(q.z,.19,.12)*.18);
  rgb+=.22*col*b(vv,.66+.19*sin(u*2.1+.64*age),.18);
  gl_FragColor=vec4(rgb,alpha);
 }`,{col:{value:rgb(tint)},sizes:{value:new V(...extents)},alpha:{value:ghost}},{transparent:true,side:T.FrontSide})
}
function prismObject(parent,w,h,d,col,r=5,alpha=.94){
 const mat=glass(col,[w,h,d],alpha)
 const unit=group(parent)
 const a=w/2-r,b=h/2-r
 const shape=new T.Shape()
 shape.moveTo(-a,-b);shape.lineTo(a,-b);shape.lineTo(a,b);shape.lineTo(-a,b);shape.closePath()
 const geo=new T.ExtrudeGeometry(shape,{depth:d-2*r,bevelThickness:r,bevelSize:r,bevelSegments:4,curveSegments:6})
 geo.translate(0,0,-d/2+r);mesh(unit,geo,mat)
 const edges=new T.EdgesGeometry(new T.BoxGeometry(w-.4,h-.4,d-.4))
 const wireframe=new T.LineSegments(edges,new T.LineBasicMaterial({color:0xd5f6ff,transparent:true,opacity:.59}))
 unit.add(wireframe)
 unit.userData.mat=mat;unit.userData.edge=wireframe
 return unit
}
function crystals({scene,cam,screen,render,put,mirror}){
 const vals=values,unit=.454,ground=-301,sep=378
 const columns=vals.map((v,i)=>{
   const h=v*unit,col=i===3?'#ff932d':'#328bff',x=(i-1.5)*sep
   const block=prismObject(scene,210,h,170,col,6)
   block.position.set(x,ground+h/2,0)
   const point=group(scene,x,ground,0)
   return {i,v,h,col,x,block,point}
 })
 return (s,t)=>{
  const open=ease(s,0,5.22),finish=g(s,4.1,5.28),cross=g(s,3.66,4.53)
  fog(t,'#01030c','#000612','#1146aa',1012,617)
  lumin(1505,584,586,770,'#d55712',.25*cross)
  const q=1-open
  let distance=1100+3480*open
  cam(-970*q-70,ground+85+open*709,distance-640*q,-493*q,-163*q-17,0,mix(1230,4475,open),.055*q)
  for(const a of columns){
   const k=a.i
   let av=.035+.965*o(s,-.44+1.17*k,1.99+.9*k)
   if(k===3)av=.03+.97*ease(s,2.83,4.56)
   a.block.scale.y=av
   a.block.position.y=ground+av*a.h/2
   a.block.userData.mat.uniforms.age.value=t-k*.5
  }
  render()
  const at=(x,y,z)=>screen(null,x,y,z)
  opacity(.65,()=>{
    for(let j=-16;j<=16;j++)line([at(j*135,ground,-1120),at(j*135,ground,340)],'#5899ff36',1.2)
    for(let k=-10;k<4;k++)line([at(-2540,ground,k*111),at(2430,ground,k*111)],'#aaccff22',1.2)
  })
  let floor=at(0,ground,100)[1]
  mirror(floor,267,.23*finish)
  if(finish>.01)opacity(finish,()=>bg(0,floor,1920,260,lin(0,floor,0,floor+260,'#01040d00','#01040df7')))
  for(let a of columns){
    const spot=screen(a.point,0,0,85)
    lumin(...spot,305,67,a.col,.34);lumin(spot[0],spot[1]-.6*a.h,230,a.h,a.col,.22)
  }
  const target=ground+unit*1000
  opacity(g(s,2.39,3.72),()=>{
    const start=at(-821,target,0),end=at(805,target,0)
    c.setLineDash([14,12]);line([start,end],'#ffd18ebb',2.3);c.setLineDash([])
    titleIn(finish,()=>txt('1,000 万',start[0]-11,start[1]-27,25,'#ffcb85','left',540))
  })
  put()
  for(let a of columns){
    const top=screen(a.block,0,a.h/2,-85),edge=screen(a.block,-94,a.h/2,80)
    const low=screen(a.point,0,0,85)
    flare(...edge,a.i===3?130:77,a.col,.55+.26*sin(t*1.5+a.i))
    titleIn(g(s,3.81+.25*a.i,4.65+.235*a.i),()=>{
      txt(num(a.v),top[0],top[1]-48,65,a.i===3?'#ffca77':ink,'center',630,-1)
      txt(['一季度','二季度','三季度','四季度'][a.i],low[0],943,34,a.i===3?'#ffd29b':ice,'center',500,2)
    })
  }
  const pass=at(567,target,94),hit=sin(PI*g(s,3.75,4.54))
  flare(...pass,312,gold,.92*hit)
  if(hit>.01)opacity(hit,()=>{for(let i=0;i<64;i++){
    let a=i*2.4,r=304*(s-3.75)*(1+.65*sin(i))
    line([[pass[0]+r*cos(a),pass[1]+r*sin(a)],[pass[0]+(r+14)*cos(a),pass[1]+(r+14)*sin(a)]],'#ffd893',2)
  }})
  titleIn(g(s,.48,1.51)*(1-g(s,3.7,4.24)),()=>caption('季度销售额   /   万元',116,127))
  titleIn(g(s,4,5.1),()=>{
    txt('第四季度，首次突破千万',960,113,71,ink,'center',640,-1)
    txt('季度销售额    /    万元',960,193,28,ice,'center',480,2)
  })
 }
}
