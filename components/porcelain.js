// Each plate is 100 万元. Geometry is a rounded square with a ceramic bevel.
function porcelain({scene,cam,screen,render,put}){
 const unit=51,base=-320
 function tileShape(){
   const curve=new T.Shape(),k=127,r=32
   curve.moveTo(-k+r,-k);curve.lineTo(k-r,-k);curve.quadraticCurveTo(k,-k,k,-k+r)
   curve.lineTo(k,k-r);curve.quadraticCurveTo(k,k,k-r,k)
   curve.lineTo(-k+r,k);curve.quadraticCurveTo(-k,k,-k,k-r)
   curve.lineTo(-k,-k+r);curve.quadraticCurveTo(-k,-k,-k+r,-k)
   const geo=new T.ExtrudeGeometry(curve,{depth:25,bevelSize:10,bevelThickness:10,bevelSegments:9,curveSegments:10})
   geo.translate(0,0,-12.5);geo.rotateX(-PI/2)
   return geo
 }
 const plate=tileShape()
 function glaze(i){
  return material(`
   uniform vec3 body;uniform float pos;uniform float lid;uniform float lock;
   float lens(float x,float y,float n){return exp(-pow(abs((x-y)/n),2.));}
   void main(){
    vec3 eye=normalize(seen),N=normalize(nrm),r=reflect(-eye,N);
    float a=p.y/45.+.5,ac=abs(p.x)/137.;
    float side=abs(N.x)*.36;
    float face=smoothstep(.976,.999,a);
    float cap=smoothstep(.75,1.,a);
    float sheen= .3*lens(r.y,.6,.31)+.3*lens(r.x,.28,.11)+.27*lens(r.x,-.84,.12);
    float shadow= .63+.4*smoothstep(.02,.71,a);
    float glint= .34*lens(a,.79,.043)+.24*lens(a,.17,.042)+.23*lens(r.y,.85,.17);
    float rim=pow(1.-abs(dot(eye,N)),2.);
    float band=lens(p.x+30.*r.z,128.*sin(.78*age+pos*.052),21.);
    vec3 col=mix(body*.64,body*1.24, .29+.55*a+.33*pos);
    col*=shadow*(1.07-side+.19*ac);
    col+=vec3(.86,.86,1.)*(glint*.83+sheen*.24+.17*rim+band*.115);
    col+=vec3(.095,.10,.20)*cap;
    col=mix(col,mix(body,vec3(.97,.98,1.),.34+.22*pos+.08*sin(1.7*p.x/134.+age)),face*.93);
    float radial=length(p.xz);
    float etch=lens(radial,94.,1.2)+.6*lens(radial,101.,.85);
    col+=lid*face*(.20*etch+.14*(.5+.5*cos(atan(p.x,p.z)*6.+age))*(1.-smoothstep(92.,94.,radial)));
    col+=vec3(.2,.16,.42)*lock;
    gl_FragColor=vec4(col,1.);
   }`,{body:{value:rgb(['#96a9c9','#6c90e4','#4f64ef','#4924ed'][i])},pos:{value:0},lid:{value:0},lock:{value:0}})
 }
 const pieces=values.map((v,i)=>{
   const n=v/100,x=(i-1.5)*385
   const rows=list(n,(j,p)=>{
     let mat=glaze(i);mat.uniforms.pos.value=.8*p;mat.uniforms.lid.value=j==n-1?1:0
     return mesh(scene,plate,mat)
   })
   return {i,x,n,v,rows}
 })
 function shade(x,y,width,height,op){
   layer(()=>{c.translate(x,y);c.scale(width,height)
    const grad=blend(c.createRadialGradient(0,0,0,0,0,1),['#27355c','#4e489643','#8b95b500'])
    opacity(op,()=>bg(-1,-1,2,2,grad))
   })
 }
 return(s,t)=>{
   const settle=ease(s,.12,5.18),swing=1-ease(s,-.1,5.7),pitch=.217+.86*(1-ease(s,-.44,4.71))
   const aim=-580*(1-settle),ay=109*(1-settle)+13,ang=-1.47*swing,dist=mix(1210,8900,settle)
   const ratio=1.02+.84*(1-ease(s,-.2,4.94))
   const face=g(s,3.8,5.4)
   bg(0,0,W,H,lin(70,0,1610,1160,'#eff2fc','#fdfdff','#e0e6f8'))
   shade(1340,930,1310,209,.12)
   cam(aim+dist*sin(ang)*cos(pitch),ay+dist*sin(pitch),dist*cos(ang)*cos(pitch),aim,ay,0,dist*ratio,-.15*swing)
   for(const {i,x,n,rows} of pieces){
     let b=screen(null,x,base,0)
     shade(b[0]+54,b[1]+20,324,79,.28*g(s,0,2))
     shade(b[0],b[1]+5,212,57,.65*g(s,0,2))
     rows.forEach((obj,j)=>{
       let start=.25+i*.45+j*.19,finish=start+1.52
       let p=1-ease(s,start,finish),rotation=p*(2.55+.14*j+.72*cos(s*1.38+.38*j))
       const theta=1.33+.54*j+p*1.4+i*.5+.36*sin(1.9*s)*p,light=sin(PI*g(s,finish-.21,finish+.3))
       const radius=p*(148+18*j)
       obj.position.set(x+radius*cos(theta),base+unit*(j+.5)+p*(258+j*26)-light*3,radius*sin(theta))
       obj.rotation.set(.24*p*sin(theta),rotation+.14*p*cos(theta),-.46*p+.15*p*sin(theta))
       obj.material.uniforms.age.value=t;obj.material.uniforms.lock.value=light
     })
   }
   render();put()
   let label='#161e40'
   titleIn(g(s,.4,1.2)*(1-g(s,3.05,4)),()=>{
      bg(100,91,60,8,'#5238f5');txt('每片代表 100 万元',101,150,39,label,'left',590)
   })
   titleIn(face,()=>{
     txt('第四季度首次突破千万',112,114,75,label,'left',655,-1.4)
     txt('季度销售额   /   万元',116,208,32,'#424777','left',540,2)
   })
   for(let {x,i,n,v} of pieces){
     const top=screen(null,x,base+unit*n,-124),low=screen(null,x,base,138)
     const amount=g(s,3.32+i*.52,4.15+i*.52)
     titleIn(amount,()=>{
       txt(num(v),top[0],top[1]-56,i===3?84:71,i===3?'#4623db':label,'center',680,-2)
       if(s>3.96)opacity(g(s,4,4.92),()=>txt(quarters[i],low[0],963,36,label,'center',520,2))
     })
   }
 }
}
