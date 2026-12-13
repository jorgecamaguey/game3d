import * as THREE from 'three';
import './style.css';

type Biz='sneakers'|'cafe'|'tech';
type Game={campaign?:number;name:string;avatar:number;biz:Biz;cash:number;rep:number;day:number;price:number;stock:number;ads:number;quality:number;level:number;units:number;profit:number;history:number[];theme:string;lang:string;weather:string;brand:string};
const defaults:Game={name:'Rookie',avatar:0,biz:'sneakers',cash:1200,rep:50,day:1,price:65,stock:24,ads:80,quality:2,level:1,units:0,profit:0,history:[],theme:'dark',lang:'ru',weather:'Clear',brand:'МОЙ БРЕНД'};
let g:Game={...defaults,...JSON.parse(localStorage.getItem('ml-save')||'{}')};
document.documentElement.lang='ru';
document.title='MARKET LEAGUE — Лига бизнеса';
g.lang='ru';
const ru={
 district:'РАЙОН НОВА',day:'ДЕНЬ',cash:'БАЛАНС',rep:'РЕПУТАЦИЯ',sales:'ПРОДАНО',business:'МОЙ БИЗНЕС',market:'МОЙ МАГАЗИН',
 price:'Цена',stock:'Запас товара',ads:'Расходы на рекламу',quality:'Качество товара',next:'ЗАВЕРШИТЬ ДЕНЬ',shop:'БИЗНЕС',city:'КАРТА',rivals:'РЫНОК',
 brand:'НАЗВАНИЕ БРЕНДА',launch:'ВОЙТИ В ГОРОД',welcome:'Твой город. Твой бизнес.',choose:'Выбери сферу бизнеса и своего персонажа.',sneakers:'КРОССОВКИ',cafe:'КОФЕЙНЯ',tech:'ГАДЖЕТЫ',
 tip:'СОВЕТ',hint:'Установи цену, закупи товар и запусти рекламу. Заверши день, чтобы увидеть результат.',profit:'ПРИБЫЛЬ',demand:'СПРОС',
 invest:'УЛУЧШИТЬ ВИТРИНУ',newDay:'ИТОГИ ДНЯ',save:'Прогресс сохраняется автоматически.',move:'Нажми на здание, чтобы войти, или на площадь, чтобы пройти туда. На клавиатуре используй стрелки для движения и клавишу E для входа.',
 negotiate:'ПЕРЕГОВОРЫ',deal:'Поговорить с поставщиком',resume:'ПРОДОЛЖИТЬ ИГРУ',sound:'ЗВУК',light:'СВЕТЛАЯ ТЕМА',dark:'ТЁМНАЯ ТЕМА',
 priceLow:'Низкая цена помогает продавать больше. Чтобы покупатели платили дороже, повышай качество товара и укрепляй репутацию.',
 eventGood:'Уличный фестиваль привлёк больше покупателей!',eventBad:'Поставка задержалась. Расходы выросли.'
};
const t=()=>ru;let money=(n:number)=>'$'+Math.round(n).toLocaleString('ru-RU');let save=()=>localStorage.setItem('ml-save',JSON.stringify(g));
const ui=document.querySelector<HTMLDivElement>('#ui')!;const canvas=document.querySelector<HTMLCanvasElement>('#world')!;
// --- Three.js city ---
const scene=new THREE.Scene();scene.background=new THREE.Color('#a9c5cb');scene.fog=new THREE.Fog('#a9c5cb',34,105);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,220);camera.position.set(0,7,13);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.9;
scene.add(new THREE.HemisphereLight(0xdff4ff,0x59645b,2.1));const sun=new THREE.DirectionalLight(0xffe2b8,3.2);sun.position.set(-12,22,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-20;sun.shadow.camera.right=20;sun.shadow.camera.top=20;sun.shadow.camera.bottom=-20;scene.add(sun);
const mat=(color:string,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});

const names=()=>['РЫНОК','МОЙ МАГАЗИН','СТУДИЯ'];
const tasks=()=>['Переговоры с поставщиком','Цена и запасы','Реклама: до +2 к репутации'];
const stops=[-8,0,8];
const cube=new THREE.BoxGeometry(),leaf=new THREE.DodecahedronGeometry(.5,1);
const parts:{matrix:THREE.Matrix4,color:string}[][]=[[],[]];
function block(x:number,y:number,z:number,w:number,h:number,d:number,color:string,pitch=0,round=0){
 const o=new THREE.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.x=pitch;o.updateMatrix();
 parts[round].push({matrix:o.matrix,color});
}
const cream='#f7e4c2',iron='#293838',clay='#b45735';
block(0,-.17,0,110,.3,100,'#889676');
block(0,-.07,5,60,.13,20,'#b4a694');
for(let i=-16;i<=16;i++)for(let j=0;j<12;j++)
 block(i*1.6+j%2*.8,-.028,j*1.05,1.58,.056,1.033,['#d5c5af','#d1c0ae','#dcceb9','#d9c8b3'][Math.abs(i*13+j*3)%4]);
block(0,-.05,14,80,.11,4,'#596165');
function tree(x:number,z:number,h:number){
 block(x,.32,z,1.14,.64,1.14,'#b6714d');block(x,.61,z,1.24,.15,1.24,'#df9467');
 block(x,h/2,z,.17,h,.17,'#614234');
 for(let i=0;i<9;i++)block(x+.53*Math.cos(i*2.4),h+i*.115,z+.49*Math.sin(i*2.4),1.35,1.55,1.31,['#45683d','#628649','#8eaa58'][i%3],i,1)
}
for(const x of [-12,-4,4,12])tree(x,.5,2.25);
for(let x=-25;x<=25;x+=4)tree(x,-9,4+Math.cos(x)*2);
for(let j=-5;j<=5;j++){
 block(j*13,-2,-33,34,14+7*Math.cos(j*2.7),19,'#76908a',0,1);
 for(let k=0;k<4;k++)block(j*13+3*k,1,-17+Math.sin(k),6,5+2*Math.cos(k+j),5,'#698357',0,1)
}
const signs:CanvasRenderingContext2D[]=[];
const hits:THREE.Mesh[]=[];
for(let i=0;i<3;i++){
 const x=stops[i],accent=['#236364','#863e2a','#33476b'][i],wall=['#edbc86','#efdaa9','#dc9981'][i],h=[6.28,6.48,6.23][i];
 block(x,h/2,-2.65,7.44,h,5.3,wall);
 for(const side of [-1,1]){
  block(x+side*3.53,h/2,.045,.29,h,.16,cream);
  block(x,h+.48,-2.65+side*1.47,7.88,.18,3.15,clay,side*.33);
  for(let n=-24;n<=24;n++)block(x+n*.16,h+.58,-2.65+side*1.47,.085,.066,3.15,n%3?'#d1784b':'#c36642',side*.33);
 }
 block(x,h-.1,.14,7.8,.24,.42,cream);block(x,h+1.09,-2.65,7.92,.17,.24,clay);
 block(x+2.6,h+1,-2, .54,1.36,.5,wall);block(x+2.6,h+1.7,-2,.71,.18,.72,clay);
 for(const offset of [-2.26,0,2.26]){
  const a=x+offset,y=h-1.42;
  block(a,y,.11,1.34,1.98,.2,cream);
  block(a,y,.23,1.12,1.79,.1,'#365361');
  for(const s of [-1,1]){
   block(a+s*.85,y,.23,.47,1.84,.13,accent);
   for(let j=0;j<12;j++)block(a+s*.85,y-.76+j*.14,.302,.42,.04,.04,iron);
   block(a+s*.26,y+.32,.29,.44,.93,.025,'#82a3aa');
  }
  block(a,y,.315,.055,1.8,.05,cream);block(a,y+.23,.315,1.1,.052,.04,cream);
  block(a,y-1,.46,1.65,.14,.93,cream);
  for(let j=-5;j<=5;j++)block(a+j*.14,y-.6,.87,.026,.72,.035,iron);
  block(a,y-.24,.87,1.52,.055,.06,iron);
  block(a,y-.61,.93,.82,.22,.21,clay);
  for(let j=-3;j<=3;j++)block(a+j*.117,y-.46+.045*Math.cos(j*2),.99,.19,.2,.2,j%2?'#53733c':'#d73356',0,1);
  const w=offset?2.54:1.55;
  block(a,1.28,.08,w,2.56,.18,accent);block(a,1.26,.19,w-.21,2.28,.08,'#23383f');
  for(let j=-1;j<=1;j++){
   block(a+j*w*.29,1.66,.25,w*.27,1.21,.03,'#496773');
   block(a+j*w*.29,1.99,.27,w*.27,.42,.03,'#66868e');
   block(a+j*w*.29,2.35,.35,.17,.08,.08,'#ffcb71');
   if(offset)block(a+j*.52,.84,.29,.38,.32+.14*j,.18,[cream,'#cc8442','#aeb89e'][j+1]);
  }
  if(offset)block(a,.58,.31,w,.1,.24,cream);
  else block(a+.49,1.15,.34,.06,.52,.11,'#fac876');
 }
 for(let n=-11;n<=11;n++){
  const c=n%2?accent:cream;
  block(x+n*.3,2.52,.67,.302,.075,1.25,c,.27);
  block(x+n*.3,2.26,1.26,.302,.22,.065,c)
 }
 block(x,3.15,.19,6.9,.86,.27,accent);
 const label=document.createElement('canvas');label.width=1024;label.height=128;
 signs.push(label.getContext('2d')!);
 const map=new THREE.CanvasTexture(label);map.colorSpace=THREE.SRGBColorSpace;
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(6.88,.85),new THREE.MeshBasicMaterial({map,toneMapped:false}));
 sign.position.set(x,3.15,.34);scene.add(sign);
 const hit=new THREE.Mesh(new THREE.BoxGeometry(7.5,h,1),new THREE.MeshBasicMaterial({visible:false}));
 hit.position.set(x,h/2,.23);scene.add(hit);hits.push(hit);
}
function paint(){
 signs.forEach((ctx,i)=>{
 ctx.fillStyle=['#194946','#823821','#2c4169'][i];ctx.fillRect(0,0,1024,128);
 ctx.fillStyle='#fff4da';ctx.textAlign='center';ctx.font='bold 101px sans-serif';ctx.fillText(names()[i],512,100,940);
 (scene.children.find(o=>o instanceof THREE.Mesh&&o.material.map?.image===ctx.canvas) as THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial>).material.map!.needsUpdate=true;
 })
}
parts.forEach((list,k)=>{
 const m=new THREE.InstancedMesh(k?leaf:cube,mat('#ffffff'),list.length);
 list.forEach((v,i)=>{m.setMatrixAt(i,v.matrix);m.setColorAt(i,new THREE.Color(v.color))});
 m.receiveShadow=m.castShadow=true;scene.add(m)
});
const avatar=new THREE.Group();const skin=mat(['#b87955','#e0b08b','#8e5c43','#d2a17c'][g.avatar]||'#b87955');const hoodie=mat('#d7fa35');const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.85,5,10),hoodie);torso.position.y=1.25;torso.castShadow=true;avatar.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.36,20,16),skin);head.position.y=2.15;head.castShadow=true;avatar.add(head);const hair=new THREE.Mesh(new THREE.SphereGeometry(.37,16,10,0,Math.PI*2,0,Math.PI*.48),mat('#242326'));hair.position.y=2.29;avatar.add(hair);for(let x of [-.22,.22]){let leg=new THREE.Mesh(new THREE.BoxGeometry(.25,.72,.3),mat('#28343d'));leg.position.set(x,.42,0);avatar.add(leg)}avatar.position.set(0,0,5);scene.add(avatar);
// weather particles
const rainGeo=new THREE.BufferGeometry();const rainN=450;const rainPos=new Float32Array(rainN*3);for(let i=0;i<rainN;i++){rainPos[i*3]=(Math.random()-.5)*60;rainPos[i*3+1]=Math.random()*22;rainPos[i*3+2]=(Math.random()-.5)*60}rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:'#d7edf4',size:.07,transparent:true,opacity:.7}));rain.visible=false;scene.add(rain);
avatar.scale.setScalar(.71);
let started=false,goal:THREE.Vector3|null=null,visit=-1,previous=performance.now(),focus=0;
const keys=new Set<string>(),ray=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const here=()=>stops.findIndex(x=>Math.hypot(x-avatar.position.x,avatar.position.z-1.6)<1.42);
const paused=()=>!!ui.querySelector('.modal.open');
function go(i:number){
 visit=i;goal=new THREE.Vector3(stops[i],0,1.6);
}
function enter(i:number){
 goal=null;visit=-1;keys.clear();
 if(i<2){openPanel(i?'business':'rivals');return}
 const done=g.campaign===g.day;
 panel(names()[2],'<p>'+(done?'Сегодня реклама уже запущена.' :tasks()[2])+'</p>'+(done?'':'<button class="primary full" id="campaign">'+'Запустить рекламу бесплатно'+'</button>'));
 ui.querySelector('#campaign')?.addEventListener('click',()=>{
 const bonus=Math.min(2,100-g.rep);g.rep+=bonus;g.campaign=g.day;save();render();toast('+'+bonus+' '+t().rep)
 })
}
function routes(){
 paint();keys.clear();
 if(!started)return;
 const nav=document.createElement('nav');nav.id='routes';
 nav.innerHTML=names().map((n,i)=>'<button><b>'+n+'</b><small>'+tasks()[i]+'</small></button>').join('');
 nav.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>go(i));
 ui.querySelector('#hud')!.append(nav)
 const mission=document.createElement("div");mission.id="mission";mission.textContent=g.stock?'Выбери здание или заверши день':'Товар закончился. Пополни запасы в магазине';nav.after(mission)
}
window.addEventListener('keydown',e=>{
 if(!started||paused()||e.target instanceof HTMLInputElement)return;
 const k=e.key.toLowerCase();
 if(k==='e'&&here()>=0)enter(here());
 if(['w','a','s','d','arrowup','arrowdown','arrowright','arrowleft'].includes(k)){keys.add(k);e.preventDefault()}
});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys.clear());
canvas.addEventListener('pointerdown',e=>{
 if(!started||paused())return;
 ray.setFromCamera(new THREE.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera);
 const h=ray.intersectObjects(hits,false)[0];
 if(h){go(hits.indexOf(h.object as THREE.Mesh));return}
 visit=-1;goal=ray.ray.intersectPlane(floor,new THREE.Vector3());
 goal?.clamp(new THREE.Vector3(-11,0,1.25),new THREE.Vector3(11,0,8))
});
function animate(now:number){
 requestAnimationFrame(animate);
 const dt=Math.min(.15,(now-previous)/1000);previous=now;
 const pos=avatar.position;
 if(started&&!paused()){
 const has=(a:string,b:string)=>Number(keys.has(a)||keys.has(b));
 const v=new THREE.Vector3(has('arrowright','d')-has('arrowleft','a'),0,has('arrowdown','s')-has('arrowup','w'));
 if(v.lengthSq()){visit=-1;goal=null;v.normalize().multiplyScalar(5*dt)}
 else if(goal)v.subVectors(goal,pos).clampLength(0,6*dt);
 pos.add(v);pos.x=THREE.MathUtils.clamp(pos.x,-11,11);pos.z=THREE.MathUtils.clamp(pos.z,1.25,8);
 if(v.lengthSq())avatar.rotation.y=Math.atan2(v.x,v.z);
 avatar.children[3].rotation.x=v.lengthSq()?Math.sin(now*.016)*.56:0;
 avatar.children[4].rotation.x=-avatar.children[3].rotation.x;
 if(goal&&goal.distanceTo(pos)<.02){goal=null;if(visit>=0)enter(visit)}
 const near=here();
 ui.querySelectorAll<HTMLButtonElement>('#routes button').forEach((btn,i)=>{
 const state=visit===i?'moving':near===i?'near':'idle';
 if(btn.dataset.state!==state){
 btn.dataset.state=state;
 btn.querySelector('b')!.textContent=(state==='near'?'↳ ':state==='moving'?'➜ ':'')+names()[i];
 btn.querySelector('small')!.textContent=state==='near'?'Войти':state==='moving'?'В пути…':tasks()[i]
 }
 });
 if(rain.visible){rain.position.y-=dt*10;if(rain.position.y< -10)rain.position.y=0}
 }
 const aspect=camera.aspect;
 focus=THREE.MathUtils.damp(focus,pos.x*(aspect>1.45?.55:1),8,dt);
 const dist=Math.max(14,8.35/aspect);
 camera.position.set(focus,3.35+dist*.32,dist+pos.z*.68);
 camera.lookAt(focus,2.2,2);
 renderer.render(scene,camera)
}
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
requestAnimationFrame(animate);
// --- Simulation ---
const products:Record<Biz,{base:number;cost:number;demand:number;label:string;competitor:string}>={sneakers:{base:68,cost:29,demand:26,label:'Кроссовки',competitor:'СПРИНТ'},cafe:{base:9,cost:3.2,demand:65,label:'Кофейня',competitor:'ЗЁРНА'},tech:{base:89,cost:48,demand:18,label:'Гаджеты',competitor:'ПИКСЕЛЬ'}};
let lastReport={sold:0,revenue:0,cost:0,profit:0,event:'',lesson:'',demand:0};let toastTimer=0;
function toast(s:string){let el=document.querySelector('#toast');if(el){el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>el.classList.remove('show'),2800)}}
function panel(title:string,body:string){keys.clear();goal=null;visit=-1;let el=document.querySelector('#modal');if(el)el.innerHTML=`<div class="modal-card"><button class="x" data-close>×</button><div class="eyebrow">MARKET LEAGUE / УПРАВЛЕНИЕ</div><h2>${title}</h2>${body}</div>`;el?.classList.add('open');el?.querySelector('[data-close]')?.addEventListener('click',()=>el.classList.remove('open'))}
function start(){started=true;document.querySelector('#intro')?.classList.add('hidden');document.querySelector('#hud')?.classList.remove('hidden');render();save()}
function render(){const q=t(),p=products[g.biz];ui.innerHTML=`<style>
#hud #lang{width:72px;font-size:10px}
#mission{position:absolute;bottom:174px;left:50%;transform:translateX(-50%);white-space:nowrap;font:bold 13px sans-serif;color:#14251e;background:#e4fa71;padding:7px 14px;border-radius:20px}
@media(max-width:850px){#mission{bottom:132px;font-size:11px}}
@media(max-height:520px){#mission{display:none}}
#routes{position:absolute;bottom:104px;left:50%;transform:translateX(-50%);display:flex;width:min(610px,96%);gap:5px;pointer-events:auto}
#routes button{flex:1;min-width:0;background:#112327ed;color:white;border:1px solid #ffffff50;border-radius:12px;padding:12px 3px;cursor:pointer;font:700 14px sans-serif}
#routes small{display:block;font:12px/1.2 sans-serif;margin-top:5px}
#routes button:is(:hover,[data-state=near],[data-state=moving]){background:#d7fa35;color:#14251e}
#hud .modal{z-index:6}
#hud .touch-controls,#hud .card-head,#hud .metrics,#hud .bar,#hud .play-head,#hud .playbook p{display:none}
#hud .business-card,#hud .playbook{width:auto;padding:8px}
#hud .bottom-ui{bottom:20px;align-items:center}
#hud .card-actions{padding:0;border:0}
#hud .controls-hint{bottom:3px}
#hud .stats{background:#142326dc;border-radius:12px;padding:9px 14px;top:58px}
#intro{overflow-y:auto}
#intro .intro-copy{margin:auto;min-height:min-content}
#world{cursor:pointer}
@media(max-width:850px){
#hud .bottom-ui{display:flex;left:6px;right:6px;gap:4px;bottom:6px}
#hud .business-card,#hud .playbook{padding:3px}
#hud .action,#hud #next{padding:10px 5px;font:700 10px sans-serif;white-space:nowrap;letter-spacing:0}
#hud #next{margin:0;height:39px}
#hud .controls-hint{display:none}
#routes{bottom:58px}
#routes button{font-size:12px;padding:8px 2px}
#routes small{font-size:10px}
#hud .stats{top:52px}
}
@media(max-height:520px){
#hud .topbar{height:42px}
#hud .stats{top:4px;left:24%;gap:12px;padding:4px}
#hud .stats b{font-size:14px}
#hud .district,#hud .business-card,#hud .controls-hint{display:none}
#hud .bottom-ui{left:auto;bottom:4px;right:4px}
#routes{bottom:5px;left:5px;transform:none;width:72%}
#routes button{font-size:11px;padding:6px 2px}
#routes small{font-size:10px}
#hud #next{font-size:10px;padding:6px}
}
#intro .logo{font-size:clamp(54px,8vw,112px);line-height:.84}
#intro .logo i{letter-spacing:4px;line-height:1.2}
#intro .choice{letter-spacing:0;padding:7px 4px}
#mission{max-width:95%;white-space:normal;text-align:center}
#routes b{font-size:clamp(10px,2.7vw,14px)}
#routes small{overflow-wrap:anywhere}
#hud .modal-card h2{font:800 clamp(19px,5vw,29px)/1.12 sans-serif}
#hud .modal-card button{letter-spacing:0;gap:4px}
#hud .stats b{font-family:sans-serif}
@media(max-width:850px){#hud #next,#hud .action{gap:2px;letter-spacing:0;font-size:clamp(8px,2.3vw,10px);padding:10px 3px}#hud .stats{gap:10px}#hud .stats b{font-size:16px}#hud .district{font-size:9px}#hud .mini-logo small{display:none}}
@media(max-width:540px){#intro .logo{font-size:16vw}#intro .intro-copy{padding:20px;max-width:100vw}#hud .stats{left:6px}#hud .stats small{letter-spacing:.5px}}
</style>
<div id="intro" class="intro ${started?'hidden':''}"><div class="intro-copy"><div class="eyebrow">✳ БИЗНЕС-СИМУЛЯТОР</div><div class="logo">MARKET<br/><span>LEAGUE</span><i>ОТКРЫТЫЙ МИР</i></div><p class="lead">${q.welcome}</p><p class="sub">${q.choose}</p><div class="creator"><label>${q.brand}<input id="brand" maxlength="14" value="${g.brand.split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;')}"/></label><div class="choices"><button class="choice ${g.biz==='sneakers'?'selected':''}" data-biz="sneakers"><b>01</b><span>✦</span>${q.sneakers}</button><button class="choice ${g.biz==='cafe'?'selected':''}" data-biz="cafe"><b>02</b><span>◉</span>${q.cafe}</button><button class="choice ${g.biz==='tech'?'selected':''}" data-biz="tech"><b>03</b><span>⌁</span>${q.tech}</button></div><label>ПЕРСОНАЖ<div class="avatars"><button data-avatar="0" class="av ${g.avatar===0?'on':''}">◉</button><button data-avatar="1" class="av ${g.avatar===1?'on':''}">◉</button><button data-avatar="2" class="av ${g.avatar===2?'on':''}">◉</button><button data-avatar="3" class="av ${g.avatar===3?'on':''}">◉</button></div></label><button class="primary launch" id="launch">${q.launch} <span>↗</span></button>${g.day>1?`<button class="text-btn" id="resume">${q.resume}</button>`:''}</div></div><div class="intro-art"><div class="art-tag">ГОРОД НОВА / 2026</div><div class="art-stamp">ТВОЙ<br/>ХОД</div><div class="art-bottom">СОЗДАЙ СВОЙ БРЕНД</div></div></div>
<div id="hud" class="hud ${started?'':'hidden'}"><header class="topbar"><div class="mini-logo">M<span>/</span>L <small>ОТКРЫТЫЙ МИР</small></div><div class="district"><span class="live-dot"></span>${q.district}<small> • ${(g.weather==='Rain'?'ДОЖДЬ':g.weather==='Cloudy'?'ОБЛАЧНО':'ЯСНО')}</small></div><div class="top-actions"><button id="theme" class="icon-btn">◐</button><button id="settings" class="icon-btn">⚙</button></div></header><section class="stats"><div><small>${q.day}</small><b>${String(g.day).padStart(2,'0')}<em>/30</em></b></div><div><small>${q.cash}</small><b>${money(g.cash)}</b></div><div><small>${q.rep}</small><b>${Math.round(g.rep)}<em>/100</em></b></div><div><small>${q.sales}</small><b>${g.units}</b></div></section><div class="bottom-ui"><div class="business-card"><div class="card-head"><div><small>${q.business}</small><h3>${g.brand.split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;')}</h3><span class="sector">${p.label.toUpperCase()} · УР. ${g.level}</span></div><div class="brand-mark">${g.biz==='sneakers'?'✦':g.biz==='cafe'?'◉':'⌁'}</div></div><div class="metrics"><div><small>${q.profit}</small><b class="${lastReport.profit>=0?'positive':'negative'}">${money(lastReport.profit)}</b></div><div><small>${q.demand}</small><b>${Math.round(lastReport.demand||p.demand)}%</b></div></div><div class="bar"><span style="width:${g.rep}%"></span></div><div class="card-actions"><button class="action active" data-panel="business">▦ ${q.shop}</button><button class="action" data-panel="city">⌖ ${q.city}</button><button class="action" data-panel="rivals">⇄ ${q.rivals}</button></div></div><div class="playbook"><div class="play-head"><span>✳ ${q.tip}</span><small>01 / 03</small></div><p>${lastReport.lesson||q.hint}</p><button class="primary" id="next">${q.next} <span>→</span></button></div></div><div class="controls-hint">⌨ ${q.move}</div><div class="toast" id="toast"></div><div class="modal" id="modal"></div><div class="touch-controls"><button id="up">▲</button><div><button id="left">◀</button><button id="down">▼</button><button id="right">▶</button></div></div></div>`;
wire();routes();}
function wire(){const $=(s:string)=>ui.querySelector(s);ui.querySelectorAll<HTMLElement>('[data-biz]').forEach(b=>b.onclick=()=>{g.biz=b.dataset.biz as Biz;g.price=products[g.biz].base;render()});ui.querySelectorAll<HTMLElement>('[data-avatar]').forEach(b=>b.onclick=()=>{g.avatar=Number(b.dataset.avatar);const colors=['#b87955','#e0b08b','#8e5c43','#d2a17c'];(avatar.children[1] as THREE.Mesh).material=mat(colors[g.avatar]);render()});$('#launch')?.addEventListener('click',()=>{g.brand=(($('#brand') as HTMLInputElement).value||'МОЙ БРЕНД').toUpperCase();start()});$('#resume')?.addEventListener('click',start);$('#theme')?.addEventListener('click',()=>{g.theme=g.theme==='dark'?'light':'dark';document.body.classList.toggle('light',g.theme==='light')});$('#settings')?.addEventListener('click',settings);$('#next')?.addEventListener('click',nextDay);ui.querySelectorAll<HTMLElement>('[data-panel]').forEach(b=>b.onclick=()=>openPanel(b.dataset.panel!));ui.querySelectorAll<HTMLElement>('.touch-controls button').forEach(b=>{const k=b.id==='up'?'w':b.id==='down'?'s':b.id==='left'?'a':'d';b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys.delete(k)))})}
function openPanel(which:string){const q=t(),p=products[g.biz];if(which==='business'){panel(q.market,`<div class="control-row"><label>${q.price}<strong id="pricev">${money(g.price)}</strong><input id="price" type="range" min="${Math.round(p.cost*1.1)}" max="${Math.round(p.base*2.2)}" value="${g.price}"/></label><label>${q.stock}<strong id="stockv">${g.stock}</strong><input id="stock" type="range" min="0" max="100" value="${g.stock}"/></label><label>${q.ads}<strong id="adsv">${money(g.ads)}</strong><input id="ads" type="range" min="0" max="300" step="10" value="${g.ads}"/></label><label>${q.quality}<strong id="qualityv">${g.quality}/5</strong><input id="quality" type="range" min="1" max="5" value="${g.quality}"/></label></div><p class="modal-note">${q.priceLow}</p><button class="primary full" id="apply">ПРИМЕНИТЬ</button><button class="text-btn" id="upgrade">✦ ${q.invest} · $450</button>`);['price','stock','ads','quality'].forEach(id=>{const el=document.querySelector<HTMLInputElement>('#'+id)!;el.oninput=()=>{const v=Number(el.value);const target=document.querySelector('#'+id+'v')!;target.textContent=id==='price'||id==='ads'?money(v):id==='quality'?v+'/5':String(v)}});document.querySelector('#upgrade')?.addEventListener('click',()=>{if(g.cash>=450){g.cash-=450;g.level++;g.quality=Math.min(5,g.quality+1);g.rep=Math.min(100,g.rep+4);save();document.querySelector('#modal')?.classList.remove('open');render();toast('Витрина обновлена. Репутация выросла.')}else toast('Для улучшения витрины нужно 450 $.')});document.querySelector('#apply')!.addEventListener('click',()=>{g.price=Number((document.querySelector('#price') as HTMLInputElement).value);g.stock=Number((document.querySelector('#stock') as HTMLInputElement).value);g.ads=Number((document.querySelector('#ads') as HTMLInputElement).value);g.quality=Number((document.querySelector('#quality') as HTMLInputElement).value);document.querySelector('#modal')?.classList.remove('open');render();toast('Настройки сохранены. Заверши день, чтобы увидеть результат.');save()})}
else if(which==='city'){panel(q.city,names().map((name,i)=>'<button class="primary full" style="margin:6px 0" data-go="'+i+'">'+name+' · '+tasks()[i]+'</button>').join(''));ui.querySelectorAll<HTMLElement>('[data-go]').forEach((b,i)=>b.onclick=()=>{ui.querySelector('#modal')?.classList.remove('open');go(i)})}
else{panel(q.rivals,`<div class="rival-card"><div class="rival-logo">${p.competitor.slice(0,2)}</div><div><b>${p.competitor}</b><small>Конкурент · ${g.rep>65?'Активно борется за клиентов':'Набирает обороты'}</small></div><strong>${Math.max(1,Math.round(52+g.day*.7))}%</strong></div><p class="modal-note">Чем выше твоя репутация, тем активнее конкурент меняет цены и рекламу. Следи за качеством товара и ценами.</p><button class="primary full" id="deal">${q.deal} ↗</button>`);document.querySelector('#deal')?.addEventListener('click',()=>{panel(q.negotiate,`<div class="deal-offer"><small>ПРЕДЛОЖЕНИЕ ПОСТАВЩИКА</small><h2>УЛУЧШЕНИЕ ТОВАРА</h2><p>За ${money(180)} поставщик повысит качество товара на один уровень. Максимальный уровень — 5.</p><button class="primary full" id="accept">ПРИНЯТЬ</button><button class="text-btn" id="decline">ОТКАЗАТЬСЯ</button></div>`);document.querySelector('#accept')?.addEventListener('click',()=>{if(g.cash>=180){g.cash-=180;g.quality=Math.min(5,g.quality+1);toast('Сделка заключена.');save()}else toast('Недостаточно денег для сделки.');document.querySelector('#modal')?.classList.remove('open');render()});document.querySelector('#decline')?.addEventListener('click',()=>document.querySelector('#modal')?.classList.remove('open'))})}}
function nextDay(){const p=products[g.biz];const weatherRoll=Math.random();g.weather=weatherRoll<.15?'Rain':weatherRoll<.3?'Cloudy':'Clear';rain.visible=g.weather==='Rain';const eventRoll=Math.random();let event='';let multiplier=1;let extraCost=0;if(eventRoll<.18){event='festival';multiplier=1.38}else if(eventRoll<.32){event='supply';extraCost=90;multiplier=.82}else if(eventRoll<.45){event='trend';multiplier=1.22}else if(eventRoll<.55){event='slow';multiplier=.78}const rivalPrice=p.base*(.88+Math.random()*.3);const priceFit=Math.max(.35,1-Math.abs(g.price-p.base*.96)/(p.base*1.7));const qualityBoost=.72+g.quality*.085;const marketing=1+Math.min(g.ads/500,.6);const reputation=.7+g.rep/160;const weatherFactor=g.weather==='Rain'?.88:1;const demand=p.demand*priceFit*qualityBoost*marketing*reputation*multiplier*weatherFactor;const potential=Math.max(0,Math.round(demand*(.78+Math.random()*.45)));const sold=Math.min(g.stock,potential);const revenue=sold*g.price;const cost=sold*p.cost+g.ads+extraCost;const profit=revenue-cost;g.cash+=profit;g.stock-=sold;g.units+=sold;g.profit+=profit;g.rep=THREE.MathUtils.clamp(g.rep+(profit>0?1.5: -1)+(sold>potential*.8?1:0)+(g.quality>=4?1:0),0,100);g.day++;if(g.cash<0)g.cash=0;if(g.day%4===0&&g.cash>0){g.level++;g.rep=Math.min(100,g.rep+2)}if(event==='festival')lastReport.lesson='На фестиваль пришло много людей. В такие дни стоит увеличить запас товара.';else if(event==='supply')lastReport.lesson='Из-за задержки поставки расходы выросли. Оставляй деньги на непредвиденные траты.';else if(event==='trend')lastReport.lesson='Спрос вырос из-за нового тренда. Проверь, хватит ли товара на завтра.';else if(profit<0)lastReport.lesson='Расходы превысили выручку. Проверь цену и рекламный бюджет.';else if(sold===g.stock&&g.stock===0)lastReport.lesson='Товар закончился. Пополни запасы перед следующим днём.';else if(g.price>p.base*1.35)lastReport.lesson='Покупатели сравнивают цену и качество. Подумай, за что они готовы платить больше.';else if(g.ads>profit*.45)lastReport.lesson='На рекламу ушла значительная часть выручки. Попробуй уменьшить бюджет и сравни прибыль.';else lastReport.lesson='Сегодня продажи покрыли расходы. Попробуй изменить один параметр и сравни результаты.';lastReport={...lastReport,sold,revenue,cost,profit,demand:Math.round(demand),event};save();render();const eventText=event==='festival'?t().eventGood:event==='supply'?t().eventBad:event==='trend'?'Новый тренд повысил спрос.':event==='slow'?'Сегодня покупатели тратят меньше.':'Ситуация на рынке стабильна.';panel(t().newDay,`<div class="day-result"><div><small>${t().sales}</small><b>${sold}</b></div><div><small>ВЫРУЧКА</small><b>${money(revenue)}</b></div><div><small>${t().profit}</small><b class="${profit>=0?'positive':'negative'}">${money(profit)}</b></div></div><div class="event-banner">✳ ${eventText}</div><p class="modal-note">${lastReport.lesson}</p><p class="modal-note">${t().save}</p><button class="primary full" id="continue">ПРОДОЛЖИТЬ →</button>`);document.querySelector('#continue')?.addEventListener('click',()=>document.querySelector('#modal')?.classList.remove('open'))}
function settings(){panel('НАСТРОЙКИ',`<div class="settings-list"><button id="sound">♫ ${t().sound} <span>ВКЛ. / ВЫКЛ.</span></button><button id="mode">◐ ${g.theme==='dark'?t().light:t().dark}</button><button id="reset">↻ НАЧАТЬ ЗАНОВО</button></div><p class="modal-note">${t().save} ${t().move}</p>`);document.querySelector('#mode')?.addEventListener('click',()=>{g.theme=g.theme==='dark'?'light':'dark';document.body.classList.toggle('light',g.theme==='light');settings();save()});document.querySelector('#reset')?.addEventListener('click',()=>{if(confirm('Начать игру заново? Текущий прогресс будет потерян.')){g={...defaults};save();started=false;render();}});document.querySelector('#sound')?.addEventListener('click',()=>{soundOn=!soundOn;toast(soundOn?'Звук включён':'Звук выключен')})}
let soundOn=true;let audio:AudioContext|null=null;function blip(){if(!soundOn||!audio)return;const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(620,audio.currentTime);osc.frequency.exponentialRampToValueAtTime(360,audio.currentTime+.07);gain.gain.setValueAtTime(.035,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.08);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.085)}document.addEventListener('pointerdown',()=>{if(soundOn&&!audio)audio=new AudioContext();blip()});
// restore theme and boot
if(g.theme==='light')document.body.classList.add('light');if(g.day>1){started=false}render();

