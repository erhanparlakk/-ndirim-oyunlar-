/* Yerel oyunlar kendi telefonunda döner, yalnız puan paylaşılır. Canlı oyunların (canli:true) hesabını masayı kuran telefon yapar.
   x: {rng, dur, left(), n, me, pl, set(puan,ek), bitti()} */
const W=390,H=640;
/* çember ve file */
const modH=c=>{c.mod('cember',0,0,{z:88,k:'#ff3b2f'})};
const O={
araba:{kam:'yol',ad:'Araba yarışı',dur:75,ozet:'Trafikten sıyrıl, kahveyi kap, bitişe ilk var.',nasil:'Ekranın soluna veya sağına dokunup şerit değiştir. Kahve hız verir, çarpınca yavaşlarsın.',
 fmt:s=>s>5e5?((1e6-s)/1000).toFixed(1).replace('.',',')+' sn':'%'+Math.floor(s/O.araba.LEN*100),LEN:21000,
 bot:(t,k)=>{const v=t*(330+70*k);return v>=21000?[1e6-Math.round(21000/(330+70*k)*1000),1]:[Math.floor(v),0]},
 make(x){const LX=[90,195,300],Y=490,LEN=this.LEN,ob=[];let lane=1,px=195,d=0,v=200,bo=0,sh=0,t=0,fin=false;const gh={};
  for(let y=1100;y<LEN-500;y+=300+x.rng()*150){const f=Math.floor(x.rng()*3),two=x.rng()<.55;for(let l=0;l<3;l++)if(l!==f&&(two||l===(f+1)%3))ob.push({y,l,c:['#8d99a3','#f2a93b','#5b7f95','#c9c2b8'][Math.floor(x.rng()*4)]});if(x.rng()<.4)ob.push({y:y+20,l:f,k:1})}
  return{down(_,X){if(fin)return;lane=clamp(lane+(X<W/2?-1:1),0,2);S.tap()},
  update(dt){t+=dt;px+=(LX[lane]-px)*Math.min(1,dt*16);if(fin)return;bo-=dt;sh-=dt;const top=bo>0?600:430;v+=(top-v)*Math.min(1,dt*(v<top?1.3:4));d+=v*dt;
   for(const o of ob){if(o.off||Math.abs(o.y-d)>62||Math.abs(LX[o.l]-px)>44)continue;o.off=1;if(o.k){bo=1.3;S.good()}else{v=70;bo=0;sh=.5;S.bad()}}
   if(d>=LEN){fin=true;S.good();x.set(1e6-Math.round((x.dur-x.left())*1000),lane);x.bitti()}else x.set(Math.floor(d),lane)},
  draw(c){zemin(c,'#6cc4ea');const sx=sh>0?rnd(-4,4):0,g0=d%120;c.kutu(-1400,-2600,1405,3400,6,'#58b152',{r:1});c.kutu(385,-2600,1400,3400,6,'#58b152',{r:1});c.kutu(28,-2600,334,3400,4,'#4b4858',{r:1});
   for(let i=-26;i<8;i++){const y=i*60+d%120;for(const X of[28,354])c.kutu(X,y,10,58,9,(i&1)?'#e5263c':'#ffffff',{r:3})}for(let i=-26;i<8;i++){const y=i*100+d%100;for(const X of[141,244])c.kutu(X,y,6,52,5,'#ffffff',{r:1})}
   for(let i=0;i<9;i++){const q=Math.floor(d/210)+i,y=560-(q*210-d)-60;c.mod('agac',-50-(q*37%90),y,{k:q%2?'#2f8f4a':'#3aa85a',s:1.5});c.mod('agac',440+(q*53%90),y-90,{k:q%2?'#3aa85a':'#2f8f4a',s:1.5})}
   const fy=Y-(LEN-d);if(fy>-1500&&fy<H+60){for(let i=0;i<20;i++)for(let j=0;j<3;j++)c.kutu(38+i*15.7,fy+j*15,15.7,15,5,(i+j)%2?'#fff':INK,{r:.5});for(const X of[14,366])c.kutu(X,fy,12,12,170,'#e5263c',{r:3});c.kutu(14,fy,364,12,40,'#ffcb1f',{z:160,r:4});c.dik=182;tx(c,'BİTİŞ',W/2,fy+10,34,INK);c.dik=0}
   for(const o of ob){const y=Y-(o.y-d);if(y<-1500||y>H+60||(o.off&&o.k))continue;if(o.k)c.mod('fincan',LX[o.l],y,{z:22,s:.62,rx:Math.PI/2,rz:t*3,k:'#ffcb1f'});else c.mod('araba',LX[o.l],y,{z:4,s:1.12,k:o.c})}
   x.pl.forEach((p,i)=>{if(i===x.me||!p.on)return;const s=p.s>5e5?LEN+300:p.s,g=gh[i]??={s,l:1};g.s+=v*0+(s-g.s)*.08;g.l+=((LX[p.x]??195)-(g.l>10?g.l:195))*.1+(g.l>10?0:194);const y=Y-(g.s-d);if(y>-1400&&y<H+50){c.mod('araba',g.l,y,{z:4,s:1.06,k:P[i][0]});c.dik=78;tx(c,p.ad,g.l,y,20,'#fff');c.dik=0}});
   if(bo>0)for(const s of[-12,12])c.top(px+s,Y+52+Math.sin(t*50+s)*5,8,'#ffb01f',{z:10,isi:1});c.mod('araba',px+sx,Y,{z:4,s:1.12,k:P[x.me][0],rz:(LX[lane]-px)*.006});
   if(fin){c.dik=150;tx(c,'Bitti!',W/2,Y-60,70,'#fff');c.dik=0}}}}},

basket:{kam:'sahne',ad:'Basket',dur:45,ozet:'45 saniyede en çok sayıyı at.',nasil:'Topu potaya doğru yukarı kaydır. Çembere değmeden giren 3, değen 2 sayı. İki basketten sonra pota hareket eder.',fmt:s=>s+' sayı',bot:(t,k)=>[Math.floor(t/(3.6-k))*2,0],
 make(x){const sy=530,ry=225,g=1300,RW=44,V=Math.sqrt(2*g*(sy-ry+75)),ft=V/g+Math.sqrt(150/g);let hx=W/2,ht=0,made=0,ready=0,s0=null,b=[],sc=0,pop=0,pt='';
  const at=(dx,dy)=>{if(ready>0||dy>-24||x.left()<=0)return;const f=Math.hypot(dx,dy)<50?.84:1;b.push({x:W/2,y:sy,vx:clamp(dx/-dy,-1.2,1.2)*(sy-ry)/ft,vy:-V*f,a:0});ready=.5;S.tap()};
  const ball=(c,o)=>{const k=1-.32*clamp((sy-o.y)/(sy-ry),0,1);c.save();c.translate(o.x,o.y);c.rotate(o.a);c.scale(k,k);ci(c,0,0,32,'#ef7f2d');c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.arc(0,0,31,0,TAU);c.moveTo(-31,0);c.lineTo(31,0);c.moveTo(0,-31);c.lineTo(0,31);c.moveTo(-22,-22);c.quadraticCurveTo(-4,0,-22,22);c.moveTo(22,-22);c.quadraticCurveTo(4,0,22,22);c.stroke();c.restore()};
  return{down(id,X,Y){s0={id,X,Y}},move(id,X,Y){if(s0?.id===id&&s0.Y-Y>130){at(X-s0.X,Y-s0.Y);s0=null}},up(id,X,Y){if(s0?.id===id){at(X-s0.X,Y-s0.Y);s0=null}},
  update(dt){ready-=dt;pop-=dt;ht+=dt;if(made>=2)hx=W/2+Math.sin(ht*(1+Math.min(14,made)*.07))*(W/2-RW-34);
   for(const o of b){const py=o.y;o.vy+=g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.vx*dt/26;if(!o.in&&o.vy>0&&py<ry&&o.y>=ry){const d=Math.abs(o.x-hx);if(d<RW-9){o.in=1;const p=d<15?3:2;sc+=p;made++;pt='+'+p;pop=.7;S.good();o.vx*=.15;o.vy*=.5;x.set(sc);if(made<2){hx=90+x.rng()*(W-180)}if(made===2)ht=0}else if(d<RW+24&&!o.hit){o.hit=1;o.vy=-280;o.vx=(o.x<hx?-1:1)*rnd(50,140);S.hit()}}}b=b.filter(o=>o.y<H+40)},
  draw(c){zemin(c,'#256f7b');for(let j=0;j<8;j++)for(let i=-3;i<11;i++){c.h3=3;rr(c,i*56+(j%2)*28-20,j*62-60,52,58,5,j%2?'#2b7f8c':'#29798a')}c.h3=0;c.st=[];c.kutu(-300,572,990,400,240,'#d98d4a',{r:4});for(let k=-6;k<13;k++)c.kutu(k*56-60,570.6,3,4,240,'#b86f34',{r:.8});
   c.kutu(hx-8,ry-30,16,382,16,'#3a3744',{z:6,r:4});c.kutu(hx-88,ry-128,176,122,12,'#ffffff',{z:24,r:8});c.ek=36;c.beginPath();c.roundRect(hx-32,ry-76,64,46,4);c.strokeStyle=P[x.me][0];c.lineWidth=7;c.stroke();c.ek=0;
   const Zh=88,BR=24,dz=o=>Zh+ (1-clamp((sy-o.y)/(sy-ry),0,1))*60;c.save();c.translate(hx,ry);const hl=modH(c);c.restore();
   const bl=o=>{const zz=o.vy>0||o.in?Zh:dz(o);c.top(o.x,o.y,BR,'#ef7f2d',{z:zz-BR,doku:'basket',a:o.a,b:o.a+o.y*.01})};b.forEach(bl);if(ready<=0)c.top(W/2,sy,BR+4,'#ef7f2d',{z:Zh+60-BR,doku:'basket',b:.3});
   c.ek=120;if(pop>0)tx(c,pt,hx,ry-150,56,'#ffcb1f');c.ek=30;tx(c,sc,W/2,44,74,'#fff');c.ek=0}}}},

kule:{ad:'Pasta kulesi',dur:45,ozet:'Katları üst üste diz, en yüksek pastayı yap.',nasil:'Dokununca kayan kat düşer. Taşan kısım kesilir. Tam oturursa ek puan alır, kat genişler. Kaçırırsan bir saniye beklersin.',fmt:s=>s+' puan',bot:(t,k)=>[Math.floor(t/(2.1-k*.5))*12,0],
 make(x){const h=36,col=['#ff9dbd','#8a4b2c','#fff2cf','#d3203a','#bfe4ee','#f2a93b'];let st=[{x:W/2,w:200}],w=200,ph=0,sc=0,wait=0,cam=0,fall=[],pop=0;const cx=()=>W/2+Math.sin(ph)*(W/2-20);
  return{down(){if(wait>0||x.left()<=0)return;const p=st.at(-1),X=cx(),d=X-p.x,o=w-Math.abs(d),y=st.length;if(o<=4){fall.push({x:X,w,y,v:0,c:col[y%6]});wait=1;S.bad();return}
    if(Math.abs(d)<7){sc+=15;w=Math.min(200,w+8);st.push({x:p.x,w});pop=.6;S.good()}else{const nx=(X+p.x)/2;fall.push({x:d>0?p.x+p.w/2+Math.abs(d)/2:p.x-p.w/2-Math.abs(d)/2,w:Math.abs(d),y,v:0,c:col[y%6]});w=Math.max(34,o);st.push({x:nx,w});sc+=10;S.tap()}ph=st.length%2?-1.5:1.6;x.set(sc)},
  update(dt){wait-=dt;pop-=dt;ph+=dt*(1.7+Math.min(1.6,st.length*.05));cam+=(Math.max(0,st.length-6)*h-cam)*Math.min(1,dt*6);fall.forEach(f=>{f.v+=900*dt;f.y-=f.v*dt/h});fall=fall.filter(f=>f.y>-20)},
  draw(c){c.fillStyle='#7cc7c3';c.fillRect(0,0,W,H);c.fillStyle='#6bb8b4';for(let i=0;i<W;i+=65)c.fillRect(i,0,32,H);const Y=i=>540-i*h+cam,kat=(X,w,y,k)=>{rr(c,X-w/2,y,w,h,5,k);c.fillStyle='#0000001c';c.fillRect(X-w/2,y+h*.62,w,h*.38);c.fillStyle='#fff';c.fillRect(X-w/2,y,w,6);for(let q=X-w/2+8;q<X+w/2-6;q+=18)ci(c,q,y+7,5,'#fff')};
   c.fillStyle='#fff';c.beginPath();c.ellipse(W/2,582+cam,150,15,0,0,TAU);c.fill();c.fillStyle='#d9e6e8';c.fillRect(W/2-14,590+cam,28,80);
   st.forEach((b,i)=>{const y=Y(i);if(y<H+40)kat(b.x,b.w,y,col[i%6])});fall.forEach(f=>kat(f.x,f.w,Y(f.y),f.c));if(wait<=0&&x.left()>0)kat(cx(),w,Y(st.length)-10,col[st.length%6]);else if(wait>0)tx(c,'Kaçtı!',W/2,150,46,'#fff');if(pop>0)tx(c,'Tam oturdu',W/2,130,36,'#fff');tx(c,st.length-1+' kat',W/2,64,40,INK)}}}},

ucan:{ad:'Uçan fincan',dur:60,ozet:'Dokun, süzül, aralıklardan geç.',nasil:'Her dokunuş fincanı biraz yükseltir. Aralıklardan geçtikçe puan alırsın. Çarparsan bir saniye sonra aynı yerden devam edersin.',fmt:s=>s+' geçiş',bot:(t,k)=>[Math.floor(t/(2.6-k*.8)),0],
 make(x){const G=[];for(let i=0;i<60;i++)G.push(190+x.rng()*250);const gx=i=>420+i*225,gap=i=>Math.max(150,190-i*2);let d=0,y=300,v=0,sc=0,dead=0,hov=.6,t=0;
  return{down(){if(dead>0)return;hov=0;v=-410;S.tap()},
  update(dt){t+=dt;if(dead>0){dead-=dt;y+=500*dt;if(dead<=0){d=gx(sc)-250;y=sc<60?G[sc]:300;v=0;hov=1}return}if(hov>0){hov-=dt;return}d+=158*dt;v+=1300*dt;y+=v*dt;if(y<18){y=18;v=0}
   const q=gx(sc)-d-110;if(Math.abs(q)<50&&Math.abs(y-G[sc])>gap(sc)/2-16||y>H-60){dead=1;S.bad();return}if(q<-50){sc++;x.set(sc);S.good()}},
  draw(c){c.fillStyle='#ffd694';c.fillRect(0,0,W,H);ci(c,300,110,50,'#fff3b8');for(const[s,k,a]of[[.2,'#f7bd74',300],[.45,'#eba35c',400]]){c.fillStyle=k;for(let i=-1;i<6;i++){const X=i*130-(d*s%130);c.fillRect(X,a+(i%2?0:0),84,H);c.fillRect(X+84,a+60,46,H)}}
   for(let i=Math.max(0,sc-2);i<sc+4;i++){const X=gx(i)-d,g=gap(i)/2;if(X>W+40||i>59)continue;for(const[a,b,e]of[[0,G[i]-g,1],[G[i]+g,H,0]]){rr(c,X-30,a,60,b-a,0,'#c0392b');c.fillStyle='#fff';c.fillRect(X-30,a,14,b-a);c.fillRect(X+8,a,9,b-a);rr(c,X-37,e?b-18:a,74,18,5,INK)}}
   c.fillStyle='#8a4b2c';c.fillRect(0,H-44,W,44);c.fillStyle='#a8623c';for(let X=-(d%60);X<W;X+=60)c.fillRect(X,H-44,54,8);c.save();c.translate(110,y);c.rotate(clamp(v/900,-.4,.7)+(dead>0?2:0));c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.ellipse(-20,-4+s*3,20,8,.5*Math.sin(t*22)*s-.3,0,TAU);c.fill()}rr(c,-18,-15,36,32,[4,4,14,14],P[x.me][0]);c.strokeStyle=P[x.me][0];c.lineWidth=5;c.beginPath();c.arc(20,0,8,-1.5,1.5);c.stroke();c.beginPath();c.ellipse(0,-15,18,5,0,0,TAU);c.fillStyle='#5a2d18';c.fill();ci(c,4,-1,4,'#fff');ci(c,5,-1,2,INK);c.restore();tx(c,sc,W/2,80,64,'#fff')}}}},

av:{ad:'Kahve avı',dur:40,ozet:'Kahveleri kap, çaya dokunma.',nasil:'Türk kahvesi 1, altın fincan 3 puan. Çay ve limonata 2 puan götürür. Herkese aynı siparişler gelir.',fmt:s=>s+' puan',bot:(t,k)=>[Math.floor(t*(.55+k*.45)),0],
 make(x){const E=[];let t=0,last=-1;while(t<39){const r=x.rng(),k=r<.62?'kahve':r<.7?'altin':r<.87?'cay':'limon';let q;do q=Math.floor(x.rng()*12);while(q===last);last=q;E.push({t,q,k,l:Math.max(.75,1.35-t*.015)});t+=Math.max(.3,.62-t*.008)}let sc=0,T=0,fx=[];const X=q=>75+q%3*120,Y=q=>95+Math.floor(q/3)*150;
  const live=e=>!e.off&&T>=e.t&&T<e.t+e.l;
  return{down(_,a,b){const e=E.find(e=>live(e)&&Math.abs(X(e.q)-a)<60&&Math.abs(Y(e.q)-b)<74);if(!e||x.left()<=0)return;e.off=1;const p=e.k==='kahve'?1:e.k==='altin'?3:-2;sc=Math.max(0,sc+p);x.set(sc);p>0?S.good():S.bad();fx.push({x:X(e.q),y:Y(e.q),p,t:.6})},
  update(dt){T=x.dur-x.left();fx.forEach(f=>f.t-=dt);fx=fx.filter(f=>f.t>0)},
  draw(c){c.fillStyle='#8a4b2c';c.fillRect(0,0,W,H);c.fillStyle='#94532f';for(let y=0;y<H;y+=64)c.fillRect(0,y,W,60);for(let q=0;q<12;q++){ci(c,X(q)+2,Y(q)+5,56,'#0003');ci(c,X(q),Y(q),56,'#f2a93b');ci(c,X(q),Y(q),47,'#e09730')}const by={};for(const e of E)if(live(e))by[e.q]=e;for(const e of Object.values(by)){const a=T-e.t;servis(c,e.k,X(e.q),Y(e.q)+4,.85*Math.min(1,a*9+.2,(e.l-a)*9+.2))}fx.forEach(f=>tx(c,(f.p>0?'+':'')+f.p,f.x,f.y-30-(.6-f.t)*60,42,f.p>0?'#fff':'#ffcb1f'))}}}},

bilgi:{ad:'Bilgi yarışı',dur:80,ozet:'8 soru. Hızlı ve doğru bilen öne geçer.',nasil:'Her soru için 8 saniyen var. Doğru cevap 500 puan, ne kadar hızlıysan o kadar ek puan.',fmt:s=>s+' puan',bot:(t,k,i)=>{let s=0;for(let q=0;q<Math.min(8,Math.floor((t+4)/10));q++)if((q*7+i*5)%10<4+k*4)s+=700;return[s,0]},
 make(x){const pool=SORULAR.map((s,i)=>i),Q=[];for(let i=0;i<8;i++){const s=SORULAR[pool.splice(Math.floor(x.rng()*pool.length),1)[0]],o=[1,2,3,4];for(let j=3;j>0;j--){const k=Math.floor(x.rng()*(j+1));[o[j],o[k]]=[o[k],o[j]]}Q.push({s:s[0],o:o.map(k=>s[k]),d:o.indexOf(1)})}let sc=0,ans={},T=0;const C=['#e5263c','#1f6fe5','#c98a00','#12804a'],B=i=>[14+(i%2)*184,330+Math.floor(i/2)*150,178,138];
  return{down(_,a,b){const q=Math.floor(T/10),t=T%10;if(q>7||t>8||ans[q]!==undefined)return;for(let i=0;i<4;i++){const r=B(i);if(a>r[0]&&a<r[0]+r[2]&&b>r[1]&&b<r[1]+r[3]){ans[q]=i;S.tap();if(i===Q[q].d){sc+=500+Math.round((8-t)/8*500)}}}},
  update(){const o=Math.floor(T/10),ot=T%10;T=x.dur-x.left();const q=Math.floor(T/10);if(q<8&&T%10>8&&ot<=8&&q===o){ans[q]===Q[q].d?S.good():S.bad();x.set(sc)}},
  draw(c){const q=Math.min(7,Math.floor(T/10)),t=T%10,sh=t>8,z=Q[q];c.fillStyle='#ffe2b0';c.fillRect(0,0,W,H);tx(c,`Soru ${q+1} / 8`,W/2,34,18,INK,600);rr(c,14,60,W-28,220,24,'#fff');wrap(c,z.s,W/2,170,28,INK,W-70,36);rr(c,14,296,W-28,14,7,'#2a151022');rr(c,14,296,(W-28)*clamp(1-t/8,0,1),14,7,t>5.5?'#e5263c':INK);
   z.o.forEach((o,i)=>{const r=B(i),me=ans[q]===i;c.globalAlpha=sh?(i===z.d?1:.25):ans[q]!==undefined&&!me?.45:1;rr(c,...r,20,sh&&i===z.d?'#12a05a':C[i]);if(me){c.strokeStyle=INK;c.lineWidth=6;c.stroke()}wrap(c,o,r[0]+89,r[1]+69,22,'#fff',154,27);c.globalAlpha=1});if(sh)tx(c,ans[q]===undefined?'Süre doldu':ans[q]===z.d?'Doğru!':'Yanlış',W/2,250,22,ans[q]===z.d?'#12804a':'#d3203a')}}}},

kafa:{kam:'sahne',ad:'Kafa topu',dur:75,canli:true,genis:true,cift:true,ozet:'Takım maçı: 1-1, 2-2 veya 3-3.',nasil:'Telefonu yan tut. Oklarla koş, zıpla, şut çek. Soldaki takım sağdaki kaleye atar. Süre bitince önde olan takım kazanır.',fmt:(s,b)=>b?['Kaybetti','Berabere','Kazandı'][s]:s+' gol',
 GY:300,GW:50,GH:126,
 sim(n,x){const w=844,gy=this.GY,gw=this.GW,gh=this.GH;let pl,b,sc=[0,0],wait=0,msg=0,over=false;const spot=[.25,.75,.12,.88,.38,.62],cd=Array(n).fill(0);
  const reset=d=>{pl=[...Array(n)].map((_,i)=>({x:w*spot[i],y:gy-42,vx:0,vy:0,d:i%2?-1:1,k:0}));b={x:w/2,y:80,vx:d*60,vy:-60,a:0}};reset(rnd(-1,1));
  function hit(o,r,e,hv,hw){const dx=b.x-o.x,dy=b.y-o.y,D=Math.hypot(dx,dy)||1,m=r+15;if(D>=m)return;const nx=dx/D,ny=dy/D;b.x=o.x+nx*m;b.y=o.y+ny*m;const vn=(b.vx-hv)*nx+(b.vy-hw)*ny;if(vn<0){b.vx-=(1+e)*vn*nx;b.vy-=(1+e)*vn*ny}}
  return{sc,bot(i){const o=pl[i],tX=b.x-o.d*30;return(o.x<tX-8?2:o.x>tX+8?1:0)|(Math.abs(b.x-o.x)<70&&b.y<gy-90&&b.y>gy-220&&Math.random()<.08?4:0)|(Math.hypot(b.x-o.x-o.d*28,b.y-o.y-22)<44&&Math.random()<.1?8:0)},
  update(dt,inp){if(over)return;if(x.left()<=0){over=true;const f=t=>sc[t]>sc[1-t]?2:sc[t]===sc[1-t]?1:0;x.son([...Array(n)].map((_,i)=>f(i%2)));return}if(wait>0){wait-=dt;if(wait<=0){msg=0;reset(b.x<w/2?1:-1)}return}
   pl.forEach((o,i)=>{const k=inp[i]||0,t=(k&2?1:0)-(k&1?1:0);cd[i]-=dt;o.vx+=(t*250-o.vx)*Math.min(1,dt*12);if(k&4&&o.y>=gy-42.5)o.vy=-520;if(k&8&&cd[i]<=0){o.k=.22;cd[i]=.45}o.vy+=1500*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.y>gy-42){o.y=gy-42;o.vy=0}o.x=clamp(o.x,30,w-30);o.k-=dt});
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const p=pl[i],q=pl[j],dx=q.x-p.x,m=(i+j)%2?56:36;if(Math.abs(dx)<m&&Math.abs(q.y-p.y)<56){const s=(m-Math.abs(dx))/2*(dx<0?-1:1);p.x-=s;q.x+=s}}
   for(let r=0;r<3;r++){const h=dt/3;b.vy+=900*h;b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.vx*h/15;for(const o of pl){if(o.k>0&&Math.hypot(b.x-o.x-o.d*28,b.y-o.y-22)<44){b.vx=o.d*rnd(540,640);b.vy=-rnd(260,420);o.k=0}hit(o,30,.75,o.vx,o.vy);hit({x:o.x,y:o.y+26},16,.4,o.vx,o.vy)}
    for(const s of[0,1]){const x0=s?w-gw:0,cx=clamp(b.x,x0,x0+gw),cy=gy-gh,dx=b.x-cx,dy=b.y-cy,D=Math.hypot(dx,dy);if(D<19){const nx=D?dx/D:0,ny=D?dy/D:-1;b.x=cx+nx*19;b.y=cy+ny*19;const v=b.vx*nx+b.vy*ny;if(v<0){b.vx-=1.7*v*nx;b.vy-=1.7*v*ny}if(ny<-.5)b.vx+=(s?-1:1)*30}}
    if(b.y>gy-15){b.y=gy-15;b.vy*=-.7;b.vx*=.985}if(b.y<15){b.y=15;b.vy=Math.abs(b.vy)*.7}if(b.x<15){b.x=15;b.vx=Math.abs(b.vx)*.8}if(b.x>w-15){b.x=w-15;b.vx=-Math.abs(b.vx)*.8}const sp=Math.hypot(b.vx,b.vy);if(sp>820){b.vx*=820/sp;b.vy*=820/sp}
    if(b.y>gy-gh+12&&(b.x<gw-6||b.x>w-gw+6)){const t=b.x<w/2?1:0;sc[t]++;msg=1+t;wait=1.2;for(let i=0;i<n;i++)x.puan(i,sc[i%2]);break}}},
  pack:()=>[b.x,b.y,b.a,sc[0],sc[1],msg,...pl.flatMap(o=>[o.x,o.y,o.d,o.k>0?1:0])]}},
 kesik:i=>i>2&&i<6||i>=6&&(i-6)%4>1,
 /* tuşlar */
 inp(x){const p=new Map(),bw=844/4,at=(X,Y)=>Y>270?[1,2,8,4][clamp(Math.floor(X/bw),0,3)]:0,f=()=>{let k=0;for(const v of p.values())k|=v;x.giris(k)};return{down(i,X,Y){p.set(i,at(X,Y));f()},move(i,X,Y){if(p.has(i)&&p.get(i)!==at(X,Y)){p.set(i,at(X,Y));f()}},up(i){p.delete(i);f()}}},
 draw(c,a,x,k){const w=844,gy=this.GY,gw=this.GW,gh=this.GH,Z=90;zemin(c,'#5fb7e0');c.kutu(-400,gy-150,w+800,112,14,'#7a2f24',{r:2});for(let i=0;i<44;i++)for(let r=0;r<3;r++)c.top(i*28-190+(r%2)*13,gy-132+r*32,11,['#ffe3c2','#c98f5c','#f0b98e','#8a5a3a'][(i*7+r*3)%4],{z:16-r*2});c.kutu(-400,gy-54,w+800,30,10,'#fff8ea',{z:24,r:3});c.st=[];c.ek=36;tx(c,`%${KAFE.indirim} İNDİRİM   BİRİNCİNİN   %${KAFE.indirim} İNDİRİM`,w/2,gy-39,18,INK);c.ek=0;
  for(let i=-5;i<15;i++)c.kutu(i*90-60,gy,90,400,220,i%2?'#4fae4a':'#5cbd55',{r:1});c.kutu(w/2-3,gy-1,6,4,220,'#ffffff',{r:.8});
  for(const s of[0,1]){const X=s?w-gw:0,F=s?X:gw;for(const z of[30,150]){c.kutu(F-4,gy-gh-4,8,gh+4,8,'#ffffff',{z,r:3});c.kutu(X-(s?0:4),gy-gh-6,gw+4,7,8,'#ffffff',{z,r:3})}c.kutu(F-4,gy-gh-6,8,8,126,'#ffffff',{z:30,r:3});for(let q=0;q<=5;q++){c.kutu(s?w-3:0,gy-gh+q*24,3,2,124,'#ffffffaa',{z:32,r:.6});c.kutu(X,gy-gh+q*24,gw,2,2,'#ffffffaa',{z:32,r:.6})}for(let q=0;q<5;q++)c.kutu(X+q*11,gy-gh,2,gh,2,'#ffffffaa',{z:32,r:.6})}
  if(a)for(let i=0;i<x.n;i++){const[X,Y,d,kk]=a.slice(6+i*4,10+i*4),yan=d<0?Math.PI-.35:-.35;c.mod('kafa',X,Y,{z:Z+(i>1?(i%3)*8-8:0),ry:yan,k:[P[i%2][0],i%3?'#e9b48a':'#f6cda6',['#7a3a16','#3b2016','#2a1510','#a8623c'][i%4]].join('/')});c.mod('ayak',X+d*(kk>.5?22:6),Y+(kk>.5?22:33),{z:Z,rz:kk>.5?-.9*d:0,k:'#22222a',ry:d<0?Math.PI:0});c.ek=Z+36;c.st=[];tx(c,i===x.me?'Sen':x.pl[i].ad,X,Y-48,18,i===x.me?'#ffe35c':'#fff',800,90);c.ek=0}
  if(a){c.top(a[0],a[1],15,'#fff',{z:Z-15,doku:'futbol',a:a[2]});c.ek=60;c.h3=8;rr(c,w/2-116,4,66,46,16,P[0][0]);tx(c,a[3],w/2-83,29,32,'#fff');rr(c,w/2+50,4,66,46,16,P[1][0]);tx(c,a[4],w/2+83,29,32,'#fff');if(a[5]>=1){c.ek=200;tx(c,'Gol!',w/2,120,90,'#ffe35c')}}c.ek=60;c.h3=0;tx(c,Math.max(0,Math.ceil(x.left())),w/2,29,32,'#fff');
  const me=P[x.me%2][0];c.st=[];c.ek=226;[[1,0],[2,1],[8,2],[4,3]].forEach(([b,i])=>{const X=i*203+20,on=k&b;c.h3=on?5:16;rr(c,X+6,gy+22,186,62,22,on?'#fff':me);c.h3=5;const f=on?INK:'#fff',m=X+99,y=gy+53;if(b>2)tx(c,b===4?'Zıpla':'Şut',m,y,28,f);else{const s=b===1?-1:1;c.fillStyle=f;c.beginPath();c.moveTo(m+s*18,y);c.lineTo(m-s*14,y-20);c.lineTo(m-s*14,y+20);c.closePath();c.fill()}});c.ek=0;c.h3=0}},

tepsi:{ad:'Tepsi güreşi',dur:90,canli:true,ozet:'Rakip fincanları tepsiden düşür.',nasil:'Fincanının oku döner. Dokununca okun gösterdiği yöne fırlarsın. Tepsi küçülür, son kalan eli alır. 3 el alan kazanır.',fmt:s=>s+' el',
 sim(n,x){const cx=W/2,cy=330,R0=180,r=n>4?20:24,sc=Array(n).fill(0);let R,cs,time,wait=0,msg=-1,over=false;const seen=Array(n).fill(0);
  const reset=()=>{R=R0;time=0;msg=-1;cs=sc.map((_,i)=>{const a=Math.PI/2+i*TAU/n;return{x:cx+Math.cos(a)*R*.64,y:cy+Math.sin(a)*R*.64,vx:0,vy:0,a:a+Math.PI,dir:i%2?1:-1,cd:0,on:!x.pl[i]||x.pl[i].on}})};reset();
  return{sc,bot(i,q){const o=cs[i];if(!o.on||o.cd>0)return q;const D=Math.hypot(o.x-cx,o.y-cy),ax=Math.cos(o.a),ay=Math.sin(o.a);if(D>R*.62&&(ax*(cx-o.x)+ay*(cy-o.y))/D>.8&&Math.random()<.2)return q+1;for(const e of cs)if(e!==o&&e.on){const d=Math.hypot(e.x-o.x,e.y-o.y);if((ax*(e.x-o.x)+ay*(e.y-o.y))/d>.95&&Math.random()<.05)return q+1}return q},
  update(dt,inp){if(over)return;for(let i=0;i<n;i++){const q=inp[i]||0;if(q>seen[i]){seen[i]=q;const o=cs[i];if(o.on&&o.cd<=0&&wait<=0){o.vx+=Math.cos(o.a)*360;o.vy+=Math.sin(o.a)*360;o.cd=.28;o.dir*=-1}}}
   if(x.left()<=0){over=true;x.son(sc);return}if(wait>0){wait-=dt;if(wait<=0)reset();return}time+=dt;if(time>7)R=Math.max(24,R-dt*10);
   cs.forEach(o=>{if(!o.on)return;o.cd-=dt;o.a+=o.dir*3*dt;const k=Math.exp(-1.9*dt);o.vx*=k;o.vy*=k;o.x+=o.vx*dt;o.y+=o.vy*dt});
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=cs[i],b=cs[j];if(!a.on||!b.on)continue;const dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy)||1;if(D<2*r){const nx=dx/D,ny=dy/D,p=(2*r-D)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const J=-v*1.08;a.vx-=J*nx;a.vy-=J*ny;b.vx+=J*nx;b.vy+=J*ny}}}
   cs.forEach(o=>{if(o.on&&Math.hypot(o.x-cx,o.y-cy)>R+4)o.on=false});const al=cs.map((_,i)=>i).filter(i=>cs[i].on);if(al.length<=1){wait=1.4;msg=9;if(al.length){msg=al[0];sc[msg]++;x.puan(msg,sc[msg]);if(sc[msg]>=3){over=true;x.son(sc)}}}},
  pack:()=>[R,msg,r,...cs.flatMap(o=>[o.x,o.y,o.a,o.on?1:0,o.cd>0?1:0])]}},
 kesik:i=>i===1||i>2&&(i-3)%5>2,
 inp(x){let q=0;return{down(){x.giris(++q);S.tap()},move(){},up(){}}},
 draw(c,a,x){c.fillStyle='#b9472f';c.fillRect(0,0,W,H);c.fillStyle='#ffffff30';for(let i=0;i<W;i+=52)c.fillRect(i,0,26,H);for(let i=0;i<H;i+=52)c.fillRect(0,i,W,26);if(!a)return;const cx=W/2,cy=330,[R,m,r]=a;ci(c,cx+4,cy+9,R+9,'#0004');ci(c,cx,cy,R+9,'#8d99a3');ci(c,cx,cy,R+3,'#eef2f4');ci(c,cx,cy,R-6,'#cfd8dd');c.save();c.beginPath();c.arc(cx,cy,Math.max(1,R-6),0,TAU);c.clip();c.fillStyle='#ffffff66';c.translate(cx,cy);c.rotate(-.7);c.fillRect(-R,-R*.45,2*R,R*.28);c.fillRect(-R,-R*.05,2*R,R*.1);c.restore();
  for(let i=0;i<x.n;i++){const[X,Y,an,on,cd]=a.slice(3+i*5,8+i*5);if(on<.5)continue;cup(c,X,Y,r,P[i][0],an);c.save();c.translate(X,Y);c.rotate(an);c.fillStyle=cd>.5?'#fff':P[i][0];c.strokeStyle='#fff';c.lineWidth=2;const z=i===x.me?1.35:1;c.beginPath();c.moveTo(r+5+15*z,0);c.lineTo(r+5,-10*z);c.lineTo(r+5,10*z);c.closePath();c.fill();c.stroke();c.restore();tx(c,i===x.me?'Sen':x.pl[i].ad,X,Y+r+14,13,INK,800,80)}
  tx(c,m<0?'Dokun, fırla':m===9?'Bu el berabere':x.pl[m]?.ad+' eli aldı',cx,76,30,'#fff',800,350)}}
};
