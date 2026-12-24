// Local 3D object sequences. Geometry and studio lighting are rebuilt only on this page.
function studio(type,proof=false){
 const T=window.THREE;if(!T)return
 let renderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})}catch(e){return}
 const scene=new T.Scene,cam=new T.PerspectiveCamera(33,845/661,.1,80),M=Math,PI=M.PI
 const g=(parent,x=0,y=0,z=0)=>{let o=new T.Group;parent.add(o);o.position.set(x,y,z);return o}
 const base=g(scene,0,.16,0),root=g(base)
 renderer.setSize(proof?630:1392,proof?493:1089,false);renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0,0)
 const cv=document.createElement('canvas');cv.width=768;cv.height=384;const c=cv.getContext('2d')
 const gr=c.createLinearGradient(0,0,0,384);for(let [t,col] of [[0,'#d4ebff'],[.23,'#8396b1'],[.38,'#242f45'],[.41,'#f1f7ff'],[.52,'#111722'],[.7,'#484d60'],[1,'#b4b9c1']])gr.addColorStop(t,col)
 c.fillStyle=gr;c.fillRect(0,0,768,384);for(let [x,y,w,h] of [[60,62,25,210],[90,62,110,210],[350,90,164,66],[644,100,41,200]]){c.fillStyle='#fff';c.fillRect(x,y,w,h)}
 const tex=new T.CanvasTexture(cv);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;scene.environment=tex
 const light=(x,y,z,k,col)=>{const l=new T.DirectionalLight(col,k);l.position.set(x,y,z);scene.add(l)}
 const dark=type==='glass'||type==='driver'
 scene.add(new T.HemisphereLight(0xffffff,0x828391,dark?.55:1.15));light(5,7,3,1.7,0xfff6e9);light(-5,1,-4,2.2,0xafd8ff);light(-2,3,6,.62,0xffffff)
 const mat=(col,metal=.05,rough=.44,other={})=>new T.MeshStandardMaterial({color:col,roughness:rough,metalness:metal,...other})
 const mesh=(a,geo,m,x=0,y=0,z=0)=>{let b=new T.Mesh(geo,m);b.position.set(x,y,z);a.add(b);return b}
 const box=(a,m,x,y,z,w,h,d)=>mesh(a,new T.BoxGeometry(w,h,d),m,x,y,z)
 const ball=(a,m,x,y,z,w,h=w,d=w)=>{let b=mesh(a,new T.SphereGeometry(1,36,24),m,x,y,z);b.scale.set(w,h,d);return b}
 const cyl=(a,m,x,y,z,r,h,bot=r)=>mesh(a,new T.CylinderGeometry(r,bot,h,r<.08?12:64),m,x,y,z)
 const tube=(a,m,x,y,z,r,t,arc=2*PI)=>mesh(a,new T.TorusGeometry(r,t,16,96,arc),m,x,y,z)
 const steel=mat(0xb8c9d9,.94,.21),metal=mat(0x343b48,.9,.23),coal=mat(0x141821,.36,.5),copper=mat(0xdb8443,.87,.22),orange=mat(0xff8124),cream=mat(0xffebc2),white=mat(0xffffff),blue=mat(0x1857bb),blue2=mat(0x4b95e5),ink=mat(0x2a1b22,.08,.22),gold=mat(0xffbb21)
 cam.position.set(0,0,10)
 let arrange=()=>{},idle=()=>{},spin=0,grab=null,drag=0,zoom=0
 function stage(p,v){return M.min(1,M.max(0,(p-v)*1.8))}
 function ease(n){return n*n*(3-2*n)}
 if(type==='driver'){
  const stack=Array.from({length:7},()=>g(root))
  const disc=(a,m,r,d,z=0)=>{let o=cyl(a,m,0,0,z,r,d);o.rotation.x=PI/2;return o}
  const leather=mat(0x252934,.18,.79),tint=mat(0x7bdfff,.4,.18,{emissive:0x158ac4,emissiveIntensity:.8})
  tube(stack[0],leather,0,0,0,1.27,.32);tube(stack[0],coal,0,0,.04,1.53,.025)
  disc(stack[1],metal,1.42,.09);tube(stack[1],steel,0,0,.04,1.43,.047)
  for(let j=-10;j<11;j++)for(let k=-10;k<11;k++)if(j*j+k*k<104)disc(stack[1],coal,.047,.014,.05).position.set(j*.13,k*.13,.05)
  disc(stack[2],steel,1.27,.085);for(let i=0;i<14;i++)tube(stack[2],i%3===0?steel:metal,0,0,.06,.44+i*.058,.026)
  ball(stack[2],steel,0,0,.06,.49,.49,.26);tube(stack[2],tint,0,0,.08,1.21,.037)
  for(let i=0;i<17;i++)tube(stack[3],copper,0,0,-.22+i*.028,.99,.018)
  tube(stack[3],steel,0,0,-.244,1,.04)
  disc(stack[4],metal,1.34,.24);tube(stack[4],steel,0,0,.11,1.34,.055);disc(stack[4],coal,.93,.1,.14)
  for(let i=0;i<16;i++){let a=i*PI/8;disc(stack[4],i%4?coal:steel,.096,.022).position.set(M.cos(a)*1.14,M.sin(a)*1.14,.14)}
  disc(stack[5],coal,1.51,.35);tube(stack[5],copper,0,0,.14,1.45,.026)
  for(let i=0;i<12;i++){let a=i*PI/6;let obj=box(stack[5],i%3?metal:copper,M.cos(a)*1.12,M.sin(a)*1.12,.22,.29,.17,.18);obj.rotation.z=a}
  ball(stack[6],metal,0,0,-.22,1.57,1.57,.62);tube(stack[6],steel,0,0,-.14,1.57,.075);tube(stack[6],tint,0,0,-.24,1.57,.017)
  root.scale.set(.92,1.09,.92)
  arrange=p=>{let f=ease(M.min(1,p*1.35));root.rotation.set(.21,-.23-.78*f,-.12);stack.forEach((o,i)=>{o.position.z=(3-i)*(.465+.55*f);o.rotation.z=i*.4*(1-f)});cam.position.z=11.9-1.3*M.sin(p*PI)}
 }else if(type==='building'){
  const plaster=mat(0xe5dccc,.08,.58),oak=mat(0xc68f59),walnut=mat(0x784525),glass=mat(0x8ec4ca,.12,.2,{transparent:true,opacity:.37,depthWrite:false})
  const floor=g(root),hall=g(root),beams=g(root),roof=g(root)
  box(floor,plaster,0,-.17,0,5.4,.29,3.35);box(floor,oak,0,0,0,4.9,.09,2.95)
  for(let i=0;i<4;i++)box(floor,plaster,.4,-.06-i*.055,1.51+.16*i,1.85,.055,.32)
  for(let i=0;i<13;i++){let x=-2.3+i*4.6/12;for(let z of [-1.29,1.29])box(hall,walnut,x,.59,z,.044,1.16,.046)}
  for(let z of [-1.28,1.28])box(hall,glass,0,.59,z,4.59,1.12,.022)
  for(let x of [-2.3,2.3]){box(hall,glass,x,.59,0,.024,1.12,2.54);for(let j=0;j<5;j++)box(hall,oak,x,.59,j*.46-.92,.05,1.16,.05)}
  for(let j=-2;j<=2;j++)for(let i=0;i<6;i++){box(hall,oak,j*.87,.16+i*.149,-.69,.77,.038,.32);box(hall,i%2?plaster:walnut,j*.87,.22+i*.15,-.7,.69,.103,.27)}
  for(let i=0;i<12;i++)box(beams,oak,i*.42-2.31,0,0,.095,.1,2.96)
  for(let i=0;i<34;i++){let x=-2.58+i*.156;let h=.22*M.sin(x*1.24)+.11*x;box(roof,oak,x,h,0,.127,.115,3.2).rotation.z=.28*M.cos(x*1.24)+.1}
  for(let i=0;i<6;i++)for(let z of [-1.2,1.2])cyl(beams,walnut,i*.86-2.15,.18,z,.044,.36)
  arrange=p=>{let t=ease(stage(p,.19));base.position.y=-.71-.46*t;root.rotation.set(.34,.19+.42*p,0);hall.position.y=t*.44;beams.position.y=1.22+1.15*t;roof.position.y=1.66+1.81*t;cam.position.z=11.2+.85*t}
 }else if(type==='glass'){
  let bars=[],count=32
  const bl=mat(0x247cff,.65,.17,{emissive:0x05299c}),gl=mat(0xff9518,.58,.16,{emissive:0xb43200})
  for(let i=0;i<count;i++){
   const part=g(root,(i-15.5)*.179,0,0),m=i>=30?gl:bl
   const glassMat=m.clone();glassMat.transparent=true;glassMat.opacity=.61;glassMat.depthWrite=false;glassMat.side=T.DoubleSide;box(part,glassMat,0,.5,0,.143,1,1.24)
   const core=mat(i>=30?0xfb7221:0x004196,.71,.12,{emissive:i>=30?0x641a06:0x03195d})
   box(part,core,0,.5,0,.078,.992,1.1)
   box(part,mat(i>=30?0xffc360:0x48caff,.21,.17,{emissive:i>=30?0xff8800:0x006afc}),.057,.5,.622,.009,.986,.009)
   const gleam=mat(i>=30?0xffa245:0x66c3ff,.15,.1,{emissive:i>=30?0xdf7000:0x0035aa})
   box(part,gleam,0,1,.62,.15,.004,.014)
   const reflection=new T.MeshBasicMaterial({color:i>=30?0xff8a15:0x2276ff,transparent:true,opacity:.18,depthWrite:false})
   box(part,reflection,0,-.063,0,.111,.126,1.22)
   const rim=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.145,1,1.25)),new T.LineBasicMaterial({color:i>=30?0xffd95c:0x73d2ff}));rim.position.y=.5;part.add(rim);bars.push(part)
  }
  arrange=p=>{base.position.y=-1.62;root.rotation.set(.21,.20+.37*(1-p),0);cam.position.z=10.4-1.22*M.sin(p*PI);bars.forEach((o,i)=>{o.scale.y=.0002+(1.05+2.28*M.pow((i+1)/32,1.86))*ease(M.min(1,M.max(0,(p-i*.021)*3.3)))})}
 }else{
  const head=g(root,0,.81,0),body=g(root),eyes=[],paws=[],parcel=g(root,0,-.58,1.09)
  const fur=mat(0xf28a24,.03,.73),stripe=mat(0xac4812),nose=mat(0x9e412a)
  ball(head,fur,0,0,0,1.18,.98,.9)
  for(let s of [-1,1]){
    const ear=mesh(head,new T.ConeGeometry(.39,.83,24),fur,s*.813,.72,0);ear.rotation.z=-s*.35
    const inner=mesh(head,new T.ConeGeometry(.217,.47,18),mat(0xffad88),s*.855,.777,.22);inner.rotation.z=-s*.35
    ball(head,cream,s*.24,-.245,.796,.34,.246,.15)
    let e=g(head,s*.446,.118,.836);eyes.push(e);ball(e,ink,0,0,0,.135,.182,.078);ball(e,white,-.04,.065,.07,.042)
    ball(head,mat(0xff977a),s*.73,-.13,.662,.159,.079,.048)
    for(let j=0;j<2;j++){const whisk=box(head,ink,s*.946,-.27-j*.16,.78,.54,.017,.019);whisk.rotation.z=s*(.14-j*.23)}
    ball(body,blue,s*.72,-.63,.54,.258,.5,.29).rotation.z=.52*s
    paws.push(ball(body,fur,s*.63,-.59,1.32,.186,.206,.165))
    ball(body,blue,s*.39,-1.57,.12,.31,.41,.35);ball(body,cream,s*.39,-1.86,.29,.338,.219,.47)
  }
  for(let j=-1;j<=1;j++)ball(head,stripe,j*.228,.614,.68,.07,.21,.06).rotation.z=j*-.26
  ball(head,nose,0,-.129,.956,.105,.072,.071);tube(head,ink,0,-.267,.943,.102,.018,PI).rotation.z=PI
  ball(head,blue,-.11,.888,-.07,.89,.365,.77);ball(head,blue2,.08,.758,.58,.948,.082,.57);ball(head,gold,-.12,1.235,-.07,.09)
  ball(body,blue,0,-.85,0,.828,.977,.609);ball(body,gold,0,-.094,.225,.877,.171,.56)
  box(parcel,mat(0xe29950),0,0,0,1.32,.86,.84);box(parcel,gold,0,0,0,.214,.88,.855);box(parcel,gold,0,.44,0,1.32,.035,.19)
  ball(parcel,cream,0,0,.43,.227,.223,.033)
  for(const side of [-1,1])ball(parcel,mat(0xc43a18),side*.051,.013,.467,.079,.118,.03).rotation.z=side*-.64
  const tail=g(body,.28,-1.12,-.4)
  let points=[[0,0,0],[.45,-.42,0],[1.13,-.33,.06],[1.47,.14,.11],[1.44,.64,.12],[1.23,.92,.12]].map(v=>new T.Vector3(...v))
  const bend=new T.CatmullRomCurve3(points)
  mesh(tail,new T.TubeGeometry(bend,42,.16,20,false),fur)
  const tip=bend.getPoint(1);ball(tail,fur,tip.x,tip.y,tip.z,.162)
  for(let k of [.55,.66,.77]){
   let p=bend.getPoint(k),t=bend.getTangent(k)
   let band=cyl(tail,stripe,p.x,p.y,p.z,.163,.081)
   band.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),t)
  }
  idle=q=>{tail.rotation.z=.1*M.sin(q*2);eyes.forEach(o=>o.scale.y=1-.92*M.pow(M.cos(q+.37),90))}
  root.scale.setScalar(.94)
  arrange=p=>{const t=p*PI;head.rotation.z=M.sin(t*3)*.14;root.rotation.y=-.33+.46*p;root.position.y=.18*M.abs(M.sin(t*3));eyes.forEach(e=>e.scale.y=1-.94*M.pow(M.sin(t*3),42));parcel.position.z=1.09+.47*M.sin(t)**2;parcel.rotation.z=.1*M.sin(t*4);paws.forEach(o=>o.position.z=parcel.position.z+.405);tail.rotation.z=.18*M.sin(t*3)}
 }
 return (t,orbit,angle)=>{
  arrange(t)
  base.rotation.y=angle+M.sin(orbit)*.11
  if(type==='kitten') {if(t>=.99)idle(orbit);base.position.y=.16+.046*M.sin(orbit*2);root.rotation.z=.034*M.sin(orbit*2);root.children[0].rotation.z+=.048*M.sin(orbit*2)}
  cam.updateProjectionMatrix();renderer.render(scene,cam)
  return renderer.domElement
 }
}
