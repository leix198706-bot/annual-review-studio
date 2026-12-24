// Operational and closing scenes retain the original next steps and ownership.
function tasks(s){
 const nine=id===9
 if(nine||id===4||id===1){
  if(nine)heading(s.title,154,117,66,'left')
  if(id===1){
    art('art1',0,0,1920,1080,.98,.47,1.84);bg(0,0,1920,1080,'#020711d7')
    heading(s.title,128,138,70,'left')
    for(let j=0;j<6;j++)arc(1627,511,380+24*j,0,TAU,'#92c6ff1d',1)
  }
  if(id===4){heading(s.title,119,143,96,'left')
   for(let j=0;j<12;j++)for(let k=0;k<2;k++)if((j+k)%2===0)bg(1375+j*34,100+k*34,34,34,'#ffffffd5')}
  s.rows.forEach(([a,b,d],j)=>{
    const y=329+j*219
    const u=rise(p,.11+.106*j,.62+.11*j)
    opacity(u,()=>{layer(()=>{c.translate((1-u)*-168,0)
      if(!nine)T(two(j+1),126,y,84,id===1?accent:'#ff4937','left',750,143,-2)
      const x=nine?152:331
      T(a,x,y,47,nine?accent:pen,'left',680,nine?531:425)
      T(b,nine?694:806,y,30,nine?'#473c34':pen,'left',480,nine?672:632)
      T(d,1778,y,37,nine?'#8e2421':secondary,'right',610,nine?378:285)
    })
    const x=118,points=[[x,y+98],[x+1679*u,y+98]]
    line(points,nine?'#cbb891':pen+'50',1.8)
    loop(q=>{let t=(q/TAU+j*.16)%1
     opacity(sin(PI*t),()=>{let x=119+1679*t;line([[x-38,y+98],[x+38,y+98]],accent,2);if(!nine)flare(x,y+98,37,accent,.65)})})
   })
  })
  return
 }
 if(id===6){
  heading(s.title)
  const route=quad([173,690],[681,165],[1739,518])
  beam(path(route,gate(p,.12,.79)),secondary,2)
  s.rows.forEach(([a,b,d],j)=>{
    const i=[17,50,84][j],x=[402,893,1508][j],y=route[i][1]
    arrival(.12+j*.15,()=>{
      line([route[i],[x,y-(j?41:102)]],gold,1.7);disk(...route[i],9,gold)
      bigNumber(a,x,y-(j?111:165),91,white,461)
      T(d,x,y+116,40,gold);T(b,x,y+200,28,pen,'center',510,479)
    },48,.66+j*.14)
  })
  loop(q=>trail(route,gold,q/TAU,12));return
 }
 if(id===8){
  heading(s.title,117,123,68,'left')
  for(let j=0;j<3;j++){
    const x=109+j*574,y=265
    const [a,b,d]=s.rows[j]
    arrival(.09+j*.14,()=>{
      art('s8',x,y,533,335,[.36,.11,.64][j],[.17,.59,.73][j],1.63)
      bg(x,y+336,533,5,accent)
      T(two(j+1)+'    '+a,x,678,43,pen,'left',610,523)
      T(b,x,780,29,muted,'left',520,521)
      T(d,x,892,32,accent,'left',600)
      loop(q=>bg(x+533*(.5-.5*cos(q+j*.46)),y,2.6,335,'#ffe49da2'))
    },86,.7+j*.11)
  }
  return
 }
 if(id===7){
  art('s7',0,0,803,1080,.82);bg(0,0,803,1080,'#09231938');bg(803,0,16,1080,'#dfb069')
  arrival(.1,()=>{T('让短片',104,738,96,white,'left',680);T('走进门店',104,865,96,white,'left',680)})
  s.rows.forEach(([a,b,d],j)=>{
    const y=213+j*271
    arrival(.11+.12*j,()=>{
     T(a,939,y,44,pen,'left',630);T(d,1797,y,53,accent,'right',650,525)
     T(b,941,y+98,33,muted,'left',480,852);bg(939,y+176,854,1,'#bc9f70')
    },70,.66+.13*j)
  })
  loop(q=>lumin(462+160*cos(q),344,241,325,'#ffcc85',.17));return
 }
 const kitten=id===10
 heading(s.title)
 const route=seq(160,z=>[300+1320*z,496-110*sin(PI*z)])
 line(route,kitten?'#e8b975':'#c3bce5',kitten?36:6)
 layer(()=>{c.setLineDash([16,17]);line(route,white,5)})
 s.rows.forEach(([a,b,d],j)=>{
  const [x,y]=route[j===2?159:j*80]
  arrival(.08+.13*j,()=>{
   if(kitten){
    ellipse(x,y+9,95,16,'#65431720');parcel(x,y-74,191,158,colours[j]);T('0'+(j+1),x,y-55,46,pen)
   }else {
    layer(()=>{shade(0,14,35,'#4b30a43d');disk(x,y-21,94,'#f9f8ff')})
    disk(x,y-21,69,lin(x-62,y-94,x+65,y+35,'#bea0ff',accent));T('0'+(j+1),x,y-21,55,white)
   }
   T(a,x,665,49,pen,'center',690,512)
   T(b,x,775,30,pen,'center',510,537)
   T(d,x,880,38,accent,'center',610)
  },55,.66+.11*j)
 })
 loop(q=>{let t=q/TAU;opacity(sin(PI*t),()=>trail(route,kitten?'#f37631':accent,t,12))})
}
function ending(s){
 const fg=id===7||id===8||id===5||dark?white:pen
 const col=id===5||id===7||id===8?'#ffda91':id===1?ice:accent
 const nine=id===9
 if([4,7,8,5].includes(id)){
  art(({4:'s4',7:'s7',8:'s8',5:'w2'})[id])
  bg(0,0,1920,1080,lin(0,0,0,1080,'#091415ad','#07111189','#041411f2'))
  if(id===4)fabric(937,46,'#84020a',.72)
 }
 if(id===1){
  art('art1',0,0,1920,1080,.98,.45,1.9);bg(0,0,1920,1080,'#030714c7')
  for(let j=0;j<32;j++)line(seq(80,t=>[1920*t,543+sin(t*17+j*.16)*cos(t*7)*88+j*1.3]),'#93d6ff43',1.15)
 }
 if(id===6){
  const z=seq(140,u=>[u*1920,568-55*sin(u*PI)])
  line(z,'#a5ecee47',1.8)
  loop(q=>trail(z,gold,q/TAU,12))
 }
 if(nine){heading(s.title,157,132,67,'left')
   arrival(.23,()=>T(s.sub,153,292,35,muted,'left',480,1643))
   fabric(950,43,'#8d1117',1.4)
 }else if(id===2||id===10){
  const x=960,Y=247
  arrival(.08,()=>{
    if(id===2){layer(()=>{shade(0,17,45,'#4930a34b');disk(x,Y,129,lin(x-100,Y-100,x+100,Y+120,'#f7fbff','#cdc6fe'))})
     disk(x,Y,98,lin(x-65,Y-85,x+90,Y+89,'#baa5ff','#452ad5'));line([[912,246],[943,278],[1009,211]],white,23)
    }else{parcel(x,Y,318,222,'#ff9542');for(let j=0;j<9;j++){const a=PI*j/8;star(x+342*cos(a),Y+63-237*sin(a),14+j%3*9,colours[j%3])}}
    T(s.title,960,475,88,pen,'center',710,1632)
    T(s.sub,960,600,32,muted,'center',500,1600)
   })
 }else{
  arrival(.08,()=>T(s.title,960,252,id===4?101:96,fg,'center',690,1690,serif?4:-1))
  arrival(.21,()=>T(s.sub,960,405,35,fg,'center',480,1540,1))
 }
 const Y=nine?551:id===2||id===10?771:701
 s.rows.forEach(([a,b],j)=>{
   const x=379+j*581
   arrival(.19+j*.11,()=>{
    const v=a
    bigNumber(v,x,Y,nine?97:103,col,510)
    T(b,x,Y+128,36,fg,'center',550,518,1.2)
    if(j<2)bg(x+290,Y-57,1.5,211,fg+'50')
   },89,.72+.11*j)
 })
 if(id!==6)loop(q=>{
  let t=q/TAU
  if(id===2||id===10){star(1104+9*sin(q),146+24*cos(q),17+6*sin(q),gold);star(797-23*sin(q),292+10*cos(q),14+5*cos(q),accent)}
  else if(nine)flare(110+1690*t,960+37*sin(q+1.4),74,gold,sin(PI*t)**2*.74)
  else {let pts=seq(80,u=>[190+1540*u,566+13*sin(TAU*u)]);line(pts,fg+'42',1.4);trail(pts,col,t,7)}
 })
}
function paint(i,fraction,phase=0,rotation=0){
 scene=i;p=fit(fraction);wave=phase;spin=rotation
 let s=pages[i]
 layer(()=>{
  bg(0,0,1920,1080,paper)
  if(i===0){cover();return}
  backdrop(i)
  switch(s.kind){
   case 'photo':photo(s);break
   case 'act':action(s);break
   case 'list':tasks(s);break
   case 'end':ending(s);break
   case 'line':case 'bar':plots(s);break
   case 'row':rows(s);break
   case 'ring':ring(s);break
   default:throw Error('Unknown page '+s.kind)
  }
  footer(i)
 })
}
function context(canvas){
 c=canvas.getContext('2d',{alpha:false});c.save();c.setTransform(canvas.width/1920,0,0,canvas.height/1080,0,0);c.lineJoin='round';c.lineCap='round';c.imageSmoothingEnabled=true
}
const dur=[2,2,2,2,2,2,2,2]
function render(canvas,i,secs,rotation=0,phase=0){context(canvas);paint(i,secs/2,phase,rotation);c.restore()}
