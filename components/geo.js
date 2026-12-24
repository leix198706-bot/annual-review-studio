// Natural Earth physical land polygons (1:110m). City locations rounded for this schematic.
const places=[['北京',116.4,39.9],['上海',121.47,31.23],['深圳',114.06,22.54]]
function landPaint(project,fill,lineColor){
 for(let polygon of land){
   const p=polygon.map(([lng,lat])=>project(lng,lat))
   poly(p,fill,lineColor,1.38)
 }
}
function locationList(s,x=1250){
 places.forEach(([name],i)=>titleIn(g(s,2.3+.61*i,3.59+.6*i),()=>{
   const y=419+i*159
   disk(x,y,10,[mint,sky,gold][i]);txt(name,x+35,y,40,ink,'left')
   txt(cities[i]+' 家',1796,y,64,[mint,sky,gold][i],'right',640)
 }))
}
function planet({scene,render,cam,put,screen}){
 const globe=group(scene,-328,-29,0)
 const project=(lng,lat)=>[2048+lng*4096/360,1024-lat*2048/180]
 const map=canvasMap(4096,2048,()=>{
  bg(0,0,4096,2048,'#061934')
  landPaint(project,'#146080','#4999b9')
  for(let j=-90;j<90;j+=5)line([[0,project(0,j)[1]],[4096,project(0,j)[1]]],'#a1f4ff39',1.6)
  for(let j=-180;j<=180;j+=5)line([project(j,90),project(j,-90)],'#a1f4ff39',1.6)
  const seed=random(266)
  for(let j=0;j<5000;j++)disk(seed()*4096,seed()*2048,seed()*2.5+.3,'#ccfcff35')
 })
 const orb=mesh(globe,new T.SphereGeometry(407,130,92),new T.MeshBasicMaterial({map}))
 const rim=material(`void main(){float d=pow(1.-abs(dot(normalize(seen),normalize(nrm))),2.5);gl_FragColor=vec4(.26,.86,1.,d*.74);}`,{},{transparent:true,depthWrite:false})
 mesh(globe,new T.SphereGeometry(408,124,88),rim)
 const pins=places.map(([name,lng,lat],i)=>{
   const a=lng*PI/180,b=lat*PI/180,r=416
   return marble(globe,r*cos(b)*cos(a),r*sin(b),-r*cos(b)*sin(a),7,plain([mint,sky,gold][i]))
 })
 return(s,t)=>{
   let q=1-ease(s,0,4.34),zoom=sin(PI*g(s,.95,5.79))
   back(t,'#031321','#00020c','#203b78');fieldStars(t)
   globe.rotation.set(.543-.25*q,-PI/2-2.045+q*2.29,0)
   home(cam,0,0,4120,1+.76*zoom,-350*zoom,0,0,-.14*q)
   lumin(635,568,621+440*zoom,626+430*zoom,'#1a92f5',.66)
   render();put()
   pins.forEach((m,i)=>opacity(g(s,2.82+.48*i,3.54+.49*i),()=>{
     const [x,y]=screen(m),tone=[mint,sky,gold][i]
     flare(x,y,50,tone,.76);disk(x,y,8,tone);arc(x,y,15+sin(t*3+i)*8,0,TAU,tone,2)
   }))
   titleIn(g(s,4.05,5.38),()=>{
     txt('客户覆盖 3 座城市',1208,184,55,ink,'left',600)
     txt('共 '+cities.reduce((a,b)=>a+b)+' 家客户',1210,270,38,ice,'left')
     txt('模拟客户数据   /   城市示意',1211,918,28,ice,'left')
   })
   locationList(s-1.07,1220)
 }
}
function flatmap(){
 return (s,t)=>{
   back(t,'#0a0c1b','#010a17','#152957')
   let k=1-ease(s,0,4.73),cx=116-32*k,cy=32-8*k,mul=4.74+29.25*(1-k)
   function project(a,b){return [689+(a-cx)*mul,536-(b-cy)*mul]}
   layer(()=>{
     c.beginPath();c.rect(0,0,1216,H);c.clip()
     landPaint(project,'#194472','#5eadda')
     for(let i=-90;i<=180;i+=2){
       line([project(-180,i),project(180,i)],'#a6e4ff14',1.2)
       line([project(i,-90),project(i,90)],'#a6e4ff14',1.2)
     }
     places.forEach(([name,x,y],i)=>{
       const [a,b]=project(x,y),col=[mint,sky,gold][i]
       opacity(g(s,.74+i*.72,2.7+i*.72),()=>{
         lumin(a,b,121,121,col,.53);disk(a,b,11,col)
         opacity(1-(t*.61+i*.38)%1,()=>arc(a,b,16+((t*.61+i*.38)%1)*84,0,TAU,col,3))
         opacity(1-k,()=>txt(name,a+(i===1?40:-35),b-2,36,ink,i===1?'left':'right',600))
       })
     })
     bg(953,0,263,H,lin(953,0,1216,0,'#06102500','#061025'))
   })
   bg(1216,0,704,H,'#061025')
   txt('城市客户分布',1260,202,64,ink,'left',610)
   txt('模拟数据   /   位置示意',1260,296,30,ice,'left')
   locationList(s,1260)
   titleIn(g(s,4.78,5.77),()=>txt('共 '+cities.reduce((a,b)=>a+b)+' 家客户',1262,931,43,mint,'left',590))
 }
}
function districts({scene,cam,put,render,screen}){
 illuminate(scene)
 const rand=random(849)
 const lots=places.map((city,i)=>{
   const a=group(scene,(i-1)*551,-188,0)
   brick(a,0,-15,0,470,30,470,'#d4deee',10)
   for(let j=0;j<22;j++){
      let x=(j%5-2)*84,z=(floor(j/5)-2)*86,h=39+rand()*118
      if(abs(x)+abs(z)<90)continue
      brick(a,x,h*.5,z,54+rand()*16,h,52,'#c9d7ea')
      for(let f=26;f<h-10;f+=24)brick(a,x,f,z+27,43,6,1,plain('#7992bd'))
   }
   const tower=group(a)
   const h=cities[i]*8.34
   brick(tower,0,h/2,0,95,h,96,['#5c3ef6','#006ace','#008e79'][i])
   for(let y=22;y<h;y+=18)brick(tower,0,y,49,87,5,2,plain('#d9eeff'))
   return {tower,a}
 })
 return(s,t)=>{
   paper('#e8e7fc')
   const k=1-ease(s,.21,4.85)
   home(cam,-1.36*k,.33+.66*k,6210-4150*k,1+.41*k,-371*k)
   lots.forEach(({tower,a},i)=>{tower.scale.y=.025+.975*ease(s,.5+i*.77,3.45+i*.79);shadow(...screen(a),347,151,.25)})
   render();put()
   note(s,'客户分布沙盘','模拟客户   /   城市示意',navy,3.5)
   lots.forEach(({a},i)=>titleIn(g(s,3.8+i*.44,4.8+i*.47),()=>{
     const [x,y]=screen(a,0,cities[i]*8.34,0)
     txt(cities[i]+' 家',x,y-57,66,'#1a3171','center',650)
     txt(places[i][0],x,941,43,navy,'center',610)
   }))
 }
}
