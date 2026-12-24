// Content-specific stage elements. Models, maps, film strips, route cards.
function star(x,y,r,col){
 place(x,y,1,()=>poly(seq(9,(t,i)=>[(i%2?.38:1)*r*cos(t*TAU),(i%2?.38:1)*r*sin(t*TAU)]),col))
}
function parcel(x,y,w,h,col,k=0){
 if(w<=0||h<=0)return
 place(x,y,1,()=>{
 let r=min(12,h*.16,w*.19)
 box(-w*.5,-h*.5,w,h,r,lin(-w*.3,-h*.5,w*.12,h*.5,'#fff2c2',col,col))
 box(-w*.5,h*.22,w,h*.28,r,'#94402646')
 bg(-w*.07,-h*.5,w*.14,h,'#ffe4a6')
 if(w>64){bg(-w*.42,-h*.18,w*.21,h*.25,'#fff8e0');bg(-w*.4,-h*.12,w*.13,h*.04,'#814c1a')}
 },k)
}
function photo(s){
 const k=scene,light=id===5,ft='#fffaf0',a=id===4?'#ff4337':id===8?'#ffcd86':'#ffdf94'
 const pan=rise(p,0,.91)
 if(id===5&&k===6){
  bg(0,0,1920,1080,'#f2ebd8')
  for(let j=0;j<2;j++)arrival(.14*j,()=>{
   const x=65+j*452
   art(j?'w6':'w5',x,83+j*60,417,853,.35,.4)
   bg(x,85+j*60,417,3,'#eec478')
  },99)
  arrival(.17,()=>{T('雨天，把客流引进染坊',1040,225,65,'#18382f','left',680,776)
   bigNumber('76%',1032,470,205,'#126353',730,'left')
   T(s.cap,1044,642,41,'#294d42','left',550)
   T('150 笔订单中，114 笔改选室内体验',1046,789,32,'#574c3a','left',450,762)})
  loop(q=>line([[1050,720],[1050+656*(.5-.5*cos(q)),720]],'#a16730',3))
  return
 }
 art(s.img,0,0,1920,1080,.5,id===5&&k===4?.52:.46,1+.14*(1-pan))
 if(id===8){
   bg(0,0,1920,1080,lin(0,300,0,1080,'#00000000','#0c0a08bd','#101110f3'))
   arrival(.09,()=>T(s.title,109,736,66,ft,'left',610,1060))
   arrival(.25,()=>{T('入口正对公园步道，阅读座席沿窗布置',112,864,34,'#fff2dd','left',480,1020)
    bigNumber(s.big,1790,781,106,a,588,'right');T(s.cap,1787,901,32,ft,'right')})
   loop(q=>{let u=.5-.5*cos(q);let y=236+369*u
    line([[295,y],[1632,y]],'#ffe1a662',1);flare(518,y,49,'#ffb457',.72)})
   return
 }
 if(id===5&&k===4){
  bg(0,0,1920,1080,lin(0,0,0,1080,'#071f2c9c','#041f2926','#031f31bb'))
  arrival(.09,()=>T(s.title,960,161,70,ft,'center',630,1532,5))
  arrival(.24,()=>{T('32 分钟',224,772,97,ft,'left',600);T('14 分钟',1696,772,97,a,'right',650);T('平均候船时间减少 18 分钟',960,922,40,ft)})
  const points=quad([686,782],[970,699],[1236,782])
  line(points,'#ffdf9063',3);loop(q=>trail(points,gold,q/TAU,9));return
 }
 haze(id===7?'#132014':'#050909',.96)
 const lines=({4:['把夜跑办到','家门口'],5:['游客常在','天黑前离开'],7:['一颗咖啡果，','从哪儿来？']})[id]
 lines.forEach((v,j)=>arrival(.05+j*.07,()=>T(v,121,218+j*120,106,ft,'left',690,900,1)))
 arrival(.25,()=>{bigNumber(s.big,114,646,160,a,811,'left');T(s.cap,126,796,41,ft,'left',520)
  T(id===4?'六个社区跑团　/　三个沿河街区':id===7?'跟着种植者，记录一整天':'日游船结束后，近一小时没有衔接活动',126,910,31,ft,'left',440,980)})
 if(id===4){
  const path0=quad([900,1100],[1374,675],[1570,-5])
  line(path0,'#ff3b32ad',6);loop(q=>trail(path0,'#ff312a',q/TAU,14))
 }else if(id===5){
  loop(q=>{for(let j=0;j<32;j++)lumin(820+945*abs(sin(j*18.7)),621+j*12,36,2,'#ffe5a4',.2+.18*sin(q*2+j))})
 }else loop(q=>{for(let j=0;j<16;j++){let [x,y,r]=motes[j];disk(871+x*.53+17*sin(q+j),y+24*cos(q+j),r*4,'#ffdc998f')}})
}
function models(s){
 const cat=id===10,dev=id===1
 const title=dev?'从耳罩拆到驱动单元':cat?'橘子有了新分工':'从基础到屋盖，分层核对接口'
 const legend=dev?['耳垫密封','振膜阻尼','前腔容积']:cat?['松果里','海棠湾','星星苑']:['通透幕墙','木构骨架','曲面屋盖']
 const X=dev?960:cat?631:1164,Y=dev?524:cat?536:469
 const wd=dev?1280:cat?1068:1044,h=wd*661/845
 if(dev){for(let j=0;j<11;j++){arc(X,Y,301+j*12,.36,5.73,'#65c8ff32',1.2)}}
 if(!cat&&!dev)for(let j=0;j<6;j++){bg(669,288+j*119,1069,1,'#b88f654c');T(two(6-j),1789,288+j*119,18,muted)}
 arrival(.04,()=>{
  if(dev){T(title,960,105,62,pen);T('结构变量',208,399,33,muted);bigNumber('03',204,507,121,accent)}
  else {
   const x=cat?1167:126
   T(cat?title:'开工前识别',x,230,cat?66:58,pen,'left',700,694)
   bigNumber(cat?'3 个':'23 处',x-6,426,151,accent,560,'left')
   T(cat?'按小区分好的投递区':'接口冲突',x,566,45,pen,'left',630,637)
   T(cat?'进站先分区，再按楼栋排好顺序':'15 处管线　 /　8 处连接件',x,681,31,muted,'left',530,649)
  }
 })
 if(modelView){
  ellipse(X,dev?798:cat?824:768,353,27,dev?'#0f101570':'#82623b17')
  const growth=gate(p,.04,.87)
  loop(q=>{
   const object=modelView(growth,q,spin)
   c.drawImage(object,X-wd/2,Y-h/2,wd,h)
  })
 }else{
  const w=dev?923:cat?770:977,H=dev?572:cat?614:610
  layer(()=>{shade(0,10,32,'#1719272a')
   box(X-w/2,Y-H/2,w,H,cat?160:6,dev?'#0a0e14':paper)})
  frame(X-w/2,Y-H/2,w,H,()=>art(original,X-w/2,Y-H/2,w,H,id===8?0:1,.49,dev?1.42:cat?1.22:1.33),cat?160:6)
  loop(q=>{const u=.5-.5*cos(q);flare(X-w*.45+w*.9*u,Y+25*sin(q),56,'#ffc974',.74)})
 }
 legend.forEach((t,j)=>arrival(.35+.096*j,()=>{
   const x=dev?641+j*324:cat?975+j*288:650+j*324
   disk(x-106,id===8?958:918,9,colours[j]);T(t,x,id===8?958:918,33,pen,'center',600,174)
 },33,.93))
 if(dev)T('固定耳垫材料，每轮只改变一个条件',960,988,25,muted,'center',450)
}
function photoStrip(s){
 const town=id===5
 if(town)bg(0,0,1920,1080,'#f5f0df')
 const cards=town?['w5','w7','w2']:['art7','s7','art7'],labels=town?['染坊体验','沿河晚餐','入夜乘船']:['采摘','选果','产地故事']
 const title=town?'从蓝印花布走到灯下河埠':'从枝头到杯口，留下三个镜头'
 heading(title,960,120,69,'center',pen)
 cards.forEach((img,j)=>{
  let x=111+j*572,top=town?224:241,h=565
  const u=rise(p,.12+j*.095,.69+j*.095)
  opacity(u,()=>frame(x,top,551,h,()=>{
    art(img,x,top,551,h,town?.5:j===0?.65:.98,j===2?.27:.6,1+(1-u)*.26+(!town&&j!==1?(j===0?1.1:.56):0))
    bg(x,top,551,h,lin(0,top+200,0,top+h,'#00000000','#100e08b8'))
    T(two(j+1),x+50,top+h-132,26,'#efddaf','left',560)
    T(labels[j],x+48,top+h-68,53,white,'left',620,440,3)
    if(!town)for(let k=0;k<13;k++){bg(x+18,top+10+43*k,10,19,'#efe6cd');bg(x+525,top+10+43*k,10,19,'#efe6cd')}
  }))
 })
 const pts=seq(90,t=>[111+1696*t,826+7*sin(t*TAU)])
 line(pts,accent+'51',2);loop(q=>trail(pts,accent,q/TAU,7))
 lineLabel(town?'一条夜游线串起三站，晚船按用餐结束时间发班':'每座庄园拍两部，一部讲人，一部讲豆子。全年发布 24 部短片',926,pen)
}
function processScene(s){
 let official=id===9,labels=official?['材料预审','综合受理','结果告知']:['上传凭证','核对信息','提交审批']
 if(official)heading(s.title,153,123,62,'left')
 else heading('把七个步骤合成三个动作')
 if(official)arrival(.12,()=>{T('办事指南复核',960,318,37,muted);bigNumber('86 项',960,448,135,accent)})
 else arrival(.05,()=>{
   const u=gate(p,.018,.52)
   for(let j=0;j<7;j++){
    const x=mix(408+j*184,[457,457,960,960,960,1463,1463][j],u)
    opacity((1-u)*fgGain,()=>{box(x-74,252,148,88,21,'#ffffffa6','#d1befe',2);T('0'+(j+1),x,294,33,accent)})
   }
   opacity(u,()=>bigNumber('7 → 3',960,330,151,accent))
 })
 const y=official?688:644
 line([[268,y],[1652,y]],secondary+'66',4)
 labels.forEach((l,j)=>{
  const x=457+j*503,z=gate(p,.17+.094*j,.67+.094*j)
  opacity(z,()=>place(x,y,mix(.78,1,z),()=>{
   if(official){
    box(-198,-93,396,186,1,'#fffdfa','#bf9853',2)
    bg(-198,-93,396,6,accent);T('第'+['一','二','三'][j]+'环节',0,-30,28,accent);T(l,0,33,48,pen)
   }else{
    layer(()=>{shade(0,24,40,'#4125a534');box(-187,-120,374,246,34,lin(-160,-120,141,105,'#ffffff','#eeeaff'),'#ffffff',4)})
    for(let k=0;k<4;k++)disk(-146+k*17,-86,4,['#f3928e','#fac97b','#60c6b1','#d7c9f1'][k])
    disk(0,-42,49,lin(-30,-90,35,0,'#b29eff','#5632d4'))
    line([[-18,-44],[-4,-28],[24,-56]],white,8)
    T(l,0,55,48,pen)
   }
  }))
 })
 loop(q=>{for(let j=0;j<2;j++){const u=(q/TAU*2+j*.3)%1;opacity(sin(u*PI),()=>disk(663+j*503+90*u,y,8,accent))}})
 lineLabel(official?'统一材料目录和答复口径，三个环节分别落实到岗':'系统完成录入、归类和审批人匹配，识别不清的发票可手动修改',891)
}
function race(s){
 art('s4');bg(0,0,1920,1080,'#030305ad')
 heading('分四批出发，每批 1,700 人')
 for(let j=0;j<4;j++){
  const x=194+j*408,u=rise(p,.08+j*.105,.58+j*.105)
  opacity(u,()=>layer(()=>{
    c.translate(x+140,0);c.transform(1,0,-.163,1,90,(1-u)*300)
    poly([[-178,304],[178,304],[178,853],[-178,853]],j===3?'#ed3525e6':'#101016c6','#fff9',2)
    for(let i=0;i<6;i++)bg(-158+i*54,319,25,11,white)
    T('0'+(j+1),0,493,216,white,'center',850,323,-7)
    T('19:'+two(8*j),0,717,78,j===3?white:'#ff5943','center',800,321)
  }))
 }
 loop(q=>{let x=1735-1610*q/TAU;flare(x,837,71,'#ff4536',sin(q/2))})
 lineLabel('每批间隔 8 分钟，首尾两批相隔 24 分钟',937,white)
}
function routes(s){
 bg(0,0,1920,1080,'#071624')
 art('art6',0,0,1920,1080,.63,.18,1.02)
 // Suppress the cover's caption and retain the cartographic layer.
 bg(0,524,790,556,lin(0,524,0,702,'#06182400','#061824'))
 bg(0,688,817,392,lin(0,0,817,0,'#051522','#061824','#06182400'))
 const from=[1497,508]
 ;[[415,201],[832,803]].forEach((d,j)=>{
   const track=quad(from,j?[1083,527]:[1022,27],d)
   const u=gate(p,.09+.12*j,.64+.12*j)
   beam(path(track,u),j?cyan:gold,3)
   if(u>0)loop(q=>{let t=(q/TAU+j*.35)%1;trail(track,j?cyan:gold,t,11)
    opacity(1-t,()=>arc(...d,16+51*t,0,TAU,j?cyan:gold,3))})
 })
 arrival(.1,()=>{T('两条夜班直发线',100,763,72,white,'left',700,650)
  T('上海发车，绕开中转等待',102,864,37,gold,'left',560)
  T('南京　 /　杭州',105,941,30,soft,'left',560)})
}
function action(s){
 if(isModel(scene))return models(s)
 if(id===7||id===5)return photoStrip(s)
 if(id===2||id===9)return processScene(s)
 if(id===4)return race(s)
 if(id===6)return routes(s)
}
