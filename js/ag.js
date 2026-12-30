/* Telefonlar arası bağlantı. Her mesaj iki sunucuya birden gider, tekrarı atılır; biri çökerse oyun sürer. */
function Ag(masa,ben,al){
 const yerel=location.hostname==='localhost'&&new URLSearchParams(location.search).get('ws'),L=yerel?yerel.split(','):KAFE.sunucu,kok=`${KAFE.anahtar}/${masa}`,son={};n=Date.now(),bagli=0,sus=false;
 const cs=L.map(u=>{const c=mqtt.connect(u,{clientId:'k'+Math.random().toString(36).slice(2,12),reconnectPeriod:1500,connectTimeout:8000,keepalive:20,clean:true});let ok=false;
  c.on('connect',()=>c.subscribe(kok,()=>{if(!ok){ok=true;bagli++}}));c.on('close',()=>{if(ok){ok=false;bagli--}});c.on('error',()=>{});
  c.on('message',(_,b)=>{let m;try{m=JSON.parse(b.toString())}catch{return}if(!m||typeof m.i!=='string'||m.i===ben||typeof m.n!=='number')return;if(sus)return;const k=m.i+m.t;if(m.n<=(son[k]||0))return;son[k]=m.n;try{al(m.t,m.v,m.i)}catch(e){console.error(e)}});return c});
 return{sus(){sus=true},yolla(t,v){const s=JSON.stringify({i:ben,n:++n,t,v});cs.forEach(c=>c.connected&&c.publish(kok,s))},get bagli(){return bagli>0},kapat(){cs.forEach(c=>c.end(true))}}
}
