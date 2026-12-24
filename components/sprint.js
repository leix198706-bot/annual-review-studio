function sprint({scene,cam,render,put,screen}){
 const start=-650,unit=1.088,gate=start+unit*1000,seed=random(6117)
 const lanes=[-198,-18,162,342]
 const snow='#e9ecf3',red='#ff3622'
 function coat(hex,hard=.48){
   return material(`
    uniform vec3 color;uniform float polish;
    float spot(float x,float y,float d){return exp(-pow(abs(x-y)/d,2.));}
    void main(){
      vec3 N=normalize(nrm);vec3 v0=normalize(seen);vec3 r=reflect(-v0,N);
      float t=max(0.,dot(N,normalize(vec3(-.35,.58,.7))));
      float diff=.42+t*.69;
      float spec=.34*spot(r.y,.8,.21)+.68*spot(r.x+r.z*.26,-.22,.079)+.74*spot(r.y,.13,.043);
      float edge=pow(1.-abs(dot(N,v0)),3.);
      vec3 col=color*diff+vec3(.88,.91,1.)*polish*(.43*edge+spec+.18*t*t);
      gl_FragColor=vec4(col,1.);
    }`,{color:{value:rgb(hex)},polish:{value:hard}},{side:T.DoubleSide})
 }
 const rubber=coat('#191c22',.085),carbon=coat('#252932',.24),trim=coat('#8d939c',.42),midnight=coat('#081024',.86),white=coat('#f2f4f8',.37),engineRed=coat('#ff2a14',.4)
 const rect=new T.BoxGeometry(1,1,1),blob=new T.SphereGeometry(1,32,18)
 function block(a,x,y,z,w,h,d,m){const b=mesh(a,rect,m,x,y,z);b.scale.set(w,h,d);return b}
 function oval(a,x,y,z,w,h,d,m){const b=mesh(a,blob,m,x,y,z);b.scale.set(w,h,d);return b}
 function shell(a,rows,m,z=0){
    const points=[],indices=[],n=28
    for(const [i,[x,y,h,w]] of rows.entries())for(let j=0;j<n;j++){
      const A=TAU*j/n,q=cos(A),r=sin(A),f=x=>Math.sign(x)*Math.pow(abs(x),.72)
      points.push(x,y+h*f(q),z+w*f(r))
      if(i){
       let v=(i-1)*n+j,e=(i-1)*n+(j+1)%n
       indices.push(v,e,v+n,e,e+n,v+n)
      }
    }
    let geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(indices);geo.computeVertexNormals()
    return mesh(a,geo,m)
 }
 function racer(hot){
   let root=group(scene),hull=hot?engineRed:white
   const cage=group(root)
   block(cage,-5,4.5,0,116,2.5,45,carbon)
   block(cage,0,5.6,0,85,2,53,rubber)
   shell(cage,[[-73,9,2,3],[-59,10,4.1,9],[-28,14,9.6,14],[-4,14,10,13],[21,14,8,11],[53,11,5.2,7],[72,8,4,5.2],[77,6,1.6,3.9],[78,6,0,0]],hull)
   shell(cage,[[-61,14,.5,1],[-43,17,3.4,4],[-26,21,6,6.4],[-17,23,9.2,5.5],[-14,23,7.8,5.4],[-10,19,1,1]],hull)
   oval(cage,-12.9,27,0,1.2,4.2,4.5,rubber)
   oval(cage,1,22,0,14.9,5.2,9.6,carbon)
   oval(cage,1.4,23.4,0,10.8,6.7,7.95,midnight)
   oval(cage,0,26.6,0,7,5.7,6.6,hot?white:engineRed)
   oval(cage,5.3,27,0,3.1,2.35,6.57,midnight)
   let halo=mesh(cage,new T.TorusGeometry(9.9,1.24,8,36),carbon,4,27.7,0)
   halo.rotation.x=PI/2;halo.scale.x=1.34
   block(cage,17.5,24.9,0,1.25,7,1.75,carbon).rotation.z=.24
   for(let h=0;h<3;h++){
     block(cage,68+h*4,8.3-h*1.96,0,5.92,1.35,69,h==1?hull:carbon).rotation.z=-.24
     block(cage,-74+h*4.6,28-h*2,0,6,2.1,52,h==0?hull:carbon).rotation.z=-.32
   }
   block(cage,-70,15,0,3,20,3,carbon)
   block(cage,44,18.3,0,29,1.27,1.2,carbon).rotation.z=-.105
   const tires=[]
   for(const side of [-1,1]){
     const z=q=>side*q
     shell(cage,[[-49,10,1,2],[-24,11,5,5],[-5,12,7,7],[11,12,7.4,7.9],[15,12,4.8,4.7],[15.1,12,0,0]],hull,z(15.1))
     oval(cage,14,13.5,z(16.6),2,4.3,6,carbon)
     block(cage,-10,6.9,z(22.4),48,1.5,3.2,hull)
     block(cage,-5,18,z(17),24,1,2.8,hot?white:engineRed).rotation.z=.07
     block(cage,-70,22.5,z(26),16,15,1.7,hull)
     block(cage,71.5,7,z(35),17,9,1.5,hull)
     for(const x of [-49,48]){
      const w=x<0?17:14,d=x<0?13.5:12.6
      const tire=group(cage,x,d,z(28.5));tires.push(tire)
      const cyl=mesh(tire,new T.CylinderGeometry(d,d,w,42),rubber)
      cyl.rotation.x=PI/2
      for(const s of [-1,1]){
       mesh(tire,new T.TorusGeometry(d-1,1,8,40),rubber,0,0,s*w*.47)
      }
      let disc=mesh(tire,new T.CylinderGeometry(d*.67,d*.67,2,36),carbon,0,0,z(w/2))
      disc.rotation.x=PI/2
      mesh(tire,new T.TorusGeometry(d*.81,.57,6,40),plain('#e5bd65'),0,0,z(w/2+.25))
      mesh(tire,new T.TorusGeometry(d*.58,.46,6,40),trim,0,0,z(w/2+1.25))
      for(let j=0;j<5;j++)block(tire,0,0,z(w/2+1.39),14,.72,.42,trim).rotation.z=PI*j/5
      oval(tire,0,0,z(w/2+1.74),2.1,2.1,1.4,hull)
      for(let j of [-1,1]){
        const a=block(cage,x+j*6,10,z(16),2.2,2.3,23,carbon)
        a.rotation.y=side*j*.47
      }
     }
   }
   block(cage,-74,10,0,3,4.1,6.5,plain('#ff2006'))
   return {root,tires}
 }
 function plane(parent,w,h,m,x,y,z){const ob=mesh(parent,new T.PlaneGeometry(w,h),m,x,y,z);ob.rotation.x=-PI/2;return ob}
 const road=cv(4096,2048)
 const old=c;c=road.getContext('2d');c.translate(2048,1024)
 bg(-2048,-1024,4096,2048,lin(0,-840,0,680,'#060708','#14171c','#191a1e','#0a0b10'))
 for(let z of lanes){
   bg(-2048,z-88,4096,176,lin(0,z-86,0,z+86,'#111217','#24252a','#15161c'))
   for(let l of [-1,1]){
      for(let i=0;i<53;i++){
       let y=z+l*(21+seed()*19)
       bg(-2048,y,4096,1+seed()*2,'#00000010')
      }
   }
   for(let j=-2000;j<2000;j+=94)bg(j,z-91,54,1.7,'#e4e8ff57')
   bg(start-1,z-89,2.2,178,'#e7ecff88')
   for(let i=0;i<2;i++)for(let j=0;j<18;j++){
     bg(gate-10+i*10,z-90+10*j,10,10,(i+j)%2?'#ede8dcad':'#101114ef')
   }
   for(let i=0;i<31;i++){
     const x=start+unit*i*50
     bg(x,z+76,i%4?1:2,i%4?6:10,i%4?'#ffffff26':'#ffffff55')
   }
 }
 for(const zz of [-311,453]){
  for(let j=-2100;j<2100;j+=63){
   const cc=j%126===-84||j%126===42?'#f33b27':'#eae9ec'
   poly([[j,zz-8],[j+63,zz-8],[j+48,zz+8],[j-15,zz+8]],'#37373d')
   poly([[j,zz-8],[j+30,zz-8],[j+15,zz+8],[j-15,zz+8]],cc)
  }
  bg(-2048,zz-12,4096,1.6,'#ffffff75')
 }
 for(let j=0;j<194000;j++)bg(4000*seed()-2000,seed()*1410-710,seed()*2.1,1.07,seed()>.47?'#ffffff0a':'#0000003f')
 c=old
 const roadtex=new T.CanvasTexture(road);roadtex.colorSpace=T.SRGBColorSpace;roadtex.anisotropy=8
 plane(scene,4096,2048,new T.MeshBasicMaterial({map:roadtex}),0,0,0)
 const arena=group(scene)
 const nearGroup=group(arena)
 const lamps=[],lightbar=plain('#fff5dd'),lampred=plain('#ff3415'),rail=plain('#464856'),darkWall=plain('#11121a')
 for(let z of [-361,503]){
    block(arena,0,24,z,4000,47,9,darkWall)
    for(let y of [8,20,30,44])block(arena,0,y,z,4000,2.5,10.5,y===20?lampred:rail)
    for(let j=-6;j<=14;j++){
       const x=j*165
       block(arena,x,51,z,120,4,11,lampred)
       if(j%2===0){
         const post=z>0?nearGroup:arena
         block(post,x,97,z,4,109,4,rail)
         block(post,x,149,z,92,10,11,lightbar)
         lamps.push([x,149,z])
       }
    }
 }
 const cars=lanes.map((z,i)=>{
    const hot=i===3
    const obj=racer(hot)
    const mat=material(`
      uniform vec3 color;uniform float span;
      void main(){
        float y=abs(v.y-.5)*2.;
        float x=(1.-v.x)*span;
        float outglow=1.-smoothstep(.51,1.,y);
        float fade=1.-smoothstep(.40,.44,y);
        float stripe=.07*sin(x*.022+age*6.+floor(v.y*110.)*55.)+.06*cos(x*.047+age*7.+floor(v.y*87.)*67.);
        float glow=.45*exp(-abs(y-.41)*104.)+.15*exp(-abs(y-.30)*30.);
        vec3 col=color*(.17+(.46+.6*v.x+stripe)*fade+.56*exp(-x/215.))+vec3(1.,.89,.78)*glow;
        gl_FragColor=vec4(col,outglow*min(.92,.19+.68*fade+glow+.7*exp(-x/148.)));
      }`,{color:{value:rgb(hot?'#ff220e':'#a7bdde')},span:{value:1}},{transparent:true,depthWrite:false})
    const trail=plane(scene,1,157,mat,0,.34,z)
    plane(obj.root,236,115,material(`void main(){vec2 a=abs(v-.5)*2.;float d=pow(a.x,3.)+pow(a.y,3.);gl_FragColor=vec4(0.,0.,0.,.92*(1.-smoothstep(.14,.67,d)));}`,{},{transparent:true,depthWrite:false}),0,.7,0).renderOrder=2
    return {...obj,i,z,mat,trail}
 })
 const streaks=list(95,()=>[seed(),seed(),seed()])
 return(s,t)=>{
   bg(0,0,W,H,'#08090c')
   const crane=ease(s,1.33,5.17),rise=ease(s,.72,5.05),res=g(s,4.12,5.45)
   let aimX=0
   for(let {i,z,root,tires,mat,trail} of cars){
     const d=values[i]*unit*(.093+.907*(.34*g(s,-1.27,4.24)+.66*g(s,.53,5.65)))
     if(i===3)aimX=start+d-56
     root.position.set(start+d-76,1,z)
     tires.forEach(a=>a.rotation.z=-d/13)
     mat.uniforms.age.value=t;mat.uniforms.span.value=d
     trail.scale.x=d;trail.position.x=start+d*.5
   }
   const distance=mix(278,4700,crane),scale=1+3.44*(1-rise),pitch=.23+1.34*rise
   const x=aimX*(1-crane),z=342*(1-crane),az=(1.33-.69*g(s,0,3.45))*(1-crane)
   cam(x-distance*cos(pitch)*sin(az),distance*sin(pitch)+16*(1-crane),z+distance*cos(pitch)*cos(az),x,15*(1-crane),z,distance*scale,-.085*sin(PI*ease(s,0,4.6)))
   nearGroup.scale.y=max(.001,1-ease(s,.48,1.85));nearGroup.visible=s<1.85
   arena.scale.y=max(.0001,1-g(s,1.98,3.77));arena.visible=s<3.77
   bg(0,0,W,450,lin(0,0,0,450,"#030307","#36384b"));render();put()
   if(arena.visible){
     for(const a of lamps){
       if(a[2]>0&&!nearGroup.visible)continue
       let [xx,yy]=screen(a[2]>0?nearGroup:arena,...a)
       if(a[0]<x-100||xx<-100||xx>2000||yy<0||yy>1070)continue
       lumin(xx,yy,137,65,'#a9b5ff',.47*arena.scale.y);lumin(xx,yy,214,7,'#fff6ee',.49*arena.scale.y)
     }
   }
   for(const [j,h,q] of streaks){
     const a=((j+1.1*t)%1)*1450
     opacity((1-rise)*q*.56,()=>line([[960-a,300+1600*h],[960-a-580*q,300+2100*h]],h>.5?'#ff2912':'#fff7e2',q*1.75))
   }
   for(let {i,root} of cars){
     let pt=screen(root,-79,9,0)
     lumin(...pt,255-160*crane,64-24*crane,i===3?'#ff2104':'#d0e5ff',.55)
   }
   opacity(1-res,()=>bg(0,0,1920,300,lin(0,0,0,300,'#07080ea9','#07080e00')))
   titleIn(g(s,.17,.86)*(1-g(s,2.55,3.56)),()=>{
      bg(109,88,77,9,red);txt('第四季度   /   销售额',108,145,42,ink,'left',590)
   })
   titleIn(res,()=>{
     for(let i=0;i<3;i++)poly([[99+i*31,85],[120+i*31,85],[92+i*31,154],[71+i*31,154]],i===2?'#ff7053':red)
     layer(()=>{c.transform(1,0,-.17,1,19,0);txt('第四季度，首次冲破千万',219,118,79,ink,'left',690,-1)})
     txt('季度销售额   /   万元',1818,94,29,'#bdbecc','right',530,1.7)
     txt('1,000 万',960+gate,181,32,'#f7d5c9','center',650)
   })
   for(let {i,z} of cars){
     let y=screen(null,start,0,z)[1]
     titleIn(g(s,3.98+.26*i,4.95+.27*i),()=>{
       txt(quarters[i],248,y,41,i===3?'#ff6957':snow,'right',570,2)
       place(960+start+unit*values[i]+(values[i]===900?151:24),y,1,()=>{c.transform(1,0,-.15,1,0,0);txt(num(values[i]),0,0,i===3?78:65,i===3?'#ff523a':ink,'left',740,-2)})
     })
   }
   const lead=screen(cars[3].root,76,2,0),hit=Math.exp(-(((cars[3].root.position.x+76-gate)/56)**2))
   flare(...lead,221,'#ff5432',hit*.86)
   opacity(hit,()=>{for(let j=0;j<46;j++){
      const a=j*2.4,d=51+114*sin(17*j+s*7)
      line([[lead[0]+d*cos(a),lead[1]+d*sin(a)],[lead[0]+(d+22)*cos(a),lead[1]+(d+22)*sin(a)]],'#ffbd7a',2.5)
   }})
 }
}
