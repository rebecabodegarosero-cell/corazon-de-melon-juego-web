/* ============ PERSONALIZA AQUÍ ============ */
const REGALO={
  el:'Jugador', ella:'Tu reina',            // nombres por defecto (él puede cambiarlos en Avatar)
  lookEl:{skin:1,hair:1,style:'corto',top:3,acc:'nada'},
  lookElla:{skin:0,hair:2,style:'melena',top:0,acc:'lazo'},
  mensajeFinal:'Y el premio más importante ya lo tienes: me tienes a mí. Yo te elijo a ti, en todas las partidas y en todos los niveles.',
  vales:[
    ['Abrazo sin límite de duración','No se admiten devoluciones.'],
    ['Vale para elegir una cita','Has construido nuestro refugio. Ahora te toca elegir dónde salimos.'],
    ['Vale para elegir la película','La reina se reserva el derecho a opinar sobre el género.'],
    ['Nota secreta','Aunque te persiga por todo el mapa, siempre quiero que vuelvas conmigo. También te da una vida extra en el nivel final.'],
    ['Pase VIP de novio favorito','Besos, mimos y presumir un poquito. Válido cuando quieras.']]
};
/* ============ BASE ============ */
const $=s=>document.querySelector(s),W=720,H=450,TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b,c,d)=>Math.hypot(a-c,b-d),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY='cdm-save-v2';
const fresh=()=>({step:0,diff:0,vol:60,mute:false,love:50,el:REGALO.el,ella:REGALO.ella,lookEl:{...REGALO.lookEl},lookElla:{...REGALO.lookElla},vales:{},logros:{},rec:{},stars:{},house:null,crooked:0,done:false});
let S=fresh();
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S={...S,...o}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
/* ============ SONIDO ============ */
let ac,master,song=null,beat=0,nextT=0;
function audio(){if(ac){if(ac.state==='suspended')ac.resume();return}
  try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.connect(ac.destination);vol();setInterval(seq,90)}catch{ac=null}}
function vol(){if(master)master.gain.value=S.mute?0:S.vol/100*.5}
function tone(f,d,type='square',v=.2,at=0,to=0){if(!ac)return;const t=Math.max(at,ac.currentTime),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d)}
const run=(ns,gap,type,v)=>{if(ac)ns.forEach((n,i)=>tone(n,gap*2.2,type,v,ac.currentTime+i*gap))};
const sfx={jump:()=>tone(300,.16,'square',.14,0,620),pick:()=>run([660,990],.06,'square',.15),hit:()=>tone(170,.09,'square',.2,0,80),click:()=>tone(520,.05,'triangle',.25),shot:()=>tone(880,.09,'triangle',.13,0,420),pop:()=>tone(420,.12,'square',.13,0,900),bad:()=>run([300,220,160],.09,'sawtooth',.13),win:()=>run([523,659,784,1047],.1,'square',.16),goal:()=>run([523,523,659,784,659,1047],.09,'square',.18),great:()=>run([1047,1568],.05,'triangle',.3),heart:()=>{tone(62,.13,'sine',.8);if(ac)tone(54,.15,'sine',.7,ac.currentTime+.17)},boost:()=>tone(130,.2,'sawtooth',.07,0,260)};
const midi=n=>440*2**((n-69)/12);
const SONGS={ // [pulso, melodía, bajo]
 dulce:[.19,[76,0,79,0,81,79,76,0,74,0,76,0,72,0,0,0,69,0,72,0,74,72,69,0,67,0,69,0,72,0,0,0],[48,55,52,55,45,52,48,52,41,48,45,48,43,50,47,50]],
 campo:[.16,[72,76,79,76,74,0,77,0,76,74,72,0,67,0,0,0,69,72,77,72,71,0,74,0,72,0,76,0,72,0,0,0],[48,52,43,47,48,52,43,47,41,45,43,47,48,43,48,43]],
 coche:[.125,[69,0,69,72,0,69,76,74,72,0,72,74,0,72,69,67,65,0,65,69,0,72,77,76,74,0,71,74,0,79,76,0],[45,45,45,57,45,45,45,57,41,41,41,53,43,43,43,55]],
 miedo:[.3,[64,0,0,0,0,0,63,0,0,0,0,0,67,0,66,0,0,0,0,0,60,0,0,0,63,0,0,0,0,0,0,0],[40,0,0,0,40,0,41,0,40,0,0,0,39,0,0,0]],
 jefa:[.115,[76,0,76,75,76,0,71,0,74,72,69,0,0,60,64,69,71,0,64,68,71,72,0,64,76,75,76,75,76,71,74,72],[45,57,45,57,45,57,45,57,40,52,40,52,45,57,45,57]]};
function music(n){if(song===n)return;song=n;beat=0;nextT=0}
function seq(){if(!ac||!song||ac.state!=='running'||S.mute||paused)return;const[p,m,b]=SONGS[song];if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
  while(nextT<ac.currentTime+.25){const a=m[beat%m.length],z=b[(beat>>1)%b.length];if(a)tone(midi(a),p*1.7,'square',.045,nextT);if(z&&beat%2===0)tone(midi(z),p*2,'triangle',.15,nextT);nextT+=p;beat++}}
/* ============ ENTRADA ============ */
let guard=0;addEventListener('keydown',e=>{if(/Space|Enter/.test(e.code)&&e.target.tagName==='BUTTON'&&(e.repeat||performance.now()<guard))e.preventDefault()},true);
const held=new Set(),hits=new Set(),joy={x:0,y:0};let padWas={};
const MAP={ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',Space:'A',KeyE:'B',Enter:'B'};
const KON='UUDDLRLR';let kon='';
addEventListener('keydown',e=>{audio();
  if(e.code==='Escape'&&scene&&!modalOpen()){pause();return}
  const k=MAP[e.code];if(!k)return;
  if(!e.repeat&&!/INPUT|SELECT/.test(e.target.tagName)){kon=(kon+k).slice(-8);if(kon===KON){logro('konami');love(3)}}
  if(/INPUT|SELECT/.test(e.target.tagName)||!live())return;
  if(e.target.tagName==='BUTTON'&&/Space|Enter/.test(e.code)){if(scene.keyFocus)return;e.target.blur()}
  e.preventDefault();if(!e.repeat)hits.add(k);held.add(k)});
addEventListener('keyup',e=>held.delete(MAP[e.code]));
const letGo=()=>{held.clear();hits.clear();joy.x=joy.y=0;$('#joy i').style.transform=''};
addEventListener('blur',letGo);
addEventListener('pointerdown',e=>{audio();if(e.pointerType==='touch')document.body.classList.add('touch')},true);
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
{const j=$('#joy'),mv=e=>{const r=j.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}joy.x=m<.18?0:x;joy.y=m<.18?0:y;$('#joy i').style.transform=`translate(${x*42}px,${y*42}px)`},up=()=>{joy.x=joy.y=0;$('#joy i').style.transform=''};
 j.onpointerdown=e=>{e.preventDefault();j.setPointerCapture(e.pointerId);mv(e)};j.onpointermove=e=>{if(j.hasPointerCapture(e.pointerId))mv(e)};j.onpointerup=j.onpointercancel=up;
 for(const[id,k]of[['#ta','A'],['#tb','B']]){const b=$(id);b.onpointerdown=e=>{e.preventDefault();hits.add(k);held.add(k)};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>held.delete(k);b.oncontextmenu=e=>e.preventDefault()}}
let pad={x:0,y:0,A:false,B:false};
function readPad(){pad={x:0,y:0,A:false,B:false};try{const g=[...navigator.getGamepads()].find(Boolean);if(!g)return;const z=v=>Math.abs(v)>.25?v:0,b=i=>g.buttons[i]?.pressed;
  pad.x=z(g.axes[0])||(b(15)?1:0)-(b(14)?1:0);pad.y=z(g.axes[1])||(b(13)?1:0)-(b(12)?1:0);pad.A=b(0)||b(7);pad.B=b(2)||b(1);
  for(const k of['A','B']){if(pad[k]&&!padWas[k])hits.add(k)}if(b(9)&&!padWas.s)pause();padWas={A:pad.A,B:pad.B,s:b(9)}}catch{}}
const down=k=>held.has(k)||!!pad[k],hit=k=>hits.delete(k);
function axis(){let x=down('R')-down('L')+joy.x+pad.x,y=down('D')-down('U')+joy.y+pad.y;const m=Math.hypot(x,y);return m>1?{x:x/m,y:y/m}:{x,y}}
/* ============ BUCLE ============ */
const cv=$('#cv'),g=cv.getContext('2d'),SC=2;cv.width=W*SC;cv.height=H*SC;
let scene=null,paused=false,view='jugar',T=0,last=0,parts=[],floats=[],shake=0;
const modalOpen=()=>!$('#modal').hidden,live=()=>scene&&!paused&&!modalOpen()&&view==='jugar'&&scene.play;
function setScene(s){scene=s;paused=false;parts=[];floats=[];shake=0;hits.clear();document.body.classList.toggle('play',!!s.play&&!s.noJoy);$('#bpause').hidden=!s.play;$('#pieces').hidden=true;$('#hudt').innerHTML='';
  $('#ta').textContent=s.a||'Saltar';$('#tb').textContent=s.b||'Acción';
  if(s.play&&document.body.classList.contains('touch'))big(true);s.init?.()}
function frame(now){const dt=Math.min(.033,(now-last)/1000||0);last=now;requestAnimationFrame(frame);
  if(!scene||view!=='jugar'||document.hidden)return;readPad();
  const go=!paused&&!modalOpen();if(go){T+=dt;if(scene.update)scene.update(dt);hits.clear();
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g??220)*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);for(const f of floats){f.y-=26*dt;f.l-=dt}floats=floats.filter(f=>f.l>0);shake=Math.max(0,shake-dt*30)}
  g.setTransform(SC,0,0,SC,0,0);if(shake&&!calm)g.translate(rnd(-shake,shake),rnd(-shake,shake));scene.draw(g)}
const burst=(x,y,n,cols,v=130,heart)=>{for(let i=0;i<(calm?n/3:n);i++){const a=rnd(0,TAU),s=rnd(.3,1)*v;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,l:rnd(.4,.9),c:pick(cols),r:rnd(2,5),heart})}};
const floatT=(x,y,t,c='#fff')=>floats.push({x,y,t,c,l:1.1});
function drawFx(c){for(const p of parts){c.globalAlpha=Math.min(1,p.l*3);c.fillStyle=p.c;if(p.heart)heart(c,p.x,p.y,p.r*1.6);else{c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}}c.globalAlpha=1;for(const f of floats)text(c,f.t,f.x,f.y,17,f.c,'center',true)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){letGo();if(live()&&scene.play)pause()}});
/* ============ DIBUJO ============ */
const INK='#3a1c3c';
function text(c,t,x,y,s=16,col='#fff',al='left',out){c.font=`400 ${s}px "Lilita One","Arial Rounded MT Bold",sans-serif`;c.textAlign=al;c.textBaseline='middle';if(out){c.lineWidth=s/4;c.lineJoin='round';c.strokeStyle=INK;c.strokeText(t,x,y)}c.fillStyle=col;c.fillText(t,x,y)}
function heart(c,x,y,s){c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.9,y-s*1.1,x,y-s*.35);c.bezierCurveTo(x+s*.9,y-s*1.1,x+s*1.5,y-s*.1,x,y+s*.9);c.fill()}
const oval=(c,x,y,a,b,f,st)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(st)c.stroke()};
const rr=(c,x,y,w,h,r,f,st)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(st)c.stroke()};
const SKIN=['#ffe0cc','#f6c6a4','#d99c72','#a86b48','#714430'],HAIR=['#2b2026','#5b3524','#8e4a2f','#e2b153','#d2553a','#f06f9f','#5a86d8','#9a6bc9'],TOP=['#ef5c8d','#ff9549','#3f9a70','#4a78c9','#6e4a86','#f2f0ea','#33303c','#f3c13f'];
const STYLES={corto:'Corto',tupe:'Tupé',rizado:'Rizado',rapado:'Rapado',melena:'Melena',coleta:'Coleta',bob:'Bob',mono:'Moño'};
const ACCS={nada:['Nada'],gafas:['Gafas'],cascos:['Cascos gamer'],lazo:['Lazo'],gorra:['Gorra','casita'],gato:['Orejas de gato','golazo'],corona:['Corona','final']};
const shade=(h,k)=>'#'+[1,3,5].map(i=>clamp(Math.round(parseInt(h.slice(i,i+2),16)*k),0,255).toString(16).padStart(2,'0')).join('');
/* personaje chibi: el origen son los pies; mide unos 68 px con s=1 */
function chibi(c,x,y,s,look,o={}){const sk=SKIN[look.skin],hc=look.hairHex||HAIR[look.hair],tp=look.topHex||TOP[look.top],st=look.style,long=['melena','coleta','mono','bob'].includes(st),w=o.walk?Math.sin(T*13)*o.walk:0,f=o.face||0,hop=o.z||0,mood=o.mood||'ok';
  c.save();c.translate(x,y);c.scale(s,s);if(!o.noShadow)oval(c,0,0,15*(1-hop/90),5,'#3a1c3c40');c.translate(0,-hop-Math.abs(w)*1.6);c.lineWidth=1.8;c.strokeStyle=INK;c.lineJoin=c.lineCap='round';
  const hx=f*1.5,hy=-43;
  if(st==='melena'){c.beginPath();c.moveTo(hx-18,hy-4);c.quadraticCurveTo(hx-25,hy+18,hx-17,hy+28);c.lineTo(hx+17,hy+28);c.quadraticCurveTo(hx+25,hy+18,hx+18,hy-4);c.fillStyle=shade(hc,.8);c.fill();c.stroke()}
  if(st==='coleta'){c.beginPath();c.moveTo(hx+12,hy-14);c.quadraticCurveTo(hx+36,hy-12,hx+27,hy+22);c.quadraticCurveTo(hx+18,hy+8,hx+12,hy-2);c.fillStyle=shade(hc,.85);c.fill();c.stroke()}
  if(st==='mono')oval(c,hx,hy-21,9,8,hc,1);
  for(const d of[-1,1]){rr(c,d*5-4,-13+(d*w>0?-d*w*3:0),8,12,3,long&&look.skirt!==0?sk:'#4b4a72',1);rr(c,d*5-5,-4+(d*w>0?-d*w*3:0),10,5,2.5,'#fff',1)}
  const arm=d=>{const a=o.arms==='up'?-1.2:w*.5*d;c.save();c.translate(d*9,-26);c.rotate(d*(-.35+(o.arms==='up'?-2.1:0))+a*(o.arms==='up'?0:1));rr(c,-3,0,6,13,3,sk,1);rr(c,-3.6,-1,7.2,7,3,tp,1);c.restore()};arm(-1);arm(1);
  c.beginPath();c.moveTo(-8,-29);c.lineTo(8,-29);if(long){c.lineTo(14,-9);c.quadraticCurveTo(0,-5,-14,-9)}else{c.lineTo(10,-10);c.quadraticCurveTo(0,-8,-10,-10)}c.closePath();c.fillStyle=tp;c.fill();c.save();c.clip();c.fillStyle='#0000001f';c.fillRect(3,-32,14,30);c.restore();c.stroke();c.fillStyle=look.top===5?'#ef5c8d':'#fff';heart(c,0,-19,3.3);
  // cabeza
  oval(c,hx-16,hy+3,3.5,4,sk,1);oval(c,hx+16,hy+3,3.5,4,sk,1);oval(c,hx,hy,17,16,sk,1);
  oval(c,hx-10,hy+7,3.6,2.2,'#ff7d8f80');oval(c,hx+10,hy+7,3.6,2.2,'#ff7d8f80');
  const ex=hx+f*2,ey=hy+3;
  for(const d of[-1,1]){if(mood==='love'){c.fillStyle='#d92f6d';heart(c,ex+d*7,ey,4)}else if(mood==='feliz'){c.beginPath();c.arc(ex+d*7,ey+2,3.4,Math.PI,TAU);c.stroke()}
    else{oval(c,ex+d*7,ey,3.5,4.8,INK);oval(c,ex+d*7,ey+2,2.3,2.2,look.eye||'#a0663f');oval(c,ex+d*7-1,ey-2,1.4,1.6,'#fff');if(long){c.beginPath();c.moveTo(ex+d*10,ey-3);c.lineTo(ex+d*12.5,ey-5);c.stroke()}}
    c.beginPath();const b=mood==='mad'?2.5:mood==='triste'?-2:0;c.moveTo(ex+d*10,ey-8-b);c.lineTo(ex+d*5,ey-8+b);c.stroke()}
  c.beginPath();if(mood==='mad'||mood==='triste')c.arc(ex,hy+12.5,3,Math.PI*1.15,Math.PI*1.85);else if(mood==='feliz'||mood==='love'){c.moveTo(ex-4,hy+8);c.quadraticCurveTo(ex,hy+15,ex+4,hy+8);c.closePath();c.fillStyle='#b32a4f';c.fill()}else c.arc(ex,hy+7.5,3,.25,Math.PI-.25);c.stroke();
  // pelo delantero
  const P=(...a)=>{c.beginPath();c.moveTo(hx+a[0],hy+a[1]);for(let i=2;i<a.length;i+=4)c.quadraticCurveTo(hx+a[i],hy+a[i+1],hx+a[i+2],hy+a[i+3]);c.closePath();c.fillStyle=hc;c.fill();c.stroke()};
  if(st==='rapado')P(-17,-3,-18,-19,0,-19,18,-19,17,-3,12,-10,0,-10,-12,-10,-17,-3);
  else if(st==='tupe')P(-17,1,-22,-14,-10,-18,2,-30,17,-20,21,-8,17,1,15,-6,11,-8,-2,-6,-9,-9,-14,-6,-17,1);
  else if(st==='rizado'){for(const[a,b]of[[-15,-4],[-13,-13],[-5,-19],[5,-19],[13,-13],[15,-4]])oval(c,hx+a,hy+b,6.5,6.5,hc,1);oval(c,hx,hy-12,13,6,hc)}
  else if(st==='corto')P(-17,2,-23,-22,0,-21,23,-22,17,2,15,-3,12,-7,8,-2,3,-8,-1,-1,-5,-8,-11,-2,-13,-6,-15,-3,-17,2);
  else if(st==='bob')P(-17,14,-27,-22,0,-21,27,-22,17,14,13,10,13,-4,0,-7,-13,-4,-13,10,-17,14);
  else P(-18,7,-25,-22,0,-21,25,-22,18,7,15,3,14,-4,6,-5,1,-13,-5,-4,-14,-3,-15,3,-18,7);
  c.strokeStyle='#ffffff70';c.lineWidth=2.4;c.beginPath();c.arc(hx,hy-2,14,-2.3,-1.6);c.stroke();c.strokeStyle=INK;c.lineWidth=1.8;
  const a=look.acc;
  if(a==='gafas'){for(const d of[-1,1]){c.beginPath();c.roundRect(ex+d*7-5.5,ey-5,11,10,3);c.stroke()}c.beginPath();c.moveTo(ex-1.5,ey);c.lineTo(ex+1.5,ey);c.stroke()}
  if(a==='cascos'){c.lineWidth=4;c.strokeStyle='#33303c';c.beginPath();c.arc(hx,hy,19,Math.PI*1.05,Math.PI*1.95);c.stroke();rr(c,hx-23,hy-4,8,13,4,'#ff4f87');rr(c,hx+15,hy-4,8,13,4,'#ff4f87')}
  if(a==='lazo'){c.fillStyle='#ff4f87';c.beginPath();c.moveTo(hx+9,hy-16);c.lineTo(hx+1,hy-23);c.lineTo(hx+2,hy-11);c.closePath();c.moveTo(hx+9,hy-16);c.lineTo(hx+18,hy-20);c.lineTo(hx+16,hy-8);c.closePath();c.fill();c.stroke();oval(c,hx+9,hy-16,2.6,2.6,'#ffd25e',1)}
  if(a==='gorra'){c.beginPath();c.arc(hx,hy-7,17.5,Math.PI,TAU);c.closePath();c.fillStyle='#d92f6d';c.fill();c.stroke();rr(c,hx-4,hy-10,26,5,2.5,'#a81f51',1)}
  if(a==='gato')for(const d of[-1,1]){c.beginPath();c.moveTo(hx+d*4,hy-18);c.lineTo(hx+d*14,hy-29);c.lineTo(hx+d*17,hy-10);c.closePath();c.fillStyle='#33303c';c.fill();c.stroke()}
  if(a==='corona'){c.beginPath();c.moveTo(hx-11,hy-15);c.lineTo(hx-13,hy-28);c.lineTo(hx-5,hy-22);c.lineTo(hx,hy-31);c.lineTo(hx+5,hy-22);c.lineTo(hx+13,hy-28);c.lineTo(hx+11,hy-15);c.closePath();c.fillStyle='#ffd25e';c.fill();c.stroke();oval(c,hx,hy-20,2,2,'#d92f6d')}
  c.restore()}
const elLook=()=>S.lookEl,ellaLook=()=>S.lookElla;
const ARQ={skin:2,hairHex:'#2b2026',style:'mono',topHex:'#4a78c9',acc:'gafas'};
const RIV=[{skin:0,hairHex:'#5a86d8',style:'bob',topHex:'#6e4a86',acc:'cascos'},{skin:1,hairHex:'#9a6bc9',style:'melena',topHex:'#33303c',acc:'nada'},{skin:3,hairHex:'#2b2026',style:'coleta',topHex:'#f3c13f',acc:'gato'},{skin:2,hairHex:'#e2b153',style:'mono',topHex:'#3f9a70',acc:'gafas'}];
const AMIGA={skin:1,hairHex:'#d2553a',style:'melena',topHex:'#6e4a86',acc:'nada',eye:'#3f9a70'};
/* piezas y casa */
const PCS=[['T','Teja'],['M','Madera'],['V','Ventana'],['P','Puerta'],['S','Piedra'],['F','Flor'],['x','Quitar']];
const PLAN=['....T....','...TTT...','..TTTTT..','..MVMVM..','..MMPMM..','.FSSPSSF.'];
function piece(c,k,x,y,z){c.save();c.translate(x,y);c.scale(z/40,z/40);c.lineWidth=2;c.strokeStyle=INK;
  if(k==='T'){c.fillStyle='#e0476f';c.fillRect(0,0,40,40);c.fillStyle='#c23259';for(let j=0;j<3;j++)for(let i=0;i<3;i++){c.beginPath();c.arc(i*16+(j%2?0:8),j*13+5,8,0,Math.PI);c.fill()}}
  if(k==='M'||k==='V'){c.fillStyle='#d99a5e';c.fillRect(0,0,40,40);c.fillStyle='#bd7d45';for(const j of[9,19,29,39])c.fillRect(0,j-1,40,2);c.fillRect(12,0,2,10);c.fillRect(27,10,2,10);c.fillRect(9,20,2,10)}
  if(k==='V'){rr(c,6,6,28,28,3,'#9fe0f2',1);c.fillStyle='#ffffffaa';c.beginPath();c.moveTo(9,24);c.lineTo(24,8);c.lineTo(30,8);c.lineTo(9,30);c.fill();c.beginPath();c.moveTo(20,6);c.lineTo(20,34);c.moveTo(6,20);c.lineTo(34,20);c.stroke()}
  if(k==='P'){c.fillStyle='#7c4a7e';c.fillRect(0,0,40,40);c.fillStyle='#96609a';c.fillRect(6,4,28,32);oval(c,30,20,3,3,'#ffd25e')}
  if(k==='S'){c.fillStyle='#8f96a8';c.fillRect(0,0,40,40);for(const[a,b,w]of[[2,2,20],[24,2,14],[2,15,12],[16,15,22],[2,28,22],[26,28,12]])rr(c,a,b,w,11,4,'#b4bac8')}
  if(k==='F'){c.fillStyle='#3f9a4f';c.fillRect(18,16,4,24);oval(c,13,31,6,3,'#3f9a4f');for(let i=0;i<5;i++)oval(c,20+Math.cos(i*TAU/5-1.57)*8,14+Math.sin(i*TAU/5-1.57)*8,6,6,'#ff6f9e');oval(c,20,14,5,5,'#ffd25e')}
  if(k==='x'){c.strokeStyle='#d92f6d';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(10,10);c.lineTo(30,30);c.moveTo(30,10);c.lineTo(10,30);c.stroke()}
  c.restore()}
function house(c,x,y,z,grid=PLAN){grid.forEach((r,j)=>[...r].forEach((k,i)=>{if(k!=='.')piece(c,k,x+i*z,y+j*z,z+.4)}))}
function tree(c,x,y,s=1,col='#4fae6a'){c.save();c.translate(x,y);c.scale(s,s);oval(c,0,0,20,6,'#3a1c3c30');rr(c,-6,-26,12,28,3,'#9a6240');for(const[a,b,r]of[[-14,-34,15],[14,-34,15],[0,-48,19],[0,-32,16]])oval(c,a,b,r,r,shade(col,.8));for(const[a,b,r]of[[-14,-38,13],[12,-38,13],[-2,-52,16]])oval(c,a,b,r,r,col);oval(c,-8,-58,5,4,'#ffffff40');for(const[a,b]of[[-12,-36],[10,-42],[-1,-50]])oval(c,a,b,3.4,3.4,'#ff9549');c.restore()}
/* paisaje de portada y final */
function land(c,night){const s=c.createLinearGradient(0,0,0,300);s.addColorStop(0,night?'#2c2357':'#ff9dab');s.addColorStop(1,night?'#a2508c':'#ffe0a6');c.fillStyle=s;c.fillRect(-10,-10,W+20,H+20);
  if(night){for(let i=0;i<60;i++){c.fillStyle=`rgba(255,240,200,${.4+.5*Math.abs(Math.sin(i+T))})`;c.fillRect(i*97%720,i*53%230,2,2)}oval(c,590,80,38,38,'#fff0c4');oval(c,576,72,32,32,'#4b306d')}
  else{ // sol-melón
    oval(c,520,150,96,96,'#7fc27b');oval(c,520,150,88,88,'#ffe2ad');oval(c,520,150,80,80,'#ff9b57');oval(c,520,150,34,30,'#ffc98c');for(let i=0;i<9;i++)oval(c,520+Math.cos(i*.7)*22,150+Math.sin(i*.7)*19,2.4,4.4,'#c8602f');c.fillStyle='#ffffff90';for(const[a,b]of[[120,70],[330,110],[650,60]]){const q=a+Math.sin(T*.15+a)*14;for(const[u,v,r]of[[0,0,20],[22,-8,24],[46,0,18]])oval(c,q+u,b+v,r,r*.7,'#fff3ea')}}
  const hill=(y,a,l,p,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(-10,H+10);for(let x=-10;x<=W+10;x+=12)c.lineTo(x,y+Math.sin(x/l+p)*a);c.lineTo(W+10,H+10);c.fill()};
  hill(255,24,95,1,night?'#6b3f7c':'#f7a78f');hill(290,18,70,3,night?'#3f4a78':'#a8d08a');for(let i=0;i<9;i++)tree(c,i*92+10,312+(i%3)*8,.6,night?'#3c6a78':'#7dbd72');hill(340,12,120,0,night?'#2f5a5c':'#5fb36c');
  c.fillStyle=night?'#8a6f8a':'#ffdca8';c.beginPath();c.moveTo(430,350);c.quadraticCurveTo(470,390,390,460);c.lineTo(520,460);c.quadraticCurveTo(520,390,462,350);c.fill()}
/* retrato para HTML */
function face(id,look,mood='ok',k=1.9){const e=$(id);if(!e)return;const c=e.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,e.width,e.height);chibi(c,e.width/2,e.height/2+44*k,k,look,{mood,noShadow:1})}
