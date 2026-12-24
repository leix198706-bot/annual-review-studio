const milestoneNames=['试点医院','设备管理','能源分析','院区推广']
function gallery({scene,cam,render,screen,put}){
 const stations=steps.map(([m,n],i)=>{
    const a=group(scene)
    brick(a,0,0,-34,364,475,51,chrome(['#367bdf','#03afc1','#6031af','#ec7134'][i]),16)
    plaque(a,0,0,4,354,465,()=>{
      box2(0,0,354,465,15,lin(0,30,354,462,['#12428b','#056056','#532877','#854620'][i],'#0a101f'))
      txt('0'+(i+1),35,73,41,ice,'left',540,2)
      txt(n+'月',177,202,94,ink,'center',660)
      txt(milestoneNames[i],177,314,43,ink,'center',570);txt('完成验收',177,382,29,ice)
    })
    return a
 })
 return(s,t)=>{
    back(t,'#0d111f','#020711','#293d78')
    const f=ease(s,5.26,7.03),travel=g(s,.23,1.2)+g(s,1.6,2.56)+g(s,2.91,3.85)+g(s,4.16,5.18)
    const i=max(0,travel-1)
    stations.forEach((a,j)=>{
      const side=j%2?1:-1
      a.position.set(mix(side*182,(j-1.5)*442,f),-41,-(j-i)*920*(1-f))
      a.rotation.y=side*-.49*(1-f)
      a.visible=j>=i-.61||f>.17
      a.scale.setScalar(mix(.87+.13*cos((i-j)*1.52),1,f))
    })
    home(cam,0,.06*(1-f),mix(1160-440*min(travel,1),4600,f),mix(1.44,1,f),-.44*182*cos(PI*i)*(1-f))
    gridFloor(screen,-332);render();put()
    note(s,'项目验收时间线','年度里程碑',ink,5.81)
    titleIn(g(s,6.12,7.09),()=>{line([[184,894],[1736,894]],'#9bbfff99',2);stations.forEach((a,j)=>disk(960+(j-1.5)*442,894,11,mint))})
 }
}
function avenue(w){return roadMotion(w,false)}
function roadMotion({scene,cam,render,put,screen},future){
 illuminate(scene)
 const curve=new T.CatmullRomCurve3(list(56,(_,p)=>new V(-816+1632*p,0,210*cos(p*PI*2.5-.7))))
 const road=mesh(scene,new T.TubeGeometry(curve,130,73,8,false),paint3(future?'#454fa2':'#0047b4'))
 road.scale.y=.077
 const pts=list(4,i=>curve.getPoint((i+.23)/3.55))
 const flags=pts.map(({x,y,z},i)=>{
   const a=group(scene,x,y,z)
   cylinder(a,0,77,0,4.6,156,'#9cafd4')
   marble(a,0,163,0,26,i===3?'#ff7e29':'#48dbdb')
   cylinder(a,0,7,0,47,10,'#edf5ff')
   return a
 })
 const orb=marble(scene,0,34,0,26,plain('#ff9e4b'))
 return(s,t)=>{
   future?back(t,'#19153a','#040713','#272b69'):paper('#dbe9ff')
   let k=1-ease(s,.35,5.46),f=g(s,0,5.54)
   orb.position.copy(curve.getPoint(f));orb.position.y+=25
   home(cam,-1.437*k,.84-.65*k,5900-4780*k,1+.43*k,-554*k,76)
   flags.forEach((m,i)=>m.scale.y=.005+.995*o(s,.65+i*1.15,1.68+i*1.19))
   render();put()
   const col=future?ink:navy
   note(s,future?'下一年度推进路线':'四个项目，四个验收节点',future?'目标计划':'年度复盘',col,3.68)
   opacity(g(s,4.65,5.76),()=>flags.forEach((a,i)=>{
      let [x,y]=screen(a,0,161,0)
      txt(future?'Q'+(i+1):steps[i][1]+'月',x,y-141,61,col,'center',660)
      txt(future?agenda[i]:milestoneNames[i],x,y-72,36,col)
   }))
 }
}
function gantt(){
 return(s,t)=>{
   paper('#e2e9f0')
   note(s,'四个项目的实施周期','1 月至 12 月',navy,.14)
   const x=405,w=114
   for(let j=0;j<12;j++){
      txt(j+1+'月',x+w*(j+.5),243,30,navy)
      if(j%3===0)box2(x+j*w,291,3*w,598,14,j%2?'#e0e6f2':'#f2f7ff')
      line([[x+j*w,295],[x+j*w,887]],'#14326319',1.8)
   }
   steps.forEach(([a,b],i)=>{
     const y=365+i*146,f=g(s,.48+i*.95,2.5+i*.96),col=['#1247c7','#286bc1','#13688a','#4f28af'][i]
     txt(milestoneNames[i],126,y,44,navy,'left',540)
     const len=(b-a+1)*w*f
     if(len>1)box2(x+(a-1)*w,y-39,len,78,14,col)
     titleIn(g(f,.67,1),()=>txt(a+'—'+b+' 月',x+((a+b-1)*w/2),y+2,34,ink,'center',570))
   })
   const p=x+w*12*g(s,.08,5.58)
   line([[p,266],[p,906]],'#ff782c',4);disk(p,267,8,'#ff782c')
   titleIn(g(s,5.16,6.16),()=>txt('年内已完成四项验收',1763,959,37,navy,'right',570))
 }
}
function artPrint(i,w,h){
 const rnd=random(i+342)
 bg(0,0,w,h,lin(0,0,w,h,['#84bdff','#6ad0cb','#d3a5ff','#ffca84'][i%4],'#f4fafc'))
 for(let j=0;j<12;j++){
   const x=rnd()*w,v=h*(.15+.61*rnd()),a=w*(.16+rnd()*.24)
   bg(x-a/2,h-v,a,v,['#165092','#39878f','#454275','#854b1b'][i%4])
   for(let k=0;k<6;k++)bg(x-a*.43,h-v+v*(.08+k*.15),a*.87,v*.057,'#c5e6f7')
 }
 const x=w*(.25+.17*(i%4)),y=h*(.6+.05*(i%3))
 if(i===1||i===4){
  bg(0,h*.72,w,h*.28,'#445875')
  for(let j=-1;j<2;j++){let px=w*(.48+j*.28),py=h*(.58+abs(j)*.12);disk(px,py,h*.12,'#ffbf82');box2(px-w*.1,py+h*.12,w*.2,h*.37,12,j?'#27334c':'#2069bf')}
  return
 }
 if(i===2||i===5||i===7){
   box2(w*.13,h*.11,w*.74,h*.69,9,'#111d36')
   bg(w*.17,h*.17,w*.66,h*.58,'#e5f4ff')
   for(let j=0;j<5;j++){let hh=(.09+(j+i)%5*.091)*h;bg(w*(.21+j*.127),h*.71-hh,w*.077,hh,['#375ee3','#764fd5','#19a5bf'][j%3])}
   bg(.425*w,.8*h,.15*w,.19*h,'#bbcde7');return
 }
 bg(x-w*.24,y-h*.17,w*.48,h*.58,ink);bg(x-w*.07,y-h*.28,w*.14,h*.64,'#256bca')
 bg(x-w*.015,y-h*.2,w*.03,h*.18,ink);bg(x-w*.049,y-h*.143,w*.098,h*.055,ink)
}
function photoWall({scene,cam,render,put}){
 const items=list(8,i=>{
  let o=group(scene)
  plaque(o,0,0,0,389,316,()=>{
    box2(0,0,389,316,3,'#fff')
    place(15,13,1,()=>{layer(()=>{c.beginPath();c.rect(0,0,359,233);c.clip();artPrint(i,359,233)})})
    txt((i<4?milestoneNames[i]:['客户访谈','联合调试','培训交底','现场复盘'][i-4]),23,278,30,navy,'left',580)
  })
  return o
 })
 return(s,t)=>{
  back(t,'#271918','#130d15','#7b4839')
  const k=1-ease(s,.2,4.93)
  home(cam,.51*k,.17*k,3810-1710*k,1+.51*k,-279*k)
  items.forEach((a,i)=>{
    let d=1-ease(s,.32*i,3+.47*i)
    a.position.set((i%4-1.5)*433+(sin(3*i)*554)*d,(i<4?137:-226)+411*d*cos(i),d*(1460-277*i))
    a.rotation.set(-d*.44,1.21*d,.06*cos(i*13)-.92*d)
  })
  render();put();note(s,'智慧医院 · 项目影集','模拟插画素材',ink,4.18)
 }
}
function caseFile({scene,cam,put,render}){
 illuminate(scene)
 const files=['现场问题','工具改造','项目结果'].map((v,i)=>{
  let a=group(scene);brick(a,0,0,-14,467,556,21,['#d6dded','#d6d2f6','#9dceff'][i],25)
  plaque(a,0,0,0,448,535,()=>{
    box2(0,0,448,535,18,'#fdfdff');txt('0'+(i+1),38,72,42,'#47559a','left',650)
    txt(v,38,170,66,navy,'left',650)
    line([[37,229],[417,229]],'#c8ccd9',2)
    txt([rangeL+' 个月','5 项工具',rangeR+' 个月'][i],37,329,56,'#243ed7','left',650)
    txt(['同等规模交付周期','复用项目配置','两个已验收项目'][i],38,439,33,navy,'left')
  })
  return a
 })
 return(s,t)=>{
   paper('#e1e3fa');let k=1-ease(s,.08,4.19)
   home(cam,-.45*k,.38*k,3760-1507*k,1+.21*k)
   files.forEach((a,i)=>{let p=1-ease(s,.6+i*.67,3.08+i*.84);a.position.set((i-1)*556*(1-p),-46+p*39*i,69*i*p);a.rotation.z=p*(i-1)*.32;a.rotation.y=-.97*p;shadow(960+(i-1)*551,888,287,52,.22)})
   render();put();note(s,'案例档案：交付周期缩短约 50%'.replace('：','  ·  '),'按区间中值估算',navy,3.4)
 }
}
function book({scene,cam,render,put}){
 illuminate(scene)
 const holder=group(scene,0,-26)
 brick(holder,0,0,-56,1478,768,47,'#4a2920',23)
 const leaves=list(2,k=>{
  let x=k?364:-364
  brick(holder,x,0,-28,712,723,53,'#f4e5d7',12)
  plaque(holder,x,0,5,702,701,()=>{
   bg(0,0,702,701,lin(0,0,702,0,'#ede2cf','#fffaf1','#f3e7d6'))
   if(!k){place(56,103,1,()=>{layer(()=>{c.beginPath();c.rect(0,0,590,391);c.clip();artPrint(1,590,391)})});txt('智慧医院 · 现场复盘',60,581,40,navy,'left',600)}
   else{
    txt('今年学到的三件事',60,112,56,'#4b2a21','left',650)
    ;['先去现场看流程','把重复配置做成工具','让项目经验可以复用'].forEach((a,i)=>{txt('0'+(i+1),63,261+131*i,37,'#b65c30','left',550);txt(a,148,261+131*i,41,navy,'left',570)})
   }
  })
 })
 let pages=list(4,j=>{let a=group(holder,0,0,11+j*4);brick(a,359,0,0,707,704,3,'#fffaed',3);return a})
 return(s,t)=>{
   bg(0,0,W,H,lin(0,0,1321,841,'#47231d','#1c111b','#251511'))
   const k=1-ease(s,.04,4.93);home(cam,.82*k,.075+.48*k,4170-1600*k,1+.39*k)
   pages.forEach((a,i)=>{let q=ease(s,.45+i*.68,2.71+i*.71);a.rotation.y=-PI*q;a.visible=q<.96})
   shadow(930,919,921,113,.5);render();put()
 }
}
function team({scene,cam,render,put,screen}){
 illuminate(scene)
 const names=['产品设计','研发协作','项目实施']
 const people=names.map((_,i)=>{
   const a=group(scene,(i-1)*510,-209,0),tone=['#1762cb','#6a4cc5','#008676'][i]
   cylinder(a,0,-45,0,180,76,tone)
   for(let h of [-1,1])brick(a,h*48,47,0,67,144,64,'#273357',17)
   brick(a,0,204,0,202,202,114,tone,48)
   const head=marble(a,0,377,0,116,'#ffbf92')
   marble(a,0,422,-20,119,'#36202a').scale.y=.82
   for(let j of [-1,1]){marble(a,36*j,380,109,8,'#291b29');brick(a,126*j,219,0,45,120,58,tone,17).rotation.z=j*.4;marble(a,142*j,162,0,26,'#ffc39e')}
   wire(a,list(18,(_,u)=>[(u-.5)*46,346-9*sin(u*PI),113]),'#723126',1)
   return a
 })
 return(s,t)=>{
   paper('#d0ebfa');let q=1-ease(s,.12,4.84)
   home(cam,1.21*q,.125+.22*q,5410-3140*q,1+.49*q)
   people.forEach((a,i)=>{
    const f=1-ease(s,.77*i,2.51+i*1.23);a.rotation.y=f*TAU+.16*sin(t+i);a.position.y=-209-810*f
    shadow(960+(i-1)*515,858,225,61,.24)
   })
   render();put();note(s,'从需求到交付，三方协作','项目角色示意',navy,3.5)
   names.forEach((v,i)=>titleIn(g(s,3.43+i*.51,4.67+i*.49),()=>txt(v,960+(i-1)*515,942,48,navy,'center',600)))
 }
}
