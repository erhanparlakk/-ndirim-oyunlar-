const P=[['#e5263c','#fff'],['#1f6fe5','#fff'],['#ffcb1f','#2a1510'],['#12a05a','#fff'],['#8b3fd1','#fff'],['#ff7db8','#2a1510']];
const INK='#2a1510',FOAM='#fff8ea',TAU=Math.PI*2,$=i=>document.getElementById(i);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
/* aynı tohum her telefonda aynı yolu, aynı soruları üretir */
function tohum(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mem={},store={get(k){try{return JSON.parse(localStorage.getItem(k))??mem[k]??null}catch{return mem[k]??null}},set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let sound=store.get('ses')===true,ac;
function sfx(f,d=.08,type='square',f2=f){if(!sound)return;try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}}
const S={tap:()=>sfx(420,.05),hit:()=>sfx(220,.06,'triangle'),good:()=>sfx(520,.22,'triangle',1040),bad:()=>sfx(200,.25,'sawtooth',80)};
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function ci(c,x,y,r,f){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fillStyle=f;c.fill()}
function tx(c,s,x,y,z,f,w=800,max){c.font=z>=38&&w>=800?`800 ${Math.round(z*.8)}px Unbounded,Rubik,sans-serif`:`${w} ${z}px Rubik,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,max)}
function wrap(c,s,x,y,z,f,w,lh){c.font=`800 ${z}px Rubik,system-ui,sans-serif`;const L=[''];for(const k of s.split(' ')){const t=(L.at(-1)+' '+k).trim();if(c.measureText(t).width>w)L.push(k);else L[L.length-1]=t}L.forEach((l,i)=>tx(c,l,x,y+(i-(L.length-1)/2)*lh,z,f))}
/* üstten fincan */
function cup(c,x,y,r,col,a=0){c.save();c.translate(x,y);ci(c,2,4,r*1.12,'#0003');ci(c,0,0,r*1.1,col);c.rotate(a);c.lineWidth=r*.22;c.strokeStyle='#fff';c.beginPath();c.arc(-r*.82,0,r*.26,0,TAU);c.stroke();ci(c,0,0,r*.78,'#fff');ci(c,0,0,r*.62,'#6b3a22');c.beginPath();c.arc(0,0,r*.4,.4,2.6);c.lineWidth=r*.12;c.strokeStyle='#c98f5c';c.stroke();c.restore()}
/* yandan görünen servisler, yaklaşık 110 birim */
function servis(c,k,x,y,z=1){c.save();c.translate(x,y);c.scale(z,z);c.fillStyle='#0002';c.beginPath();c.ellipse(0,44,58,9,0,0,TAU);c.fill();
 if(k==='kahve'||k==='altin'){const B=k==='altin'?'#ffcb1f':'#fff',s=k==='altin'?'#c98a00':'#e5263c';c.beginPath();c.ellipse(0,40,54,9,0,0,TAU);c.fillStyle=B;c.fill();c.strokeStyle=s;c.lineWidth=2.5;c.stroke();c.strokeStyle=B;c.lineWidth=8;c.beginPath();c.arc(36,2,14,-1.6,1.6);c.stroke();c.beginPath();c.moveTo(-36,-26);c.quadraticCurveTo(-34,36,-14,38);c.lineTo(14,38);c.quadraticCurveTo(34,36,36,-26);c.fillStyle=B;c.fill();c.fillStyle=s;c.fillRect(-35,-10,70,6);c.beginPath();c.ellipse(0,-26,36,9,0,0,TAU);c.fillStyle=k==='altin'?'#ffe07a':'#eee';c.fill();c.beginPath();c.ellipse(0,-25,31,6.5,0,0,TAU);c.fillStyle='#5a2d18';c.fill()}
 if(k==='cay'){c.beginPath();c.ellipse(0,42,42,8,0,0,TAU);c.fillStyle='#e5263c';c.fill();c.beginPath();c.moveTo(-22,-40);c.quadraticCurveTo(-8,-4,-22,24);c.quadraticCurveTo(-20,40,0,40);c.quadraticCurveTo(20,40,22,24);c.quadraticCurveTo(8,-4,22,-40);c.closePath();c.fillStyle='#b5341a';c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.fillStyle='#ffffffaa';c.fillRect(-22,-40,44,10)}
 if(k==='limon'){rr(c,-24,-42,48,84,[4,4,10,10],'#ffe35c');c.fillStyle='#fff9';c.fillRect(-24,-42,48,14);ci(c,24,-42,16,'#ffcb1f');ci(c,24,-42,11,'#fff6b0');c.strokeStyle='#e5263c';c.lineWidth=5;c.beginPath();c.moveTo(-4,20);c.lineTo(-14,-60);c.stroke()}
 c.restore()}
function araba(c,x,y,col,ghost){c.save();c.translate(x,y);if(ghost)c.globalAlpha=.5;rr(c,-20,-34,44,76,10,'#0003');for(const X of[-25,17])for(const Y of[-25,14])rr(c,X,Y,8,18,3,'#1a1a1f');rr(c,-22,-38,44,76,12,col);rr(c,-15,-17,30,16,4,INK);rr(c,-15,15,30,11,4,INK);c.fillStyle='#ffffff66';c.fillRect(-4,-36,8,18);ci(c,-14,-34,4,'#fff3b8');ci(c,14,-34,4,'#fff3b8');c.restore()}
