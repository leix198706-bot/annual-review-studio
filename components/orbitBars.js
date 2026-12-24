function orbitBars({scene,cam,eye,render,put,screen}){
 const seed=random(94565),accent=['#a58bff','#53aeff','#38fadb','#e0fc63']
 const maxAngle=PI*1.52,zero=PI*.5,X=1218,Y=541
 const radii=[178,260,342,424],step=maxAngle/1200
 const point=(k,r,d=0)=>[sin(k)*r,cos(k)*r,d]
 const clampCol='#b1dddf'
 // A fan of fine light fibres winds through the aperture, in front of the chart.
 const passage=group(scene)
 for(let i=0;i<114;i++){
   let a=i*2.4+seed()*.26,r=268+seed()*140,z=i*17
   const p=list(82,(_,u)=>point(a+u*2.44+sin(u*8)*.12,r+12*sin(u*14+a),902+u*2130))
   wire(passage,p,accent[i%4],seed()*.37+.045)
 }
 const tunnels=list(16,(j,u)=>{
   let obj=group(passage,0,0,930+u*1840)
   const col=accent[(j+1)%4],r=239+35*sin(9*u)
   for(let i=0;i<5;i++){
     const a=2*.21*i+.68*j,b=.39+.19*sin(j*24)
     mesh(obj,new T.TorusGeometry(r+9*i,i==1?2.6:.92,6,70,b+.52),plain(col)).rotation.z=a
   }
   return obj
 })
 const nodes=[]
 for(let i=0;i<1900;i++)nodes.push(...point(seed()*TAU,176+seed()*468,918+seed()*1842))
 const specks=new T.BufferGeometry();specks.setAttribute('position',new T.Float32BufferAttribute(nodes,3))
 passage.add(new T.Points(specks,new T.PointsMaterial({color:0xc3fff7,size:1.36,opacity:.81,transparent:true})))
 const rings=values.map((val,i)=>{
    const root=group(scene),r=radii[i],limit=step*val
    const paint=material(`
      uniform vec3 hue;uniform float end;uniform float hand;
      void main(){
       float x=v.x,y=v.y;
       if(x>end)discard;
       float wave=fract(y*17.+.22*sin(x*43.+age*2.+y*8.));
       float lines=1.-smoothstep(.12,.48,abs(wave-.5));
       float c1=floor(y*17.);
       float brig=.59+.22*sin(c1*6.345+x*19.+age*1.33)+.11*cos(c1*2.13+age*.56);
       float pulses=pow(.5+.5*cos(x*26.-age*3.+3.5*sin(c1*2.78)),14.);
       float b=.51+.26*cos(6.28*(y-.53));
       float light=.59*exp(-abs(y-.96)*71.)+.72*exp(-abs(y-.04)*68.);
       float front=exp(-abs(x-end)*46.);
       float lit=.17+brig*b*(.71+.7*lines)+.35*pulses;
       float peak=smoothstep(.82,1.,lit);
       vec3 col=hue*(lit+.12)+vec3(.94,1.,.94)*(peak*.23+.22*pulses+light+.65*front);
       col+=vec3(.05,.055,.05)*step(.98,fract(c1*.934+.2));
       gl_FragColor=vec4(col,1.);
      }`,{hue:{value:rgb(accent[i])},end:{value:.001},hand:{value:i}},{side:T.DoubleSide})
    function strip(material,width,angle,z,amount){
      let xyz=[],uv=[],idx=[],n=310
      for(let k=0;k<=n;k++){
        for(let j=0;j<=amount;j++){
          const p=j/amount,a=k/n
          xyz.push(...point(a*angle,r-width/2+p*width,z+sin(PI*p)*8))
          uv.push(a,p)
          if(k&&j){
            let w=amount+1,m=w*k+j
            idx.push(m-w-1,m-w,m,m-w-1,m,m-1)
          }
        }
      }
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
      mesh(root,geo,material)
    }
    strip(new T.MeshBasicMaterial({color:0x112629,side:T.DoubleSide,transparent:true,opacity:.68}),51,maxAngle,-10,1)
    strip(paint,51,limit,0,10)
    const strings=[]
    for(let j=0;j<14;j++){
      const rad=r-22+j*3.4
      let w=wire(root,list(214,(_,u)=>point(u*limit,rad+3.2*sin(j*.71+u*24),8+3*sin(j*1.69+13*u))),j%5?'#fafffe':accent[i],.25)
      strings.push(w)
    }
    const tip=mesh(root,new T.SphereGeometry(5.24,16,12),plain('#ffffff'))
    return {i,r,root,val,limit,paint,tip,strings}
 })
 let stars=list(580,()=>[seed()*1920,seed()*1080,seed(),seed()])
 return (s,t)=>{
   let f=ease(s,2.4,5.96),pass=ease(s,-.45,2.56),dive=1-f,tilt=.99*g(s,1.52,2.97)*dive
   let distance=mix(2780,694,pass)+f*3000
   let tx=(-258/.946*f+55*sin(s*3)*dive*pass),ty=f+18*cos(s*3.2)*dive
   let focus=mix(938,1162,pass)*(1-f)+distance*.946*f
   let roll=2.43*(1-pass)-.65*g(s,1.26,3.33)*dive
   fog(t,'#010b11','#01050b','#03675c',1210,586)
   lumin(735,374,1135,950,'#2234ac',.24)
   lumin(1438,356,863,779,'#446900',.22)
   for(const [x,y,a,p] of stars){
     const k=1+(1-pass)*(.63*sin(t*1.4+p))
     opacity(.14+.44*p,()=>disk((x-960)*k+960,(y-540)*k+540,1.32*a+.32,'#adfffb'))
   }
   passage.visible=s<2.74
   passage.rotation.z=-s*.3
   tunnels.forEach((m,i)=>m.rotation.z=t*(i%2?.38:-.24)+i*.32)
   for(let {i,root,tip,r,limit,paint,strings} of rings){
     const active=.002+.998*ease(s,-.54+i*.22,4.17+.43*i)
     root.position.z=(-3+i)*108*dive
     root.rotation.set(.49*sin(i*1.97)*dive,-.25*cos(i*2.25)*dive,(-1.71+.8*i)*dive)
     paint.uniforms.end.value=active;paint.uniforms.age.value=t+1.47*i
     strings.forEach(w=>w.geometry.setDrawRange(0,floor(214*active)))
     tip.position.set(...point(limit*active,r,7))
   }
   cam(tx+distance*sin(tilt),ty+.27*distance*sin(tilt),distance*cos(tilt),tx,ty,0,focus,roll)
   render();put()
   if(s<2.25)lumin(960,540,910,710,'#20aacc',.42*(1-pass))
   const done=g(s,5.42,6.28)
   for(let {i,root,val,r,tip,limit} of rings){
      let xy=screen(tip)
      const col=accent[i],pulse=.58+.16*sin(t*2.8+i)
      if(s>.44){
        const light=g(s,.44,1.72)
        lumin(...xy,127,127,col,.60*light);flare(...xy,80,col,pulse*light)
      }
      opacity(done,()=>{
        for(let k=0;k<26;k++){
          const a=limit*(k/26+t*(.1+.022*i))%limit
          const [x,y]=screen(root,...point(a,r+28+6*cos(k*14+i),0))
          disk(x,y,k%3===0?2.24:1.25,k%3===0?col:'#ffffff88')
        }
        const lx=112+(i%2)*324,ly=599+floor(i/2)*200
        txt(quarters[i],lx+33,ly,35,'#cadcde','left',510,1)
        disk(lx+9,ly,10,col)
        txt(num(val),lx,ly+86,80,col,'left',635,-2.5)
        txt('Q'+(i+1),X-22,Y-r*.946,25,col,'right',620)
      })
   }
   opacity(done,()=>{
      const ray=(a,r)=>[X+sin(a)*r*.946,Y-cos(a)*r*.946]
      for(let j=0;j<=120;j++){
         const a=step*10*j,long=j%10===0
         line([ray(a,466),ray(a,long?482:471)],long?'#b3dfddca':'#9cf8ee64',long?2.35:1.6)
      }
      for(let j of [0,200,400,600,800,1000,1200]){
        let a=j*step;const [x,y]=ray(a,511)
        txt(num(j),x,y,24,j===1000?'#edfe99':'#aad1d5','center',530)
      }
      let a=1000*step
      c.setLineDash([4,7]);line([ray(a,148),ray(a,466)],'#f8ffeaa3',1.92);c.setLineDash([])
   })
   titleIn(g(s,4.92,6.08),()=>{
      txt('全年销售额',X,Y-79,27,'#b5dbdd','center',530,2)
      txt(num(values.reduce((a,b)=>a+b)),X,Y,80,ink,'center',620,-1.8)
      txt('万元',X,Y+70,26,'#c6e5e5','center',500,2)
   })
   titleIn(g(s,4.77,5.82),()=>{
     txt('第四季度',110,181,85,ink,'left',610,2)
     txt('首次突破千万',106,304,96,'#e2fc7f','left',655,-1.2)
     txt('季度销售额   /   万元',115,440,35,'#afd2d7','left',480,2)
   })
 }
}
