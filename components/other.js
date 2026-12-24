function delivery({scene,render,cam,screen,put}){
 illuminate(scene)
 const pos=[-657,-221,215,651]
 const rollers=list(29,i=>{
   const a=cylinder(scene,(i-14)*56,-133,0,26,321,'#516483')
   a.rotation.x=PI/2
   return a
 })
 for(let j of [-1,1])brick(scene,0,-153,154*j,1681,66,20,'#172e54',5)
 const work=group(scene)
 brick(work,0,0,0,173,183,180,'#f6be55',6)
 brick(work,0,4,0,48,181,189,'#e99638')
 plaque(work,0,-4,98,93,62,()=>{
   bg(0,0,93,62,'#ffffff')
   for(let i=0;i<17;i++)bg(6+i*5,12,1+i%3,37,navy)
 })
 const portals=pos.map((x,i)=>{
    let b=group(scene,x,-119,0)
    for(let z of [-180,180])brick(b,0,152,z,46,311,32,'#6d91c6',5)
    brick(b,0,301,0,87,61,405,'#1547a6',11)
    brick(b,0,266,0,56,9,335,plain('#46fff2'))
    return b
 })
 const labels=['提交工单','自动派单','现场处理','验收归档']
 return(s,t)=>{
   paper();const k=1-ease(s,.34,5.4),v=g(s,.2,5.67)
   work.position.set(mix(-703,653,v),-10+3*sin(t*33),0)
   home(cam,-1.29*k,.21+.23*k,6190-4240*k,1+.96*k,-420*k)
   shadow(975,802,966,102,.41);render();put();note(s,'报修工单的四个环节','智慧医院后勤平台',navy,3.12)
   pos.forEach((x,i)=>{
     let [a,y]=screen(null,x,234,0)
     titleIn(g(s,2.67+i*.59,3.54+i*.6),()=>{
       txt('0'+(i+1),a,y-62,51,'#1e58c5','center',620);txt(labels[i],a,883,43,navy,'center',580)
     })
   })
 }
}
function cogs({scene,render,cam,put}){
 illuminate(scene)
 const labels=['需求确认','方案设计','开发联调','上线复盘'],metal0=chrome('#82c6ed')
 let gears=labels.map((label,i)=>{
   const a=group(scene)
   ringshape(a,70,174,0,TAU,53,i===1?chrome('#ffab44'):metal0)
   for(let n=0;n<20;n++){
    const ang=n*TAU/20
    brick(a,sin(ang)*181,cos(ang)*181,0,27,34,48,i===1?'#d69235':'#95abc4',3).rotation.z=-ang
   }
   rim3(a,0,0,35,135,3,plain(i===1?'#ffc571':'#73c7ff'));return a
 })
 return(s,t)=>{
   back(t,'#070c14','#02020a','#213b56')
   let k=1-ease(s,.2,4.52);home(cam,.91*k,1.04*k,5120-k*2890,1+.74*k)
   metal0.uniforms.age.value=t
   gears.forEach((a,i)=>{
     let d=1-ease(s,.22+i*.46,2.38+i*.75)
     a.position.set((i-1.5)*369,0,(i%2?1:-1)*551*d)
     a.rotation.z=i%2?-t*.48+.157:t*.48
   })
   render();put();note(s,'产研协作的四个环节','需求到上线',ink,3.45)
   gears.forEach((a,i)=>titleIn(g(s,3.86+i*.39,4.74+i*.48),()=>{
    txt('0'+(i+1),960+a.position.x,540,46,ink)
    txt(labels[i],960+a.position.x,864,41,ice)
   }))
 }
}
function network({scene,render,cam,put,screen}){
 const ends=['报事报修','设备','能源','物资','环境','数据分析']
 const nodes=ends.map((_,j)=>{
   let theta=TAU*j/6,a=group(scene,608*cos(theta),321*sin(theta)-33,0)
   marble(a,0,0,0,82,chrome(j%2?'#8364f8':'#2caccd'))
   rim3(a,0,0,0,95,2,plain(mint));return a
 })
 const root=marble(scene,0,-33,0,155,chrome('#1643af'))
 return(s,t)=>{
   back(t,'#05081e','#030617','#24266b');let k=1-ease(s,.11,4.56)
   nodes.forEach((a,i)=>{let d=1-ease(s,.32*i,2.47+i*.5);a.position.z=817*sin(d*3.5+i)*d;a.scale.setScalar(1-.95*d)})
   home(cam,k*1.23,.54*k,4660-2200*k,1+.57*k,0,0,0,-.97*k)
   root.material.uniforms.age.value=t;render()
   nodes.forEach((a,i)=>{
     const p=screen(root),q=screen(a)
     line([p,q],'#61e2ff87',2)
     flare(...pathCurve([p,q],(t*.53+i*.3)%1),49,sky)
   })
   put()
   titleIn(g(s,3.75,5.14),()=>{
    disk(960,575,116,'#02112abc');txt('后勤平台',960,575,45,ink,'center',640)
    nodes.forEach((a,i)=>{const [x,y]=screen(a);disk(x,y,73,'#030b26cc');txt(ends[i],x,y,31,ink,'center',640)})
   })
   note(s,'六个模块协同运行','平台架构',ink,2.97)
 }
}
function branches(){
 const rows=[['后勤平台'],['业务受理','资源管理','运行监测'],['报事','报修','设备','物资','能源','环境']]
 return(s,t)=>{
   paper('#e0f0f7')
   note(s,'业务模块分层','功能结构示意',navy,.05)
   const xy=(i,j)=>[(j+.5)*1680/rows[i].length+120,[265,537,829][i]]
   for(let l=1;l<=2;l++)rows[l].forEach((v,j)=>{
      const [a,b]=xy(l-1,l===1?0:floor(j/2)),[x,y]=xy(l,j)
      const k=g(s,l*1.37-.73+j*.11,l*1.37+.69+j*.11),p=path([[a,b],[a,b+135],[x,b+135],[x,y]],k)
      line(p,'#5470ad',4);disk(...p.at(-1),8,'#05bda7')
   })
   rows.forEach((row,i)=>row.forEach((v,j)=>{
     const [x,y]=xy(i,j),q=ease(s,1.45*i+j*.13,1.47*i+.98+j*.13)
     if(q>0)place(x,y,q,()=>{
       const w=[408,343,227][i]
       shadow(0,62,w*.66,51,.22)
       box2(-w/2,-64,w,128,21,['#13378e','#007692','#fff'][i])
       txt(v,0,1,i?41:47,i===2?navy:ink,'center',600)
     })
   }))
 }
}
function flowchart({scene,cam,render,put,screen}){
 illuminate(scene)
 const pts=[[-621,163],[-215,-172],[212,154],[639,-170]]
 const blocks=pts.map(([x,y],i)=>{
   let a=group(scene,x,y-30,0)
   brick(a,0,0,0,333,168,113,['#283cb7','#005a8a','#126365','#592992'][i],33)
   plaque(a,0,0,60,322,155,()=>{
     txt('0'+(i+1),161,39,29,mint,'center',555,6);txt(stages[i],161,99,48,ink,'center',600)
   })
   return a
 })
 return(s,t)=>{
   back(t,'#0f102a','#061021','#204f78')
   const k=1-ease(s,0,4.23)
   blocks.forEach((a,i)=>{let p=1-ease(s,i*.92,1.77+i*1.1);a.position.z=-640*p;a.rotation.set(-.19*p,-1.52*p,-.27*p)})
   home(cam,.47*k,.97*k,4610-2640*k,1+.62*k)
   render()
   for(let j=1;j<4;j++){
     const [x,y]=screen(blocks[j-1]),[a,b]=screen(blocks[j])
     const p=[[x,y],[(a+x)/2,y],[(a+x)/2,b],[a,b]]
     line(path(p,g(s,.75*j,1.91+j*.9)),'#7fe7d6',6)
     flare(...path(p,(t*.49+j*.22)%1).at(-1),57,mint)
   }
   put();note(s,'工单流转路径','后勤服务  /  四步闭环',ink,2.74)
 }
}
