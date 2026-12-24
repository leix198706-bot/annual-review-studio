function paneGrid({scene,cam,render,put,screen}){
 illuminate(scene)
 const specs=[['参与医院项目','10 个'],['交付验收',closed+' 个'],...rowData()]
 const rows=specs.map(([name,v],i)=>{
   const a=group(scene),col=[mint,sky,violet,lemon,'#88acff','#ffa46d'][i]
   const piece=prismObject(a,489,290,32,col,7,.48)
   plaque(a,0,0,18,490,288,()=>{
      box2(0,0,490,288,14,'#0a152793')
      txt(name,40,65,37,'#e3edff','left',520)
      txt(v,36,173,89,'#ffffff','left',670,-2)
      for(let j=0;j<14;j++)bg(42+j*29,239,20,5,j%4?col:col+'77')
   })
   return [a,piece]
 })
 return(s,t)=>{
   back(t,'#051510','#040918','#134765')
   const f=1-ease(s,.22,5.22)
   rows.forEach(([a,b],i)=>{
    const k=1-ease(s,.34*i,3.48+.37*i)
    a.position.set((i%3-1)*559+232*k*cos(i*2),-57+(i<3?183:-183)+5*sin(t+i),k*(1150-i*497))
    a.rotation.set(.36*k,-1.1*k*sin(i+.73),0)
    b.userData.mat.uniforms.age.value=t+i
   })
   home(cam,.9*f,.18*f,3730-f*2150,1+.64*f,0,0,-210*f)
   render();put();note(s,'年度工作总览',closed+' 个已验收   /   '+(10-closed)+' 个实施或试运行',ink,3.7)
 }
}
function radiate({scene,cam,render,put,screen}){
 const group0=group(scene),m=chrome('#795eea')
 for(let j=0;j<9;j++)rim3(group0,0,0,-j*11,222+6*j,3.3,m)
 return(s,t)=>{
   let f=1-ease(s,.4,3.9)
   back(t,'#0d0c1c','#040514','#391b85')
   group0.rotation.set(1.35*f,-1.18*f,0);group0.position.y=-30
   m.uniforms.age.value=t
   home(cam,.28*f,.3*f,3620-f*1470,1+.92*f)
   render();put()
   const ring=roundPoint(960,570,272,t*.73);flare(...ring,87,'#be91ff')
   titleIn(g(s,1.98,3.88),()=>{
     txt('参与医院项目',960,460,34,lilac)
     txt('10',960,562,143,ink,'center',650,-5)
     txt('已验收 '+closed+'   /   实施中 '+(10-closed),960,688,26,ink)
   })
   rowData().forEach(([name,v],i)=>{
     const k=1-ease(s,.36*i+1.62,3.48+i*.48),b=i%2?1:-1,q=i<2?-1:1
     const x=960+b*614*(1-k),y=570+q*189*(1-k)
     opacity(1-k,()=>{
       const a=roundPoint(960,570,298,b*(PI/2+.61*q))
       line([a,[960+336*b,570+q*189],[x-b*175,y]],'#c3acff90',2)
       disk(...a,6,'#dac8ff')
       place(x,y,1-k*.5,()=>{
        txt(name,0,-51,35,'#bfc6ef');txt(v,0,39,81,i%2?mint:ink,'center',650)
       })
     })
   })
   note(s,'智慧医院年度成绩单','产品经理',ink,2.5)
 }
}
function miniHospital(parent,x,z,col){
 const a=group(parent,x,0,z),w=paint3('#e0e8ff'),t=paint3(col),d=plain('#234879')
 brick(a,0,0,0,236,15,176,'#96a9cd',6)
 brick(a,0,66,0,183,116,116,w,7)
 brick(a,0,131,0,192,11,122,t)
 brick(a,0,80,60,52,145,22,t)
 brick(a,0,123,74,13,38,3,w);brick(a,0,123,75,38,13,3,w)
 for(let j=0;j<3;j++)for(let h of [-1,1])brick(a,58*h,34+j*34,59,47,14,4,d)
 brick(a,0,28,76,25,38,5,d)
 return a
}
function campus({scene,cam,render,put,screen}){
 illuminate(scene)
 const hs=list(10,i=>miniHospital(scene,(i%5-2)*327,i<5?-254:186,i<closed?'#1578ff':'#ff993d'))
 return(s,t)=>{
   paper('#d4dff6')
   const k=1-ease(s,0,5.22)
   hs.forEach((a,i)=>{a.scale.y=.005+.995*o(s,i*.39,1.41+.39*i)})
   home(cam,-.95*k,.55+.86*k,5600-2850*k,1+.61*k,-350*k,74,-120*k)
   hs.forEach(a=>{const p=screen(a);shadow(...p,183,69,.32)})
   render();put()
   note(s,'10 个医院项目',closed+' 个已验收     /     '+(10-closed)+' 个实施或试运行',navy,3.23)
   rowData().forEach(([name,v],i)=>titleIn(g(s,3.86+.33*i,4.91+.33*i),()=>{
    const x=328+i*423
    txt(name,x,857,31,'#4b5d87');txt(v,x,946,75,'#163466','center',650)
   }))
 }
}
function skyline({scene,cam,render,put,screen}){
 const rand=random(117)
 function tower(x,z,w,h,k){
    const b=group(scene,x,-332,z),color=k===3?'#ee8224':'#1d62b5'
    brick(b,0,h/2,0,w,h,w,plain(k===3?'#482323':'#0c1c39'))
    const material0=canvasMap(248,round(h),()=>{
      bg(0,0,248,h,lin(0,0,248,h,color,'#081328','#112b48'))
      for(let j=0;j<h/23;j++)for(let q=0;q<9;q++)bg(8+q*26,6+23*j,21,12,rand()>.49?(k===3?'#ffc674':'#b3dbff'):'#1b3655')
      bg(0,0,245,6,'#fff')
    })
    const m=new T.MeshBasicMaterial({map:material0})
    for(let i=0;i<4;i++){
      const a=i*PI/2,side=mesh(b,new T.PlaneGeometry(w,h),m,sin(a)*(w*.5+1),h/2,cos(a)*(w*.5+1))
      side.rotation.y=a
    }
    brick(b,0,h+3,0,w+2,7,w+2,plain(k===3?'#ffe393':'#a1ffff'))
    return b
 }
 const towers=values.map((v,i)=>tower((i-1.5)*402,0,199,v*.47,i))
 for(let i=0;i<94;i++){const h=rand()*238;brick(scene,(rand()-.5)*3500,-353+h/2,-340-rand()*1340,74+rand()*95,h,121,plain(i%3?'#152646':'#13213e'))}
 return(s,t)=>{
   back(t,'#131030','#030719','#3236a2')
   const u=1-ease(s,.12,5.52)
   towers.forEach((a,i)=>a.scale.y=.09+.91*ease(s,i*.9,2.23+i*.92))
   home(cam,-1.51*u,.108-.047*u,5340-u*4290,1+.41*u,-706*u,-190*u,235*u,-.1*u)
   gridFloor(screen,-334,'#71c9ff34');render();put()
   note(s,'第四季度首次突破千万','销售额  /  万元',ink,3.89)
   towers.forEach((a,i)=>{
    const [x,y]=screen(a,0,values[i]*.47,0)
    flare(x,y,94,i===3?gold:blue,.48)
    titleIn(g(s,4.42+i*.25,5.45+i*.25),()=>{
     txt(num(values[i]),x,y-59,67,i===3?'#ffcb75':ink,'center',655)
     txt(quarters[i],x,959,36,ice)
    })
   })
 }
}
