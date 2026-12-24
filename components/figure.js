function figure({scene,cam,render,put,mirror,screen}){
 const root=group(scene,0,5,0),silver=chrome('#a8dded',1.19),jade=chrome('#1dfbd3',1.01)
 const renderables=[]
 function make(s,x,y,m=silver,thick=88,bevel=12){
  const geo=new T.ExtrudeGeometry(s,{depth:thick,bevelSize:bevel,bevelThickness:bevel,bevelSegments:9,curveSegments:48})
  geo.translate(0,0,-thick*.5)
  const obj=mesh(root,geo,m,x,y,0);renderables.push(obj);return obj
 }
 function oval(x,y,a,b,t,m=silver){
  let s=new T.Shape(),h=new T.Path()
  s.absellipse(0,0,a,b,0,TAU,false,0);h.absellipse(0,0,a-t,b-t,0,TAU,true,0);s.holes.push(h)
  make(s,x,y,m,t<50?65:94,t<50?6:12)
 }
 const f=new T.Shape()
 f.moveTo(-137,242);f.lineTo(145,242);f.lineTo(145,162);f.lineTo(-65,162);f.lineTo(-76,49)
 f.bezierCurveTo(-32,89,36,89,93,56);f.bezierCurveTo(204,-12,178,-194,56,-237)
 f.bezierCurveTo(-40,-273,-157,-222,-169,-113);f.lineTo(-83,-113)
 f.bezierCurveTo(-65,-201,83,-185,83,-78);f.bezierCurveTo(83,12,-29,44,-80,-24)
 f.lineTo(-155,-15);f.lineTo(-137,242);make(f,-409,0)
 oval(-6,0,181,249,84)
 oval(311,138,86,106,41,jade);oval(534,-133,86,106,41,jade)
 const slash=new T.Shape();slash.moveTo(-160,-234);slash.lineTo(-103,-234);slash.lineTo(161,234);slash.lineTo(103,234);slash.closePath()
 make(slash,424,0,jade,72,7)
 const pr=random(561)
 // Uniform surface sampling, including the bevelled edge, keeps the letters recognizable during assembly.
 const dots=[],source=[],vel=[],weights=[]
 for(let obj of renderables){
  let v=obj.geometry.attributes.position,cs=[],total=0
  const get=k=>new V().fromBufferAttribute(v,k)
  for(let j=0;j<v.count;j+=3){
   const A=get(j),B=get(j+1).sub(A),C=get(j+2).sub(A)
   const tri=B.clone().cross(C)
   if(tri.z<0)continue
   total+=.5*tri.length()
   cs.push([total,A,B,C])
  }
   const n=obj.material===silver?7400:2300
  for(let i=0;i<n;i++){
   const target=total*pr();let a=0,b=cs.length-1
   while(a<b){const k=(a+b)>>1;if(cs[k][0]<target)a=k+1;else b=k}
   const [_,A,B,C]=cs[a],u=sqrt(pr()),w=pr()
   const point=A.clone().addScaledVector(B,1-u).addScaledVector(C,u*w).add(obj.position)
   dots.push(point.x,point.y,point.z+3)
   let az=pr()*TAU,r=660+pr()*1660
   source.push(r*cos(az),.52*r*sin(az),-570+pr()*1450)
   vel.push(pr(),pr(),pr())
   weights.push(obj.material===jade?1:0)
  }
 }
 const cloud=new T.BufferGeometry()
 for(const [key,arr,n]of [['position',dots,3],['source',source,3],['sp',vel,3],['jade',weights,1]])cloud.setAttribute(key,new T.Float32BufferAttribute(arr,n))
 const sparks=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   uniforms:{prog:{value:0},age:{value:0},px:{value:1}},
   vertexShader:`attribute vec3 source,sp;attribute float jade;uniform float prog,age,px;varying vec4 rgba;
    void main(){float q=smoothstep(.21*sp.x,.68+.31*sp.y,prog);
    vec3 d=mix(source,position,q);float a=(1.-q)*(.8+sp.y*1.4);
    d.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*d.xy;
    d.z+=190.*sin(q*3.14159);
    vec4 p=modelViewMatrix*vec4(d,1.);gl_Position=projectionMatrix*p;
    gl_PointSize=min(17.,px*(1.9+4.9*sp.z)*2200./max(540.,-p.z));
    vec3 tone=mix(vec3(.47,.74,1.),vec3(.07,1.,.82),jade);
    rgba=vec4(mix(tone,vec3(1.),sp.x*.66),(.62+.34*sin(sp.y*251.+age*4.))*(1.-smoothstep(.78,1.,prog)));
   }`,fragmentShader:`varying vec4 rgba;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(rgba.rgb,rgba.a*(1.-smoothstep(.02,.49,d)));}`})
 const cloudObj=new T.Points(cloud,sparks);cloudObj.frustumCulled=false;root.add(cloudObj)
 const drift=random(53),dust=list(390,()=>[drift(),drift(),drift(),drift()])
 return (s,t)=>{
  const settle=ease(s,.04,4.35),amount=.88+.12*g(s,.77,3.66)
  fog(t,'#010712','#010308','#145169',743,485)
  lumin(1414,560,817,500,'#057663',.34)
  for(const [i,j,k,h] of dust){
    const a=h*TAU+t*(.034+.061*k),rad=580+550*i
    let x=960+rad*cos(a),y=486+rad*.39*sin(a)+215*(j-.5)
    opacity(.26+.58*k,()=>disk(x,y,.38+k*1.3,k>.5?'#6af4e3':'#90cbff'))
  }
  root.rotation.set(.23*(1-settle),-.66*(1-settle)-.074+.035*sin(t*.63),-.067*(1-settle))
  const distance=mix(1000,2480,settle)
  cam(90*(1-settle),200*(1-settle),distance,0,-4,0,mix(4250,2610,settle))
  silver.uniforms.age.value=t;jade.uniforms.age.value=t+.3
  sparks.uniforms.prog.value=fit((s-.05)/4.08);sparks.uniforms.age.value=t;sparks.uniforms.px.value=buffer.width/1920
  cloudObj.visible=false
  for(const ob of renderables){
   ob.visible=amount>.002;ob.material.transparent=amount<1;ob.material.uniforms.age.value=t
  }
  if(!silver.userData.fade){
   for(const m of [silver,jade]){
    m.fragmentShader='uniform float reveal;\n'+m.fragmentShader.replace('vec4(col,1.)','vec4(col,reveal)')
    m.uniforms.reveal={value:amount};m.userData.fade=true
   }
  }
  for(const m of [silver,jade])m.uniforms.reveal.value=amount
  render()
  lumin(960,817,915,110,'#24c5bb',.18*amount)
  mirror(819,237,.14*g(s,2.7,4.1))
  bg(0,820,1920,260,lin(0,820,0,1080,'#01060b00','#01060bc7','#01060bf1'))
  put()
  const shine=screen(root,513,224,50)
  flare(...shine,99,'#91fff7',.36*amount*(1+sin(t*1.79)))
  titleIn(g(s,2.7,3.7),()=>{txt('交付周期缩短约',960,143,55,'#ebfbff','center',570,9)})
  titleIn(g(s,3.18,4.56),()=>{
   txt(rangeL+' 个月',870,909,48,ink,'right',590)
   line([[905,907],[1012,907],[993,894]],'#62e5d5',3);line([[1012,907],[993,920]],'#62e5d5',3)
   txt(rangeR+' 个月',1058,909,48,'#82ffda','left',590)
   txt('2 个已验收项目    /    按区间中值估算',960,1003,27,'#95aebc','center',470,2)
  })
 }
}
