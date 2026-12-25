/* ============ PIEZAS COMUNES ============ */
const near=(c,x,y,t)=>{const w=t.length*8+22;rr(c,x-w/2,y-13,w,26,13,INK);text(c,t,x,y+1,14,'#fff','center')};
function move(p,dt,sp){const a=axis();p.vx=a.x*sp;p.vy=a.y*sp;p.x+=p.vx*dt;p.y+=p.vy*dt;p.walk=Math.min(1,Math.hypot(a.x,a.y));if(Math.abs(a.x)>.1)p.face=Math.sign(a.x)}
const hopStep=(p,dt)=>{if(p.z>0||p.vz>0){p.vz-=720*dt;p.z=Math.max(0,p.z+p.vz*dt);if(!p.z)p.vz=0}};
/* ============ 0 · ENTRENAMIENTO ============ */
function L0(arc){const p={x:80,y:240,z:0,vz:0,face:1,walk:0};let st=0,gift=0,trail=[];const wall=[300,60,34,350];
  const msg=['Muévete hasta la alfombra rosa. Con cariño.','Muy bien. Ya sabes andar. Ahora salta por encima de los cojines.','Impresionante. Has saltado. Tu familia debe de estar orgullosa. Abre el regalo.','Esta vez sí tienes permiso. Recoge los corazones y ven hacia la puerta.'];
  return{a:'Saltar',b:'Acción',init(){music('dulce');say(msg[0],'feliz')},
  update(dt){const ox=p.x;move(p,dt,175);if(hit('A')&&!p.z){p.vz=265;sfx.jump()}hopStep(p,dt);p.x=clamp(p.x,34,690);p.y=clamp(p.y,130,420);
    if(p.x>288&&p.x<346&&p.z<14){if(ox<=288)p.x=288;else if(ox>=346)p.x=346;else if(!p.z)p.x=ox<317?288:346}
    const up=()=>{st++;say(msg[st]||'','feliz');sfx.great();burst(p.x,p.y-30,14,['#ff5b8d','#ffd25e','#fff'],140,true)};
    if(st===0&&dist(p.x,p.y,215,320)<34)up();else if(st===1&&p.x>=346&&!p.z)up();
    else if(st===2&&dist(p.x,p.y,480,210)<58&&hit('B')){gift=1;up();trail=[[530,300],[590,360],[640,290]].map(([x,y])=>({x,y}))}
    else if(st===3){trail=trail.filter(h=>{if(dist(p.x,p.y-12,h.x,h.y)<30){sfx.pick();burst(h.x,h.y,8,['#ff5b8d'],110,true);return false}return true});if(!trail.length&&dist(p.x,p.y,650,170)<55){logro('fiel');result({vale:0,arc,t:'De momento, fiel',txt:'Entrenamiento superado.'})}}
    hud([['Entrenamiento',Math.min(st+1,4)+' de 4']])},
  draw(c){c.fillStyle='#f7a9b9';c.fillRect(0,0,W,112);c.fillStyle='#f291a6';for(let i=0;i<18;i++)c.fillRect(i*42,0,20,112);c.fillStyle='#fff0e4';c.fillRect(0,104,W,10);c.fillStyle='#e9b27c';c.fillRect(0,114,W,340);c.fillStyle='#d99c63';for(let j=0;j<6;j++){c.fillRect(0,114+j*58,W,3);for(let i=0;i<6;i++)c.fillRect(i*140+(j%2)*70,114+j*58,3,58)}
    c.lineWidth=3;c.strokeStyle=INK;rr(c,70,20,110,66,8,'#9fe0f2',1);c.beginPath();c.moveTo(125,20);c.lineTo(125,86);c.stroke();
    rr(c,400,26,130,64,8,'#33303c',1);rr(c,408,33,114,50,4,'#6fd0a0');text(c,'2 JUGADORES',465,58,14,'#fff','center');
    rr(c,612,14,78,100,8,st===3&&!trail.length?'#ffd25e':'#96609a',1);c.fillStyle='#fff';heart(c,651,52,13);
    oval(c,215,322,58,26,'#ff6f9e',1);oval(c,215,322,42,17,'#ffb3c9');
    const it=[{y:p.y,d(){chibi(c,p.x,p.y,1.15,elLook(),{walk:p.walk,face:p.face,z:p.z,mood:st>2?'feliz':'ok'})}},{y:195,d(){chibi(c,590,195,1.15,ellaLook(),{mood:'feliz',face:-1,arms:st===3?'up':''})}},
      {y:210,d(){oval(c,480,212,30,9,'#3a1c3c30');rr(c,456,170,48,40,5,'#4a78c9',1);c.fillStyle='#ffd25e';c.fillRect(475,171,10,38);if(!gift){rr(c,451,160,58,14,4,'#5f8fe0',1);oval(c,472,154,9,6,'#ffd25e',1);oval(c,489,154,9,6,'#ffd25e',1)}}},
      ...[0,1,2,3,4,5,6].map(i=>({y:150+i*46,d(){oval(c,317,150+i*46,26,19,['#ffd25e','#7fc27b','#ff9549'][i%3],1);oval(c,310,144+i*46,8,4,'#ffffff80')}}))];
    it.sort((a,b)=>a.y-b.y).forEach(o=>o.d());c.fillStyle='#d92f6d';trail.forEach((h,i)=>heart(c,h.x,h.y+Math.sin(T*4+i)*4,12));
    if(st===0)near(c,215,275,'Ven aquí');if(st===1)near(c,250,100+Math.sin(T*5)*4+30,'Salta');if(st===2)near(c,480,130+Math.sin(T*5)*4,dist(p.x,p.y,480,210)<58?'Pulsa acción':'Ábreme');drawFx(c)}}}
/* ============ 1 · RECURSOS ============ */
function L1(arc){const d=S.diff,WW=1240,WH=820,req={M:16+d*2,S:14+d*2,F:8+d},got={M:0,S:0,F:0},p={x:620,y:440,z:0,vz:0,face:1,walk:0,cd:0};let nodes=[],arq=null,tA=[7,6,5][d],goose={x:200,y:700,run:0,has:null},t=0,no=0,yes=0,cam={x:260,y:215};
  const N1={M:9,S:8,F:10+d};for(const k in N1)for(let i=0;i<N1[k];i++){let x,y,q=0;do{x=rnd(60,WW-60);y=rnd(110,WH-50)}while(++q<200&&(dist(x,y,620,440)<100||nodes.some(n=>dist(x,y,n.x,n.y)<78)||dist(x,y,930,260)<150));nodes.push({x,y,k,hp:k==='F'?1:3,back:0,sh:0})}
  const nm={M:'madera',S:'piedra',F:'flores'};
  const enough=()=>Object.keys(req).every(k=>got[k]>=req[k]);
  function offer(){say('¿Y esa quién es?','mad');sfx.bad();modal('<h2>La arquitecta</h2><p>«¿Seguro que esa pared va ahí? Puedo ayudarte un momentito.»</p>',[['No, gracias. Ya tengo jefa de obra.',()=>{no++;got.F++;love(2);sfx.pick();floatT(p.x,p.y-70,'+1 flor');say('Buena decisión. Sigo siendo tu jefa de obra favorita. Toma, una flor.','love');if(no>=3)logro('solo')}],['Venga, ayúdame.',()=>{yes+=2;got.M+=4;got.S+=2;love(-5);floatT(p.x,p.y-70,'+4 madera, +2 piedra');say('La arquitecta ha movido una pared. Dice que ahora está mucho mejor.','mad')}]],1);arq=null;tA=[17,13,9][d]}
  return{a:'Saltar',b:'Recoger',init(){music('campo');say('Acércate a un árbol, una piedra o una flor y mantén la acción pulsada.','feliz')},
  update(dt){t+=dt;move(p,dt,190);if(hit('A')&&!p.z){p.vz=250;sfx.jump()}hopStep(p,dt);
    for(const n of nodes){n.sh=Math.max(0,n.sh-dt*4);if(n.back>0&&(n.back-=dt)<=0)n.hp=n.k==='F'?1:3;if(!n.back||n.back<=0){const R=n.k==='F'?0:24,q=dist(p.x,p.y,n.x,n.y);if(q<R&&q){p.x=n.x+(p.x-n.x)/q*R;p.y=n.y+(p.y-n.y)/q*R}}}
    {const q=Math.hypot((p.x-930)/118,(p.y-260)/66);if(q<1){p.x=930+(p.x-930)/q;p.y=260+(p.y-260)/q}}
    p.x=clamp(p.x,26,WW-26);p.y=clamp(p.y,80,WH-14);p.cd-=dt;
    const n=nodes.filter(n=>n.hp>0).map(n=>[dist(p.x,p.y,n.x,n.y),n]).sort((a,b)=>a[0]-b[0])[0];p.near=n&&n[0]<48?n[1]:null;
    if(down('B')&&p.near&&p.cd<=0){const o=p.near;p.cd=.36;p.sw=1;o.hp--;o.sh=1;got[o.k]++;sfx.hit();floatT(o.x,o.y-60,'+1 '+nm[o.k].replace('flores','flor'));burst(o.x,o.y-20,7,o.k==='M'?['#4fae6a','#9a6240']:o.k==='S'?['#b4bac8','#8f96a8']:['#ff6f9e','#ffd25e'],110);if(o.hp<=0){o.back=22;sfx.pick();if(Math.random()<.3)say(pick(['¿Estás construyendo una casa o intentando impresionarme con tus recursos?','Muy guapo, todo esto.','Esa flor sí te la puedes guardar para mí.']),'feliz')}}
    // arquitecta: anda hacia ti, se la puede esquivar
    if(!arq){tA-=dt;if(tA<=0){const a=rnd(0,TAU);arq={x:clamp(p.x+Math.cos(a)*330,30,WW-30),y:clamp(p.y+Math.sin(a)*260,90,WH-20),l:11};say('Una arquitecta se acerca a ofrecerte ayuda. Esquívala o dile que no.','mad')}}
    else{const a=Math.atan2(p.y-arq.y,p.x-arq.x),v=[95,125,150][d];arq.x+=Math.cos(a)*v*dt;arq.y+=Math.sin(a)*v*dt;arq.f=Math.sign(Math.cos(a));arq.l-=dt;if(dist(p.x,p.y,arq.x,arq.y)<34)return offer();if(arq.l<=0){arq=null;tA=[17,13,9][d];say('La arquitecta se ha ido. La obra vuelve a ser nuestra.','feliz')}}
    // ganso ladrón
    if(t>12){const G=goose;let tx=p.x,ty=p.y,v=[88,108,128][d];if(G.run>0){G.run-=dt;tx=G.x*2-p.x;ty=G.y*2-p.y;v=170;if(G.run<=0)G.has=null}else if(dist(G.x,G.y,p.x,p.y)>300){tx=620+Math.cos(t*.4)*420;ty=430+Math.sin(t*.5)*280}
      const a=Math.atan2(ty-G.y,tx-G.x);G.x=clamp(G.x+Math.cos(a)*v*dt,20,WW-20);G.y=clamp(G.y+Math.sin(a)*v*dt,90,WH-10);G.f=Math.cos(a)<0?-1:1;
      if(dist(G.x,G.y,p.x,p.y)<28){if(G.has){got[G.has]++;floatT(p.x,p.y-70,'¡Recuperado!');G.has=null;G.run=4;sfx.pick()}else if(G.run<=0&&p.z<10){const k=pick(Object.keys(got).filter(k=>got[k]>0).concat([null]));G.run=5;if(k){got[k]--;G.has=k;sfx.bad();shake=5;floatT(p.x,p.y-70,'¡Honk! -1');say('¡El ganso te ha robado! Píllalo y te lo devuelve.','mad')}}}}
    cam.x+=(clamp(p.x-W/2,0,WW-W)-cam.x)*Math.min(1,dt*7);cam.y+=(clamp(p.y-H/2,0,WH-H)-cam.y)*Math.min(1,dt*7);
    hud([['Madera',got.M+'/'+req.M],['Piedra',got.S+'/'+req.S],['Flores',got.F+'/'+req.F],['Tiempo',Math.floor(t)+' s']]);
    if(enough()){sfx.win();S.crooked=yes;this.gt=t;L1.time=t;if(arc)return startLevel(a=>LB(a,t),true);S.step++;S.l1t=Math.round(t);save();modal('<h2>¡Recursos listos!</h2><p>'+(yes?'La arquitecta dejó el plano un poco torcido. Te toca arreglarlo.':'Ni un solo consejo ajeno. Estoy muy orgullosa.')+'</p>',[['A construir',go]])}},
  draw(c){c.fillStyle='#8fd08a';c.fillRect(0,0,W,H);c.save();c.translate(-cam.x,-cam.y);c.fillStyle='#84c67f';for(let j=0;j<14;j++)for(let i=0;i<21;i++)if((i+j)%2)c.fillRect(i*60,j*60,60,60);
    c.fillStyle='#64b06c';for(let i=0;i<90;i++){const x=i*137%WW,y=80+i*211%(WH-90);c.fillRect(x,y,3,9);c.fillRect(x+5,y+3,3,6);c.fillRect(x-5,y+4,3,5)}
    c.fillStyle='#3f8f5d';c.fillRect(-10,-10,WW+20,60);for(let i=0;i<24;i++)oval(c,i*56,52,36,24,i%2?'#3f8f5d':'#4a9d69');
    oval(c,930,264,124,72,'#e9cf9a');oval(c,930,260,110,58,'#5fc3dd');oval(c,900,245,40,8,'#ffffff60');oval(c,965,275,16,7,'#4fae6a');
    const it=nodes.map(n=>({y:n.y,d(){const dx=Math.sin(T*50)*n.sh*3;if(n.hp<=0){if(n.k==='M'){rr(c,n.x-8,n.y-9,16,12,3,'#9a6240');oval(c,n.x,n.y-9,8,3,'#d9a56f')}return}
      if(n===p.near){c.strokeStyle='#fff';c.lineWidth=3;oval(c,n.x,n.y,28,11,'#ffffff50',1)}
      if(n.k==='M')tree(c,n.x+dx,n.y,1.15);else if(n.k==='S'){c.lineWidth=2;c.strokeStyle=INK;const x=n.x+dx,y=n.y;oval(c,x,y,26,8,'#3a1c3c30');c.beginPath();c.moveTo(x-24,y);c.lineTo(x-19,y-22);c.lineTo(x-3,y-34);c.lineTo(x+15,y-26);c.lineTo(x+24,y);c.closePath();c.fillStyle='#8f96a8';c.fill();c.stroke();c.beginPath();c.moveTo(x-19,y-22);c.lineTo(x-3,y-34);c.lineTo(x+4,y-20);c.lineTo(x-10,y-8);c.closePath();c.fillStyle='#c3c8d5';c.fill()}
      else piece(c,'F',n.x-17+dx,n.y-34,34)}}));
    it.push({y:p.y,d(){chibi(c,p.x,p.y,.95,elLook(),{walk:p.walk,face:p.face,z:p.z});if(down('B')&&p.near){c.save();c.translate(p.x+p.face*17,p.y-26);c.rotate(p.face*(.4+p.cd*4-1));c.lineWidth=2;c.strokeStyle=INK;rr(c,-2.5,-22,5,30,2,'#9a6240',1);rr(c,-13,-25,26,8,4,'#c3c8d5',1);c.restore()}}});
    if(arq)it.push({y:arq.y,d(){chibi(c,arq.x,arq.y,.95,ARQ,{walk:1,face:arq.f,mood:'feliz'});near(c,arq.x,arq.y-80,'¿Te ayudo?')}});
    if(t>12)it.push({y:goose.y,d(){const G=goose;c.save();c.translate(G.x,G.y);c.scale(G.f||1,1);c.lineWidth=1.8;c.strokeStyle=INK;oval(c,0,0,16,5,'#3a1c3c30');const w=Math.sin(T*16)*3;c.fillStyle='#ff9549';c.fillRect(-5+w,-6,4,7);c.fillRect(3-w,-6,4,7);oval(c,0,-15,16,10,'#fff',1);rr(c,9,-39,7,26,3.5,'#fff',1);oval(c,14,-40,7,6,'#fff',1);c.fillStyle='#ff9549';c.beginPath();c.moveTo(20,-43);c.lineTo(31,-39);c.lineTo(20,-37);c.closePath();c.fill();c.stroke();oval(c,16,-42,1.6,1.8,INK);c.restore();if(G.has)piece(c,G.has,G.x-10,G.y-70,20)}});
    it.sort((a,b)=>a.y-b.y).forEach(o=>o.d());drawFx(c);c.restore();
    // minimapa
    c.globalAlpha=.88;rr(c,10,H-92,122,82,8,INK);c.globalAlpha=1;const m=(x,y,r,f)=>oval(c,14+x*114/WW,H-88+y*74/WH,r,r,f);nodes.forEach(n=>n.hp>0&&m(n.x,n.y,2.2,{M:'#7fdc8c',S:'#c3c8d5',F:'#ff7ba5'}[n.k]));if(arq)m(arq.x,arq.y,3.4,'#5f9bff');if(t>12)m(goose.x,goose.y,3,'#fff');m(p.x,p.y,4,'#ffd25e')}}}
/* ============ 1b · CASITA ============ */
function LB(arc,tm){const Z=62,OX=(W-9*Z)/2,OY=48;let sel=0,cur={x:4,y:5},ok=false,sh={},errs=0,paint=null,t0=tm??S.l1t??60;const g0=PLAN.map(r=>[...r].map(()=>'.'));
  const cells=[];PLAN.forEach((r,j)=>[...r].forEach((k,i)=>k!=='.'&&cells.push([i,j])));const bad=S.crooked;cells.slice().sort(()=>Math.random()-.5).slice(0,Math.min(8,bad)).forEach(([i,j])=>g0[j][i]=pick(['M','S','V','T'].filter(k=>k!==PLAN[j][i])));
  const okc=()=>cells.every(([i,j])=>g0[j][i]===PLAN[j][i]);
  function put(i,j,quiet){const k=PCS[sel][0],w=PLAN[j]?.[i];if(!w)return;const was=g0[j][i];if(was===k||(k==='x'&&was==='.'))return;
    if(k==='x'){if(was===w&&was!=='.'&&!ok)return;g0[j][i]='.';sfx.hit();return}
    if(!ok&&k!==w){if(quiet)return;sh[i+','+j]=1;errs++;sfx.bad();say(w==='.'?'Primero el plano. Luego decoras lo que quieras.':'Esa pieza no va ahí. Mira el dibujo del plano, cariño.','mad');return}
    if(ok&&w!=='.')return;
    if(!ok&&was!=='.'){sh[i+','+j]=1;if(!quiet)say('Ahí hay una pieza torcida de la arquitecta. Quítala primero.','mad');return}
    g0[j][i]=k;sfx.click();burst(OX+i*Z+Z/2,OY+j*Z+Z/2,6,['#fff','#ffd25e'],90);
    if(!ok&&okc()){ok=true;sfx.win();burst(W/2,200,50,['#ff5b8d','#ffd25e','#7fc27b'],260,true);say('¡Ya es una casa! Decora los huecos si quieres y pulsa «Terminar».','love');pal()}}
  function pal(){const P=$('#pieces');P.hidden=false;P.innerHTML=PCS.map(([k,n],i)=>`<button data-p="${i}" aria-pressed="${sel===i}"><canvas width="60" height="60"></canvas>${n}</button>`).join('')+(ok?'<button class="btn ok" id="fin" style="grid-column:1/-1;min-height:48px;font-size:17px">Terminar casa</button>':'');P.querySelectorAll('[data-p]').forEach(b=>{piece(b.querySelector('canvas').getContext('2d'),PCS[b.dataset.p][0],2,2,56);b.onclick=e=>{sel=+b.dataset.p;sfx.click();if(e.detail)b.blur();P.querySelectorAll('[data-p]').forEach(q=>q.setAttribute('aria-pressed',q===b))}});
    if(ok)$('#fin').onclick=()=>{S.house=g0.map(r=>r.join(''));S.crooked=0;logro('casita');const pts=Math.max(500,Math.round(6000-t0*22-errs*60-bad*120));$('#pieces').hidden=true;result({key:'casa',vale:1,arc,pts,stars:pts>4300?3:pts>2800?2:1,txt:'Arquitecto del año. Por suerte, yo te quiero por otras cosas.'})}}
  const at=e=>{const r=cv.getBoundingClientRect();return[Math.floor(((e.clientX-r.left)*W/r.width-OX)/Z),Math.floor(((e.clientY-r.top)*H/r.height-OY)/Z)]};
  return{noJoy:true,keyFocus:true,init(){music('campo');pal();say(bad?'Hay piezas torcidas: elige «Quitar», bórralas y pon las buenas.':'Elige una pieza y colócala donde la pide el plano. Puedes arrastrar para poner varias.','feliz');hud([['Casita','Plano de '+cells.length+' piezas']])},
  again:arc?()=>startLevel(L1,true):null,
  ptr(t,e){if(t==='down'){const[i,j]=at(e);cur={x:clamp(i,0,8),y:clamp(j,0,5)};paint=true;put(i,j)}else if(t==='move'&&paint){const[i,j]=at(e);put(i,j,true)}else if(t==='up')paint=null},
  update(dt){for(const k in sh)if((sh[k]-=dt*3)<=0)delete sh[k];if(hit('L'))cur.x=Math.max(0,cur.x-1);if(hit('R'))cur.x=Math.min(8,cur.x+1);if(hit('U'))cur.y=Math.max(0,cur.y-1);if(hit('D'))cur.y=Math.min(5,cur.y+1);if(hit('A'))put(cur.x,cur.y);if(hit('B')){sel=(sel+1)%PCS.length;pal()}
    hud([['Piezas',cells.filter(([i,j])=>g0[j][i]===PLAN[j][i]).length+'/'+cells.length],...(ok?[['Casa','terminada']]:[])])},
  draw(c){const s=c.createLinearGradient(0,0,0,H);s.addColorStop(0,'#8fd3e8');s.addColorStop(1,'#ffe9c4');c.fillStyle=s;c.fillRect(-9,-9,W+18,H+18);oval(c,80,70,34,34,'#ffd25e');oval(c,150,470,260,90,'#7fc27b');oval(c,580,480,300,100,'#6fb570');c.fillStyle='#8a5a3c';c.fillRect(0,OY+6*Z,W,60);c.fillStyle='#5fb36c';c.fillRect(0,OY+6*Z,W,12);
    for(let j=0;j<6;j++)for(let i=0;i<9;i++){const x=OX+i*Z,y=OY+j*Z,k=g0[j][i],w=PLAN[j][i],q=sh[i+','+j]?Math.sin(T*60)*4:0;if(!ok||k==='.'){c.strokeStyle='#ffffff70';c.lineWidth=1;c.strokeRect(x,y,Z,Z)}if(!ok&&k==='.'&&w!=='.'){c.globalAlpha=.33+Math.sin(T*3)*.05;piece(c,w,x+4,y+4,Z-8);c.globalAlpha=1;c.setLineDash([6,5]);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(x+3,y+3,Z-6,Z-6);c.setLineDash([])}
      if(k!=='.'){if(!ok&&k!==w){c.save();c.translate(x+Z/2+q,y+Z/2);c.rotate(.16+Math.sin(T*6+i)*.05);piece(c,k,-Z/2+4,-Z/2+4,Z-8);c.restore()}else piece(c,k,x+q,y,Z+.4)}}
    if(!document.body.classList.contains('touch')){c.strokeStyle='#d92f6d';c.lineWidth=4;c.strokeRect(OX+cur.x*Z,OY+cur.y*Z,Z,Z)}
    drawFx(c)}}}
for(const t of['down','move','up','cancel'])cv.addEventListener('pointer'+t,e=>{if(live()&&scene.ptr){e.preventDefault();if(t==='down')try{cv.setPointerCapture(e.pointerId)}catch{}scene.ptr(t==='cancel'?'up':t,e)}});
/* ============ 2 · COCHES ============ */
const FX=[52,668,58,422],GY=[172,308];
function field(c){c.fillStyle='#4a2c5c';c.fillRect(-9,-9,W+18,H+18);for(let i=0;i<150;i++)oval(c,i*53%720,(i%2?8:437)+i*7%28-4,6,6,['#ff7ba5','#ffd25e','#7fc27b','#9fe0f2','#f6c6a4'][i%5]);rr(c,20,GY[0],40,136,8,'#ffb3c9');rr(c,660,GY[0],40,136,8,'#ffd25e');rr(c,FX[0],FX[2],616,364,34,'#55ad66');c.save();c.clip();c.fillStyle='#4ca05d';for(let i=0;i<6;i++)c.fillRect(FX[0]+i*112,50,56,390);c.restore();c.strokeStyle='#eaffdf';c.lineWidth=4;rr(c,FX[0],FX[2],616,364,34,0,1);c.beginPath();c.moveTo(360,58);c.lineTo(360,422);c.stroke();oval(c,360,240,58,58,0,1);for(const[x,f]of[[52,'#ff7ba5'],[668,'#ffd25e']]){c.strokeStyle=f;c.lineWidth=8;c.beginPath();c.moveTo(x,GY[0]);c.lineTo(x,GY[1]);c.stroke()}}
function car(c,x,y,a,col,fire){c.save();c.translate(x,y);oval(c,2,5,24,14,'#0003');c.rotate(a);if(fire){for(let i=0;i<3;i++)oval(c,-24-i*7-Math.random()*5,rnd(-3,3),8-i*2,6-i*1.5,['#ffd25e','#ff9549','#ff5b5b'][i])}c.lineWidth=2;c.strokeStyle=INK;for(const[u,v]of[[-13,-14],[-13,9],[9,-14],[9,9]])rr(c,u-5,v,11,6,2,'#2b2026');rr(c,-22,-12,44,24,8,col,1);rr(c,-12,-9,22,18,5,shade(col,.7),1);rr(c,3,-8,6,16,3,'#bfeaf5');oval(c,20,-7,2.4,3,'#fff6b0');oval(c,20,7,2.4,3,'#fff6b0');c.restore()}
function L2(arc){const d=S.diff,goal=[3,4,5][d];const mk=(x,a,col,f)=>({x,y:240,vx:0,vy:0,a,col,b:50,dash:0,cd:0,f,foe:a!==0});let left=150,live0=0;const end=()=>Math.max(...sc)>=goal||left<=0&&sc[0]!==sc[1];let me,foes,ball,sc=[0,0],cd=3.2,pads,ord=null,oT=6,ob=0,t=0,last=0,stuck=0,over=0;
  const ORD=[['Más lento, que me mareo','Suelta el turbo y frena',()=>Math.hypot(me.vx,me.vy)<75],['¡Acelera, acelera!','Usa el turbo',()=>me.fire],['¡Por arriba! No, la otra arriba','Ve a la parte de arriba',()=>me.y<150],['¡Por abajo! Confía en mí','Ve a la parte de abajo',()=>me.y>330],['¡Defiende nuestra portería!','Vuelve a tu lado rosa',()=>me.x<170],['¡Un derrape, que me hace ilusión!','Haz un impulso',()=>me.dash>0]];
  const reset=()=>{me=Object.assign(me||mk(190,0,shade(TOP[S.lookEl.top],1)),{x:190,y:240,vx:0,vy:0,a:0});if(!foes)foes=d===2?[mk(530,Math.PI,'#6e4a86'),mk(600,Math.PI,'#33303c')]:[mk(530,Math.PI,'#6e4a86')];foes.forEach((f,i)=>Object.assign(f,{x:530+i*70,y:foes.length>1?170+i*140:240,vx:0,vy:0,a:Math.PI}));ball={x:360,y:240,vx:0,vy:rnd(-70,70),r:0};live0=[.8,.4,0][d];cd=Math.max(cd,2.2);stuck=0};
  pads=[[140,95],[140,385],[580,95],[580,385],[360,85],[360,395]].map(([x,y])=>({x,y,t:0}));reset();
  function drive(k,x,y,boost,dash,dt,mx){const m=Math.hypot(x,y);k.cd-=dt;k.dash-=dt;k.fire=false;if(m>.15){const w=Math.atan2(y,x);let q=((w-k.a+Math.PI*3)%TAU)-Math.PI;k.a+=clamp(q,-7.5*dt,7.5*dt)}
    let v=mx;if(boost&&k.b>0&&m>.1){v=mx*1.55;k.b=Math.max(0,k.b-34*dt);k.fire=true}if(dash&&k.cd<=0){k.cd=.9;k.dash=.24;k.vx=Math.cos(k.a)*430;k.vy=Math.sin(k.a)*430;if(k===me)sfx.boost()}
    if(k.dash<=0){const e=Math.min(1,dt*(m>.1?5.5:3));k.vx+=(Math.cos(k.a)*v*Math.min(1,m)-k.vx)*e;k.vy+=(Math.sin(k.a)*v*Math.min(1,m)-k.vy)*e}
    k.x=clamp(k.x+k.vx*dt,FX[0]+20,FX[1]-20);k.y=clamp(k.y+k.vy*dt,FX[2]+18,FX[3]-18);
    for(const p of pads)if(p.t<=0&&dist(k.x,k.y,p.x,p.y)<26&&k.b<100){p.t=6;k.b=Math.min(100,k.b+40);if(k===me)sfx.pick()}
    const D=dist(k.x,k.y,ball.x,ball.y);if(D<33&&D){const nx=(ball.x-k.x)/D,ny=(ball.y-k.y)/D,rv=(k.vx-ball.vx)*nx+(k.vy-ball.vy)*ny;ball.x=k.x+nx*33;ball.y=k.y+ny*33;if(rv>0){const p=rv*(k.dash>0?1.55:1.35)*(k===me?1:[.75,.88,1][d])+20;ball.vx+=nx*p;ball.vy+=ny*p;if(rv>60){sfx.hit();burst(ball.x,ball.y,5,['#fff'],90)}}}}
  function ai(f,i,dt){const sp=[118,140,164][d]*(live0>0?.15:1);let gx,gy;const px=ball.x+ball.vx*.25,py=ball.y+ball.vy*.25;if(i===1&&ball.x<420){gx=560;gy=clamp(py,180,300)}else{const ga=Math.atan2(240-py,FX[0]-px),bx=px-Math.cos(ga)*42,by=py-Math.sin(ga)*42;if(f.x<px+8){gx=px+66;gy=py+(f.y<py?-46:46)}else if(dist(f.x,f.y,bx,by)>30&&f.x<bx+90&&Math.abs(f.y-by)>20){gx=bx+15;gy=by}else{gx=px-Math.cos(ga)*-10;gy=py}}
    f.b=d?Math.min(100,f.b+[0,2.5,6][d]*dt):0;const x=gx-f.x,y=gy-f.y,m=Math.hypot(x,y)||1;drive(f,x/m,y/m,d&&m>120,d&&f.x>px+12&&Math.abs(f.y-py)<22&&dist(f.x,f.y,px,py)<95&&Math.random()<dt*d,dt,sp)}
  return{a:'Impulso',b:'Turbo',init(){music('coche');say('Marca '+goal+' goles antes que Las Tentaciones FC. Yo voy de copiloto. Esto acabará bien.','feliz')},
  update(dt){hud([['Tú',sc[0]],['Tentaciones FC',sc[1]],['A',goal+' goles'],['Turbo',Math.round(me.b)+' %'],['Tiempo',left>0?Math.ceil(left)+' s':'gol de oro']]);
    if(over>0){over-=dt;ball.x+=ball.vx*dt*.2;if(over<=0){if(end()&&sc[0]>sc[1]){logro('golazo');if(!sc[1])logro('cero');if(ob>=4)logro('obediente');const p=Math.max(800,Math.round(4000+(sc[0]-sc[1])*900+ob*250-t*12+d*800));return result({key:'gol',vale:2,arc,pts:p,stars:sc[1]===0?3:sc[1]<goal-1?2:1,txt:`${sc[0]} a ${sc[1]}. Qué puntería. A ver si luego encuentras igual de rápido las llaves.`})}if(end())return fail('Las Tentaciones FC han ganado '+sc[1]+' a '+sc[0]+'. Yo no he dicho nada. Pero lo he pensado.',arc);reset()}return}
    if(cd>0){const o=Math.ceil(cd);cd-=dt;if(Math.ceil(cd)!==o&&o<=3)sfx.click();return}
    t+=dt;if(left>0&&(left-=dt)<=0){if(sc[0]!==sc[1]){over=.6;return}say('¡Empate! Gol de oro: quien marque, gana.','feliz');sfx.goal()}const a=axis();drive(me,a.x,a.y,down('B'),hit('A'),dt,190);live0-=dt;foes.forEach((f,i)=>ai(f,i,dt));pads.forEach(p=>p.t-=dt);me.b=Math.min(100,me.b+4*dt);
    for(const f of foes){const D=dist(me.x,me.y,f.x,f.y);if(D<34&&D){const nx=(f.x-me.x)/D,ny=(f.y-me.y)/D,o=(34-D)/2;f.x+=nx*o;f.y+=ny*o;me.x-=nx*o;me.y-=ny*o;if(me.dash>0){f.vx+=nx*260;f.vy+=ny*260;sfx.hit();shake=3}}}
    ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;const fr=Math.exp(-.55*dt);ball.vx*=fr;ball.vy*=fr;const v=Math.hypot(ball.vx,ball.vy);if(v>560){ball.vx*=560/v;ball.vy*=560/v}ball.r+=ball.vx*dt/15;
    const R=15;if(ball.y<FX[2]+R){ball.y=FX[2]+R;ball.vy=Math.abs(ball.vy)*.82}if(ball.y>FX[3]-R){ball.y=FX[3]-R;ball.vy=-Math.abs(ball.vy)*.82}
    const inG=ball.y>GY[0]+8&&ball.y<GY[1]-8;if(!inG){if(ball.x<FX[0]+R){ball.x=FX[0]+R;ball.vx=Math.abs(ball.vx)*.82}if(ball.x>FX[1]-R){ball.x=FX[1]-R;ball.vx=-Math.abs(ball.vx)*.82}}
    else if(ball.x<FX[0]-8||ball.x>FX[1]+8){const mine=ball.x>360;sc[mine?0:1]++;over=1.9;ord=null;shake=mine?10:5;burst(ball.x,ball.y,60,mine?['#ffd25e','#ff5b8d','#fff']:['#6e4a86','#b4bac8'],300,mine);if(mine){sfx.goal();say(['¡Gol! Así también se lo metes a la otra… Ah, espera, que aquí solo estoy yo.','Golazo, cariño. No te emociones: sigo siendo la MVP.','¡Goool! Eso ha sido gracias a mis indicaciones.'][(sc[0]-1)%3],'love')}else{sfx.bad();say(pick(['No pasa nada. Bueno, sí pasa.','¿Las has dejado marcar? ¿A ELLAS?','Yo dije izquierda. O quizá no lo dije.']),'mad')}return}
    // balón atascado en una esquina
    if(!ball.ax||dist(ball.x,ball.y,ball.ax,ball.ay)>85){ball.ax=ball.x;ball.ay=ball.y;stuck=0}else stuck+=dt;if(stuck>4){reset();say('Balón atascado. Saque neutral, y sin empujar.');return}
    // órdenes de la copiloto
    if(ord){ord.t-=dt;if(ord.o[2]()){ob++;me.b=100;love(1);sfx.great();floatT(me.x,me.y-34,'¡Turbo lleno!','#ffd25e');say('¡Me has hecho caso! Voy a enmarcar este momento.','love');ord=null;oT=9}else if(ord.t<=0){say(pick(['Vale, conduce tú. Como siempre.','Yo te lo he dicho.']),'mad');ord=null;oT=9}}
    else{oT-=dt;if(oT<=0){let o;do o=pick(ORD);while(o[2]());ord={o,t:5};say(o[0]+' ('+o[1].toLowerCase()+').');sfx.click()}}},
  draw(c){field(c);pads.forEach(p=>{oval(c,p.x,p.y,15,15,p.t>0?'#3d7f4d':'#ffd25e');if(p.t<=0){c.fillStyle='#d92f6d';heart(c,p.x,p.y,7)}});
    oval(c,ball.x+2,ball.y+7,15,10,'#0003');c.lineWidth=2;c.strokeStyle=INK;oval(c,ball.x,ball.y,15,15,'#fff',1);c.save();c.beginPath();c.arc(ball.x,ball.y,14,0,TAU);c.clip();c.translate(ball.x,ball.y);c.rotate(ball.r);star5(c,0,0,7,INK);for(let i=0;i<5;i++)oval(c,Math.cos(i*TAU/5+.6)*13,Math.sin(i*TAU/5+.6)*13,4,4,INK);c.restore();
    foes.forEach(f=>car(c,f.x,f.y,f.a,f.col,f.fire||f.dash>0));car(c,me.x,me.y,me.a,me.col,me.fire||me.dash>0);c.fillStyle='#fff';c.beginPath();c.moveTo(me.x,me.y-24);c.lineTo(me.x-7,me.y-34);c.lineTo(me.x+7,me.y-34);c.fill();
    rr(c,232,10,256,38,12,INK);text(c,sc[0]+' - '+sc[1],360,30,26,'#fff','center');text(c,'TÚ',250,30,15,'#ff9dbc');text(c,'ELLAS',470,30,15,'#ffd25e','right');
    if(ord){rr(c,190,398,340,38,12,'#d92f6d');text(c,ord.o[1],360,415,18,'#fff','center');c.fillStyle='#ffd25e';c.fillRect(200,429,320*ord.t/5,4)}
    if(cd>0&&!over)text(c,cd<.4?'¡YA!':Math.ceil(cd),360,230,80,'#ffd25e','center',true);if(over>0)text(c,left<=0&&sc[0]!==sc[1]?'¡Final!':ball.x>360?'¡GOOOL!':'Gol de ellas',360,230,70,ball.x>360?'#ffd25e':'#fff','center',true);drawFx(c)}}}
/* ============ 3 · LA NOVIA CELOSA ============ */
const LAB=[
'########################',
'#......#........#......#',
'#.####.#.#k####.#.##.#.#',
'#.#L.....#....#....#.#.#',
'#.#.##.###.##.####.#...#',
'#.k.#..#....#.....L#.#.#',
'#.#.#.##.##.#.#.#.##.#.#',
'#.......L##...#........X',
'#.##.##.....#.#.##.##..#',
'#.#L..#.###.#...#k..#.##',
'#.#.#.#.#k..####.##.#..#',
'#...#...#.#......#L....#',
'#.#.###.#.##.###.##.##.#',
'#......k....L..#.......#',
'########################'];
const TL=30,solid=(x,y)=>{const k=LAB[y/TL|0]?.[x/TL|0];return!k||k==='#'};
function path(fx,fy,tx,ty){const q=[[tx,ty]],from={[tx+','+ty]:null};for(let i=0;i<q.length;i++){const[x,y]=q[i];if(x===fx&&y===fy)return from[x+','+y];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[x+a,y+b],k=n+'';if(!(k in from)&&LAB[n[1]]?.[n[0]]&&LAB[n[1]][n[0]]!=='#'){from[k]=[x,y];q.push(n)}}}return null}
const sees=(ax,ay,bx,by)=>{const D=dist(ax,ay,bx,by),n=Math.ceil(D/7);for(let i=1;i<n;i++)if(solid(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false;return true};
const fog=document.createElement('canvas');fog.width=W;fog.height=H;
const wallC=document.createElement('canvas');wallC.width=W*2;wallC.height=H*2;{const c=wallC.getContext('2d');c.scale(2,2);LAB.forEach((r,j)=>[...r].forEach((k,i)=>{const x=i*TL,y=j*TL;if(k==='#'){c.fillStyle='#5b3b78';c.fillRect(x,y,TL,TL);c.fillStyle='#7a55a0';c.fillRect(x,y,TL,LAB[j+1]?.[i]!=='#'?16:30);if(LAB[j+1]&&LAB[j+1][i]!=='#'){c.fillStyle='#46295f';c.fillRect(x,y+16,TL,14);c.fillStyle='#ffffff18';c.fillRect(x+14,y+16,2,14)}}else{c.fillStyle=(i+j)%2?'#4a5f86':'#435679';c.fillRect(x,y,TL,TL);if((i*7+j*5)%11===0){c.fillStyle='#38496a';c.fillRect(x+6,y+12,9,3)}}}))}
function L3(arc){const d=S.diff,find=k=>LAB.flatMap((r,j)=>[...r].map((q,i)=>q===k?{x:i*TL+15,y:j*TL+15}:0)).filter(Boolean),keys=find('k').map(o=>({...o,p:0,got:false})),lock=find('L'),ex=find('X')[0];
  const p={x:45,y:45,face:1,walk:0,st:100,tired:false},h={x:525,y:405,m:'busca',goal:null,seen:0,walk:1,f:1,w:0,stun:0};let n=0,lives=3,hid=null,work=null,sk=null,sT=0,t=0,great=0,caught=0,safe=5,beat=0,taunt=8;
  const cell=o=>[o.x/TL|0,o.y/TL|0];const rndCell=()=>{let c;do c=[1+Math.random()*22|0,1+Math.random()*13|0];while(LAB[c[1]][c[0]]==='#');return c};
  function noise(){h.m='oye';h.goal=cell(p);say('¿Qué ha sido ese ruido, cariño?','mad')}
  function goTo(c,v,dt){const[a,b]=cell(h);let tx,ty;if(a===c[0]&&b===c[1]){tx=c[0]*TL+15;ty=c[1]*TL+15;if(dist(h.x,h.y,tx,ty)<4)return true}else{const nx=path(a,b,c[0],c[1]);if(!nx)return true;tx=nx[0]*TL+15;ty=nx[1]*TL+15;if(nx[0]!==a&&Math.abs(h.y-ty)>2)tx=h.x;else if(nx[1]!==b&&Math.abs(h.x-tx)>2)ty=h.y}const D=dist(h.x,h.y,tx,ty)||1,s=Math.min(D,v*dt);h.x+=(tx-h.x)/D*s;h.y+=(ty-h.y)/D*s;if(Math.abs(tx-h.x)>1)h.f=Math.sign(tx-h.x);return false}
  function cap(){caught++;lives--;sfx.bad();shake=12;hid=null;work=sk=null;if(lives<=0)return fail('Te he pillado tres veces. Y pensar que solo quería preguntarte quién era esa chica del pasillo…',arc);p.x=p.y=45;h.x=525;h.y=405;h.m='busca';h.goal=null;safe=4;say(`Te he pillado. Te quedan ${lives} ${lives===1?'intento':'intentos'}. Conservas las llaves, que soy buena.`,'love')}
  const startSk=()=>{sk={a:-1.57,z:rnd(.4,4.2),w:[.85,.7,.55][d],v:[4.6,5.4,6.4][d]};sT=1};
  return{a:'Correr / golpe',b:'Llave / armario',init(){music('miedo');say('Abre cinco cofres y llega a la salida. Yo solo quiero hablar… Te doy cinco segundos.','mad')},
  update(dt){t+=dt;safe-=dt;hud([['Llaves',n+'/5'],['Intentos',lives],['Aguante',Math.round(p.st)+' %'],...(n===5?[['Salida','abierta, a la derecha']]:[])]);
    const a=axis(),mv=Math.hypot(a.x,a.y)>.15;
    // prueba de precisión
    if(sk){sk.a+=sk.v*dt;const rel=sk.a+1.57;if(hit('A')){const k=rel-sk.z;if(k>=0&&k<=sk.w*.32){great++;work.p+=.18;sfx.great();floatT(p.x,p.y-40,'¡Perfecto!','#ffd25e');if(great>=4)logro('perfecto')}else if(k>=0&&k<=sk.w){work.p+=.04;sfx.pick();floatT(p.x,p.y-40,'Bien')}else{work.p=Math.max(0,work.p-.2);sfx.bad();shake=8;floatT(p.x,p.y-40,'¡Ruido!','#ff7b7b');noise()}sk=null}else if(rel>sk.z+sk.w){work.p=Math.max(0,work.p-.2);sfx.bad();shake=8;floatT(p.x,p.y-40,'¡Ruido!','#ff7b7b');noise();sk=null}}
    if(work){if(mv){work=null;sk=null}else{work.p+=dt/[4.2,5,5.6][d];sT-=dt;if(!sk&&sT<=0&&work.p<.85){if(Math.random()<dt*[.9,1.3,1.8][d])startSk()}if(work.p>=1){work.got=true;n++;work=sk=null;sfx.win();burst(p.x,p.y-20,16,['#ffd25e','#fff'],130);say(n===5?'¡La salida está abierta! ¿No irás a dejarme aquí?':'Llave conseguida. No te emociones: sigo buscándote.',n===5?'triste':'mad')}}}
    if(hit('B')&&!sk){if(hid){hid=null;sfx.click()}else{const L=lock.find(l=>dist(l.x,l.y,p.x,p.y)<30),k=keys.find(k=>!k.got&&dist(k.x,k.y,p.x,p.y)<30);if(k){work=k;sT=.7;sfx.click()}else if(L){hid=L;p.x=L.x;p.y=L.y;sfx.click();if(h.m==='caza'&&h.seen<.35&&dist(h.x,h.y,p.x,p.y)<110)hid.vio=true;else{hid.vio=false;say('Se oyen pasos muy cerca…')}}else say('Aquí no hay nada. Busca un cofre o un armario.')}}
    if(!hid&&!work){const sp=down('A')&&mv&&!p.tired;if(sp){p.st-=30*dt;if(p.st<=0)p.tired=true}else{p.st=Math.min(100,p.st+15*dt);if(p.st>30)p.tired=false}const v=sp?158:104,R=8;p.walk=mv?(sp?1.3:.8):0;if(Math.abs(a.x)>.1)p.face=Math.sign(a.x);
      const free=(x,y)=>!solid(x-R,y-R)&&!solid(x+R,y-R)&&!solid(x-R,y+R)&&!solid(x+R,y+R);const mx=a.x*v*dt,my=a.y*v*dt;if(free(p.x+mx,p.y))p.x+=mx;else if(Math.abs(a.x)>.4&&Math.abs(a.y)<.5){const cy=(p.y/TL|0)*TL+15;if(!solid(p.x+Math.sign(a.x)*20,cy))p.y+=clamp(cy-p.y,-v*dt,v*dt)}if(free(p.x,p.y+my))p.y+=my;else if(Math.abs(a.y)>.4&&Math.abs(a.x)<.5){const cx=(p.x/TL|0)*TL+15;if(!solid(cx,p.y+Math.sign(a.y)*20))p.x+=clamp(cx-p.x,-v*dt,v*dt)}}else p.walk=0;
    // ella
    const D=dist(p.x,p.y,h.x,h.y),vis=!hid&&safe<=0&&D<[150,180,215][d]&&sees(h.x,h.y,p.x,p.y);
    if(vis){if(h.m!=='caza'){say(pick(['Cariño… te he visto.','Corre si quieres. Ya sabes que me pongo celosa cuando huyes.','No corras, cariño. Siempre te encuentro.']),'mad');sfx.bad()}h.m='caza';h.seen=0;h.goal=cell(p)}else h.seen+=dt;
    if(safe<=0){if(h.m==='caza'){if(!hid&&h.seen<1.1)h.goal=cell(p);const cl=vis&&D<34;if(cl){const s=Math.min(D,100*dt);h.x+=(p.x-h.x)/D*s;h.y+=(p.y-h.y)/D*s}else if(goTo(h.goal,[96,110,124][d],dt)){if(hid&&hid.vio)return cap();if(h.seen>.6){h.m='mira';h.w=2.6}}}
      else if(h.m==='oye'){if(goTo(h.goal,[90,104,118][d],dt)){h.m='mira';h.w=2.2}}
      else if(h.m==='mira'){h.w-=dt;h.f=Math.sin(h.w*5)>0?1:-1;if(h.w<=0){h.m='busca';h.goal=null}}
      else{if(!h.goal){h.goal=rndCell();if(Math.random()<[.3,.45,.6][d]){const g=cell(p);let c,i=0;do c=rndCell();while(++i<30&&Math.hypot(c[0]-g[0],c[1]-g[1])>7);h.goal=c}}if(goTo(h.goal,[60,68,78][d],dt)){h.goal=null;if(Math.random()<.4){h.m='mira';h.w=1.3}}}
      if(!hid&&D<19)return cap()}
    beat-=dt;if(D<190&&beat<=0&&safe<=0){sfx.heart();beat=clamp(D/170,.38,1.1)}
    taunt-=dt;if(taunt<=0){taunt=14;if(h.m==='busca')say(pick(['No hay escondite que me guste más que tenerte a solas.','Solo quiero hablar.','¿Quién era la chica del pasillo?']),'mad')}
    if(n===5&&dist(p.x,p.y,ex.x,ex.y)<24){logro('llaves');if(!caught)logro('fantasma');const s=Math.max(700,Math.round(6500-caught*1300-t*13+great*150+d*900));result({key:'llaves',vale:3,arc,pts:s,stars:3-caught,txt:'Has escapado. Aunque te persiga por todo el mapa, siempre quiero que vuelvas conmigo.'})}},
  draw(c){c.drawImage(wallC,0,0,W,H);c.lineWidth=2;c.strokeStyle=INK;
    const op=n===5;rr(c,ex.x-13,ex.y-15,30,30,4,op?'#7fdc8c':'#8a3550',1);c.fillStyle='#fff';if(op){c.beginPath();c.moveTo(ex.x-6,ex.y-8);c.lineTo(ex.x+9,ex.y);c.lineTo(ex.x-6,ex.y+8);c.fill()}else{rr(c,ex.x-5,ex.y-2,12,10,2,'#ffd25e');c.beginPath();c.arc(ex.x+1,ex.y-2,4,Math.PI,TAU);c.stroke()}
    lock.forEach(l=>{rr(c,l.x-11,l.y-17,22,30,3,'#9a6240',1);c.fillStyle='#7c4a2e';c.fillRect(l.x-1,l.y-15,2,26);for(let i=0;i<3;i++){c.fillRect(l.x-8,l.y-11+i*4,5,2);c.fillRect(l.x+3,l.y-11+i*4,5,2)}if(hid===l){oval(c,l.x-4,l.y-3,2,2.6,'#fff');oval(c,l.x+5,l.y-3,2,2.6,'#fff')}});
    keys.forEach(k=>{rr(c,k.x-11,k.y-5,22,14,3,k.got?'#6b5a50':'#c9793a',1);rr(c,k.x-11,k.y-(k.got?16:11),22,8,3,k.got?'#85705f':'#e89a4e',1);if(!k.got){oval(c,k.x,k.y-2,3,3,'#ffd25e',1)}});
    const cp={y:p.y,d(){if(!hid)chibi(c,p.x,p.y+9,.58,elLook(),{walk:p.walk,face:p.face,mood:h.m==='caza'?'triste':'ok'})}},ch={y:h.y,d(){chibi(c,h.x,h.y+9,.64,ellaLook(),{walk:1,face:h.f,mood:'mad'})}};[cp,ch].sort((a,b)=>a.y-b.y).forEach(o=>o.d());
    // niebla
    const f=fog.getContext('2d');f.globalCompositeOperation='source-over';f.clearRect(0,0,W,H);f.fillStyle='rgba(17,10,34,.93)';f.fillRect(0,0,W,H);f.globalCompositeOperation='destination-out';const hole=(x,y,r,q=1)=>{const s=f.createRadialGradient(x,y,r*.25,x,y,r);s.addColorStop(0,`rgba(0,0,0,${q})`);s.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=s;f.fillRect(x-r,y-r,r*2,r*2)};hole(p.x,p.y,hid?95:172+Math.sin(T*7)*3);keys.forEach(k=>!k.got&&hole(k.x,k.y,34,.6));hole(h.x,h.y,44,.45);if(op)hole(ex.x,ex.y,60);c.drawImage(fog,0,0);
    const D=dist(p.x,p.y,h.x,h.y);if(D<190){c.globalAlpha=(1-D/190)*.4*(.7+.3*Math.sin(T*8));const s=c.createRadialGradient(360,225,200,360,225,430);s.addColorStop(0,'rgba(217,47,109,0)');s.addColorStop(1,'#d92f6d');c.fillStyle=s;c.fillRect(0,0,W,H);c.globalAlpha=1}
    if(h.m==='caza')text(c,'!',h.x,h.y-46,26,'#ff5b5b','center',true);else if(h.m!=='busca')text(c,'?',h.x,h.y-46,22,'#ffd25e','center',true);
    if(safe>0&&t<6)text(c,'Ventaja: '+Math.ceil(safe),360,28,20,'#ffd25e','center',true);
    if(!work&&!hid){const k=keys.find(k=>!k.got&&dist(k.x,k.y,p.x,p.y)<30),l=lock.find(l=>dist(l.x,l.y,p.x,p.y)<30);if(k||l)near(c,p.x,Math.max(16,p.y-52),k?'Acción: abrir':'Acción: esconderse')}
    if(work){rr(c,p.x-32,p.y-52,64,10,5,INK);rr(c,p.x-30,p.y-50,60*clamp(work.p,0.04,1),6,3,'#ffd25e')}
    if(sk){const x=p.x<360?560:160,y=225;oval(c,x,y,76,76,'#1b1030e6');c.lineWidth=5;c.strokeStyle='#ffffff50';oval(c,x,y,58,58,0,1);c.lineWidth=13;c.strokeStyle='#fff';c.beginPath();c.arc(x,y,58,sk.z-1.57,sk.z-1.57+sk.w);c.stroke();c.strokeStyle='#ffd25e';c.beginPath();c.arc(x,y,58,sk.z-1.57,sk.z-1.57+sk.w*.32);c.stroke();c.strokeStyle='#ff4f87';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(sk.a)*64,y+Math.sin(sk.a)*64);c.stroke();text(c,document.body.classList.contains('touch')?'¡Golpe!':'¡Espacio!',x,y+96,18,'#fff','center',true)}
    drawFx(c)}}}
/* ============ 4 · PRETENDIENTAS ============ */
const RV=[['¿Jugamos una?','Venga, una partida conmigo y luego ya defiendes lo que quieras.',1,44],['La de las 3 AM','Holaaa, ¿sigues despierto?',1,50],['La fan número uno','Qué bien conduces… digo, qué bien juegas.',1,82],['«Solo necesito ayuda»','¿Me ayudas un segundo? Es que no sé llegar al otro lado.',4,30]];
function L4(arc){const d=S.diff,p={x:300,y:380,face:1,walk:0,stun:0,cd:0,sh:0},HX=360,HY=395,max=[6,5,4][d]+(S.vales[3]?1:0),need=[10,14,18].map(n=>n+d*3);let life=max,wave=0,kills=0,spawned=0,en=[],bu=[],msg=[],kiss=0,sT=1.5,door=[{t:0,c:0},{t:0,c:0}],up={n:1,r:.24,pw:1,k:12},boss=null,t=0,lost=0,pts=0,combo=0,cT=0,q=0,dead=0;
  const UP=[['Triple disparo','Tres corazones por disparo',()=>up.n=3],['Dedo rápido','Disparas mucho más deprisa',()=>up.r=.14],['Amor del bueno','Cada corazón hace el doble de daño',()=>up.pw=2],['Besos a pares','El beso real se carga con la mitad',()=>up.k=6],['Tirita de corazones','Recuperas 2 vidas',()=>life=Math.min(max+1,life+2)]];let pool=[...UP];
  function hurt(){life--;lost++;combo=0;shake=9;sfx.bad();burst(HX,HY-10,14,['#ff5b8d','#fff'],160,true);if(q<=0){say('¡Ha llegado al corazón! Tu novia tiene muy buena memoria.','mad');q=2.5}if(life<=0){fail('El corazón ha caído. La novia reina te da otra oportunidad. Una.',arc);return true}}
  function kill(e){e.dead=1;kills++;combo++;cT=2;pts+=50*Math.min(combo,10);kiss=Math.min(up.k,kiss+1);sfx.pop();burst(e.x,e.y-20,12,['#ff5b8d','#ffd25e','#fff'],150,true);if(combo>2)floatT(e.x,e.y-50,'x'+Math.min(combo,10),'#ffd25e')}
  function spawn(type,x,y){const r=RV[type];en.push({type,x,y,hp:r[2],mx:r[2],v:r[3]*(1+d*.16+wave*.06),s:rnd(0,9)})}
  function mw(){return boss?5:Math.min(4,1+wave+d)}
  function next(){en=[];wave++;kills=spawned=0;sT=1.5;sfx.win();const o=pool.sort(()=>Math.random()-.5).slice(0,3);modal(`<h2>Ronda ${wave} superada</h2><p>Elige una mejora. Consejo de pareja: elige bien.</p>`,o.map(u=>[`<b>${u[0]}</b><br>${u[1]}`,()=>{u[2]();pool=pool.filter(z=>z!==u);if(wave===3){boss={x:360,y:-90,hp:[70,95,120][d],mx:[70,95,120][d],a:2,b:5,t:0};music('jefa');say('¡Es ella! La Amiga de Toda la Vida.','mad')}else say('Que vengan. Aquí no pasa nadie.','mad')}]),1)}
  return{a:'Disparar',b:'Puerta / beso',init(){music('jefa');say('Dispara corazones y no dejes que toquen el nuestro. Cierra las puertas laterales con acción.','mad')},
  update(dt){t+=dt;q-=dt;if((cT-=dt)<=0)combo=0;hud([['Corazón',life+'/'+max],boss?['Jefa',Math.max(0,Math.ceil(boss.hp/boss.mx*100))+' %']:['Ronda '+(wave+1),kills+'/'+need[wave]],['Beso real',kiss>=up.k?'¡listo!':kiss+'/'+up.k],['Puntos',pts]]);
    if(dead>0){dead-=dt;if(Math.random()<.4)burst(boss.x+rnd(-60,60),boss.y+rnd(-60,60),8,['#ff5b8d','#ffd25e','#fff'],200,true);if(dead<=0){if(!lost)logro('intacto');const s=pts+life*400+3000+d*1000;result({key:'jefa',vale:4,arc,pts:s,stars:lost===0?3:lost<4?2:1,txt:'Pretendientas repelidas: las suficientes. El comité de novias ha tomado nota.'})}return}
    if(p.stun>0){p.stun-=dt;p.walk=0}else move(p,dt,235);p.x=clamp(p.x,30,690);p.y=clamp(p.y,235,430);p.cd-=dt;
    if((down('A')||hit('A'))&&p.cd<=0&&p.stun<=0){p.cd=up.r;sfx.shot();for(let i=0;i<up.n;i++){const a=(i-(up.n-1)/2)*.2;bu.push({x:p.x,y:p.y-42,vx:Math.sin(a)*430,vy:-Math.cos(a)*430,l:1.3})}}
    const sd=p.x<120?0:p.x>600?1:-1;if(hit('B')&&p.stun<=0){if(sd>=0){const D=door[sd];if(D.t<=0&&D.c<=0){D.t=9;D.c=15;sfx.hit();shake=3;say('Entrada bloqueada. Que pruebe por otra puerta.','feliz')}else if(D.t<=0)floatT(p.x,p.y-70,'Atascada: '+Math.ceil(D.c)+' s')}else if(kiss>=up.k){kiss=0;sfx.goal();shake=12;burst(p.x,p.y-40,70,['#ff5b8d','#ff9dbc','#fff'],420,true);en.forEach(kill);kiss=0;msg=[];if(boss)boss.hp-=12;say('¡Beso real! Marca registrada.','love')}else floatT(p.x,p.y-70,'Beso: '+kiss+'/'+up.k)}
    door.forEach(D=>{D.t-=dt;D.c-=dt});
    // oleadas
    sT-=dt;if(!boss){if(spawned<need[wave]&&sT<=0){sT=[1.55,1.2,.92][d]-wave*.14;spawned++;const ty=Math.random()*mw()|0,o=[0,1].filter(i=>door[i].t<=0),w=Math.random();if(w<.42&&o.length){const s=pick(o);spawn(ty,s?705:15,175)}else spawn(ty,rnd(110,610),-10)}if(kills+0>=need[wave]||(spawned>=need[wave]&&!en.length))return next()}
    else{const B=boss,rage=B.hp<B.mx/2;B.t+=dt;B.y=Math.min(118,B.y+70*dt);B.x=360+Math.sin(B.t*(rage?1.1:.75))*215;B.a-=dt;B.b-=dt;if(B.y>100){if(B.a<=0){B.a=(rage?1.25:1.9)-d*.18;const n=rage?5:3,to=Math.atan2(p.y-20-B.y,p.x-B.x);for(let i=0;i<n;i++){const a=to+(i-(n-1)/2)*.32;msg.push({x:B.x,y:B.y+10,vx:Math.cos(a)*(125+d*22),vy:Math.sin(a)*(125+d*22),w:pick(['Holaaa','¿Estás?','Jajaja','¿Y ella?','Te echo de -'])})}sfx.click()}if(B.b<=0){B.b=rage?3.6:4.8;spawn(pick([0,1,2]),rnd(120,600),-10);if(door[0].t<=0)spawn(1,15,175)}}
      if(B.hp<=0){dead=2.6;en=[];msg=[];sfx.goal();say('¡La hemos vencido! Bueno, tú. Pero yo te miraba.','love');return}}
    for(const e of en){const a=Math.atan2(HY-e.y,HX-e.x);let w=e.type===1?Math.sin(t*5+e.s)*75:0;e.x+=(Math.cos(a)*e.v+w)*dt;e.y+=Math.sin(a)*e.v*dt;e.f=Math.cos(a)<0?-1:1;if(e.y>230&&q<=0){say('«'+RV[e.type][1]+'»','mad');q=4.5}if(dist(e.x,e.y,HX,HY)<30){e.dead=1;if(!boss)kills++;if(hurt())return}}
    for(const m of msg){m.x+=m.vx*dt;m.y+=m.vy*dt;if(dist(m.x,m.y,p.x,p.y-20)<25&&p.stun<=0){m.dead=1;p.stun=.7;combo=0;sfx.bad();floatT(p.x,p.y-70,'¡Distraído!')}else if(dist(m.x,m.y,HX,HY-6)<27){m.dead=1;if(hurt())return}if(m.y>470||m.x<-40||m.x>760)m.dead=1}
    for(const b of bu){let T0=null,bd=150;for(const e of en){const D=dist(b.x,b.y,e.x,e.y-20);if(D<bd&&e.y-20<b.y+10){bd=D;T0=e}}if(T0){const w=Math.atan2(T0.y-20-b.y,T0.x-b.x),a=Math.atan2(b.vy,b.vx);let k=((w-a+Math.PI*3)%TAU)-Math.PI;const na=a+clamp(k,-3.6*dt,3.6*dt);b.vx=Math.cos(na)*430;b.vy=Math.sin(na)*430}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.y<-20||b.l<0)b.dead=1;for(const e of en)if(!b.dead&&!e.dead&&dist(b.x,b.y,e.x,e.y-22)<23){b.dead=1;e.hp-=up.pw;e.fl=.1;if(e.hp<=0)kill(e);else sfx.hit()}for(const m of msg)if(!b.dead&&!m.dead&&dist(b.x,b.y,m.x,m.y)<22){b.dead=m.dead=1;pts+=20;kiss=Math.min(up.k,kiss+.25);burst(m.x,m.y,5,['#fff'],90)}if(boss&&!b.dead&&dist(b.x,b.y,boss.x,boss.y-10)<62){b.dead=1;boss.hp-=up.pw;boss.fl=.08;pts+=10;kiss=Math.min(up.k,kiss+.18);burst(b.x,b.y,3,['#ff5b8d'],90,true)}}
    kiss=Math.round(kiss*100)/100;en=en.filter(e=>!e.dead);bu=bu.filter(b=>!b.dead);msg=msg.filter(m=>!m.dead)},
  draw(c){c.fillStyle='#f4b7c4';c.fillRect(-9,-9,W+18,H+18);c.fillStyle='#eea5b6';for(let j=0;j<8;j++)for(let i=0;i<12;i++)if((i+j)%2)c.fillRect(i*60,j*60,60,60);c.fillStyle='#7c4a7e';c.fillRect(-9,-9,W+18,37);c.fillStyle='#96609a';for(let i=0;i<12;i++)rr(c,i*62+8,-10,46,28,6,'#96609a');rr(c,250,-20,220,H+40,0,'#e4718f');c.fillStyle='#ffd25e';c.fillRect(250,-9,5,H+18);c.fillRect(465,-9,5,H+18);
    [0,1].forEach(i=>{const x=i?694:-6,s=door[i].t>0;c.lineWidth=3;c.strokeStyle=INK;rr(c,x,100,32,104,6,s?'#d92f6d':'#33203f',1);if(s){c.fillStyle='#fff';heart(c,x+16,152,9);rr(c,x+3,190,26*door[i].t/9,6,3,'#ffd25e')}});
    c.lineWidth=3;c.strokeStyle=INK;oval(c,HX,HY+24,46,13,'#7c4a7e',1);const b=1+Math.sin(T*(life<3?11:5))*.06;c.fillStyle='#d92f6d';heart(c,HX,HY-6,30*b);c.fillStyle='#ff7ba5';heart(c,HX-2,HY-9,22*b);oval(c,HX-13,HY-18,6,4,'#ffffffb0');
    if(boss){const B=boss;B.fl-=.016;c.save();if(B.fl>0)c.globalAlpha=.65;chibi(c,B.x,B.y+72,2.3,AMIGA,{mood:dead>0?'triste':B.hp<B.mx/2?'mad':'feliz',face:Math.sign(Math.cos(B.t))*.6,arms:'up'});c.restore();rr(c,180,36,360,20,10,INK);rr(c,183,39,354*Math.max(.03,B.hp/B.mx),14,7,B.hp<B.mx/2?'#ff5b5b':'#ff7ba5');text(c,'La Amiga de Toda la Vida',360,47,14,'#fff','center',true)}
    const it=en.map(e=>({y:e.y,d(){c.save();if((e.fl-=.016)>0)c.globalAlpha=.6;chibi(c,e.x,e.y,e.type===3?.95:.76,RIV[e.type],{walk:1,face:e.f,mood:'feliz'});c.restore();if(e.mx>1){rr(c,e.x-18,e.y-76,36,7,3,INK);rr(c,e.x-17,e.y-75,34*e.hp/e.mx,5,2,'#7fdc8c')}}}));it.push({y:p.y,d(){chibi(c,p.x,p.y,.95,elLook(),{walk:p.walk,face:p.face,mood:p.stun>0?'triste':'mad'});if(p.stun>0)for(let i=0;i<3;i++)star5(c,p.x+Math.cos(T*6+i*2.1)*20,p.y-72+Math.sin(T*6+i*2.1)*5,6,'#ffd25e')}});it.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
    for(const m of msg){const w=m.w.length*7.4+16;c.lineWidth=2;c.strokeStyle=INK;rr(c,m.x-w/2,m.y-12,w,24,11,'#fff',1);text(c,m.w,m.x,m.y+1,13,INK,'center')}
    for(const b of bu){c.fillStyle='#fff';heart(c,b.x,b.y,11);c.fillStyle='#d92f6d';heart(c,b.x,b.y,8)}
    const sd=p.x<120?0:p.x>600?1:-1;if(sd>=0&&door[sd].t<=0&&door[sd].c<=0)near(c,clamp(p.x,75,645),p.y-84,'Acción: cerrar');else if(kiss>=up.k)near(c,p.x,p.y-84,'¡Beso listo!');drawFx(c)}}}
/* ============ FINAL ============ */
function ending(){S.done=true;S.step=11;save();touchBig();logro('final');side();games();music('dulce');let ft=0;const cr=[['Jugador','él, contra todo pronóstico'],['Copiloto profesional','yo, aunque no siempre supiera indicar la derecha'],['Asesina terrorífica','yo también'],['Pretendientas repelidas','las suficientes'],['Arquitectura de la casita','cuestionable, pero hecha con amor'],['Paciencia del jugador','puesta a prueba repetidamente']];
  setScene({update(dt){if((ft-=dt)<=0){ft=calm?2:.7;burst(rnd(80,640),rnd(50,170),36,pick([['#ff7ba5','#fff'],['#ffd25e','#ff9549'],['#7fdc8c','#fff']]),170,true)}},draw(c){land(c,true);house(c,235,132,30,S.house||PLAN);const b=Math.abs(Math.sin(T*3))*6;chibi(c,545,322,2.1,elLook(),{mood:'love',face:1,z:b});chibi(c,616,322,2.1,ellaLook(),{mood:'love',face:-1,z:6-b});c.fillStyle='#ff5b8d';heart(c,580,172+Math.sin(T*2)*6,20);drawFx(c)}});
  hud([['Lovómetro',S.love+' %']]);say(S.love>75?'Sabía que llegarías. Bueno, lo sospechaba.':'Has llegado. Tenemos que hablar de algunas respuestas, pero has llegado.','love');const b=$('#panel');b.hidden=false;b.className='';let i=0;
  const pg=[()=>['','La reina del último nivel presenta los créditos.'],...cr.map(([a,z])=>()=>[a,z[0].toUpperCase()+z.slice(1)+'.']),()=>[S.ella,`Has llegado al final, ${S.el}. Has construido nuestra casita, sobrevivido a mis indicaciones y escapado de mí cuando me puse terrorífica.`],()=>[S.ella,REGALO.mensajeFinal],()=>[S.ella,'Ahora ven con tu reina… que todavía queda por descubrir cuál es tu regalo.']];
  const st=()=>{const[w,t]=pg[i]();b.innerHTML=`<div class="talk">${w?`<b class="who">${esc(w)}</b>`:''}<p>${esc(t)}</p><button class="btn go">${i===pg.length-1?'Ir con mi reina':'Seguir'}</button></div>`;const k=b.querySelector('.go');k.onclick=()=>{sfx.click();if(++i<pg.length)st();else{i--;sfx.win();modal('<h2>Partida completada</h2><p>Jugador reclamado por su novia.</p><p><b>Ahora levanta la vista de la pantalla.</b></p>',[['Voy, mi reina',title],['Ver mis regalos',()=>{title();show('regalos')},'alt']])}};k.focus({preventScroll:true})};st()}
/* ============ ARRANQUE ============ */
muteL();show('jugar');title();requestAnimationFrame(frame);
