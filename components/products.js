function terminal(a){
 let pieces=list(5,()=>group(a))
 const [rear,cell,board,mid,front]=pieces
 const dark=paint3('#141a26'),brushed=chrome('#929eac',1.03),sea=paint3('#095c5c')
 brick(rear,0,0,0,425,572,70,brushed,69)
 brick(rear,0,0,39,398,540,18,dark,55)
 brick(cell,0,-82,0,339,292,36,paint3('#292c33'),29)
 for(let j=-1;j<2;j++)brick(cell,102*j,-82,18,90,261,12,'#343e50',13)
 brick(board,0,0,0,356,475,15,sea,48)
 for(let i=0;i<56;i++){
   let x=-135+i%8*38,y=192-floor(i/8)*62
   if(abs(x)<79&&abs(y)<119)continue
   brick(board,x,y,15,26,30,12,i%3?'#254449':'#b8b48d',3)
   for(let j=0;j<3;j++)brick(board,x-9+j*9,y+18,12,4,12,6,plain('#d3b16e'))
 }
 brick(board,0,0,16,156,166,14,'#181b23',12)
 for(let k=-1;k<=1;k+=2)for(let i=0;i<12;i++){
  brick(board,(i-5.5)*12,k*90,19,5,17,2,plain('#dca060'));brick(board,k*84,(i-5.5)*12,19,17,5,2,plain('#dca060'))
 }
 plaque(board,0,5,24,136,142,()=>{txt('主控',68,62,37,'#e0be7a','center',540);txt('MCU',68,100,20,ink,'center',540,3)})
 brick(mid,0,0,0,418,566,43,brushed,64)
 brick(mid,0,0,27,408,558,19,dark,61)
 brick(mid,0,0,42,388,536,11,paint3('#181d2e'),53)
 plaque(mid,0,41,51,329,338,()=>{
   box2(0,0,329,338,32,lin(0,0,328,333,'#142d40','#090e1c'))
   txt('巡检终端',164,48,25,ice,'center',540,3)
   arc(164,168,78,0,TAU,'#31577a',14);arc(164,168,78,-PI/2,PI*1.49,mint,14)
   line([[132,171],[154,190],[197,144]],mint,11)
   txt('设备在线',164,290,30,ink,'center',530)
 })
 for(let i=-1;i<=1;i++){
    const b=cylinder(mid,i*96,-194,51,28,13,i?'#3a4651':'#08db9d')
    b.rotation.x=PI/2
 }
 const cover=material(`void main(){vec3 n=normalize(nrm);float r=pow(1.-abs(dot(n,normalize(seen))),2.);float light=.5+.5*cos(p.x*.021+p.y*.014+age);gl_FragColor=vec4(.44,.83,1.,.025+.093*pow(light,11.)+.46*r);}`,{},{transparent:true,depthWrite:false})
 brick(front,0,0,0,405,548,18,cover,57)
 for(let j of [-1,1])for(let h of [-1,1]){
   let o=cylinder(rear,j*157,h*226,50,12,8,brushed);o.rotation.x=PI/2
   brick(rear,j*157,h*226,55,16,3,2,dark).rotation.z=.77
 }
 return pieces
}
function device(w){return specimen(w,0)}
function exploded(w){return specimen(w,1)}
function sectionView(w){return specimen(w,2)}
function specimen({scene,cam,render,put,screen},style){
 illuminate(scene)
 const root=group(scene),parts=terminal(root)
 const titles=['手持巡检终端','从外壳到主控板','内部结构剖面']
 let partName=['金属背壳','电池仓','主控板','显示总成','防护面板']
 return(s,t)=>{
   if(style===2)bg(0,0,W,H,lin(0,0,W,H,'#142f6b','#071838','#09214d'))
   else back(t,'#0c111b','#03050b',style?'#34395c':'#0a676d')
   let k=1-ease(s,.02,4.89),q=g(s,1.54,5.68)
   let az=style===1?-.98*q:-.32-.096*sin(t*.83)
   root.rotation.set(-.14-.25*k,az+2*PI*k,-.044+.4*k)
   root.position.x=style===1?0:style===2?-336:355
   root.position.y=style===1?-14:0
   parts.forEach((a,i)=>{
     const v=style===1?ease(s,1.33+i*.14,4.08+.27*i):0
     a.position.z=[-148,-64,-22,21,99][i]*(1-v)+(i-2)*365*v
     if(style===2){a.position.x=0;a.position.y=0;a.visible=true}
     a.children.forEach(x=>{if(x.material.uniforms?.age)x.material.uniforms.age.value=t})
   })
   home(cam,k*.31,.018,4860-2890*k,(style===1?.92:1.19)+k*(style?1:1.49),k*root.position.x,0,0,-.24*k)
   if(style===2)for(let j=0;j<32;j++){line([[j*64,0],[j*64,H]],'#7cb4ff16',1);line([[0,j*64],[W,j*64]],'#7cb4ff16',1)}
   render();put()
   if(style===2&&q>0){
     const edge=screen(root,0,0,0)[0],right=edge+312*q,left=edge+97*q
     function slice(span,top){
       parts.forEach((a,i)=>a.visible=i<=top)
       render()
       layer(()=>{c.beginPath();c.rect(span,0,W-span,H);c.clip()
          bg(0,0,W,H,lin(0,0,W,H,'#142f6b','#071838','#09214d'))
          for(let j=0;j<32;j++){line([[j*64,0],[j*64,H]],'#7cb4ff16',1);line([[0,j*64],[W,j*64]],'#7cb4ff16',1)}
          put()
       })
     }
     const divider=edge+354-456*q,divider2=edge+354-227*q
     slice(divider,2);slice(divider2,1)
     titleIn(g(s,4.73,5.91),()=>{
       for(let [x,k] of [[divider-81,1],[(divider+divider2)/2,2],[divider2+89,3]]){
         txt('0'+k,x,115,34,mint,'center',650)
       }
       for(let x of [divider,divider2]){line([[x,157],[x,934]],'#7af9f9',2.6);flare(x,191,45,mint)}
     })
   }
   if(style===0){
    titleIn(g(s,2.73,4.63),()=>{
      txt('智慧医院  /  产品概念',125,279,37,mint,'left',540,2)
      txt('手持巡检',120,441,122,ink,'left',650)
      txt('终端',120,581,122,ink,'left',650)
      txt('接收任务   ·   现场检查   ·   回传结果',127,766,33,ice,'left',490)
    })
   }else if(style===1){
     note(s,titles[style],'概念模型   /   五层结构',ink,3.6)
     parts.forEach((a,i)=>titleIn(g(s,4.8+.22*i,5.59+.22*i),()=>{
       const x=screen(a)[0];txt(partName[i],x,963,38,ink)
     }))
   }else{
     titleIn(g(s,3.3,5.23),()=>{
      txt(titles[style],1170,264,71,ink,'left',640)
      ;['防护玻璃与显示面板','主控板与传感接口','电池仓与金属背壳'].forEach((v,i)=>{
       txt('0'+(i+1),1170,431+145*i,38,mint,'left',570)
       txt(v,1260,431+145*i,44,ink,'left',540)
      })
      txt('概念模型   /   分层剖视',1172,905,30,ice,'left')
     })
   }
 }
}
function dashboard(w,h){
 bg(0,0,w,h,'#f3f6fd')
 bg(0,0,221,h,'#121e45');txt('后勤工作台',28,51,29,ink,'left',620)
 ;['工作概览','维修工单','设备巡检','数据分析','系统设置'].forEach((v,i)=>{
   if(i===0)box2(12,115,197,60,9,'#3354df')
   txt(v,40,146+79*i,25,i?'#bfcdfd':ink,'left',520)
 })
 txt('项目交付概览',270,65,39,navy,'left',620)
 for(let j=0;j<3;j++){
   let x=267+j*295
   box2(x,135,273,171,16,'#ffffff')
   txt(['项目总数','已验收','实施或试运行'][j],x+27,177,25,'#4c597c','left')
   txt([10,closed,10-closed][j],x+25,248,61,['#3045e5','#008465','#ab5616'][j],'left',650)
 }
 box2(267,334,865,280,20,'#fff')
 txt('需求与迭代',303,389,29,navy,'left',620)
 rowData().forEach(([v,n],i)=>{let x=304+202*i;txt(v,x,474,24,'#545f85','left');txt(n,x,535,42,navy,'left',610)})
}
function interfaceLab({scene,cam,render,put}){
 illuminate(scene)
 const window=group(scene,0,-36)
 brick(window,0,0,-21,1190,662,39,'#3b4668',22)
 plaque(window,0,0,0,1160,640,dashboard)
 return(s,t)=>{
   paper('#bccef3')
   const q=1-ease(s,.75,5.09)
   home(cam,.59*q,.26*q,4380-q*1900,1.09+1.9*q,342*q*cos(t*.87),93*q,0,.075*q)
   shadow(960,976,738,45,.34);render();put();note(s,'项目交付，一屏看清','工作台界面示意',navy,4.6)
 }
}
function mockup({scene,cam,render,put}){
 illuminate(scene);const a=group(scene,-147,0,0)
 brick(a,0,0,-39,1217,716,55,'#23232c',34)
 plaque(a,0,0,-6,1160,640,dashboard)
 brick(a,0,-395,-80,193,130,57,'#52617b',12);brick(a,0,-463,-39,427,19,182,'#7f8ba1',8)
 const b=group(scene,514,-131,283)
 brick(b,0,0,-19,261,519,31,'#171b2c',38)
 plaque(b,0,0,4,240,501,()=>{
  box2(0,0,240,501,26,'#f2f6ff')
  txt('移动巡检',121,58,28,navy,'center',650)
  for(let j=0;j<4;j++){box2(16,107+93*j,208,78,14,'#d8e5ff');txt(stages[j],124,147+93*j,23,navy)}
 })
 return(s,t)=>{
   back(t,'#120d24','#030511','#3a348c')
   let k=1-ease(s,.17,4.92)
   a.rotation.y=.21+1.11*k;b.rotation.y=-.34-2.36*k
   b.position.x=520-793*k;b.position.z=219+499*k
   home(cam,-1.03*k,.05,4150-2180*k,.95+.65*k,0,-72)
   render();put();note(s,'桌面调度，移动巡检','多端协作示意',ink,3.69)
 }
}
