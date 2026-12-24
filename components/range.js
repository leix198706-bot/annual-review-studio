function rangeChart({scene,cam,render,put,screen}){
 const vals=users
 function ridge(u){
  const key=fit(u)*11,j=min(10,floor(key)),t=key-j
  return -339+5.79*mix(vals[j],vals[j+1],mix(t,smooth(t),.58))
 }
 const X=u=>-772+1544*u
 // The sampled ridge is never displaced. Secondary mountain ridges occupy the foreground and distance only.
 function h(u,z){
  const a=abs(z)/1040
  const w=(16*sin(u*63+z*.018)+37*sin(23*u+z*.009)+33*cos(16*u-z*.0116)+11*sin(u*112+sin(z*.011)*5.3)+5*sin(z*.043+u*180))
  const low=94*sin(11*u-z*.006)+47*cos(u*13+z*.011)
  const v=ridge(u)-abs(z)*.54+min(1,a*4.9)*(w+low)
  return v-min(1,abs(u-fit(u))*3)*235+(z<0?min(a,1)*50:0)
 }
 const geo=new T.PlaneGeometry(1,1,276,200),v=geo.attributes.position,uv=geo.attributes.uv
 for(let i=0;i<v.count;i++){
   const u=uv.getX(i)*1.64-.32,z=(.48-uv.getY(i))*2090
   v.setXYZ(i,X(u),h(u,z),z)
 }
 geo.computeVertexNormals()
 const skin=material(`
 uniform float head;
 void main(){
   float u=(p.x+772.)/1544.;
   vec3 N=normalize(nrm);
   float d=max(0.,dot(N,normalize(vec3(-.68,.5,-.36))));
   float factor=smoothstep(-530.,220.,p.y);
   vec3 co=mix(vec3(.063,.044,.176),vec3(.493,.209,.66),factor);
   co=mix(co,vec3(.923,.405,.52),factor*factor*.76);
   float lit=1.-smoothstep(head-.02,head+.031,u);
   float glow=exp(-abs(u-head)*8.)*exp(-abs(p.z)*.004);
   vec2 uvw=v*vec2(138.,200.);
   vec2 lines=abs(fract(uvw-.5)-.5)/max(fwidth(uvw),vec2(.001));
   float stripe=1.-smoothstep(.22,.79,lines.y);
   float hair=1.-smoothstep(.19,.68,lines.x);
   float wh=sin(p.x*.018+p.z*.006+age*.53)*.14+.85;
   co*=.53+.50*d;
   co+=(stripe*.54*wh+hair*.15)*mix(vec3(.57,.52,1.),vec3(1.,.63,.52),factor);
   co+=vec3(.7,.28,.29)*exp(-abs(p.z)*.032)*lit;
   co+=glow*vec3(.45,.22,.15);
   co*=.62+.38*lit;
   co=mix(co,vec3(.10,.047,.236),.64*smoothstep(40.,1020.,-p.z));
   co=mix(co,vec3(.027,.021,.094),.90*smoothstep(135.,1020.,p.z));
   gl_FragColor=vec4(co,1.);
 }`,{head:{value:0}},{side:T.DoubleSide})
 mesh(scene,geo,skin)
 const rng=random(81)
 const points=list(1600,()=>{const u=rng()*1.2-.1,z=1060*rng()-550;return new V(X(u),h(u,z)+rng()*7,z)})
 const field=new T.Points(new T.BufferGeometry().setFromPoints(points),new T.PointsMaterial({size:2.1,color:'#ead3ff',opacity:.72,transparent:true,depthWrite:false}))
 scene.add(field)
 return (s,t)=>{
   const end=ease(s,3.25,6.88),u=ease(s,-.5,6.7),near=1-end
   fog(t,'#110921','#221531','#9c5edf',1175,250)
   lumin(1470,548,1100,490,'#dc5a60',.61);lumin(469,603,801,486,'#5c43db',.43)
   // Parallax landscape on the far side of the valley.
   for(let j=0;j<5;j++){
    const m=list(275,(_,a)=>{
      const k=a+(u*.048+.065*near)*j
      return [1920*a,564+44*j-139*a-46*cos(k*7.6+j*2)-51*cos(k*14.4+j)-28*cos(k*29+j)-14*sin(k*85+2*j)-4*sin(k*321)]})
    poly([...m,[1920,1080],[0,1080]],lin(0,300,0,1000,'#37225b6a','#180e3cda'))
    line(m,'#ffbed42b',1.1)
   }
   const attach=fit(u+.015),lookX=X(attach)*near,lookY=(ridge(attach)-45)*near-40*end
   const nearZ=610+170*u,pan=432*sin(.8+u*PI)
   cam(lookX-536*near+pan*.22*near,lookY+mix(458,1070,end),mix(nearZ,4240,end),lookX+85*near,lookY,0,mix(985,4210,end),-.075*near*sin(5*u))
   skin.uniforms.age.value=t;skin.uniforms.head.value=u;render();put()
   const pt=k=>screen(null,X(k),ridge(k)+7,0)
   const track=list(245,(_,f)=>pt(u*f))
   beam(track,'#ff814d',5);line(track,'#fff7d2',3)
   for(let j=0;j<12;j++)if(u>=j/11){
     let p=pt(j/11)
     disk(...p,7,'#ffd5a0');disk(...p,4.2,'#fff')
   }
   let focus=pt(u)
   flare(...focus,150+15*sin(t*2),'#ff9c3b',.95)
   const k=min(11,round(u*11))
   titleIn((1-g(s,4.62,5.77))*g(s,0,.55),()=>{
    bg(0,0,1920,420,lin(0,0,0,420,'#0a0829a6','#0e083000'))
    txt('月活用户    /    '+(k+1)+' 月',123,131,36,'#ffded7','left',490,2)
    txt(vals[k]+' 万',112,247,119,ink,'left',620,-2)
   })
   titleIn(g(s,5.16,6.44),()=>{
     txt('月活用户',117,124,44,'#e9daff','left',500,4)
     txt(String(users[11]),107,265,177,ink,'left',640,-4)
     txt('万',(variant?325:422),302,62,'#ffe4ca','left',550)
     txt('年末达到年初的 '+users[11]/10+' 倍',120,405,33,'#ffe1d4','left',490,1)
   })
   opacity(g(s,5.34,6.98),()=>{
    bg(0,835,W,245,lin(0,835,0,1080,'#0d082200','#0c071ac4','#09041bfa'))
    for(let j=0;j<12;j++){
      const [x,y]=pt(j/11),major=[0,3,6,9,11].includes(j)
      line([[x,947],[x,y+19]],lin(x,y, x,952,'#fff1ce88','#eadeff10','#fffae951'),1.4)
      disk(x,952,major?4:2,'#fff2dc')
      txt((j+1)+'月',x,1003,26,major?ink:'#c6b9de','center',510)
      if(major)txt(vals[j]+' 万',x,y-52,34,ink,'center',600)
    }
   })
 }
}
