/* Masa durumu R tek bir nesnedir. Masayı kuran telefon (h) onu saniyede birkaç kez yayar; o telefon giderse sıradaki devralır (e artar). */
for(const k of HAVUZ){const o=O[k];o.tip*=KAFE.sure/o.dur;o.dur=KAFE.sure}
const DENEME_SN=KAFE.deneme,EKR=['giris','lobi','oyun','sonuc'],now=()=>performance.now()/1000;
const bugun=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const ben=(()=>{let i=store.get('kimlik');if(!i){i=Math.random().toString(36).slice(2,12);store.set('kimlik',i)}return i})();
let ad='',masa=0,ag=null,R=null,sonR=0,katil=0,deneme=false,sec='',el=5,sag={},me={},g=null,ekran='';
const kur=()=>R&&R.h===ben,sira=()=>R?R.pl.findIndex(p=>p.id===ben):-1,anah=()=>R?R.no+'/'+R.g:'',harcandi=()=>store.get('gun')===bugun();
const goster=e=>{if(ekran===e)return;ekran=e;EKR.forEach(i=>$(i).hidden=i!==e);scrollTo(0,0)};
const temiz=s=>String(s||'').replace(/[<>&"'\u0000-\u001f]/g,'').trim().slice(0,12);

/* ---- Ağ ---- */
function yay(){if(!kur())return;if(R.ph==='oyun'&&g)R.el=now()-g.t0;ag?.yolla('R',R)}
let sonMe=0;function meYolla(){sonMe=now();const v={ad,u:harcandi()?1:0,...me};if(kur())onMe(v,ben);else ag?.yolla('m',v)}
function gelen(t,v,i){if(!v)return;
 if(t==='R'&&Array.isArray(v.pl)){if(v.h!==i)return;if(kur()&&!(v.e>R.e||(v.e===R.e&&v.h<ben)))return;if(R&&!kur()&&v.e<R.e&&now()-sonR<6)return;v.pl=v.pl.slice(0,6);v.pl.forEach(p=>{p.ad=temiz(p.ad);p.s=+p.s||0;p.x=+p.x||0;p.w=+p.w||0});v.se=+v.se||0;v.sn=+v.sn||5;if(!O[v.id]&&v.ph!=='lobi')return;R=v;sonR=now();isle()}
 else if(t==='m'&&kur())onMe(v,i);
 else if(t==='L'&&!kur()&&g?.def.canli&&v.g===g.k&&R.h===i&&Array.isArray(v.a)){g.a0=g.a1||v.a;g.a1=v.a.map(Number);g.at=now()}}
function onMe(v,i){sag[i]=now();let p=R.pl.find(p=>p.id===i);if(v.bye){if(p){if(R.ph==='lobi')R.pl=R.pl.filter(q=>q!==p);else p.on=false;isle();yay()}return}
 if(!p){if((R.ph!=='lobi'&&R.ph!=='son')||R.pl.length>=6)return;let a=temiz(v.ad)||'Oyuncu',k=2;while(R.pl.some(q=>q.ad===a))a=(temiz(v.ad)||'Oyuncu').slice(0,10)+' '+k++;p={id:i,ad:a,on:true,s:0,d:0,x:0};R.pl.push(p);isle();yay()}
 if(!p.on){p.on=true}p.u=v.u?1:0;if(R.ph==='oyun'&&v.g===anah()){const D=O[R.id];if(D.canli){g&&(g.lat[i]=(g.lat[i]||0)|(+v.k||0),g.inp[i]=+v.k||0)}else if(!g?.kapali){p.s=clamp(Math.round(+v.s||0),0,1e6);p.x=+v.x||0;p.d=v.d?1:0}}}
function yeniMasa(e=1){R={e,h:ben,ph:'lobi',no:Math.random().toString(36).slice(2,8),g:0,tur:0,uz:0,pl:[]};sag={};meYolla();isle();yay()}
function devral(){const L=R.pl.filter(p=>p.on&&p.id!==R.h&&!p.b),k=L.findIndex(p=>p.id===ben);if(k<0||now()-sonR<7+k*2.5)return;const o=R.pl.find(p=>p.id===R.h);if(o)o.on=false;R.e++;R.h=ben;R.pl.forEach(p=>sag[p.id]=now());if(R.ph==='oyun'&&O[R.id].canli)oyunBitir(1);if(R.ph==='ara')R.to=now()+6;isle();yay()}

/* ---- Kurucunun işleri ---- */
const BOT=['Deniz','Ece','Mert'];
/* R.se: serinin kaçıncı oyunu (0 ise tek oyun), p.w: birincilik sayısı, R.tie: eşit kalanlar, R.fn: son oyun, p.iz: son oyunu izleyen */
const V=i=>R.pl[i].on?R.pl[i].s:-1,oynar=()=>R.pl.map((p,i)=>i).filter(i=>!R.pl[i].iz);
const seriMi=()=>deneme?sec==='seri':!R.pl.some(p=>p.on&&p.u)||sec==='seri';
function oyunBasla(){if(deneme)R.pl=[R.pl.find(p=>p.id===ben),...BOT.slice(0,O[sec]?.iki?1:3).map((a,i)=>({id:'bot'+i,ad:a,on:true,b:[.5,.9,.2][i]}))];
 const L=R.pl.filter(p=>p.on);if(L.length<2)return;R.se=seriMi()?1:0;R.sn=el;R.pl=L;L.forEach(p=>{p.w=0;p.iz=0});R.no=Math.random().toString(36).slice(2,8);R.disc=!L.some(p=>p.u||p.b);R.id=deneme&&O[sec]?sec:oyunSec(L.length,R.disc);R.g=0;R.tur=0;R.uz=0;R.fn=0;R.tie=null;R.kz=null;R.fin=null;tur()}
function tur(){R.g++;R.ph='oyun';R.seed=Math.floor(Math.random()*2**31);R.el=0;R.rk=null;R.pl.forEach(p=>{p.s=0;p.d=0;p.x=0});isle();yay()}
function sonraki(){if(R.tie){R.fn=1;R.uz++;R.pl.forEach((p,i)=>p.iz=R.tie.includes(i)?0:1);R.id=oyunSec(R.tie.length,true,k=>!O[k].canli);R.tie=null;R.tur=1}
 else if(R.tur===0)R.tur=1;else{R.se++;R.tur=0;R.id=oyunSec(R.pl.filter(p=>p.on).length,R.disc)}tur()}
function bitir(w){const K='ABCDEFGHKLMNPRSTUVYZ23456789';R.ph='son';R.tie=null;R.fin={w,kod:R.disc?[...Array(5)].map(()=>K[Math.floor(Math.random()*K.length)]).join(''):''};if(R.disc)R.pl.forEach(p=>p.u=1)}
function oyunBitir(bos){if(R.ph!=='oyun')return;const N=oynar(),kura=L=>[L[Math.floor(Math.random()*L.length)]];R.rk=[...N].sort((a,b)=>V(b)-V(a)).map(i=>[i,N.filter(j=>V(j)>V(i)).length]);R.to=now()+(R.tur===0?5:9);
 if(R.tur===0)R.ph='ara';else{let A=N.filter(i=>R.pl[i].on);if(!A.length)A=[R.rk[0][0]];const m=Math.max(...A.map(V)),w=A.filter(i=>V(i)===m);
  if(R.fn){if(w.length>1&&R.uz<3){R.tie=w;R.ph='ara'}else bitir(kura(w))}
  else if(R.se){R.kz=m>0&&!bos?w:[];R.kz.forEach(i=>R.pl[i].w++);
   if(R.se<R.sn)R.ph='ara';else{let B=R.pl.map((p,i)=>i).filter(i=>R.pl[i].on);if(!B.length)B=N;const M=Math.max(...B.map(i=>R.pl[i].w)),T=B.filter(i=>R.pl[i].w===M);
    if(T.length===1)bitir(T);else if(deneme&&!T.includes(sira()))bitir(kura(T));else{R.tie=T;R.ph='ara';R.to=now()+11}}}
  else bitir(w)}
 isle();yay()}
setInterval(()=>{const t=now();if(!R)return;if(t-sonMe>(R.ph==='oyun'?.3:1))meYolla();
 if(kur()){let ch=false;R.pl.forEach((p,i)=>{if(p.b){if(R.ph==='oyun'&&g&&!O[R.id].canli){const T=clamp(t-g.t0-g.intro,0,g.dur);[p.s,p.d]=g.def.bot(T,p.b,i);p.x=Math.floor((T+i)/3)%3}return}if(p.on&&p.id!==ben&&t-(sag[p.id]||0)>9){p.on=false;ch=true}});if(R.ph==='lobi'){const n=R.pl.length;R.pl=R.pl.filter(p=>p.on);ch||=R.pl.length!==n}
  if(R.ph==='oyun'&&g&&g.k===anah()){const H_=R.pl.filter(p=>p.on&&!p.b&&!p.iz);if(!g.def.canli&&(t-g.t0>g.intro+g.dur+1.5||t-g.t0>g.intro+2&&H_.every(p=>p.d)))oyunBitir()}
  if(R.ph==='ara'&&t>R.to)sonraki();if(ch)isle();if(R.ph==='oyun'||t-(kur.y||0)>1){kur.y=t;yay()}if(ekran==='oyun')serit()}
 else{if(ag&&t-sonR>7)devral();if(ekran==='oyun')serit()}
 if(ekran==='lobi')$('basla').disabled=R.pl.filter(p=>p.on).length<2},250);

/* ---- Durumu ekrana dök ---- */
function isle(){if(!R)return;const i=sira();
 if(i<0&&!(kur()))return bekle();if(R.ph==='oyun'&&R.pl[i]?.iz)return izle();
 if(R.ph==='lobi'){g=null;lobi()}else if(R.ph==='oyun'){if(!g||g.k!==anah())oyunAc();goster('oyun')}else{if(g){g=null;cancelAnimationFrame(raf)}sonuc()}}
function bekle(){g=null;goster('lobi');$('mad').textContent=deneme?'Deneme':'Masa '+masa;$('durum').textContent=R.ph==='lobi'?(R.pl.length>=6?'Masa dolu. Bir oyunda en çok 6 kişi oynar.':'Oturuluyor…'):'Bu masada oyun sürüyor. Bitince sen de oturacaksın.';masaCiz(R.pl);['seri','eller','basla','inot'].forEach(x=>$(x).hidden=true)}
const ve=L=>{const a=L.map(i=>R.pl[i]?.ad);return a.length>1?a.slice(0,-1).join(', ')+' ve '+a.at(-1):a[0]||''};
function lobi(){goster('lobi');const L=R.pl,k=kur(),h=L.find(p=>p.id===R.h),u=L.filter(p=>p.u).map(p=>p.ad),ser=()=>deneme?['seri','',...HAVUZ]:['seri',''],yaz=()=>$('basla').textContent=seriMi()?el+' oyunluk seriyi başlat':O[sec]?O[sec].ad+' oyna':'Rastgele tek oyun başlat';$('mad').textContent=deneme?'Deneme':'Masa '+masa;masaCiz(L);
 $('durum').textContent=deneme?'Rakiplerini telefon oynatır. Seriyi ya da tek bir oyunu dene.':L.length<2?'Arkadaşların da masadaki QR kodu okutsun. 2 ile 6 kişi oynanır.':k?`${L.length} kişi hazır. Oyunu sen başlatıyorsun.`:`${L.length} kişi hazır. Oyunu ${h?.ad||'masayı kuran'} başlatacak.`;
 $('basla').hidden=!k;yaz();const s=$('seri');s.hidden=!deneme&&(!k||!u.length);if(!s.hidden){if(!deneme&&sec!=='seri')sec='';s.innerHTML=ser().map(x=>`<button role="radio" aria-checked="${x===sec}" data-k="${x}">${x==='seri'?'Oyun serisi':x?O[x].ad:'Rastgele tek oyun'}</button>`).join('');[...s.children].forEach(b=>b.onclick=()=>{sec=b.dataset.k;[...s.children].forEach(q=>q.setAttribute('aria-checked',q===b));yaz();ellerCiz()})}
 const ellerCiz=()=>{const x=$('eller');x.hidden=!k||!seriMi();x.innerHTML='<p>Kaç oyun oynansın?</p>'+[3,4,5].map(n=>`<button role="radio" aria-checked="${n===el}">${n}</button>`).join('');[...x.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{el=i+3;ellerCiz();yaz()})};ellerCiz();
 $('inot').hidden=deneme;$('inot').innerHTML=u.length?`Bugünkü indirim hakkı kullanıldı (${u.join(', ')}). Bu oyunlar indirim vermez.`:`${k?'':'Oyun sayısını oyunu başlatan seçer. '}Her oyunun önce kısa denemesi yapılır. En çok birinci olan <b class="dev">%${KAFE.indirim} indirim alır</b>`;$('basla').disabled=L.length<2}
/* son oyunda oynamayanlar: masa kuran telefon süreyi yine tutar */
function izle(){const G=g,k=anah();bekle();$('durum').textContent=`Son oyun: ${ve(oynar())} eşit kaldı, şimdi ${O[R.id].ad} oynuyorlar. Birinci olan kazanır, sonuç burada görünecek.`;const D=O[R.id];if(kur())g=G?.k===k?G:{def:D,k,me:-1,dur:D.dur,intro:7,t0:now()-(R.el||0)}}
function sonuc(){goster('sonuc');const f=R.ph==='son',i0=sira(),tab=R.se&&(f||R.tie&&!R.fn),D=O[R.id],bs=$('sbas').style,bir=R.rk.filter(r=>r[1]===0).map(r=>r[0]),w=f?R.fin.w:R.tie||bir;$('sroz').innerHTML=(w.length===1?'<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M5 36 1 9l15 11L30 2l14 18L59 9l-4 27z" fill="#ffcb1f" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/></svg>':'')+w.slice(0,3).map(i=>`<i style="--r:${P[i][0]};--y:${P[i][1]}">${harf(R.pl[i]?.ad||'')}</i>`).join('');bs.background=P[w[0]][0];bs.color=P[w[0]][1];
 $('sust').textContent=tab?(f?R.fn?'Son oyunu kazandı':R.sn+' oyun bitti, en çok birinci olan':R.sn+' oyun bitti, eşitlik var'):R.fn?`${D.ad}, eşitlik sürüyor`:`${R.se?R.se+'. oyun, ':''}${D.ad}, ${R.tur===0?'deneme turu':'asıl tur'}`;$('sadi').textContent=w.map(i=>R.pl[i]?.ad).join(', ');
 const S_=tab?R.pl.map((p,i)=>[i,R.pl.filter(q=>q.w>p.w).length]).sort((a,b)=>(f?w.includes(b[0])-w.includes(a[0]):0)||a[1]-b[1]):[...R.rk];
 $('sira').innerHTML=S_.map((r,k)=>{const p=R.pl[r[0]],q=f&&w.length===1?k+1:r[1]+1;return p?`<li style="--r:${P[r[0]][0]};--y:${P[r[0]][1]};--g:${100-Math.min(k,5)*6}%;--s:${k*.12}s"><b>${q}</b><i>${harf(p.ad)}</i><span class="n">${p.ad}${p.on?'':' (ayrıldı)'}${R.se&&!tab&&!R.fn?`<small>${p.w?p.w+' birincilik':'Birinciliği yok'}</small>`:''}</span><span class="t">${tab?p.w+' birincilik':D.fmt(p.s,1)}</span></li>`:''}).join('');
 $('ilk').hidden=true;$('kal').hidden=!kur();$('kal').textContent=f?seriMi()?`Yeni ${el} oyunluk seri`:'Yeni oyun':R.tie?'Son oyuna geç':R.tur===0?'Asıl tura geç':'Sıradaki oyuna geç';$('lob').hidden=!(kur()&&f);$('lob').textContent=deneme?'Oyun seçimine dön':'Masaya dön, yeni kişi ekle';const od=R.disc?`%${KAFE.indirim} indirimi alır`:'seriyi kazanır';
 if(!f)$('snot').textContent=R.tur===0?'Bu tur sayılmadı. Asıl tur birazdan kendiliğinden başlar.':R.tie?(R.fn?`Yine eşitlik çıktı. ${ve(R.tie)} bir oyun daha oynayacak.`:`${ve(R.tie)} birincilikte eşit. Son bir oyun oynayacaklar, o oyunun birincisi ${od}.`):`${R.kz?.length?R.kz.length>1?`Birinciliği ${ve(R.kz)} paylaştı, hepsine yazıldı.`:`Bu oyunun birincisi ${ve(R.kz)}.`:'Bu oyunda birincilik yazılmadı.'} ${R.sn-R.se} oyun kaldı, sıradaki kendiliğinden başlar.`;
 else{const kod=R.fin.kod,ben_=w[0]===i0,or=KAFE.onizleme&&R.se&&ben_;if((kod||or)&&i0>=0&&store.get('sonNo')!==R.no){store.set('sonNo',R.no);if(kod)store.set('gun',bugun());if(ben_){store.set('kupon',{c:kod||'ÖRNEK',or:or?1:0,g:bugun(),t:Date.now(),ad:R.pl[i0].ad,m:masa});const no=R.no;setTimeout(()=>{if(R?.no===no&&R.ph==='son'&&kupon())kuponAc(kupon())},2600)}meYolla()}
  $('snot').textContent=kod?ben_?'İndirimi kazandın. Kuponun açılıyor, ekran fotoğrafını al ve kasada göster.':`%${KAFE.indirim} indirimi ${ve(w)} kazandı, kuponu kendi telefonunda. Bundan sonraki oyunlar indirimsiz.`:deneme?R.se?'Gerçek masada bu sıranın birincisi indirim kuponunu alır.':'Bu bir denemeydi.':'Bu oyun indirimsizdi. İstediğiniz kadar oynayabilirsiniz.';$('ilk').hidden=!(ben_&&(kod||or)&&kupon());$('ilk').textContent='Kuponu göster'}}
let masaK='';
function masaCiz(L){const bos=!L.length,q=bos?4:Math.max(2,L.length),k=JSON.stringify(L.map(p=>p.ad))+q;if(g||k===masaK)return;masaK=k;
 U.resim(document.querySelectorAll('.masa'),400,270,c=>{const X=200,Y=135;c.sil(X,Y,60,60,'#5a2d18',{z:-60,rx:Math.PI/2});c.h3=16;ci(c,X,Y,166,'#8a4b2c');c.h3=5;ci(c,X,Y,157,'#b9743f');c.h3=1.2;for(let i=-2;i<3;i++)rr(c,X+i*56-1,Y-Math.sqrt(150*150-(i*56)**2),2,2*Math.sqrt(150*150-(i*56)**2),1,'#9c5d30');c.h3=0;
  c.mod('zar',X-19,Y+4,{z:36,s:.42,rz:.4,rx:.0});c.mod('zar',X+17,Y-6,{z:36,s:.42,rz:-.5,rx:Math.PI/2});
  for(let i=0;i<q;i++){const a=Math.PI/2+i*TAU/q+(q===4?Math.PI/4:0),x=X+Math.cos(a)*112,y=Y+Math.sin(a)*112,p=L[i],on=p||bos;c.globalAlpha=on?1:.3;c.h3=4;ci(c,x,y,33,on?P[i][0]:'#8a5a34');c.h3=0;if(on)c.mod('fincan',x,y,{z:29,s:.55,rx:Math.PI/2,ry:a+.9,k:P[i][0]});const u=X+Math.cos(a)*62,v=Y+Math.sin(a)*62;if(on){c.kutu(u-12,v-21,24,42,5,'#1d1720',{z:22,r:2.4,rz:a-Math.PI/2});c.kutu(u-10,v-18,20,36,5.6,P[i][0],{z:22,r:1.5,rz:a-Math.PI/2,tur:'isi'})}c.globalAlpha=1;if(p){c.dik=86;tx(c,p.ad,x,y-(y<Y?6:-2),21,'#ffffff');c.dik=0}}})}
const harf=a=>[...a].slice(0,2).join('').toLocaleUpperCase('tr');
const etiket=()=>R.fn?R.disc?`Son oyun, %${KAFE.indirim} için`:'Son oyun':(R.se?`${R.se}. oyun / ${R.sn}`:'')+(R.tur===0?R.se?', deneme':'Deneme turu':'');
function serit(){if(!g)return;const D=g.def;$('serit').hidden=!!D.genis;if(D.genis)return;const T=Math.ceil(clamp(g.left(),0,g.dur)),V=i=>i===g.me&&!D.canli?me.s||0:R.pl[i].s,L=oynar().sort((a,b)=>V(b)-V(a)||a-b);$('serit').innerHTML=`<div class="roz">`+L.map((i,k)=>{const p=R.pl[i];return`<div class="${p.on?'':'yok'}${i===g.me?' ben':''}" style="--r:${P[i][0]};--y:${P[i][1]}">${i===g.me?'<em>Sen</em>':k===0&&V(i)>0?'<em class="bir">1.</em>':''}<i>${harf(p.ad)}</i><b>${D.fmt(V(i)).replace(/ (puan|doğru|saniye|kelime|bulmaca|hücre|fincan|sekme|boncuk|harf|kare|kart|blok|adım|çift|tur|taş|para|fark|sayı)$/,'')}</b></div>`}).join('')+`</div><div class="sure${T<=5?' az':''}">${T}</div>`+(etiket()?`<span class="dnm${R.tur?' asil':''}">${etiket()}</span>`:'')}

/* ---- Oyun ekranı ---- */
const cv=$('cv');U.ac(cv);let view={},raf=0,last=0;
function oyunAc(){const def=O[R.id],k=anah(),i=sira();cancelAnimationFrame(raf);g={def,k,me:i,dur:R.tur===0?Math.min(def.dur,DENEME_SN):def.dur,ilk:R.tur===0||!!R.fn,intro:R.tur===0||R.fn?7:5,n:R.pl.length,t0:now()-(R.el||0),inp:{},lat:{},key:0,yol:0};me={g:k,s:0,d:0,k:0,x:0};
 const G=g;g.left=()=>G.dur-Math.max(0,now()-G.t0-G.intro);
 const x=g.x={rng:tohum(R.seed),dur:g.dur,left:g.left,n:g.n,me:i,get pl(){return R.pl},set(s,e){me.s=Math.max(0,s);if(e!==undefined)me.x=e},bitti(){me.d=1;meYolla()},giris(q){g.key=q;if(kur())setTimeout(()=>{if(g){g.lat[ben]=(g.lat[ben]||0)|q;g.inp[ben]=q}},70);else{me.k=q;if(!def.surekli||now()-sonMe>.05)meYolla();else G.kirli=1}},puan(j,s){if(R.pl[j])R.pl[j].s=s},son(L){L.forEach((s,j)=>R.pl[j].s=s);yaySon()}};
 if(def.canli){g.in=def.inp(x);if(kur())g.sim=def.sim(g.n,x)}else g.o=g.in=def.make(x);
 $('tno').textContent=R.fn?R.disc?`Son oyun, birinciye %${KAFE.indirim} indirim`:'Son oyun':(R.se?`${R.se}. oyun / ${R.sn}, `:'')+(R.tur===0?'deneme turu':'asıl tur');$('tad').textContent=def.ad;$('tna').textContent=def.nasil;$('oyun').hidden=false;serit();goster('oyun');sig();navigator.wakeLock?.request('screen').catch(()=>{});last=now();raf=requestAnimationFrame(don)}
const def_=g=>g.def;
function yaySon(){if(g&&!g.bit){g.bit=true;setTimeout(()=>{if(kur()&&g?.bit)oyunBitir()},1200)}}
function sig(){if(!g||!U.ok)return;const b=$('sahne').getBoundingClientRect();view={l:b.left,t:b.top};U.boyut(b.width,b.height,devicePixelRatio||1,g.def.genis?0:$('serit').offsetHeight+(etiket()?14:0));U.oyun(g.def,g.def.genis&&b.height>b.width)}
const yer=e=>U.yer(e.clientX-view.l,e.clientY-view.t);
/* tanıtımda arkada oyunun kendi sahnesi durur */
function ciz(a,dt){if(!U.ok)return;const c=U.bas(now()-g.t0<g.intro),D=g.def;if(D.canli)D.draw(c,a,g.x,D.genis?g.key:0);else g.o.draw(c);U.son(dt)}
function don(){if(!g)return;raf=requestAnimationFrame(don);const t=now(),dt=Math.min(.034,t-last);last=t;const e=t-g.t0,D=g.def;
 if(e>g.intro){g.ks=(g.ks||0)+1;g.kt=(g.kt||0)+dt;if(g.kt>1.5){if(g.ks/g.kt<40&&U.yavas())sig();g.ks=g.kt=0}}
 if(g.kirli&&t-sonMe>.05){g.kirli=0;meYolla()}
 if(e<g.intro){const s=Math.ceil(g.intro-e),cek=g.ilk&&e<2.4;$('tanit').hidden=false;const A=HAVUZ.map(k=>O[k]);if(cek){const q=Math.floor(24*Math.sqrt(e/2.4));if(q!==g.cq){g.cq=q;$('tad').textContent=A[(R.seed+q*7)%A.length].ad;$('tna').textContent='Oyun seçiliyor…'}}else if(g.cq!==-1){g.cq=-1;$('tad').textContent=def_(g).ad;$('tna').textContent=def_(g).nasil;if(g.ilk)S.good()}$('tsay').textContent=s<=3?s:'';if(s!==g.say){g.say=s;if(s<=3)sfx(440,.1)}$('bekle').hidden=true;if(!cek){if(g.hz!==1){g.hz=1;sig()}if(D.canli){g.on??=D.sim(R.pl.length,{...g.x,left:()=>9,son(){},puan(){}}).pack();ciz(g.on,dt)}else ciz(null,dt)}$('tanit').classList.toggle('cam',!cek);return}
 if(!$('tanit').hidden){$('tanit').hidden=true;$('tanit').classList.remove('cam');sfx(880,.15);sig()}
 let a;if(D.canli){if(g.sim){R.pl.forEach((p,i)=>{if(p.b)g.inp[p.id]=g.sim.bot(i,g.inp[p.id]||0)});const I=R.pl.map(p=>!p.on?0:D.genis?(g.inp[p.id]||0)|(g.lat[p.id]||0):Math.max(g.inp[p.id]||0,0));g.lat={};if(!g.bit)g.sim.update(dt,I);a=g.sim.pack();if(t-g.yol>1/15){g.yol=t;ag?.yolla('L',{g:g.k,a:a.map(v=>Math.round(v*100)/100)})}}
  else if(g.a1){const f=clamp((t-g.at)/.075,0,1.4);a=g.a1.map((v,i)=>{const o=g.a0[i];return D.kesik(i)||Math.abs(v-o)>160?v:o+(v-o)*f})}}
 else if(g.left()>0){if(!me.d)g.o.update(dt)}else if(!me.d){me.d=1;meYolla()}
 ciz(a,dt);const bk=!!me.d&&!D.canli;if($('bekle').hidden===bk){$('bekle').hidden=!bk;if(bk)$('bskor').textContent=D.fmt(me.s)}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(g&&now()-g.t0>g.intro&&!me.d)g.in.down(e.pointerId,...yer(e))});cv.addEventListener('pointermove',e=>{if(g)g.in.move?.(e.pointerId,...yer(e))});for(const x of['pointerup','pointercancel'])cv.addEventListener(x,e=>{if(g)g.in.up?.(e.pointerId,...yer(e))});
$('oyun').addEventListener('touchstart',e=>e.preventDefault(),{passive:false});$('oyun').oncontextmenu=e=>e.preventDefault();addEventListener('resize',sig);

/* ---- Kupon ---- */
const kupon=()=>{const k=store.get('kupon');return k&&k.g===bugun()&&!k.u&&(!k.or||KAFE.onizleme)?k:null},hm=t=>new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
const tarih=t=>new Date(t).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})+', '+hm(t);
function kuponAc(k){$('kupon').hidden=false;$('kust').textContent=k.or?'Örnek kupon, kasada geçmez':KAFE.ad+' indirim kuponu';$('yuzde').textContent='%'+KAFE.indirim;$('kbil').textContent=k.ad+(k.m?', masa '+k.m:'');$('kod').textContent=k.c;$('saat').textContent=tarih(k.t)}
/* kuponu resim dosyası olarak kaydeder: iPhone'da paylaşım menüsünden "Görüntüyü Kaydet" */
$('kfot').onclick=async()=>{const k=kupon();if(!k)return;const v=document.createElement('canvas');v.width=1080;v.height=1500;const c=v.getContext('2d'),y=(s,Y,z,f,w='800',a='Rubik',e=960)=>{c.font=`${w} ${z}px ${a},sans-serif`;c.fillStyle=f;c.fillText(s,540,Y,e)};c.textAlign='center';c.fillStyle='#d3203a';c.fillRect(0,0,1080,1500);
 y(k.or?'Örnek kupon, kasada geçmez':KAFE.ad+' indirim kuponu',170,56,'#fff');y('%'+KAFE.indirim,520,330,'#ffcb1f','800','Unbounded');y('İNDİRİM',680,110,'#fff','800','Unbounded');y(k.ad+(k.m?', masa '+k.m:''),860,72,'#fff');c.fillStyle='#fff';c.beginPath();c.roundRect(190,930,700,220,40);c.fill();y(k.c,1085,130,'#2a1510','800','Unbounded',640);y(tarih(k.t),1270,54,'#fff','600');y('Yalnız bugün, tek hesapta geçerli',1360,46,'#fff','400');
 const b=await new Promise(r=>v.toBlob(r,'image/png')),d=new File([b],'indirim-kuponu.png',{type:'image/png'});try{if(navigator.canShare?.({files:[d]})){await navigator.share({files:[d]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=d.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('kkap').onclick=()=>{$('kupon').hidden=true;$('kpn').hidden=!kupon();if(R?.ph==='son')sonuc()};$('kpn').onclick=$('ilk').onclick=()=>kuponAc(kupon());

/* ---- Oturum: QR okutunca açılır, KAFE.oturum dakika sürer ---- */
const oturum=()=>{const o=store.get('oturum');return o&&Date.now()-o.t<KAFE.oturum*6e4&&o.t<=Date.now()+6e4?o:null};
{const q=new URLSearchParams(location.search),m=+q.get('masa');if(Number.isInteger(m)&&m>=1&&m<=KAFE.masa){store.set('oturum',{m,t:Date.now()});q.delete('masa');history.replaceState(null,'',location.pathname+(q.size?'?'+q:''))}}
let masaUrl=oturum()?.m||0,bitNo='',sonT=0;
function kapi(){masaUrl=oturum()?.m||0;const a=!!masaUrl||KAFE.onizleme;$('form').hidden=!a;$('kapali').hidden=a;$('ad').textContent=masaUrl?'Masa '+masaUrl:KAFE.ad}
function oturumBak(){if(KAFE.onizleme)return;const o=oturum();if(o&&(!R||deneme||o.m===masa)){bitNo='';if(R&&ekran==='lobi'){const d=Math.ceil((o.t+KAFE.oturum*6e4-Date.now())/6e4);$('kalan').textContent=`Oturumun ${d} dakika daha açık. Sonra QR kodu yeniden okutman gerekir.`}if(R?.ph!=='son')sonT=0;return}
 if(!R){if(!$('form').hidden&&!$('otur').disabled&&ekran==='giris'){kapi();$('kaps').textContent='Oturumun kapandı.'}return}
 bitNo||=R.no;if(R.ph==='son')sonT||=now();else sonT=0;
 /* süren seri yarıda kesilmez */
 if(R.ph==='lobi'||R.no!==bitNo||sonT&&now()-sonT>10){bitNo='';sonT=0;kalk();kapi();$('kaps').textContent=KAFE.oturum+' dakikan doldu, oturumun kapandı.'}}
setInterval(oturumBak,1000);
/* konum açıksa: kafeden uzaktaysa ya da konum izni yoksa hata metni döner */
const konumBak=()=>new Promise(ok=>{if(!KAFE.konum)return ok('');if(!navigator.geolocation)return ok('Bu telefon konum veremiyor. Safari ya da Chrome ile dene.');navigator.geolocation.getCurrentPosition(({coords:c})=>{const r=Math.PI/180,[a,b]=KAFE.konum,x=(c.longitude-b)*r*Math.cos(a*r),y=(c.latitude-a)*r;ok(Math.hypot(x,y)*6371e3-Math.min(c.accuracy||0,100)<=KAFE.mesafe?'':'Kafede görünmüyorsun. Oyunlar yalnız kafede oynanır.')},e=>ok(e.code===1?'Oynamak için konum izni ver. Kafede olduğunu böyle anlıyoruz.':'Konumun alınamadı, yeniden dene.'),{enableHighAccuracy:true,timeout:12000,maximumAge:60000})});

/* ---- Giriş ---- */
const hata=s=>$('hata').textContent=s;
function gir(){ad=temiz($('isim').value);if(!ad){hata('Önce adını yaz.');$('isim').focus();return false}store.set('ad',ad);hata('');me={};return true}
$('form').onsubmit=async e=>{e.preventDefault();if(KAFE.onizleme||$('otur').disabled||!gir())return;kapi();const m=masaUrl;if(!m)return;$('otur').disabled=true;if(KAFE.konum){$('otur').textContent='Konum kontrol ediliyor…';const h=await konumBak();if(h){sifir();hata(h);return}}masa=m;deneme=false;sec='';$('otur').textContent='Bağlanıyor…';R=null;ag=Ag(masa,ben,gelen);const t0=now();let tb=0;clearInterval(katil);
 katil=setInterval(()=>{if(R){clearInterval(katil);sifir();meYolla();return}if(ag.bagli){tb||=now();if(now()-tb>2+(parseInt(ben,36)%7)/10){clearInterval(katil);sifir();yeniMasa()}}else if(now()-t0>12){clearInterval(katil);sifir();ag.kapat();ag=null;hata('Bağlantı kurulamadı. İnterneti kontrol edip yeniden dene.')}},100)};
const sifir=()=>{$('otur').disabled=false;$('otur').textContent='Masaya otur'};
$('dene').onclick=()=>{if(!gir())return;deneme=true;sec='seri';masa=0;yeniMasa();BOT.forEach((a,i)=>R.pl.push({id:'bot'+i,ad:a,on:true,b:1}));isle()};
function kalk(){if(!R)return goster('giris');if(kur()&&ag&&R.pl.some(p=>p.on&&p.id!==ben)){const y=R.pl.find(p=>p.on&&p.id!==ben&&!p.b);if(y){R.pl.find(p=>p.id===ben).on=false;if(R.ph==='lobi')R.pl=R.pl.filter(p=>p.id!==ben);yay()}}else ag?.yolla('m',{bye:1});const a=ag;a?.sus();setTimeout(()=>a?.kapat(),400);ag=null;R=null;g=null;goster('giris');masaCiz([]);$('kpn').hidden=!kupon()}
for(const i of['kalk','cik']){let t=0;$(i).onclick=()=>{if(now()-t<3){t=0;$(i).textContent='Masadan kalk';kalk()}else{t=now();$(i).textContent='Emin misin? Kalk';setTimeout(()=>$(i).textContent='Masadan kalk',3000)}}}$('basla').onclick=()=>{if(kur()){oturumBak();if(R)oyunBasla()}};$('lob').onclick=()=>{if(kur()){R.ph='lobi';R.pl=R.pl.filter(p=>p.on);R.pl.forEach(p=>p.iz=0);isle();yay()}};
$('kal').onclick=()=>{if(!kur())return;if(R.ph==='ara')sonraki();else if(R.ph==='son'){if(!KAFE.onizleme&&!oturum()){kalk();kapi();$('kaps').textContent=KAFE.oturum+' dakikan doldu, oturumun kapandı.'}else oyunBasla()}};
const sesY=()=>$('ses').textContent=sound?'Ses açık':'Ses kapalı';sesY();$('ses').onclick=()=>{sound=!sound;store.set('ses',sound);sesY();S.good()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)oturumBak();if(!document.hidden&&R)meYolla()});
kapi();$('kdk').textContent=KAFE.oturum;document.querySelector('.ind').textContent=KAFE.indirim;document.querySelector('.say').textContent=HAVUZ.length;$('isim').value=store.get('ad')||'';$('kpn').hidden=!kupon();masaCiz([]);goster('giris');if(!U.ok){$('otur').disabled=$('dene').disabled=true;document.querySelectorAll('.masa').forEach(m=>m.outerHTML='<p>Bu tarayıcı 3B çizimi açamadı. Bağlantıyı Safari ya da Chrome ile açın.</p>')}
if(KAFE.onizleme){$('otur').hidden=true;$('dene').className='btn red'}
