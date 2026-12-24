function swarm({scene,cam,render,put}){
 const r=random(167),pts=numberMask(6),geo=new T.BufferGeometry(),orig=[],dest=[],cold=[]
 for(const [x,y] of pts){
    let a=r()*TAU,rad=r()*1490+300
    orig.push(cos(a)*rad,sin(a)*rad,(r()-.51)*1800)
    dest.push(x+r()*2,y+r()*2,r()*37-20);cold.push(r(),r(),r())
 }
 for(const [key,values] of [['position',dest],['origin',orig],['rnd',cold]])geo.setAttribute(key,new T.Float32BufferAttribute(values,3))
 const shader=new T.ShaderMaterial({uniforms:{age:{value:0},speed:{value:0},px:{value:1}},vertexShader:`
  attribute vec3 origin;attribute vec3 rnd;uniform float age;uniform float speed;uniform float px;varying vec4 tone;
  void main(){float r=smoothstep(.04+rnd.x*.4,.64+rnd.z*.31,speed);vec3 p=mix(origin,position,r);
    float a=(1.-r)*(2.3+.7*cos(rnd.y*19.+age));p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;
    vec4 pos=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*pos;
    gl_PointSize=px*(6.3+6.2*rnd.z)*clamp(2000./-pos.z,.79,2.);
    tone=vec4(mix(vec3(.31,.51,1.),vec3(1.,.38,.91),.54+.4*sin(age*.7+position.x*.004))+vec3(.21*rnd.x),.84+.16*sin(age*2.+rnd.z*10.));}`,fragmentShader:`varying vec4 tone;void main(){gl_FragColor=vec4(tone.rgb,tone.a*(1.-smoothstep(.25,.5,length(gl_PointCoord-.5))));}`,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const cloud=new T.Points(geo,shader);cloud.frustumCulled=false;scene.add(cloud)
 return (s,t)=>{
   let k=1-ease(s,0,4.9);back(t,'#0c0420','#020415','#5334bb');fieldStars(t)
   home(cam,k*.86,.22*k,2420-600*k,1.03+.15*k,0,0,0,-.44*k)
   shader.uniforms.age.value=t;shader.uniforms.px.value=buffer.width/W;shader.uniforms.speed.value=fit(s/4.57)
   render();put();tag50(s,'#ece6ff')
 }
}
function reels({scene,cam,render,put}){
 illuminate(scene)
 const rolls=[5,0,0].map((goal,i)=>{
   let rotor=group(scene,(i-1)*458,0,0)
   cylinder(rotor,0,0,0,321,407,'#252322').rotation.z=PI/2
   for(let j=0;j<6;j++){
    let a=j*TAU/6,box=group(rotor,0,sin(a)*302,cos(a)*302)
    box.rotation.x=-a
    brick(box,0,0,0,397,333,32,'#292927',19)
    plaque(box,0,0,18,395,330,()=>{
      box2(0,0,395,330,18,lin(0,0,0,330,'#504f4c','#1d1c1d','#383537'))
      txt(i===2?'%':(goal+j)%10,197,170,311,i===2?'#ffb755':'#fff6df','center',720,-5)
      bg(0,163,395,6,'#09080c');bg(0,169,395,2,'#ffffff55')
    })
   }
   return rotor
 })
 for(let x of [-686,-229,229,686]){
  brick(scene,x,0,50,37,620,603,'#3c393a',14)
  for(let y of [-226,226])marble(scene,x,y,358,12,'#f2b05c')
 }
 return(s,t)=>{
  back(t,'#211512','#08080d','#733619')
  const k=1-ease(s,.22,4.55);home(cam,.89*k,.38*k,3300-k*1320,1.02+k*.53,-290*k)
  rolls.forEach((a,i)=>{a.rotation.x=-(2+i)*TAU*(1-ease(s,0,2.6+i*.82))+.09*sin(g(s,2.48+i*.82,3.1+i*.82)*TAU)})
  render();put()
  opacity(g(s,2,3.1),()=>{
    bg(0,0,W,333,lin(0,0,0,333,'#150f12','#160f15','#201414','#432e22'))
    bg(0,746,W,340,lin(0,746,0,1080,'#36251e','#190f12','#090810'))
    for(let y of [330,745])bg(0,y,W,8,lin(0,y,0,y+8,'#441f0b','#eabc85','#4a2318'))
  });tag50(s,'#ffedd5')
 }
}
function boxes({scene,cam,render,put}){
 illuminate(scene)
 const raw=numberMask(25),b=scatterBox(scene,raw.length,new T.BoxGeometry(22,22,25),paint3('#ffffff',65))
 const rand=random(1),pts=raw.map(([x,y],i)=>{
  b.m.setColorAt(i,new T.Color(x>175?['#f88336','#ff5b35','#f7a336'][i%3]:['#083bdf','#447ffa','#1421a1'][i%3]))
  return [x,y,rand()*2160,rand()*850,rand()*1.3]
 })
 return(s,t)=>{
   paper('#dae8fe');let k=1-ease(s,.2,4.81)
   home(cam,-1.07*k,.84*k,4250-2100*k,1.09+k*.47,200*k,290*k)
   pts.forEach(([x,y,a,z,f],i)=>{
    const v=1-ease(s,.4+f+y*.0025,3.75+f+y*.0025)
    b.set(i,x-v*430*sin(f*10),y+v*(670+a),v*z+4*sin(x*.27+i),1,1.1*v,v*f*2,v*f)
   })
   b.ready();shadow(960,836,817,59,.28);render();put();tag50(s,navy)
 }
}
function typeClose(){
 return (s,t)=>{
   bg(0,0,W,H,'#f6ecdd')
   const k=1-ease(s,.1,3.7)
   for(let i=0;i<17;i++)opacity(.18,()=>line([[0,i*75+14],[1920,i*75+14]],'#c3a693',1))
   place(960+193*k,540,1+1.68*k,()=>{
     c.transform(1,0,-.13,1,0,0)
     for(let j=3;j>=0;j--){
       opacity(j===0?1:.15,()=>txt('50%',-j*18*k*5,14+74*k*j,682,j?'#eb3918':lin(-400,0,650,0,'#1f1a19','#1f1a19','#ef3313'),'center',800,-29))
     }
   },-.47*k)
   titleIn(g(s,3,4.1),()=>{
     txt('交付周期缩短约',111,100,61,'#271d1a','left',655)
     txt('2 个验收项目   /   按区间中值估算',1799,111,29,'#503834','right',530)
     bg(110,920,1700,4,'#2a2120');txt(rangeL+' 个月    →    '+rangeR+' 个月',112,985,48,'#342320','left',650)
   })
 }
}
function levitate({scene,cam,render,put}){
 illuminate(scene)
 const m=[-461,0,461].map((x,i)=>{
    const base=group(scene,x,0,0)
    let ball=marble(base,0,0,0,207,chrome(['#079ba6','#284eb0','#6631b9'][i],.89))
    rim3(base,0,0,14,217,3,plain('#8dd9f8'))
    plaque(base,0,0,213,395,380,()=>txt('50%'[i],197,202,300,'#fff','center',685))
    return [base,ball]
 })
 return(s,t)=>{
   back(t,'#061f31','#040714','#034969')
   let k=1-ease(s,.2,4.7);home(cam,-k*1.45,.1*k,3820-1800*k,1.05+.55*k)
   m.forEach(([b,a],i)=>{
     let q=1-ease(s,.36*i,3.56+.48*i)
     b.position.set((i-1)*453+302*q*sin(2*i),23*sin(t*1.7+i*1.88)+q*455*cos(i*3),q*817*cos(s+i))
     b.rotation.y=5*q;a.material.uniforms.age.value=t+i;lumin(960+(i-1)*481,816,236,38,'#33bffe',.36)
   })
   render();put();tag50(s)
 }
}
