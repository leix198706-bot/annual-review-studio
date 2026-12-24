function futureSteps({scene,cam,put,render,screen}){
 illuminate(scene)
 const root=group(scene)
 const steps=agenda.map((v,i)=>{
   const a=group(root,-615+i*409,-336,0),h=160+i*139
   brick(a,0,h*.5,0,401,h,315,['#75a2dc','#4877e5','#234fc8','#5130cb'][i],8)
   plaque(a,0,h-91,163,349,156,()=>{
    txt('Q'+(i+1),35,44,40,'#bff9ff','left',640)
    txt(v,34,106,44,ink,'left',600)
   })
   return a
 })
 return(s,t)=>{
   paper('#dbe0f4')
   const k=1-ease(s,.17,5.59)
   home(cam,.25+.94*k,.26+.2*k,6810-4580*k,1+.34*k,-401*k)
   shadow(967,920,979,136,.38)
   steps.forEach((a,i)=>{let p=1-ease(s,.1+i*.92,1.96+i*1.11);a.position.y=-336-810*p;a.visible=p<.96})
   render();put()
   titleIn(g(s,3.72,5.13),()=>{
    txt('从试点到推广',111,126,75,navy,'left',630)
    txt('下一年度目标',116,219,38,'#435474','left',540)
   })
 }
}
function futureRoad(w){return roadMotion(w,true)}
function railway({scene,cam,render,put,screen}){
 const paths=['产品升级','实施效率','团队培养'],key=[['优化报修','设备接入','模块推广','效果复盘'],['梳理流程','工具试点','复制推广','周期评估'],['课程筹备','实战培训','跨组协作','经验沉淀']]
 const cl=[mint,lilac,'#ffc677']
 const nodes=[]
 for(let j=0;j<3;j++){
    let y=174-j*238
    for(let k of [-1,1])wire(scene,[[-565,y+k*17,0],[771,y+k*17,0]],cl[j],.47)
    for(let i=0;i<4;i++){
       let a=group(scene,-529+419*i,y,0)
       rim3(a,0,0,0,32,6,plain(cl[j]))
       marble(a,0,0,0,22,chrome(cl[j],1.3))
       nodes.push(a)
    }
 }
 return(s,t)=>{
   back(t,'#061329','#00060e','#173898')
   let k=1-ease(s,.03,4.32)
   home(cam,-k*1.42,.4*k,4820-3134*k,1+.6*k,-421*k)
   nodes.forEach((a,k)=>{a.scale.setScalar(.01+g(s,.28*(k%4)+.32*floor(k/4),2.96+.1*k))})
   render();put()
   note(s,'下一年度三条工作线','季度计划',ink,3.3)
   for(let j=0;j<3;j++){
     titleIn(g(s,3+j*.36,4.29+j*.37),()=>txt(paths[j],109,386+238*j,42,cl[j],'left',570))
     for(let i=0;i<4;i++){
        let [x,y]=screen(nodes[4*j+i])
        titleIn(g(s,2.77+i*.52,4.09+i*.54),()=>{
          txt(key[j][i],x,y+90,34,ink)
          if(!j)txt('Q'+(i+1),x,239,37,ice,'center',650)
        })
     }
     opacity(1-k,()=>flare(399+1324*((t*.26+j*.18)%1),366+j*238,69,cl[j],.8))
   }
 }
}
function futureMilestones({scene,render,cam,put,screen}){
 illuminate(scene)
 const arches=agenda.map((v,i)=>{
   const a=group(scene,(i-1.5)*432,0,0),co=['#3684ec','#834fc9','#008da7','#ff6e27'][i]
   let sign=group(a,0,69,0)
   cylinder(a,0,-219,0,12,264,'#405474')
   cylinder(a,0,-350,0,107,21,'#284772')
   brick(sign,0,0,0,305,357,51,co,39)
   plaque(sign,0,0,28,306,355,()=>{
      txt('Q'+(i+1),153,135,101,ink,'center',640,-2)
      txt(v,153,260,44,ink,'center',580)
   })
   return [a,sign]
 })
 return(s,t)=>{
   paper('#e8eff3')
   const f=1-ease(s,0,5.2)
   home(cam,1.09*f,.18,5320-f*3554,1+.29*f,-570*f)
   arches.forEach(([a,b],i)=>{
      let u=1-ease(s,i*.99,2.13+i*1.19)
      b.rotation.y=u*4.72
      a.position.z=u*818;a.position.y=u*720
      shadow(960+(i-1.5)*431,914,186,51,.18)
   })
   render();put();note(s,'下一年度里程碑','四个季度  /  四个节点',navy,3.65)
 }
}
function blueprint({scene,cam,render,put,screen}){
 let core=group(scene,0,-150,0)
 const parts=list(6,i=>{
   const a=group(core)
   const x=(i%3-1)*269,z=(i<3?-130:130),h=[217,347,227,115,229,171][i]
   a.position.set(x,0,z)
   const geo=new T.BoxGeometry(225,h,190)
   let mesh0=mesh(a,geo,new T.MeshBasicMaterial({color:0x38a6ec,transparent:true,opacity:.19}),0,h/2,0)
   const edges=new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0x91efff}))
   mesh0.add(edges)
   for(let j=22;j<h;j+=33)wire(a,[[-112,j,-95],[112,j,-95],[112,j,95],[-112,j,95],[-112,j,-95]],'#81eaff',.63)
   return a
 })
 return(s,t)=>{
   bg(0,0,W,H,lin(0,0,W,H,'#061c49','#103579','#081539'))
   let k=1-ease(s,.25,5.23)
   home(cam,.65+1.39*k,.61+.86*k,4530-2690*k,1.18+.53*k)
   parts.forEach((a,i)=>{a.scale.y=.001+o(s,.43*i,2.4+i*.57)})
   gridFloor(screen,-150,'#71caff54',98)
   render();put()
   note(s,'智慧后勤建设蓝图','下一年度规划',ink,3.11)
   for(let i=0;i<4;i++)titleIn(g(s,3.69+.48*i,4.79+.51*i),()=>{
     const x=120+i*455;txt('Q'+(i+1),x,937,39,mint,'left',640);txt(agenda[i],x+93,937,42,ink,'left',500)
   })
 }
}
