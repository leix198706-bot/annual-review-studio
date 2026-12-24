function chrono({scene,cam,screen,render,put}){
 const carrier=group(scene,0,0,0),steel=chrome('#b6bed1',.94),brass=chrome('#fbb369',1.08),black=chrome('#23303d',.47)
 const layers=list(6,()=>group(carrier))
 const rim=(i,r,b,m=steel,z=0)=>mesh(layers[i],new T.TorusGeometry(r,b,18,172),m,0,0,z)
 const plate=(i,r0,r1,m,d,z=0)=>{
   const s=new T.Shape(),h=new T.Path();s.absarc(0,0,r1,0,TAU,false);h.absarc(0,0,r0,0,TAU,true);s.holes.push(h)
   const geo=new T.ExtrudeGeometry(s,{depth:d,curveSegments:124,bevelSize:1.4,bevelSegments:2,bevelThickness:1.6})
   geo.translate(0,0,-d*.5)
   return mesh(layers[i],geo,m,0,0,z)
 }
 const dots=plain('#fce8ba'),ticks=plain('#b0bcd2'),blueGrey=plain('#495368')
 const C=(n,r,w,h,d,i,mat,z,which=()=>true)=>{
  const batch=new T.InstancedMesh(new T.BoxGeometry(w,h,d),mat,n)
  let o=new T.Object3D(),amount=0
  for(let j=0;j<n;j++)if(which(j)){
    const a=TAU*j/n
    o.position.set(r*sin(a),r*cos(a),z);o.rotation.z=-a;o.updateMatrix()
    batch.setMatrixAt(amount++,o.matrix)
  }
  batch.count=amount;layers[i].add(batch)
 }
 plate(0,269,455,black,32);rim(0,460,6,brass);C(208,455,5,21,48,0,steel,1)
 rim(1,434,12);rim(1,418,4,brass);plate(1,398,420,black,20)
 C(120,410,3.1,14,3,1,blueGrey,15)
 C(12,411,7,17,3,1,dots,18)
 plate(2,337,398,black,23);rim(2,396,3,steel,16);rim(2,343,4,steel,13)
 C(100,371,17,38,12,2,blueGrey,17)
 const lit=new T.MeshBasicMaterial({color:0xffb754})
 C(100,371,16.5,38,6,2,lit,26)
 const litSeg=layers[2].children.at(-1)
 plate(3,287,332,black,28)
 C(180,315,2.1,16,4,3,ticks,19,i=>i%5!==0)
 C(36,310,4.7,26,4,3,dots,19)
 rim(3,293,3.8,brass,14)
 plate(4,263,283,black,12);rim(4,267,3.5,steel,14)
 C(60,275,4,6,3,4,ticks,16)
 rim(5,466,2.1,steel);rim(5,475,1.5,brass)
 const cx=960,cy=540,pr=random(636),spark=list(115,()=>[pr(),pr(),pr()])
 return (s,t)=>{
   const flatten=ease(s,.35,4.01),u=1-flatten,fill=g(s,1.78,5.2),extra=g(s,5.18,6.53),burst=sin(g(s,5.03,5.85)*PI)
   fog(t,'#070813','#040608','#5b4941',914,566)
   lumin(960,517,800,777,'#cf6924',.15+burst*.14);lumin(960,540,424,403,'#241f22',.6)
   for(let m of [steel,brass,black])m.uniforms.age.value=t
   for(let i=0;i<6;i++){
     const split=1-ease(s,.46+i*.20,2.74+i*.21)
     layers[i].position.z=-78+32*i+(i-2.5)*177*split
     layers[i].rotation.z=(i%2?1:-1)*split*1.5
   }
   layers[4].rotation.z+=t*.047
   carrier.rotation.set(-.24*u,1.10*u,-.28*u)
   litSeg.count=round(100*fill)
   cam(-161*u,117*u,3030-1360*u,0,0,0,2860-1700*u)
   render();put()
   const point=(a,r,z=0,k=2)=>screen(layers[k],r*sin(a),r*cos(a),z)
   const end=point(fill*TAU,371,30)
   if(fill>0){
    const trail=list(185,(_,f)=>point(f*fill*TAU,369,32))
    opacity(.34,()=>line(trail,'#ff810c',30))
    beam(trail,'#ffe5a2',2.1,.94)
    flare(...end,110+80*burst,'#ffae53',1-g(s,5.16,5.62))
   }
   const over=sqrt(extra)*TAU*(amount-3000)/3000
   if(extra>0){
     let ex=list(90,(_,f)=>point(f*over,473,0,5))
     beam(ex,'#ff850f',15,.9);line(ex,'#fff1ab',4)
     flare(...ex.at(-1),104+burst*171,'#ff9433',.85)
     if(burst>0)for(let [f,q,a]of spark){
       const angle=f*.61-.16,d=(s-5.02)*420*q+474
       opacity(burst*.72,()=>line([point(angle,d,0,5),point(angle,d+34*a,0,5)],'#ffe190',1.7))
     }
   }
   const az=t*TAU/6-.4
   const pp=point(az,437,0,5)
   opacity(flatten,()=>{
    const trail=list(20,(_,f)=>point(az-.48+.48*f,437,0,5))
    line(trail,lin(...trail[0],...trail.at(-1),'#ff8b0800','#ffd79e'),3.5);flare(...pp,69,'#ffb25e',.84)
   })
   titleIn(g(s,2.76,3.87),()=>{
    txt('年度目标达成率',cx,433,28,'#e2ccaa','center',490,3)
    const n=(100*fill+(amount-3000)/30*extra).toFixed(1)
    txt(n+'%',cx,537,105,metal(537,98,true),'center',650,-3.5)
    titleIn(extra,()=>txt('超额 '+(amount-3000)+' 万元',cx,635,29,'#ffe3b5','center',500,1.3))
   })
   for(let i=0;i<2;i++){
     let x=i?1596:321
     titleIn(g(s,2.87+i*1.86,3.88+i*1.85),()=>{
       txt(i?'实际完成':'年度目标',x,481,31,ice,'center',470,4)
       txt(i?num(amount):'3,000',x,574,91,i?'#ffce89':ink,'center',605,-2.8)
       txt('万元',x,664,29,'#b2bccb','center',420)
       const v=i?-1:1
       line([[x+142*v,557],[x+166*v,557]],'#f7d59d85',1.8)
     })
   }
 }
}
