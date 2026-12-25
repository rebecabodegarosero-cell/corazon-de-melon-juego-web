/* ============ INTERFAZ ============ */
function say(t,mood='ok'){$('#sayt').textContent=t;face('#sayc',ellaLook(),mood,1.75)}
const hud=a=>{const h=a.map(([k,v])=>`<span>${k} <b>${v}</b></span>`).join('');if(hud.o!==h)$('#hudt').innerHTML=hud.o=h};
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,3600)}
function love(n){S.love=clamp(S.love+n,0,100);if(S.love>=100)logro('cien');save();side()}
function modal(html,acts=[],opts){const m=$('#modal');letGo();guard=performance.now()+450;m.innerHTML='<div>'+html+`<div class="${opts?'opts':'acts'}">`+acts.map((a,i)=>`<button class="${opts?'':'btn '+(a[2]||'')}" data-i="${i}">${a[0]}</button>`).join('')+'</div></div>';m.hidden=false;m.querySelectorAll('[data-i]').forEach(b=>b.onclick=e=>{if(e.detail&&performance.now()<guard)return;sfx.click();closeModal();acts[b.dataset.i][1]?.()});m.querySelector('[data-i]')?.focus()}
function closeModal(){const m=$('#modal');m.hidden=true;m.innerHTML='';letGo();if(live())document.activeElement?.blur()}
$('#modal').addEventListener('keydown',e=>{e.stopPropagation();audio();const b=[...$('#modal').querySelectorAll('button')],i=b.indexOf(document.activeElement);if(/Tab|Arrow/.test(e.key)&&b.length){e.preventDefault();b[(i+(e.shiftKey||/Up|Left/.test(e.key)?b.length-1:1))%b.length].focus()}});
function pause(){if(!live())return;paused=true;modal('<h2>Pausa</h2><p>Puedes pausar el juego. La relación sigue en curso.</p>',[['Seguir jugando',()=>{paused=false}],['Reiniciar nivel',()=>scene.retry(),'alt'],['Salir al menú',title,'alt']])}
function big(on){document.body.classList.toggle('big',on);try{if(on&&!document.fullscreenElement)document.documentElement.requestFullscreen?.()?.catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen()?.catch(()=>{})}catch{}}
$('#bbig').onclick=()=>big(!document.body.classList.contains('big'));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&!document.body.classList.contains('touch')){document.body.classList.remove('big')}});
$('#bpause').onclick=pause;
const muteL=()=>{$('#bmute').innerHTML='<svg viewBox="0 0 22 22" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M2 8h4l5-4v14l-5-4H2z" fill="#fff"/>'+(S.mute?'<path d="M15 8l5 6M20 8l-5 6"/>':'<path d="M14.5 8q2 3 0 6M17.5 5q4 6 0 12"/>')+'</svg>';$('#bmute').setAttribute('aria-pressed',!S.mute)};
$('#bmute').onclick=()=>{S.mute=!S.mute;vol();save();muteL()};
/* logros */
const LOGROS={fiel:['De momento, fiel','Supera el entrenamiento'],casita:['Arquitecto del año','Termina la casita (gorra)'],solo:['Sin ayuda de otra','Rechaza a la arquitecta 3 veces en una obra'],golazo:['Golazo, cariño','Gana a Las Tentaciones FC (orejas de gato)'],cero:['Portería a cero','Gana el partido sin encajar goles'],obediente:['Buen conductor','Obedece 4 órdenes de la copiloto en un partido'],llaves:['Sabes que siempre te encuentro','Escapa de la novia celosa'],fantasma:['Fantasma','Escapa sin que te pille'],perfecto:['Pulso de cirujano','Clava 4 golpes perfectos en un nivel de llaves'],final:['Novio favorito','Termina la historia (corona)'],intacto:['Corazón blindado','Vence a la jefa sin perder vidas'],insoportable:['Elegiste esto tú','Supera un nivel en Insoportable'],tres:['Tres estrellas','Consigue 3 estrellas en todos los niveles'],cien:['Me tienes loca','Llena el lovómetro'],konami:['De la vieja escuela','Arriba, arriba, abajo, abajo…']};
function logro(k){if(S.logros[k])return;S.logros[k]=1;save();sfx.great();toast('Logro desbloqueado: '+LOGROS[k][0])}
/* barra lateral */
const RUTA=[['Entrenamiento',1],['Nuestra casita',3],['Gol por ti',6],['La novia celosa',8],['Pretendientas detectadas',10],['Final',11]];
function side(){const c=$('#duo').getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle='#ffc0d2';c.fillRect(0,0,496,280);c.fillStyle='#ffa3bf';for(let i=0;i<14;i++)heart(c,30+i*73%470,30+i*47%220,9);oval(c,248,300,300,60,'#7fc27b');
  const m=S.love>75?'love':S.love>40?'feliz':'mad';chibi(c,165,266,3.1,elLook(),{mood:'feliz',face:1});chibi(c,331,266,3.1,ellaLook(),{mood:m,face:-1});
  $('#names').textContent=S.el+' y '+S.ella;$('#lovn').textContent=S.love+' %';$('#lovb').style.width=S.love+'%';
  $('#lovt').textContent=S.love>90?'Oficialmente insoportables juntos.':S.love>70?'Vas muy bien. No te confíes.':S.love>45?'Correcto. Se aceptan mimos.':S.love>20?'Está escribiendo… y borrando.':'«No me pasa nada.»';
  $('#route').innerHTML=RUTA.map(([n,a],i)=>`<li class="${S.done||S.step>a?'done':S.step>(i?RUTA[i-1][1]:-1)?'now':''}">${n}</li>`).join('')}
/* arcade */
const GAMES=[['casa','Nuestra casita',4,()=>L1],['gol','Gol por ti',7,()=>L2],['llaves','La novia celosa',9,()=>L3],['jefa','Pretendientas',11,()=>L4]];
function games(){$('#games').innerHTML=GAMES.map(([k,n,u],i)=>{const on=S.done||S.step>=u;return`<button data-g="${i}" ${on?'':'disabled'}><canvas width="360" height="225" aria-hidden="true"></canvas><span><b>${n}</b>${on?(S.rec[k]?'Récord: '+S.rec[k].toLocaleString('es-ES'):'Sin récord aún'):'Supéralo en la historia'}</span></button>`}).join('');
  document.querySelectorAll('[data-g]').forEach(b=>{const i=+b.dataset.g,c=b.querySelector('canvas').getContext('2d');c.scale(.5,.5);thumb[i](c);b.onclick=()=>{sfx.click();$('#stage').scrollIntoView({block:'start'});startLevel(GAMES[i][3](),true)}})}
const thumb=[c=>{land(c);house(c,120,60,54);chibi(c,610,420,3,elLook(),{mood:'feliz'})},
 c=>{field(c);oval(c,370,225,50,50,'#fff');star5(c,370,225,26,INK);c.save();c.translate(170,270);c.scale(3,3);car(c,0,0,-.2,'#ef5c8d');c.restore();c.save();c.translate(580,170);c.scale(3,3);car(c,0,0,3.4,'#6e4a86');c.restore()},
 c=>{c.fillStyle='#1d1838';c.fillRect(0,0,W,H);oval(c,360,250,300,230,'#4a2c5c');oval(c,360,250,200,160,'#a13a5c');chibi(c,400,450,5.6,ellaLook(),{mood:'mad'});chibi(c,140,430,2.6,elLook(),{mood:'triste'})},
 c=>{c.fillStyle='#8a5fa0';c.fillRect(0,0,W,H);for(let i=0;i<4;i++)chibi(c,110+i*165,190+(i%2)*30,2.3,RIV[i],{mood:'feliz'});c.fillStyle='#ff5b8d';heart(c,360,360,60);chibi(c,190,430,2.6,elLook(),{mood:'mad'})}];
function star5(c,x,y,r,f){c.fillStyle=f;c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()}
/* secciones */
const NAV=[['jugar','Jugar'],['avatar','Avatar'],['regalos','Regalos'],['logros','Logros'],['ajustes','Ajustes']];
$('#nav').innerHTML=NAV.map(([k,n])=>`<button data-v="${k}">${n}</button>`).join('');
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{sfx.click();show(b.dataset.v)});
function show(v){if(v!=='jugar'&&live())pauseSoft=true;view=v;letGo();NAV.forEach(([k])=>{$('#v-'+k).hidden=k!==v;const b=$(`[data-v=${k}]`);k===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  ({avatar,regalos,logros,ajustes})[v]?.();if(v==='jugar'){side();games();if(pauseSoft){pauseSoft=false;pause()}}}
let pauseSoft=false,who='El';
function avatar(){const L=S['look'+who],nk=who.toLowerCase();
  const sw=(k,a)=>`<div class="seg">${a.map((h,i)=>`<button class="sw" style="--c:${h};background:${h}" data-k="${k}" data-x="${i}" aria-label="Color ${i+1}" aria-pressed="${L[k]==i}"></button>`).join('')}</div>`;
  $('#v-avatar').innerHTML=`<h2>Avatar</h2><p>Los dos salís en todo el juego, así que esto es importante.</p><div class="av"><canvas id="avc" width="520" height="600"></canvas><div><fieldset><legend>¿A quién vistes?</legend><div class="seg"><button data-w="El" aria-pressed="${who==='El'}">Él</button><button data-w="Ella" aria-pressed="${who==='Ella'}">Ella</button></div></fieldset><fieldset><label for="nm">Nombre</label><input id="nm" type="text" maxlength="14" autocomplete="off" value="${esc(S[nk])}"></fieldset><fieldset><legend>Piel</legend>${sw('skin',SKIN)}</fieldset><fieldset><legend>Peinado</legend><div class="seg">${Object.entries(STYLES).map(([k,n])=>`<button data-k="style" data-x="${k}" aria-pressed="${L.style===k}">${n}</button>`).join('')}</div></fieldset><fieldset><legend>Color de pelo</legend>${sw('hair',HAIR)}</fieldset><fieldset><legend>Ropa</legend>${sw('top',TOP)}</fieldset><fieldset><legend>Accesorio</legend><div class="seg">${Object.entries(ACCS).map(([k,[n,l]])=>`<button data-k="acc" data-x="${k}" aria-pressed="${L.acc===k}" ${l&&!S.logros[l]?'disabled':''}>${n}${l&&!S.logros[l]?' (bloqueado)':''}</button>`).join('')}</div></fieldset></div></div>`;
  const dr=()=>{const c=$('#avc').getContext('2d');c.clearRect(0,0,520,600);oval(c,260,560,220,40,'#7fc27b');chibi(c,260,555,6.6,L,{mood:'feliz'})};dr();
  $('#nm').oninput=e=>{S[nk]=e.target.value.trim()||REGALO[nk];save();side()};
  $('#v-avatar').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{who=b.dataset.w;avatar()});
  $('#v-avatar').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,x=b.dataset.x;L[k]=/style|acc/.test(k)?x:+x;save();sfx.click();side();b.parentNode.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));dr()})}
function regalos(){const n=Object.keys(S.vales).length;$('#v-regalos').innerHTML=`<h2>Tus regalos</h2><p>${n?`Tienes ${n} de ${REGALO.vales.length}. Enséñale el vale a tu novia y canjéalo delante de ella: no se puede deshacer.`:'Aquí aparecerán los vales que ganes en la historia. Son canjeables en la vida real.'}</p><div class="tickets">${REGALO.vales.map(([t,d],i)=>{const v=S.vales[i];return v?`<div class="ticket ${v.used?'used':''}"><h3>${esc(t)}</h3><p>${esc(d)}</p>${v.used?`<b>Canjeado el ${esc(v.used)}</b>`:`<button class="btn" data-c="${i}">Canjear</button>`}</div>`:`<div class="ticket off"><h3>Vale sorpresa</h3><p>Se consigue en: ${RUTA[i][0]}</p></div>`}).join('')}</div>`;
  document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>modal(`<h2>¿Canjear ahora?</h2><p>«${esc(REGALO.vales[b.dataset.c][0])}»</p>`,[['Sí, lo quiero ya',()=>{S.vales[b.dataset.c].used=new Date().toLocaleDateString('es-ES');save();sfx.win();regalos()}],['Me lo guardo',null,'alt']]))}
function logros(){const k=Object.keys(LOGROS);$('#v-logros').innerHTML=`<h2>Logros</h2><p>${k.filter(q=>S.logros[q]).length} de ${k.length} conseguidos.</p><div class="achs">${k.map(q=>`<div class="${S.logros[q]?'on':''}"><b>${LOGROS[q][0]}</b>${LOGROS[q][1]}</div>`).join('')}</div>`}
const DIF=['Normal','Difícil','Insoportable'],DIFT=['Puedes pedir ayuda… aunque pedirle ayuda a otra ya sería pasarse, ¿no?','Te queremos, pero no te lo vamos a poner fácil.','Has elegido esto tú. Que conste.'];
function ajustes(){$('#v-ajustes').innerHTML=`<h2>Ajustes</h2><p>El avance se guarda en este navegador al empezar cada fase.</p>
 <div class="set"><b>Dificultad</b><div class="seg">${DIF.map((d,i)=>`<button data-d="${i}" aria-pressed="${S.diff===i}">${d}</button>`).join('')}</div><span class="dim">${DIFT[S.diff]} El cambio se aplica al empezar o reiniciar un nivel.</span></div>
 <div class="set"><label for="vol">Volumen</label><input id="vol" type="range" min="0" max="100" value="${S.vol}"></div>
 <div class="set"><b>Controles</b><span>Teclado: WASD o flechas, espacio y E. Móvil: palanca y dos botones. Si conectas un mando y tu navegador lo permite, también funciona.</span></div>
 <div class="set"><b>Partida guardada</b><span class="dim">Borra la historia, los récords, los logros y los vales.</span><div><button class="btn alt" id="wipe">Borrar partida</button></div></div>`;
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const n=+b.dataset.d,o=S.diff;if(n===o)return;S.diff=n;save();ajustes();modal(`<h2>${n<o?'Cambio aprobado':DIF[n]}</h2><p>${n<o?'Así demuestras que también me cambiarías por otra cuando las cosas se ponen difíciles. Tranquilo, era broma. Pero la próxima pista me la pides a mí.':n===2?'No se aceptan cambios ni reclamaciones.':'Ah, ¿que te parecía fácil? Vale. Apuntado.'}</p>`,[['Vale, mi reina']])});
 $('#vol').oninput=e=>{S.vol=+e.target.value;if(S.vol)S.mute=false;vol();muteL();save()};$('#vol').onchange=()=>sfx.pick();
 $('#wipe').onclick=()=>modal('<h2>¿Borrar la partida?</h2><p>Todo este sufrimiento romántico desaparecerá. No se aceptan reclamaciones.</p>',[['Cancelar',null,'alt'],['Borrar',()=>{S=fresh();save();vol();muteL();show('jugar');title()}]])}
/* ============ PORTADA ============ */
function title(){closeModal();document.body.classList.remove('play');big(false);music('dulce');side();games();
  setScene({draw(c){land(c);house(c,296,196,26,S.house||PLAN);chibi(c,545,404,2,elLook(),{mood:'feliz',face:1});chibi(c,630,404,2,ellaLook(),{mood:'feliz',face:-1});c.fillStyle='#d92f6d';heart(c,588,288+Math.sin(T*3)*5,15);tree(c,40,420,1.15);
    text(c,'Una aventura romántica',26,34,30,'#fff','left',true);text(c,'de otra época',26,68,30,'#fff','left',true)}});
  hud([['Dificultad',DIF[S.diff]]]);
  const p=$('#panel');p.className='title';p.hidden=false;const st=S.step>0||S.done;
  p.innerHTML=(S.done?'<button class="btn" id="m1">Ver el final</button><button class="btn alt" id="m2">Nueva partida</button>':st?'<button class="btn" id="m1">Continuar</button><button class="btn alt" id="m2">Nueva partida</button>':'<button class="btn" id="m1">Jugar</button>')+'<button class="btn alt" id="m3">Crear avatares</button>';
  $('#m1').onclick=()=>{sfx.click();if(S.done)S.step=11;go()};
  if($('#m2'))$('#m2').onclick=()=>modal('<h2>¿Empezar de cero?</h2><p>La historia vuelve al principio. Tus vales, logros y récords se conservan.</p>',[['Seguir como estaba',null,'alt'],['Nueva partida',()=>{S.step=0;S.love=50;S.done=false;S.house=null;S.crooked=0;save();go()}]]);
  $('#m3').onclick=()=>show('avatar');
  say('Aviso: puede provocar celos ficticios y acusaciones sin pruebas.','feliz')}
/* ============ CONVERSACIONES ============ */
const E='ella',M='el',A='arq',N='';
const VN={
 intro:[[E,'¡Hola, {el}! Has sido elegido para una aventura llena de amor, peligros y decisiones que luego tendré en cuenta.','feliz'],[E,'Tu misión: llegar al final sin perder demasiadas vidas ni pedirle ayuda a otra.'],{q:'¿Preparado, cariño?',o:[['Sí, mi reina.',6,'Así me gusta. Empiezas con ventaja.','love'],['¿Puedo pedir una pista?',-3,'La partida acaba de empezar y ya estás buscando a otra. Interesante.','mad'],['¿Hay modo cooperativo?',4,'Llevas en él desde que me conociste.','feliz']]},[E,'Primero, el entrenamiento obligatorio. El juego es fácil. Tú ya veremos.']],
 casa:[[E,'Has superado el entrenamiento sin abandonarme por una partida más. Vamos bien.','feliz'],[E,'Ahora necesitamos un refugio. Madera, piedra y flores. Las flores son estructurales.'],[A,'Perdonad, no he podido evitar oírlo. Yo es que soy arquitecta…'],{q:'La arquitecta te sonríe. ¿Qué dices?',o:[['Gracias, ya tengo jefa de obra.',7,'¿Lo has oído? JEFA DE OBRA. Lo voy a poner en la puerta.','love'],['¿Tienes una tarjeta?',-6,'Una tarjeta. Roja, si acaso.','mad'],['¿Sabes hacer casas de bloques?',-2,'De bloques sabemos todos, {el}. TODOS.','mad']]},[E,'A por los recursos. Y si se te acerca, esquívala.']],
 gol:[[E,'¡Tenemos casa! El tejado está casi recto y todo.','feliz'],[E,'Para celebrarlo, te he apuntado a un partido de fútbol con coches. Contra Las Tentaciones FC.'],{q:'¿Dónde quieres que me ponga?',o:[['De copiloto, dándome órdenes.',6,'Perfecto. Tengo muchas. Algunas se contradicen.','feliz'],['En la grada, animando.',0,'En la grada. Vale. No, si está bien. Voy de copiloto.','mad'],['En la portería, eres un muro.',4,'Eso ha sonado a insulto, pero te lo acepto. Voy de copiloto.','feliz']]},[E,'Si obedeces mis órdenes, te lleno el turbo. Si no, también opinaré.']],
 llaves:[[E,'¡Qué partidazo! Por cierto… una pregunta tonta.','feliz'],[E,'¿Quién era la chica del pasillo?','mad'],{q:'Se apagan las luces.',o:[['¿Qué chica?',-2,'Respuesta incorrecta. Corre.','mad'],['Mi prima.',1,'Tienes tres primas y ninguna estaba en el pasillo. Corre.','mad'],['Solo tengo ojos para ti.',6,'Qué bonito. Te doy cinco segundos de ventaja.','feliz']]},[E,'Cinco llaves, una salida. Yo solo quiero hablar…','mad']],
 jefa:[[E,'Has escapado. Y aun así has vuelto. Eso me gusta.','love'],[E,'Pero hay un problema. Se ha corrido la voz de que juegas bien.'],[N,'Suena el móvil. Una vez. Dos veces. Cuarenta y siete veces.'],{q:'¿Qué haces con el móvil?',o:[['Modo no molestar.',6,'El gesto más romántico de esta década.','love'],['Miro quién es, por si acaso.',-4,'«Por si acaso.» Lo apunto con fecha y hora.','mad'],['Te lo doy a ti.',5,'Poder absoluto. No lo voy a usar. Mucho.','feliz']]},[E,'¡Defiende el corazón, {el}! ¡Que vienen!','mad']]};
const touchBig=()=>{if(document.body.classList.contains('touch'))big(true)};
function talk(list,next){let i=0;touchBig();const box=$('#panel');let cur,mood='ok',spk=E,seq=[...list];
  music('dulce');setScene({draw(c){land(c);house(c,20,150,24,S.house||PLAN);c.fillStyle='#ffffff30';c.fillRect(0,0,W,H);const b=Math.sin(T*2)*2;chibi(c,215,350,4.3,elLook(),{mood:spk===M?'feliz':'ok',face:1,noShadow:1});chibi(c,500,350+b,4.5,spk===A?ARQ:ellaLook(),{mood:spk===A?'feliz':mood,face:-1,noShadow:1})}});
  hud([['Historia',S.el+' y '+S.ella]]);box.className='';box.hidden=false;say('Elige bien. Yo me acuerdo de todo.');
  const f=t=>esc(t.replace('{el}',S.el));
  const step=()=>{cur=seq[i++];if(!cur){box.hidden=true;return next()}
    if(cur.q){spk=E;box.innerHTML=`<div class="talk"><p>${f(cur.q)}</p><div class="opts">${cur.o.map((o,k)=>`<button data-o="${k}">${f(o[0])}</button>`).join('')}</div></div>`;box.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=cur.o[b.dataset.o];love(o[1]);o[1]>0?sfx.pick():sfx.bad();toast(o[1]>0?`Lovómetro +${o[1]}`:o[1]<0?`Lovómetro ${o[1]}`:'El lovómetro no se mueve');seq.splice(i,0,[E,o[2],o[3]]);step()})}
    else{spk=cur[0];if(spk===E)mood=cur[2]||'ok';const n={ella:S.ella,el:S.el,arq:'La arquitecta'}[spk];box.innerHTML=`<div class="talk">${n?`<b class="who">${esc(n)}</b>`:''}<p>${f(cur[1])}</p><button class="btn go">Seguir</button></div>`;box.querySelector('.go').onclick=()=>{sfx.click();step()}}
    box.querySelector('button').focus({preventScroll:true})};step()}
/* ============ HISTORIA ============ */
const STEPS=[()=>talk(VN.intro,adv),()=>startLevel(L0),()=>talk(VN.casa,adv),()=>startLevel(L1),()=>startLevel(LB),()=>talk(VN.gol,adv),()=>startLevel(L2),()=>talk(VN.llaves,adv),()=>startLevel(L3),()=>talk(VN.jefa,adv),()=>startLevel(L4),()=>ending()];
function go(){$('#panel').hidden=true;if(!STEPS[S.step])S.step=0;side();STEPS[S.step]()}
function adv(){S.step++;save();go()}
function startLevel(mk,arc){$('#panel').hidden=true;const s=mk(arc);s.play=true;s.retry=s.again||(()=>startLevel(mk,arc));setScene(s)}
/* resultado común */
function result({key,vale,stars,pts,txt,arc,next,t='¡Nivel superado!'}){sfx.win();let r='';if(key){const old=S.rec[key]||0;if(pts>old){S.rec[key]=pts;if(old)r=' ¡Nuevo récord!'}S.stars[key]=Math.max(S.stars[key]||0,stars);if(GAMES.every(q=>S.stars[q[0]]===3))logro('tres')}if(S.diff===2&&key)logro('insoportable');
  let v='';if(vale!=null&&!arc){if(!S.vales[vale])S.vales[vale]={};v=`<div class="prize"><b>Regalo: ${esc(REGALO.vales[vale][0])}</b><br>${esc(REGALO.vales[vale][1])}</div>`;}
  if(!arc)S.step++;save();side();games();
  modal(`<h2>${t}</h2>${key?'<canvas class="stars" width="340" height="110"></canvas>':''}<p>${txt}</p>${key?`<p>${pts.toLocaleString('es-ES')} puntos.${r}</p>`:''}${v}`,arc?[['Otra vez',()=>scene.retry()],['Salir',title,'alt']]:[['Seguir la historia',go],['Guardar y salir',title,'alt']]);
  const c=$('.stars')?.getContext('2d');if(c)for(let i=0;i<3;i++)star5(c,60+i*110,i===1?52:62,48,i<stars?'#f0a818':'#ecd3c3')}
function fail(txt,arc){sfx.bad();modal(`<h2>Casi, cariño</h2><p>${txt}</p>`,[['Reintentar',()=>scene.retry()],['Salir',title,'alt']])}
