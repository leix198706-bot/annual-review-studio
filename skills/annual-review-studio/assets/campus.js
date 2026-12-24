const campusModel=(()=>{
'use strict'
const width=1920,height=1080
let fgGain=1,skyGain=1,clockInk=1
let c,clock=0,spin=0,detail=-1,still=false
const {PI,cos,sin,pow,sqrt,min,max,abs,round,floor}=Math,TAU=PI*2
const ink='#f5f9ff',soft='#a4bee1',blue='#55acff',ice='#addefe',cyan='#7befe7',gold='#ffb453',amber='#ff870f'
const fit=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>x*x*(3-2*x),eout=x=>1-pow(1-x,4)
const ramp=(a,b)=>fit((clock-a)/(b-a)),S=(a,b)=>smooth(ramp(a,b)),E=(a,b)=>eout(ramp(a,b))
const num=n=>Math.round(n).toLocaleString('en-US')
function layer(f){c.save();f();c.restore()}
function opacity(a,f){if(a<=0)return;c.save();c.globalAlpha*=fit(a);f();c.restore()}
function place(x,y,scale,fn,angle=0){c.save();c.translate(x,y);if(angle)c.rotate(angle);c.scale(scale,scale);fn();c.restore()}
function blend(g,stops){stops.forEach((s,i)=>Array.isArray(s)?g.addColorStop(...s):g.addColorStop(i/(stops.length-1),s));return g}
function lin(a,b,x,y,...stops){return blend(c.createLinearGradient(a,b,x,y),stops)}
function bg(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,max(.05,r),0,TAU);c.fill()}
function poly(p,fill,col,w=1,close=true){if(!p.length)return;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);if(close)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
function line(p,color,w=1){poly(p,null,color,w,false)}
function path(points,t=1){const n=fit(t)*(points.length-1),j=floor(n),p=points.slice(0,j+1);if(j<points.length-1)p.push(points[j].map((v,i)=>mix(v,points[j+1][i],n-j)));return p}
function arc(x,y,r,a,b,col,wd=2){c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=wd;c.strokeStyle=col;c.stroke()}
function lumin(x,y,rx,ry,col,a=1,fall=.35){
 if(rx<=0||ry<=0||a<=0)return
 c.save();c.globalAlpha*=fit(a);c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(rx,ry)
 const g=blend(c.createRadialGradient(0,0,0,0,0,1),[[0,col],[fall,col+'64'],[1,col+'00']])
 bg(-1,-1,2,2,g);c.restore()
}
function flare(x,y,r,col=blue,a=1){
 opacity(a,()=>{lumin(x,y,1.33*r,.38*r,col,.48);lumin(x,y,r*.52,r*.52,col,.68);lumin(x,y,r*2,.026*r,col,.9);lumin(x,y,r*.023,r*.71,col,.46);lumin(x,y,r*.12,r*.12,'#fffbe7',.94);disk(x,y,max(1,r*.025),ink)})
}
function beam(ps,col,w=2,a=1){
 opacity(a,()=>{line(ps,col+'14',w*11);line(ps,col+'35',w*4);line(ps,col,w);line(ps,'#ffffffbb',w*.34)})
}
function txt(v,x,y,size,color=ink,align='center',wt=520,ls=0){
 c.font=wt+' '+size+'px "Helvetica Neue","PingFang SC","Microsoft YaHei",Arial,sans-serif'
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fontKerning="normal";c.letterSpacing=ls+'px';if(fgGain>0){const prev=c.globalAlpha;c.globalAlpha*=fgGain;c.fillText(v,x,y);c.globalAlpha=prev}c.letterSpacing='0px'
}
function metal(y,sz,warm=false){return warm?
 lin(0,y-sz*.51,0,y+sz*.48,'#fff9ed','#ffdd9e','#ffaf48','#ff8026'):
 lin(0,y-sz*.55,0,y+sz*.45,'#ffffff','#f3fbff','#c2e3ff','#6ca2ee')}
function big(v,x,y,size,warm=false,align='center',wt=650){txt(v,x,y,size,metal(y,size,warm),align,wt,-size*.006)}
function fadeIn(t,fn,d=.68,offset=34){const p=E(t,t+d);opacity(p,()=>{c.translate(0,(1-p)*offset);fn()})}
function title(v,x,y,sz,align='center',t=.06){fadeIn(t,()=>txt(v,x,y,sz,ink,align,650,-.027*sz))}
function kicker(v,x,y,align='center',t=.02){fadeIn(t,()=>txt(v,x,y,25,ice,align,510,3.4),.63,16)}
function seq(n,fn){return Array.from({length:n},(_,i)=>fn(i/(n-1),i))}
let seed=6830
const rand=()=>((seed=seed*16807%2147483647)-1)/2147483646
const motes=seq(320,()=>[rand()*1920,rand()*1080,rand(),rand(),rand()])
function sky(hue=0,focusX=960,focusY=575,amount=1){
 if(skyGain===0)return
 c.save();c.globalAlpha*=skyGain
 bg(0,0,1920,1080,lin(0,0,0,1080,'#01030a','#03091a','#00030b'))
 lumin(focusX,focusY,1290,820,'#0b3b9f',.45*amount)
 if(hue)lumin(1550,755,800,540,'#c34a0b',hue)
 const w=1-E(0,1.85)
 for(let [x,y,k,h,m] of motes){
  const X=x+(x-960)*w*(k-.5)*1.6,Y=y+(y-540)*w*(k-.5)*1.6
  const a=k*.65*amount*(.8+.2*sin(3*clock+42*m))
  opacity(a,()=>{if(k>.89&&w>.04)line([[X,Y],[X+(X-960)*w*.08,Y+(Y-540)*w*.08]],h<.2?gold:blue,.9)
  else disk(X,Y,.27+1.12*k,h<hue?gold:ice)})
 }
 c.restore()
}
function floorLines(y,shift=0){
 opacity(.48,()=>{
 const gr=lin(0,y,0,1080,'#318dff00','#4074ac66','#3687da00')
 for(let j=-14;j<=14;j++)line([[960+j*56+shift,y],[960+j*204+shift,1080]],gr,.86)
 for(let j=0;j<=10;j++){let z=y+(1080-y)*(j/10)**2;line([[0,z],[1920,z]],gr,.92)}
 })
}
function camera(x,y,z,ry=0,rx=0,focal=1950){
 const a=cos(ry),b=sin(ry),h=cos(rx),v=sin(rx)
 return (u,m,l)=>{
 const s=a*u+b*l,q=-b*u+a*l,d=m*v+q*h
 const k=focal/max(250,z-d)
 return [x+s*k,y+(m*h-q*v)*k,d,k]}
}
function surface(p,col,mode=0,sweep=.5){
 const [A,B,C,D]=p
 const horizontal=lin(A[0],A[1],B[0],B[1], [0,col+'dc'],[.014,ink+'d7'],[.035,col+'a0'],[.095,col+'45'],[.26,col+'9f'],[.28,col+'52'],[.62,col+'28'],[.77,col+'73'],[.95,col+'3f'],[.99,col+'ba'],[1,'#ffffffdc'])
 const vertical=lin(A[0],A[1],D[0],D[1], [0,'#ffffff88'],[.08,col+'35'],[.34,'#05287c11'],[.74,'#0006267c'],[.92,col+'23'],[1,col+'b9'])
 poly(p,mode===1?col+'70':'#020b26ee')
 poly(p,horizontal)
 poly(p,vertical,col+'ee',1.6)
 const at=(t,L=A,R=B)=>[mix(L[0],R[0],t),mix(L[1],R[1],t)]
 for(const t of [.018,.047,.056,.093,.185,.207,.813,.92,.946,.98]){
 const pt=at(t),end=at(t,D,C);line([pt,end],col+'73',1)}
 layer(()=>{poly(p,'#0000');c.clip()
 const mid=at(sweep),stripe=lin(mid[0]-74,mid[1]-12,mid[0]+100,mid[1]+24,'#eefaff00','#e9faff45','#dffaff00')
 const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);bg(min(...xs),min(...ys),max(...xs)-min(...xs),max(...ys)-min(...ys),stripe)})
 line([A,B,C],mist(col),1.8)
}
function mist(col){return col===gold?'#fff4dece':'#c4eaffcc'}
function prism(P,x,y,z,w,h,d,col,sweep,bright=false){
 const face=(Y)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>P(x+u*w/2,Y,z+v*d/2))
 const top=face(y-h),base=face(y)
 const order=[0,1,2,3].sort((i,j)=>top[i][2]+top[(i+1)%4][2]-top[j][2]-top[(j+1)%4][2])
 const ends=order.slice(-2)
 for(const i of ends){let j=(i+1)%4;surface([top[i],top[j],base[j],base[i]],col,i===ends[1],sweep)}
 const [a,b,g,o]=top
 poly(top,lin(a[0],a[1],g[0],g[1],col+'9c',col+'ed','#ffffffb0',col+'40',col+'84'),mist(col),2)
 for(const ratio of [.985,.941,.887,.827]){
 const pts=top.map(p=>[mix(P(x,y-h,z)[0],p[0],ratio),mix(P(x,y-h,z)[1],p[1],ratio)])
 poly(pts,null,col+'af',1)}
 for(const i of ends){const j=(i+1)%4;beam([top[i],top[j]],col,2.4);beam([base[i],base[j]],col,1.8);line([top[i],base[i]],'#ffffffcf',1.3)}
 const l=top[ends[1]];flare(l[0],l[1],bright?85:39,col,.85)
 return {top,base}
}


const half='#ffad43',electric='#298dff',starlight='#c9edff'
function campus(p,grow,age){
 const pt=(x,y,z)=>p(x,127+(y-127)*grow,z)
 function rect(x,y,z,w,d){
   return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>pt(x+i*w/2,y,z+j*d/2))
 }
 function slab(x,y,z,w,d,h,col,glow=0){
    let T=rect(x,y,z,w,d),B=rect(x,y+h,z,w,d)
    for(const [k,j] of [[0,3],[3,2]]){
      poly([T[k],T[j],B[j],B[k]],lin(...T[k].slice(0,2),...B[k].slice(0,2),col+'c9','#001437',col+'88'),col+'bc',1)
    }
    poly(T,lin(...T[0].slice(0,2),...T[2].slice(0,2),'#1355b6','#083779','#006de2','#052462'),col,1.45)
    if(glow)beam(T.concat([T[0]]),col,1.3,glow)
 }
 function tower(x,z,w,d,floors,y,body,section,bright){
   const top=y-body,deck=rect(x,top,z,w,d),ground=rect(x,y,z,w,d)
   const lift=sin(age*1.1+section)*.2
   for(const [k,j,cols] of [[0,3,Math.max(4,round(d/13))],[3,2,Math.max(4,round(w/13))]]){
     const [A,B,C,D]=[deck[k],deck[j],ground[j],ground[k]]
     const at=(u,v)=>[mix(mix(A[0],B[0],u),mix(D[0],C[0],u),v),mix(mix(A[1],B[1],u),mix(D[1],C[1],u),v)]
     const tint=k===3?'#0c62cf':'#0b3f92'
     poly([A,B,C,D],lin(...A.slice(0,2),...B.slice(0,2),'#288fff','#001741',tint,'#022769','#0a54b5','#197bfb'),'#96d8ff',1.5)
     poly([A,B,C,D],lin(...A.slice(0,2),...D.slice(0,2),'#3e9aff35','#0223548a','#020a25ee'))
     for(let h=0;h<floors;h++){
       const v0=(h+.17)/floors,v1=(h+.8)/floors
       for(let i=0;i<cols;i++){
        const t=(i+.13)/cols,u=(i+.87)/cols
        const brightRoom=sin(i*294.14+section*451.18+h*37.93+k*452)
        const fill=brightRoom>.66?(h%3===1||section===3?'#ffd084':'#abecff'):brightRoom<-.29?'#0275dabb':'#6dbaff83'
        poly([at(t,v0),at(u,v0),at(u,v1),at(t,v1)],fill)
       }
       line([at(0,(h+1)/floors),at(1,(h+1)/floors)],'#86cbffd5',1.25)
       line([at(0,(h+.91)/floors),at(1,(h+.91)/floors)],'#031b5d',1.6)
     }
     for(let i=0;i<=cols;i++)line([at(i/cols,0),at(i/cols,1)],i%3?'#9fd6ff70':'#b9e8ffe6',i%3?.85:1.55)
     poly([at(.37+lift,0),at(.66+lift,0),at(.47+lift,1),at(.18+lift,1)],'#e6fbff21')
     beam([D,A,B],electric,1.5,.69);line([D,A,B],starlight,1.1)
   }
   slab(x,top-7,z,w+5,d+5,7,bright?'#ffac47':'#87c6ff',.86)
   slab(x+2,top-15,z-5,w*.65,d*.6,8,'#4fafff')
   for(let h=0;h<4;h++)line([pt(x-w*.24,top-15,z-d*.2+h*d*.1),pt(x+w*.28,top-15,z-d*.2+h*d*.1)],'#82d3ff',1)
   if(bright)flare(deck[3][0],deck[3][1],46,half,.78)
 }
 // Nested plinths, curtain walls and a sheltered main entrance, all in one coordinate system.
 for(let i=0;i<3;i++)slab(0,148-i*12,0,427-i*15,235-i*12,10,i===0?'#2a82ff':'#68bdff',.7)
 tower(138,-1,105,115,7,121,170,1,false)
 tower(0,-38,166,113,12,123,295,2,true)
 const crossZ=21,fy=-116
 const pl=(x,y)=>pt(x,fy+y,crossZ)
 poly([pl(-40,-39),pl(40,-39),pl(40,39),pl(-40,39)],'#051737ee','#93daff',1.2)
 const sig=[[-10,-28],[10,-28],[10,-10],[28,-10],[28,10],[10,10],[10,28],[-10,28],[-10,10],[-28,10],[-28,-10],[-10,-10]]
 poly(sig.map(([x,y])=>pl(x,y)),'#fff9e4','#ffcf78',2)
 lumin(...pl(0,0).slice(0,2),55,55,'#ffa132',.48)
 tower(-136,4,108,116,6,122,148,4,false)
 tower(0,56,145,67,3,122,83,3,false)
 slab(0,81,99,113,39,5,'#ffb74e',1)
 for(const x of [-47,47])line([pt(x,86,110),pt(x,121,110)],'#bfe4ff',3)
 for(let i=0;i<4;i++)slab(0,121+i*2,99+i*6,91+i*3,9,4,'#71aaff')
 let base=pt(0,113,95);lumin(base[0],base[1],114,72,'#ff8b1c',.64)
}

return (ctx,x,y,r,age,p)=>{
 c=ctx;clock=age;const size=r/292
 c.save();c.translate(x,y);c.scale(size,size)
 const P=camera(0,15,1590-410*(1-p),.46+.84*(1-p)+.067*sin(age*.38),-.32-.45*(1-p),1540)
 for(let h=0;h<6;h++)line(seq(124,u=>P((238+h*15)*cos(TAU*u),172,(238+h*15)*sin(TAU*u))),'#528bff7b',1.3)
 lumin(0,182,389,118,'#0960ff',.46)
 campus(P,.35+.65*p,age);c.restore()
}
})()
