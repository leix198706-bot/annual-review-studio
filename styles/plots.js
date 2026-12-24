// Polar scenes are rendered on an undistorted x/y plane. The highlights move independently.
function ring(s){
 const total=sum(s.v),n=s.v.length,center={1:960,2:1287,4:691,5:1207,6:960,7:636,8:960,9:673,10:960}[id]
 const x=center,y=id===9?570:563,R=x===960?284:289,thick=({1:69,2:90,4:50,5:34,6:60,7:109,8:87,9:80,10:84})[id]
 const fg=id===5?'#ffeccc':pen,sec=id===5?'#dbd9c5':muted,A=colours[0]
 let step=-PI/2+spin,run=gate(p,.08,.86),outer=R+thick/2+23
 if(id===7){ellipse(x+8,y+37,374,359,'#7653341e');disk(x,y,375,'#fffbed');arc(x,y,364,0,TAU,'#d5bd8c',6);arc(x,y,345,0,TAU,'#ad9774',2)}
 if(id===4){art('s4',1090,0,830,1080,.53,.45);bg(1090,0,830,1080,'#0b0708ca');haze('#111112',.82);for(let j=0;j<6;j++)arc(x,y,316+j*9,0,TAU,'#ffffff3a',1.8)}
 if(id===2){for(let j=0;j<4;j++)arc(x,y+10*j,294+j*4,0,TAU,'#6050c307',105)}
 if(id===6||id===1){
 glow(x,y,410,id===1?'#297ad4':'#006890',.34)
 for(let j=0;j<23;j++)arc(x,y,190+j*6,j*.23,j*.23+5.8,A+'19',1)
 }
 if(id===5){disk(x,y,R-18,'#102e2b7d');for(let j=1;j<=5;j++)arc(x,y,R+j*12,0,TAU,'#ecd7ac50',.88)}
 if(id!==7){
 for(let j=0;j<120;j++){let a=j/120*TAU
 const at=r=>[x+r*cos(a),y+r*sin(a)]
 line([at(outer),at(outer+(j%5?5:13))],sec+(j%5?'66':'c0'),j%5?1:2)}}
 arc(x,y,R,0,TAU,fg+'0d',thick)
 let h=0
 s.v.forEach((v,j)=>{
  const col=colours[j],a=step+h*TAU+.012;h+=v/total
  const b=step+TAU*min(run,h)-.012
  if(b>a)layer(()=>{
    c.lineCap='butt'
    if([2,8,10].includes(id))for(let d=16;d>0;d-=2)arc(x,y+d,R,a,b,col,thick)
    if([2,8,10].includes(id))arc(x,y+10,R,a,b,'#26153047',thick)
    arc(x,y,R,a,b,lin(x-R,y-R,x+R,y+R,col,col+'ce',col),thick)
    arc(x,y,R+thick/2-3,a,b,'#ffffffae',3.4);arc(x,y,R-thick/2+2,a,b,'#00000028',2)
    if(id===6||id===1||id===4){for(let t=a+.012;t<b;t+=TAU/(id===4?68:136))arc(x,y,R,t,min(b,t+.005),'#050c1ec7',thick+1)}
    if(id===7){for(let t=a+.02;t<b;t+=.045)arc(x,y,R+thick*.31,t,t+.003,'#ffe5b476',thick*.19)}
  })
 })
 const pct=fmt(Math.round(s.v[0]/total*1000)/10)+'%'
 const main=id===4?'320':pct
 arrival(.22,()=>{
  bigNumber(main,x,y-17,136,id===5?'#ffd788':id===9?accent:fg,410)
  T(id===4?'万次曝光':s.l[0],x,y+98,35,fg,'center',620,370,1.4)
 })
 const solo=x!==960
 if(solo){
  const lx=x>960?123:1182
  let titles={2:['最后 12 张退单','怎么改？'],4:['一半曝光','来自跑者自己'],5:['一张联票里，','游客选了什么？'],7:['8,000 人','领了试饮券'],9:['线上办结事项','占比达到 62.5%']}[id]
  arrival(.06,()=>{titles.forEach((q,k)=>T(q,lx,220+k*99,84,fg,'left',740,654,serif?2:-1.2))})
  if(id===9)bg(lx,407,570,2,'#bd9049')
  s.v.forEach((v,k)=>arrival(.26+.08*k,()=>{
    const Y=501+k*129
    disk(lx+9,Y,10,colours[k]);T(s.l[k],lx+43,Y,36,fg,'left',550,268);T(fmt(v)+' '+s.unit,lx+593,Y,42,fg,'right',680,260)
    bg(lx,Y+56,593,1,fg+'33')
  },26,.91))
  arrival(.55,()=>T(({2:'下一步先补齐币种校验和汇率来源',4:'含重复浏览，跑者分享占 50%',5:'共统计 2,000 笔联票订单',7:'领券和实际到店分开统计',9:'同时保留现场受理和帮办服务'})[id],lx,id===9?812:900,30,sec,'left',520,680),20,.94)
 }else{
  heading(s.title)
  let slots=n===4?[[144,393],[1402,393],[144,699],[1402,699]]:[[122,537],[1424,384],[1424,705]]
  s.v.forEach((v,j)=>arrival(.22+.074*j,()=>{
   let [xx,yy]=slots[j],cl=colours[j]
   T(s.l[j],xx,yy-53,35,fg,'left',580,345)
   T(fmt(v)+' '+s.unit,xx,yy+31,58,id===10?pen:cl,'left',700,370,-1)
   bg(xx,yy+98,310,2,cl);disk(xx+310,yy+98,5,cl)
  },30,.94))
  lineLabel(({1:'通勤试戴反馈　 /　共 240 条',6:'超时样本　 /　共 500 单',8:'建筑面积　 /　共 2,400 ㎡',10:'全年送达　 /　共 84,000 件'})[id],964)
 }
 opacity(gate(p,.57,.88),()=>loop(q=>{
   const z=R+thick/2+9,a=step+q+s.v[0]/total*TAU
   for(let i=0;i<28;i++)opacity((1-i/28)**2,()=>arc(x,y,z,a-i*.021-.022,a-i*.021,dark||id===5?'#ffd28c':accent,5))
   const X=x+z*cos(a),Y=y+z*sin(a)
   if(dark||id===5){flare(X,Y,67,'#ffb349',.94);disk(X,Y,6,white)}
   else{disk(X,Y,19,accent+'25');disk(X,Y,10,accent);disk(X,Y,5,white)}
 }))
}
function plots(s){
 const v=s.v,n=v.length,M=max(...v),low=min(...v)
 const isLine=s.kind==='line'
 const titleById={1:'低频降噪深度',2:'一次提交通过率',6:'华东三城次日达率',7:'平均观看时长',8:'待整改项',10:'单趟配送用时'}
 const claims={1:'同一段地铁录音，终版比基准多降 8 dB',2:'6 周提升 16 个百分点',6:'半年提升 5.6 个百分点',7:'同样 60 秒的短片，多看了 16 秒',8:'4 周完成全部 42 项复验',10:'同样一趟，快了 18 分钟'}
 if(isLine){
  const inverted=v[0]>v.at(-1),highlight=inverted?0:n-1,lower=id===8?0:low-(M-low)*.14
  if(id===7){art('s7');bg(0,0,1920,1080,'#11281fe1');for(let j=0;j<35;j++){bg(30+j*56,29,25,17,'#fff7db72');bg(30+j*56,973,25,17,'#fff7db72')}}
  const ft=id===7?'#fff6de':pen,col=id===7?'#fbcc78':id===10?'#e35c14':accent
  if(id===1||id===6){const key=id===6?'art6':'art1';opacity(id===6?.135:.22,()=>{art(key,0,0,1920,1080,id===6?.62:.94,.2,id===6?2.61:1.93);haze(paper,.8)})}
  const l=206,r=1714,base=824,top=443
  arrival(.03,()=>{
    T(titleById[id],131,134,42,ft,'left',560,930,2.6)
    T(claims[id],133,260,72,ft,'left',680,1090,-1)
    bigNumber(fmt(v.at(-1))+(s.unit==='%'?'%':' '+s.unit),1776,192,137,col,490,'right')
  })
  const nodes=v.map((a,j)=>[mix(l,r,j/(n-1)),base-(base-top)*(a-lower)/(M-lower)])
  for(let j=0;j<=4;j++){const Y=mix(base,top,j/4);line([[130,Y],[1790,Y]],ft+'24',1)}
  const u=gate(p,.14,.84)
  const pts=[]
  for(let j=1;j<n;j++){const a=nodes[j-1],b=nodes[j];for(let k=0;k<30;k++){const z=k/30;pts.push([mix(a[0],b[0],z),mix(a[1],b[1],z)])}}
  pts.push(nodes.at(-1));const live=path(pts,u)
  let end=live.at(-1)
  poly([...live,[end[0],base+26],[l,base+26]],lin(0,top,0,base+30,col+'51',col+'02'))
  if(dark)beam(live,col,7)
  else{line(live,white+'99',16);line(live,col,id===10?16:8)}
  if(id===1){
   for(let i=0;i<live.length;i++){let [x,y]=live[i];line([[x,y+36],[x,y+37+abs(sin(i*.73)*34+cos(i*.24)*25)]],col+'4c',3)}
  }
  if(id===8){for(let j=0;j<n;j++){let [x,y]=nodes[j];line([[x,y],[x,849]],'#ac653f77',1.6);line([[x-8,856],[x+7,842]],accent,2)}}
  nodes.forEach(([x,y],j)=>{
   const on=rise(p,.12+.55*j/(n-1),.38+.55*j/(n-1))
   opacity(on,()=>{
    disk(x,y,17,col);disk(x,y,8,white)
    T(fmt(v[j])+(s.unit==='%'?'%':''),x,y-58,40,ft,'center',650,260)
    T(s.l[j],x,911,34,ft,'center',520,285)
   })
  })
  opacity(gate(p,.37,.92),()=>loop(q=>{
    const t=(q/TAU+.04)%1
    trail(pts,id===6?'#97f9ff':col,t,8)
    const [x,y]=nodes.at(-1)
    opacity(.5*(1-t),()=>arc(x,y,20+38*t,0,TAU,col,2))
  }))
  return
 }
 const last=id===2?n-1:v.indexOf(M),ft=id===5?'#fff9e6':pen
 const alt={1:'阻尼测试最多，共 14 轮',2:'平均耗时从 10 分钟降至 4.2 分钟，减少 58%',4:'比赛周共发布 2,460 条',5:'同比增长约 27%，第三季度接待人次最多',6:'四季度比一季度多发 13 万件',7:'采摘系列共 6 部，平均每部播放 28 万次',9:'第四季度较第一季度增加 0.8 万件',10:'全年 8.4 万件，冬季比春季多送 9,000 件'}
 if(id===9)heading(s.title,156,122,63,'left')
 else if(id===10)heading('橘子一年送出 8.4 万件包裹')
 else heading(s.title)
 const base=id===9?746:763
 arrival(.19,()=>T(alt[id],id===9?156:960,id===9?266:238,34,id===5?'#f3d99e':muted,id===9?'left':'center',520,1540))
 if(id===1||id===6)floorLines(base-48)
 if(id===4)for(let j=0;j<6;j++)line([[97,base+34+j*13],[1785,base+34+j*13]],'#ffffff36',1)
 if(id===7)for(let j=0;j<28;j++)line([[90,base+j*2],[1810,base+j*2]],'#73411814',1)
 const Y=id===9?340:386
 const X=j=>mix(346,1574,j/(n-1))
 const tops=[]
 for(let j=0;j<n;j++){
  const x=X(j),v0=v[j],u=rise(p,.11+j*.087,.63+j*.09),h=Y*v0/M*u,y=base-h,hi=last===j
  const col=hi?accent:secondary
  tops.push([x,y])
  if(h>0){
   if(id===6){
    const color=hi?gold:cyan
    let count=8
    for(let q=0;q<count;q++){
      const ht=h/count,yy=base-q*ht
      if(ht<2)continue
      poly([[x-115,yy],[x+100,yy],[x+100,yy-ht+2],[x-115,yy-ht+2]],lin(x-115,yy,x+100,yy,color+'ca',color+'45',color+'99'),color+'cc',1.5)
      for(let l=0;l<15;l++)bg(x-107+l*14,yy-ht+3,3,ht-3,'#0d1b3c70')
      poly([[x+100,yy],[x+142,yy-15],[x+142,yy-ht-13],[x+100,yy-ht+2]],'#12344c',color+'ab',1.4)
      if(q===count-1){poly([[x-115,yy-ht],[x+100,yy-ht],[x+142,yy-ht-15],[x-73,yy-ht-15]],color+'b8',color,1.4);flare(x+96,yy-ht,51,color)}
    }
   }else if(id===1){
    const P=camera(960,base,4900,-.28+.28*u,.16,4900)
    const color=hi?(id===1?secondary:accent):id===6?secondary:accent
    prism(P,x-960,0,0,184,h,164,color,u,hi)
    for(let m=1;m<7;m++){let d=base-h*m/7;line([[x-80,d],[x+80,d]],'#d7edff5e',1.35)}
   }else if(id===5){
    let fill=hi?'#ffc767':'#83b7ae'
    for(let k=0;k<7;k++){let xx=x+(k-3)*26
     bg(xx-9,y,18,h,lin(0,y,0,base,fill,fill+'9a',fill+'28'))
     for(let b=0;b<17;b++)bg(xx-8+4*sin(b*73+k),base+b*6,15,2,fill+'65')
    }
    line([[x-89,y],[x+89,y]],fill,3);flare(x,y,53,fill)
   }else if(id===4){
    poly([[x-156,base],[x-156+.22*h,y],[x+54+.22*h,y],[x+54,base]],hi?'#ff3827':'#e7e7df')
    for(let b=0;b<14;b++)line([[x-155+.22*h*b/14,base-h*b/14],[x+53+.22*h*b/14,base-h*b/14]],'#08080838',1)
   }else if(id===7){
    // The fill line measures video views. The beans are a material, not discrete marks.
    ellipse(x,base+10,148,17,'#67231122')
    box(x-116,base-Y-16,232,Y+27,21,'#fff9e74f','#a17a4a84',2)
    frame(x-110,y,220,h,()=>{
     bg(x-110,y,220,h,hi?'#713218':'#3b2619')
     for(let i=0;i<21;i++)for(let j=0;j<8;j++){
      const a=sin(33*i+j*25.1),b=cos(18.2*i-j*23.7)
      const X=x-111+j*32+7*a,Y=base-22*i+5*b
      if(Y<y-30)continue
      place(X,Y,1+.12*a,()=>{
       ellipse(0,0,23,14,lin(-14,-14,10,14,hi?'#ffb263':'#d79b60',hi?'#ac4d27':'#764829','#331b10'))
       line(seq(11,t=>[t*33-16,2*sin(t*TAU)]),'#42220f',2.6)
       line(seq(11,t=>[t*32-16,2*sin(t*TAU)-2]),'#fff9bb57',1.2)
      },a*1.38)
     }
     bg(x-110,y,220,h,lin(x-110,y,x+110,y,'#1a0d09bc','#fff9d912','#fff9d900','#150d0bae'))
    },12)
    box(x-108,base-Y-8,12,Y,6,'#ffffff61')
    box(x+91,base-Y-1,4,Y-6,2,'#ffffff9c')
    line([[x-102,y],[x+102,y]],'#ffeac68a',2)
    for(let k=0;k<15;k++)bg(x+103-(k%5?13:26),base-k*24, k%5?13:26,1.5,'#f8d4a3')
   }else if(id===10){
    let count=6
    for(let k=0;k<count;k++){
     const hh=h/count
     if(hh>1)parcel(x+6*sin(k*20+j),base-hh*k-hh*.5,191,hh*.93,j===3?'#ff953d':['#55bfa0','#5aaee2','#e69d42'][j],k*.02)
    }
   }else{
    let cl=hi?accent:id===9?'#d08d50':'#9382eb'
    const rad=id===9?1:32
    layer(()=>{shade(5,12,22,cl+'35');box(x-100,y,200,h,rad,lin(x-100,y,x+100,y,cl,cl+'ba',cl))})
    if(id===2){box(x-94,y+3,188,min(27,h),14,'#ffffff72');bg(x-62,y+14,2,max(0,h-50),'#ffffff55')}
    else poly([[x-100,y],[x-78,y-11],[x+122,y-11],[x+100,y]],'#d5a96d')
   }
  }
  arrival(.26+j*.076,()=>{
    T(fmt(v0)+' '+s.unit,x,y-64,43,hi&&id!==5?accent:ft,'center',720,356)
    T(s.l[j],x,892,36,ft,'center',550,334)
  },0,.8+j*.053)
 }
 if(id!==4)bg(118,base+24,1684,1,ft+'54')
 opacity(gate(p,.7,.98),()=>loop(q=>{
  let [x,y]=tops[last]
  if(id===5||dark)flare(x-71*cos(q),y+1,54,id===5?gold:accent,.83)
  else if(id===10)star(x+133,y+24,15+5*cos(q),gold)
  else if(id===7){let xx=x-100*cos(q);bg(xx,y,4,base-y,white+'4d')}
  else line([[x-90,y+5],[x-90+180*(.5-.5*cos(q)),y+5]],id===9?'#ffe7a3':white,4)
 }))
}
function rows(s){
 const n=s.v.length,M=max(...s.v)
 if(id===1){
  heading('盲听时，36 人选择了新版')
  const labels=['新版 36 人','旧版 8 人','无明显差异 4 人']
  arrival(.12,()=>{bigNumber('75%',960,342,176,accent);T('48 人盲听偏好',960,483,35,pen)})
  for(let k=0;k<48;k++){
   let x=clipSeat(k)[0],y=clipSeat(k)[1],col=colours[k<36?0:k<44?1:2]
   let a=rise(p,.16+k*.009,.51+k*.009)
   opacity(a,()=>place(x,y,a,()=>{disk(0,-16,19,col);box(-26,9,52,30,15,col);arc(0,-14,26,PI,TAU,pen+'a5',2)}))
  }
  labels.forEach((v,j)=>arrival(.44,()=>{disk(509+j*390,925,9,colours[j]);T(v,541+j*390,925,33,pen,'left',550)}))
  loop(q=>{for(let j=0;j<12;j++){let [x,y]=clipSeat(j);lumin(x,y-14,43,43,blue,.48*max(0,cos(q-j*.45))**7)}})
  return
 }
 if(id===8||id===6){
  const g=id===8,units=g?'天':'小时',X=158,W=1604,H=g?128:108
  heading(s.title)
  let cum=0,total=sum(s.v)
  T(g?'开工':'起点',X,287,25,muted,'left');T(fmt(total)+' '+units,X+W,287,27,accent,'right')
  for(let z=0;z<=24;z++){let x=X+z*W/24;bg(x,350-(z%4?16:26),1.5,z%4?16:26,muted)}
  s.v.forEach((v,j)=>{
   const x=X+W*cum/total,w=v/total*W,y=378+H*j,u=rise(p,.11+.09*j,.64+.09*j),col=g?colours[j]:colours[j]
   cum+=v
   bg(x,351,1,550,muted+'43')
   opacity(u,()=>{
    if(g){poly([[x,y],[x+16,y-16],[x+w*u+16,y-16],[x+w*u,y]],'#b38c68');bg(x,y,w*u,84,col);for(let b=10;b<w*u;b+=16)bg(x+b,y,1,84,white+'55')}
    else {box(x,y,w*u,62,4,col+'59',col,2);beam([[x,y+3],[x+w*u,y+3]],col,1.6)}
    const side=j<n/2?1:-1
    T(s.l[j]+'     '+fmt(v)+' '+units,side>0?x+w+35:x-35,y+(g?43:31),38,pen,side>0?'left':'right',600,550)
   })
  })
  if(!g)lineLabel('中转等待减少 2.4 小时，贡献总提速的 57%',863)
  loop(q=>{let u=q/TAU;const x=X+W*u
   opacity(sin(PI*u),()=>{bg(x,337,2,547,accent+'9c');if(g)disk(x,338,6,accent);else flare(x,347,51,accent)})})
  return
 }
 const nine=id===9,four=id===4,ten=id===10
 if(nine)heading(s.title,152,122,61,'left')
 else heading(s.title)
 const claim=four?'85%':ten?'30 件':nine?'9 分钟':'35 人'
 const expl=four?'报名到场率':ten?'减少的二次配送量':nine?'平均节省':'卡在重复填单'
 const side=four||nine
 if(four){art('s4',0,246,685,739,.42,.5);bg(0,246,685,739,'#0b0c10ac')}
 arrival(.2,()=>{
  bigNumber(claim,side?377:1505,482,nine?129:146,accent,536)
  T(expl,side?377:1505,619,43,pen)
  if(!ten)T(four?'8,000 人报名　/　6,800 人出发':nine?'24 分钟降至 15 分钟':'共跟看 80 位员工',side?377:1505,726,28,muted,'center',520,552)
  else T('一季度 50 件，四季度 20 件',1505,726,29,pen)
 })
 let x=side?818:136
 s.v.forEach((v,j)=>{
  const y=309+j*162,w=915*v/M,u=rise(p,.1+.093*j,.56+.09*j),color=j===(four?2:nine?3:0)?accent:ten?'#1e8bb7':four?'#b8babc':nine?'#c69b64':'#a59aeb'
  opacity(u,()=>{
   T(s.l[j],x,y,35,pen,'left',560);T(fmt(v)+' '+s.unit,x+933,y,39,pen,'right',610)
   if(four){poly([[x,y+43],[x+w*u,y+43],[x+w*u-20,y+90],[x-20,y+90]],color)}
   else if(ten){for(let k=0;k<v/2;k++){let wd=min(26,(v/2-k)*26);parcel(x+k*35.8,y+71,wd*u,43*u,color,0)}}
   else{box(x,y+47,932,32,nine?0:17,pen+'0c');box(x,y+47,w*u,32,nine?0:17,lin(x,y,x+w,y,color+'99',color))}
   if(!ten)loop(q=>{let t=(q/TAU+j*.13)%1;opacity(sin(PI*t),()=>{bg(x+w*u*t,y+47,3,31,'#ffffffe0');if(four)flare(x+w*u*t,y+64,38,'#ff784b')})})
   else loop(q=>star(x+w*u+9,y+64,7+3*sin(q+j),accent))
  })
 })
}
function clipSeat(k){let u=(k%12)-5.5;return [960+u*116,568+82*floor(k/12)+u*u*1.24]}
