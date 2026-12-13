import * as THREE from 'three';
import './style.css';

type Biz='sneakers'|'cafe'|'tech';
type Game={facade?:number;branch?:Biz;branchProfit?:number;rate?:number;staff?:boolean;hired?:boolean;joint?:number;crown?:boolean;arcade?:number;stars?:number;misses?:number;wins?:number;deck?:number[];story?:number;storyDay?:number;seed?:number;claim?:number;campaign?:number;name:string;avatar:number;biz:Biz;cash:number;rep:number;day:number;price:number;stock:number;ads:number;quality:number;level:number;units:number;profit:number;history:number[];theme:string;lang:string;weather:string;brand:string};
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
const t=()=>ru;const money=(n:number)=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('ru-RU',{maximumFractionDigits:2});let save=()=>localStorage.setItem('ml-save',JSON.stringify(g));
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
 ctx.fillStyle='#fff4da';ctx.textAlign='center';ctx.font='bold 101px sans-serif';ctx.fillText(i===1&&g.facade?(g.brand.trim()||names()[i]):names()[i],512,100,940);
 (scene.children.find(o=>o instanceof THREE.Mesh&&o.material.map?.image===ctx.canvas) as THREE.Mesh<THREE.PlaneGeometry,THREE.MeshBasicMaterial>).material.map!.needsUpdate=true;
 })
}
for(const x of [-10.65,-5.35,-2.62,2.62,5.35,10.65]){
 block(x,.25,.68,.52,.5,.5,clay);block(x,.48,.68,.6,.1,.59,cream);
 for(let j=0;j<9;j++){
 const u=x+Math.sin(j*2.39)*.205,z=.68+Math.cos(j*2.39)*.19;
 block(u,.67,z,.25,.4,.24,'#437442',j,1);
 block(u,.83+.08*Math.sin(j),z,.115,.104,.108,j%2?'#ffb420':'#e54753',0,1)
 }
}
for(const x of [-12.1,12.1,-4,4]){
 const z=Math.abs(x)>10?4.7:1.55;
 block(x,1.26,z,.078,2.52,.078,iron);block(x,.19,z,.22,.38,.22,iron);
 block(x,2.41,z,.39,.09,.39,iron);block(x,2.71,z,.32,.54,.32,'#ffde87');
 for(const a of [-.16,.16])for(const b of [-.16,.16])block(x+a,2.71,z+b,.028,.54,.028,iron);
 block(x,3,z,.5,.07,.5,iron);block(x,3.07,z,.34,.1,.34,iron);block(x,3.17,z,.12,.15,.12,iron,0,1);
}
for(const x of [-8,0,8]){
 block(x,.017,.78,1.68,.03,.87,'#663f30');
 for(const s of [-1,1]){
 block(x+s*.71,.035,.78,.038,.01,.72,cream);
 block(x,.035,.78+s*.334,1.42,.01,.036,cream)
 }
}
parts.forEach((list,k)=>{
 const m=new THREE.InstancedMesh(k?leaf:cube,mat('#ffffff'),list.length);
 list.forEach((v,i)=>{m.setMatrixAt(i,v.matrix);m.setColorAt(i,new THREE.Color(v.color))});
 m.receiveShadow=m.castShadow=true;scene.add(m)
});
const cast=[
 ['Луна','#bf7651','#38202a','#eb5143','#ffcf69','#212c43'],
 ['Лео','#e4a178','#462919','#1e83a0','#ef542d','#233656'],
 ['Майя','#884831','#201727','#f4ac22','#32c6bd','#3b2854'],
 ['Марк','#b16644','#281d22','#4d469d','#ffa728','#223642'],
 ['Алиса','#efb78e','#b94626','#208470','#c73253','#313459']
];
const ball=new THREE.SphereGeometry(1,20,14),tube=new THREE.CylinderGeometry(1,1,1,24);
const paints=new Map<string,THREE.MeshStandardMaterial>();
function piece(parent:THREE.Object3D,geo:THREE.BufferGeometry,c:string,x:number,y:number,z:number,w:number,h:number,d:number){
 if(!paints.has(c))paints.set(c,mat(c));
 const mesh=new THREE.Mesh(geo,paints.get(c)!);
 mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh);mesh.castShadow=true;return mesh
}
function character(i:number,employee=false){
 const [,skin,hair,shirt,accent,pants]=employee?['Лео','#b97750','#37231e','#fff4d8','#11655a','#1a4742']:cast[i],ink='#201a24',white='#fff7e6';
 const root=new THREE.Group(),face=new THREE.Group(),legs:THREE.Group[]=[],arms:THREE.Group[]=[];
 root.add(face);face.position.y=1.61;
 const dot=(c:string,x:number,y:number,z:number,w:number,h=w,d=w)=>piece(face,ball,c,x,y,z,w,h,d);
 const hat=(c:string,y:number,w:number,h:number,d=w)=>piece(face,tube,c,0,y,0,w,h,d);
 dot(hair,0,.07,-.075,.411,i===0?.34:.435,.387);
 dot(skin,0,0,.01,.382,.398,.356);
 dot(skin,0,-.083,.362,.048,.036,.042);
 const smile=new THREE.Mesh(new THREE.TorusGeometry(.079,.012,6,16,2.1),mat('#762f31'));
 smile.position.set(0,-.134,.326);smile.rotation.z=-2.62;face.add(smile);
 for(const side of [-1,1]){
  const x=side*.144;
  dot(skin,side*.371,-.04,0,.071,.091,.065);
  dot(ink,x,-.016,.342,.038,.06,.025);
  dot(white,x+.009,.005,.364,.012);
  dot(hair,x,.076,.336,.062,.015,.013).rotation.z=-side*.11;
  dot('#df765f',side*.222,-.096,.289,.045,.02,.014);
  if(i===2||i===0)dot('#ffd462',side*.39,-.14,.033,.035);
  if(i===3){
   const rim=new THREE.Mesh(new THREE.TorusGeometry(.11,.014,7,24),mat(ink));rim.position.set(x,-.018,.37);face.add(rim)
  }
  if(i===0||i===4)dot(hair,side*.31,-.155,-.124,.124,.367,.216);
  const leg=new THREE.Group(),arm=new THREE.Group();legs.push(leg);arms.push(arm);root.add(leg,arm);
  leg.position.set(side*.117,.635,0);arm.position.set(side*.265,1.079,0);arm.rotation.z=side*.15;
  piece(leg,tube,pants,0,-.22,0,.102,.46,.107);
  piece(leg,ball,white,0,-.53,.042,.124,.099,.19);
  piece(leg,cube,accent,0,-.464,.071,.205,.038,.18);
  piece(arm,ball,shirt,0,-.12,0,.106,.216,.127);
  piece(arm,ball,skin,0,-.337,.01,.081,.139,.088);
  piece(arm,tube,accent,0,-.315,0,.087,.052,.09);
 }
 if(i===0){
  hat(accent,.247,.577,.05);hat(accent,.397,.39,.306);hat('#b42430',.302,.38,.07);
  for(let n=0;n<5;n++)dot(white,.265+Math.sin(n*1.257)*.056,.315+Math.cos(n*1.257)*.05,.292,.039);
  dot('#ff9325',.265,.315,.329,.032)
 }else if(i===1){
  dot(accent,0,.22,-.023,.427,.272,.421);dot(accent,0,.164,.332,.37,.036,.263);dot(white,0,.3,.376,.071,.066,.025)
 }else if(i===2){
  for(const s of [-1,1])dot(hair,s*.34,.32,-.09,.233);
  for(let j=0;j<12;j++)dot(hair,.345*Math.sin(j*.52),.25,.331*Math.cos(j*.52),.114);
  hat(accent,.15,.41,.075)
 }else if(i===3){
  dot(accent,0,.241,0,.423,.271,.412);hat(accent,.181,.439,.123);
  dot(ink,0,-.01,.374,.043,.012,.014)
 }else{
  dot(accent,-.045,.289,0,.473,.179,.415).rotation.z=.22;hat(accent,.174,.404,.07);dot(accent,-.09,.473,0,.041)
 }
 piece(root,ball,shirt,0,.908,0,.292,.363,.217);
 piece(root,tube,shirt,0,.769,0,.257,.245,.21);
 piece(root,tube,accent,0,1.192,0,.195,.087,.193);
 piece(root,cube,white,0,.897,.216,.025,.421,.016);
 piece(root,ball,accent,0,.927,-.212,.207,.232,.111);
 piece(root,cube,pants,0,.927,-.315,.264,.05,.024);
 return {root,face,legs,arms}
}
const heroes=cast.map((_,i)=>character(i));
function portraits(){
 const studio=new THREE.Scene(),lens=new THREE.OrthographicCamera(-3.3,3.3,.66,-.66,.1,12);
 lens.position.set(0,1.54,5);
 studio.background=new THREE.Color('#355052');
 const key=new THREE.DirectionalLight(0xffefd7,2.5);key.position.set(3,5,4);
 studio.add(key,new THREE.HemisphereLight(0xfffaff,0xffdbcd,1.92));
 heroes.forEach(({root},i)=>{root.position.x=(i-2)*1.32;root.rotation.y=-.19;studio.add(root)});
 renderer.setSize(800,160,false);renderer.render(studio,lens);
 const urls=heroes.map((_,i)=>{
  const c=document.createElement('canvas');c.width=c.height=160;
  c.getContext('2d')!.drawImage(canvas,i*canvas.width/5,0,canvas.width/5,canvas.height,0,0,160,160);
  return c.toDataURL()
 });
 renderer.setSize(innerWidth,innerHeight);
 heroes.forEach(({root})=>{root.position.x=root.rotation.y=0;studio.remove(root)});
 return urls
}
const photos=portraits();
const avatar=new THREE.Group();scene.add(avatar);avatar.position.z=5;
function chooseAvatar(){
 avatar.clear();avatar.add(heroes[g.avatar].root);
}
function picker(){
 return '<div class="avatars">'+cast.map(([name],i)=>`<button type="button" class="av ${i===g.avatar?'on':''}" aria-pressed="${i===g.avatar}" data-avatar="${i}"><img alt="" src="${photos[i]}"/>${name}</button>`).join('')+'</div>'
}
function bindPicker(){
 ui.querySelectorAll<HTMLButtonElement>('[data-avatar]').forEach(btn=>btn.onclick=()=>{
  g.avatar=Number(btn.dataset.avatar);chooseAvatar();save();
  ui.querySelectorAll<HTMLButtonElement>('[data-avatar]').forEach(el=>{
   const chosen=Number(el.dataset.avatar)===g.avatar;
   el.classList.toggle('on',chosen);el.setAttribute('aria-pressed',String(chosen))
  })
 })
}
function walk(v:THREE.Vector3,now:number,dt:number){
 const {root,legs,arms,face}=heroes[g.avatar],moving=v.lengthSq()>0;
 const stride=moving?Math.sin(now*.016):0;
 const aim=moving?Math.atan2(v.x,v.z):.18*Math.sin(now*.001);
 avatar.rotation.y+=Math.atan2(Math.sin(aim-avatar.rotation.y),Math.cos(aim-avatar.rotation.y))*Math.min(1,dt*13);
 root.position.y=moving?Math.abs(stride)*.058:.008*(1+Math.sin(now*.004));
 legs[0].rotation.x=stride*.68;legs[1].rotation.x=-stride*.68;
 arms[0].rotation.x=-stride*.62;arms[1].rotation.x=stride*.62;
 face.rotation.z=.055*Math.sin(now*.003);
}
const parcel=new THREE.Group();scene.add(parcel);
piece(parcel,cube,'#db3447',0,0,0,.79,.64,.76);
piece(parcel,cube,'#ff5656',0,.315,0,.86,.14,.83);
for(const a of [0,Math.PI/2])piece(parcel,cube,'#ffcd32',0,.03,0,.16,.76,.85).rotation.y=a;
for(const s of [-1,1])piece(parcel,ball,'#ffce32',s*.14,.49,0,.19,.087,.114).rotation.z=s*.48;
const halo=new THREE.Mesh(new THREE.RingGeometry(.58,.65,36),new THREE.MeshBasicMaterial({color:'#fff579',side:THREE.DoubleSide}));
halo.rotation.x=-Math.PI/2;scene.add(halo);
// Three rounds per deck. Each round visits every mechanic exactly once.
const titles=[
 ['Солнце среди звёзд','Секретный ключ','Пропавший заказ'],
 ['Заказ курьера','Огни витрины','Фруктовый ряд'],
 ['Прибыль с продажи','Цена рекламы','План закупки'],
 ['Удачный кадр','Настройка радио','Печать на упаковке'],
 ['Перепутанные цены','Очередь за кофе','Срочная доставка'],
 ['Рекламная дуэль','Два поставщика','Выбор ярмарки'],
 ['Парные витрины','Потерянный багаж','Подарки для гостей'],
 ['Гость в прямом эфире','Уличный концерт','Соседская ярмарка']
];
const draw=(n:number)=>Math.floor(Math.random()*n);
function mixed<T>(values:T[],pick=draw){
 const a=values.slice();
 for(let i=a.length-1;i>0;i--){const j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function daily(){
 if(g.arcade!==1){g.deck=[];g.arcade=1;g.storyDay=undefined;g.story=undefined;g.stars=0}
 if(g.storyDay!==g.day||g.story==null){
  if(!g.deck?.length){
   const deck:number[]=[];
   const variants=titles.map(()=>mixed([0,1,2]));
   for(let round=0;round<3;round++){
    const order=mixed(titles.map((_,i)=>i));
    const previous=deck.length?deck[deck.length-1]:g.story;
    if(previous!=null&&order[0]===Math.floor(previous/3))order.reverse();
    if(g.story==null&&!round){const j=order.indexOf(0);[order[0],order[j]]=[order[j],order[0]];variants[0]=[0,1,2]}
    for(const k of order)deck.push(k*3+variants[k][round])
   }
   g.deck=deck.reverse()
  }
  g.story=g.deck.pop()!;g.storyDay=g.day;g.seed=draw(10000000);g.misses=0
 }
 save();
 parcel.visible=halo.visible=g.claim!==g.day;
 const button=document.createElement('button');button.id='extra';
 button.textContent=(parcel.visible?'🎁 Сюрприз':'✓ Готово')+'  ·  ★ '+(g.stars||0);
 button.onclick=parcel.visible?surprise:rewards;
 ui.querySelector('#hud')!.append(button)
}
function rewards(){
 panel('Звёзды района','<p class="story">У тебя ★ '+(g.stars||0)+'. Каждые 10 звёзд приносят 100 $ на развитие бизнеса. Следующий подарок появится завтра.</p>')
}
function surprise(){
 if(!started||paused()||g.claim===g.day)return;
 const id=g.story!,kind=Math.floor(id/3),v=id%3,title=titles[kind][v];
 let state=g.seed!;
 const pick=(n:number)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state/4294967296*n)};
 const shuffle=<T,>(a:T[])=>mixed(a,pick);
 const level=Math.min(2,Math.floor((g.wins||0)/6));
 const stars=()=>Math.max(1,3-(g.misses||0));
 const show=(prompt:string,labels:string[],action:(j:number)=>void,cols=1,extra='')=>{
  panel(title,'<div class="challenge"><div class="score"></div><p class="story">'+prompt+'</p>'+extra+'<div class="picks" style="grid-template-columns:repeat('+cols+',minmax(0,1fr))">'+labels.map(x=>'<button>'+x+'</button>').join('')+'</div><div class="clue" role="status"></div></div>');
  score();buttons().forEach((btn,j)=>btn.onclick=()=>action(j))
 };
 const buttons=()=>Array.from(ui.querySelectorAll<HTMLButtonElement>('.challenge .picks button'));
 function score(){ui.querySelector('.score')!.textContent='★'.repeat(stars())+'☆'.repeat(3-stars())+'   ·   За каждые 10 звёзд +100 $'}
 function clue(text:string){ui.querySelector('.clue')!.textContent=text}
 function miss(text:string){g.misses=(g.misses||0)+1;score();clue(text);save()}
 function win(lesson:string,cash=50,rep=1){
  if(g.claim===g.day)return;
  g.claim=g.day;g.wins=(g.wins||0)+1;
  const before=g.stars||0;g.stars=before+stars();
  const bonus=Math.floor(g.stars/10)>Math.floor(before/10)?100:0;
  cash+=bonus+(stars()-1)*10;
  rep=Math.min(100-g.rep,rep);g.cash+=cash;g.rep+=rep;save();render();
  panel('Задание выполнено','<div class="event-banner">★ +'+stars()+' · +'+money(cash)+(rep?' · +'+rep+' к репутации':'')+'</div><p class="story">'+lesson+'</p><p class="progress">'+(bonus?'В награду включены 100 $ за 10 звёзд. ':'')+'До следующего бонуса · ★ '+(10-g.stars%10)+'</p><button class="primary full" id="collect">Вернуться на площадь →</button>');
  ui.querySelector('#collect')!.addEventListener('click',()=>ui.querySelector('#modal')?.classList.remove('open'))
 }
 function later(ms:number,fn:()=>void){
  const node=ui.querySelector('.challenge')!;
  window.setTimeout(()=>{if(node.isConnected&&paused())fn()},ms)
 }
 function options(prompt:string,answers:string[],hint:string,lesson:string){
  const choices=shuffle(answers.map((text,k)=>({text,k})));
  show(prompt,choices.map(x=>x.text),j=>{
   if(choices[j].k===0)win(lesson);
   else{buttons()[j].disabled=true;miss(hint)}
  })
 }
 if(kind===0){
  const [item,cover,name]=[['☀','★','солнце'],['🔑','◆','ключ'],['📦','●','посылку']][v];
  const size=level===2?16:9,cols=size===16?4:3;
  const places=shuffle(Array.from({length:size},(_,j)=>j));
  let round=0;
  function reveal(){
   const target=places[round],duration=Math.max(850,1650-level*250-round*200)+Math.min(3,g.misses||0)*500;
   show('Запомни, где '+['солнце','ключ','посылка'][v]+'. Раунд '+(round+1)+' из 2.',places.map((_,j)=>j===target?item:cover),j=>{
    if(j!==target){buttons()[j].disabled=true;buttons()[j].textContent='×';miss('Попробуй ещё раз. Можно подсмотреть.');return}
    const all=buttons();all.forEach(b=>b.disabled=true);all[j].textContent=item;all[j].classList.add('found');
    later(520,()=>{if(++round===2)win('Обе находки твои! Отличная зрительная память!');else reveal()})
   },cols);
   const all=buttons();all.forEach(b=>{b.disabled=true;b.classList.add('tile')});all[target].classList.add('found');
   later(duration,()=>{
    all.forEach((b,j)=>{b.textContent=cover;b.disabled=false;b.classList.remove('found');b.setAttribute('aria-label','Ячейка '+(j+1))});
    ui.querySelector('.challenge .story')!.textContent='Где спрятали '+name+'? Раунд '+(round+1)+' из 2.';
    const help=document.createElement('button');help.className='text-btn';help.textContent='Подсмотреть ещё раз';help.onclick=()=>{miss('');reveal()};
    ui.querySelector('.challenge')!.append(help)
   })
  }
  show('Пока значок виден, запомни его место. Когда все плитки станут одинаковыми, нажми на нужную. Два раунда.',['Начать'],reveal);return
 }
 if(kind===1){
  const icons=[['✉','☎','✈','⚑'],['🟠','💎','🌸','🍀'],['🍓','🍋','🍇','🍏']][v];
  const order=Array.from({length:3+level},()=>pick(4));if(new Set(order).size===1)order[1]=(order[0]+1)%4;let step=0;
  function preview(){show('Запомни порядок слева направо.<strong>'+order.map(j=>icons[j]).join(' ')+'</strong>',['Начать'],turn)}
  function turn(){show('Повтори по порядку. '+(step+1)+' из '+order.length,icons,j=>{
   if(j!==order[step]){miss('Попробуй снова. Нужный значок подсвечен.');buttons()[order[step]].classList.add('found');return}
   if(++step===order.length)win('Заказ собран без путаницы. Клиент оставил чаевые.');else turn()
  },2,'<div class="trail">'+order.map((k,j)=>j<step?icons[k]:'○').join(' ')+'</div>')}
  preview();return
 }
 if(kind===2){
  const cost=3+pick(10),margin=2+pick(8),qty=3+pick(6),stock=2+pick(8);
  const answer=[margin,qty,qty][v];
  const prompts=[
   'Цена товара '+money(cost+margin)+', закупка '+money(cost)+'. Сколько останется с продажи до других расходов?',
   'Реклама стоит '+money(margin*qty)+'. С каждой продажи остаётся '+money(margin)+'. Сколько продаж нужно, чтобы окупить рекламу?',
   'На завтра заказано '+(qty+stock)+' шт. В запасе '+stock+'. Сколько ещё нужно заказать?'];
  options(prompts[v],[answer,answer+1,answer-1].map(n=>v?String(n):money(n)),['Вычти закупочную цену из цены продажи.','Раздели стоимость рекламы на доход с единицы.','Вычти остаток из заказа.'][v],
   ['С каждой продажи остаётся '+money(margin)+'. Эти деньги покрывают рекламу и другие расходы.',qty+' × '+money(margin)+' = '+money(qty*margin)+'. Следующая продажа уже принесёт прибыль.','Заказали ровно столько, сколько не хватало. Деньги не застряли в лишних запасах.'][v]);return
 }
 if(kind===3){
  let x=0,center=32+pick(37);const width=30-4*level;
  show(['Поймай момент для фото.','Поймай частоту радиостанции.','Поставь печать точно в центр ленты.'][v]+' Нажми, когда метка в зелёной зоне.',['Стоп!'],()=>{
   if(Math.abs(x-center)<=width/2)win(['Удачный снимок привёл новых гостей.','Эфир состоялся. Твой бренд услышал весь район.','Заказ упакован аккуратно и в срок.'][v]);
   else miss('Ещё попытка. Теперь метка движется медленнее.')
  },1,'<div class="track"><span style="left:'+(center-width/2)+'%;width:'+width+'%"></span><i></i></div>');
  const pin=ui.querySelector<HTMLElement>('.track i')!;let last=performance.now(),phase=0;
  function tick(now:number){
   if(!pin.isConnected||!paused())return;
   phase+=Math.min(80,now-last)/(1350+Math.min(4,g.misses||0)*500);last=now;
   x=100*(1-Math.abs(1-phase%2));pin.style.left=x+'%';requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick);return
 }
 if(kind===4){
  const start=pick(14)+1,vals=Array.from({length:4+level},(_,k)=>start+k*(2+v));
  const order=shuffle(vals);if(order.every((n,i)=>n===vals[i]))order.reverse();let step=0;
  show(['Расставь цены от самой низкой до самой высокой.','Выдай заказы по номерам от меньшего к большему.','Отправь заказы по срокам. Сначала самый срочный.'][v],order.map(n=>v===0?money(n):v===1?'№ '+n:n+' мин'),j=>{
   if(order[j]!==vals[step]){miss('Сначала найди наименьшее из оставшихся чисел.');return}
   buttons()[j].disabled=true;buttons()[j].textContent='✓';clue('');
   if(++step===order.length)win('Всё по порядку! Когда задачи отсортированы, проще работать без задержек.')
  },2);return
 }
 if(kind===5){
  const a=3+pick(6),b=2+pick(4),c=a*b;
  const cases=[
   ['Какой канал дешевле в расчёте на одного клиента?',['Видео: $'+c+' за '+b+' клиентов','Баннер: $'+(a+2)*b+' за '+b+' клиентов'],'Сравни затраты на одного клиента.','Видео стоит $'+a+' за клиента, баннер — $'+(a+2)+'.'],
   ['Где дешевле купить '+b+' шт. с учётом доставки?',['По $'+(a+1)+' с бесплатной доставкой','По $'+a+' плюс $'+(b+3)+' за доставку'],'Умножь цену на количество и прибавь доставку один раз.','С бесплатной доставкой выходит $'+(c+b)+'. Второе предложение на $3 дороже.'],
   ['Где больше прибыль после аренды?',['Парк: выручка $'+(c+20)+', аренда $10','Центр: выручка $'+(c+40)+', аренда $35'],'Вычти аренду из выручки.','Парк принёс $'+(c+10)+', центр — $'+(c+5)+'. Большая выручка не всегда означает большую прибыль.']
  ] as const;
  const [prompt,answers,hint,lesson]=cases[v];options(prompt,[...answers],hint,lesson);return
 }
 if(kind===6){
  const icons=[['🎩','👟','👓','🧢','👒','👛'],['🎒','🧳','👜','📦','💼','🎁'],['🌹','🍒','🎀','🍋','🍓','💎']][v].slice(0,3+level);
  const cards=shuffle([...icons,...icons]);let prev=-1,left=icons.length,busy=false,turns=0;
  show('Открывай по две карточки. Найди все пары.',cards.map(()=>'?'),j=>{
   if(busy||j===prev)return;
   const all=buttons();all[j].textContent=cards[j];
   if(prev<0){prev=j;return}
   const first=prev;prev=-1;
   if(cards[first]===cards[j]){
    all[first].disabled=all[j].disabled=true;clue('Пара найдена!');
    if(!--left)win('Все пары собраны! За аккуратную работу тебе оставили бонус.')
   }else{
    busy=true;if(++turns>icons.length)miss('Попробуй ещё раз. Запомни эти картинки.');else clue('Запомни, где лежат эти две картинки.');
    later(850,()=>{all[first].textContent=all[j].textContent='?';busy=false})
   }
  },icons.length===3?3:4);return
 }
 const prize=35+pick(31);
 show(['Блогер зовёт в эфир.','На площади концерт.','Соседи устраивают ярмарку.'][v]+' Что нужнее сегодня?',[
  ['Продать товар в эфире','Открыть киоск','Устроить распродажу'][v]+' · +'+money(prize),
  ['Рассказать о бренде','Поддержать артистов','Провести мастер-класс'][v]+' · +4 к репутации'
 ],j=>j?win('Репутация помогает привлекать покупателей в следующие дни.',0,4):win('Деньги уже на счёте. Их можно вложить в следующую кампанию.',prize,0));
 if(g.rep>=100){buttons()[1].disabled=true;clue('Репутация уже максимальная.')}
}
// weather particles
const rainGeo=new THREE.BufferGeometry();const rainN=450;const rainPos=new Float32Array(rainN*3);for(let i=0;i<rainN;i++){rainPos[i*3]=(Math.random()-.5)*60;rainPos[i*3+1]=Math.random()*22;rainPos[i*3+2]=(Math.random()-.5)*60}rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:'#d7edf4',size:.07,transparent:true,opacity:.7}));rain.visible=false;scene.add(rain);
chooseAvatar();
let started=false,goal:THREE.Vector3|null=null,visit=-1,previous=performance.now(),focus=0;
const keys=new Set<string>(),ray=new THREE.Raycaster(),floor=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const here=()=>stops.findIndex(x=>Math.hypot(x-avatar.position.x,avatar.position.z-1.6)<1.42);
// Permanent changes to the square, built once and toggled from the save.
const trim=new THREE.Group(),lights=new THREE.Group(),stand=new THREE.Group(),award=new THREE.Group();
scene.add(trim,lights,stand,award);
const gold='#ffc049',teal='#11655a';
for(const side of [-1,1]){
 piece(trim,cube,gold,side*3.43,1.56,.36,.13,3.2,.14);
 piece(trim,cube,gold,0,3.15+side*.41,.36,6.96,.07,.07);
 piece(trim,cube,teal,side*1.15,.048,1.29,.19,.04,1.65);
 for(let j=0;j<4;j++)piece(trim,ball,gold,side*1.15,.13,.61+j*.45,.09,.09,.09)
}
piece(trim,cube,'#9b2536',0,.032,1.29,2.1,.035,1.65);
for(let n=-11;n<=11;n++){
 piece(lights,ball,n%2?'#ffcd49':'#fffbd9',n*.295,2.135,1.27,.064,.064,.064)
}
const crest=new THREE.Shape();
crest.moveTo(-.86,0);
for(const [x,y] of [[-1.09,1.08],[-.49,.62],[0,1.38],[.49,.62],[1.09,1.08],[.86,0],[-.86,0]])crest.lineTo(x,y);
const crown=piece(award,new THREE.ExtrudeGeometry(crest,{depth:.15,bevelThickness:.03,bevelSize:.04,bevelSegments:2}),gold,0,0,0,1,1,1);

piece(award,cube,'#924b20',0,.02,0,1.88,.16,.44);
for(const s of [-1,0,1]){
 piece(award,ball,'#ffe085',s*1.09,s?1.08:1.38,.05,.118,.118,.118);
 piece(award,cube,s?teal:'#c52449',s*.55,.36,.19,.21,.21,.11).rotation.z=Math.PI/4;
}
award.position.set(0,7.64,-2.62);
stand.position.set(-2.28,0,1.03);
piece(stand,cube,teal,0,.49,0,1.86,.97,.88);
piece(stand,cube,cream,0,1,0,2,.1,1);
for(const s of [-1,1]){
 piece(stand,cube,gold,s*.87,1.48,-.33,.066,1,.08);
 piece(stand,tube,iron,s*.69,.21,.47,.21,.08,.21).rotation.x=Math.PI/2;
 piece(stand,ball,cream,s*.69,.21,.52,.085,.085,.045);
}
for(let j=-4;j<=4;j++)piece(stand,cube,j%2?teal:cream,j*.235,1.97,0,.236,.13,1.17).rotation.x=.1;
const placard=document.createElement('canvas');placard.width=512;placard.height=128;
const ink=placard.getContext('2d')!,signMap=new THREE.CanvasTexture(placard);
signMap.colorSpace=THREE.SRGBColorSpace;
const placardMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.12,.53),new THREE.MeshBasicMaterial({map:signMap,toneMapped:false}));
placardMesh.position.set(0,1.83,.59);stand.add(placardMesh);
const displayItems=new THREE.Group();stand.add(displayItems);
const worker=character(1,true);worker.root.position.set(1.65,0,1.04);worker.root.scale.setScalar(.87);scene.add(worker.root);
const stands:Record<Biz,{name:string;price:number;cost:number;traffic:number}>={
 cafe:{name:'КОФЕ',price:7,cost:3,traffic:39},
 sneakers:{name:'КРОССОВКИ',price:60,cost:32,traffic:6},
 tech:{name:'ГАДЖЕТЫ',price:45,cost:24,traffic:8}
};
const branchCost=1450,shiftCost=55;
function cityView(){
 trim.visible=!!g.facade;lights.visible=(g.facade||0)>1;
 stand.visible=!!g.branch;worker.root.visible=!!g.staff;award.visible=!!g.crown;
 if(!g.branch)return;
 ink.fillStyle='#09483f';ink.fillRect(0,0,512,128);ink.fillStyle='#fff5cb';ink.textAlign='center';ink.font='bold 80px sans-serif';
 ink.fillText(stands[g.branch].name,256,93,490);signMap.needsUpdate=true;
 displayItems.clear();
 for(const x of [-.57,0,.57]){
  if(g.branch==='cafe'){
   piece(displayItems,tube,cream,x,1.24,.19,.12,.32,.12);piece(displayItems,tube,iron,x,1.41,.19,.14,.05,.14)
  }else if(g.branch==='tech'){
   piece(displayItems,cube,iron,x,1.27,.17,.24,.4,.06);piece(displayItems,cube,'#55dacf',x,1.27,.21,.2,.34,.02)
  }else{
   piece(displayItems,ball,'#ff6947',x,1.2,.15,.22,.11,.14);piece(displayItems,cube,cream,x,1.11,.15,.41,.06,.24)
  }
 }
}
function stepName(){
 if(!g.facade)return 'Вывеска за $450';
 if(!g.branch)return 'Открыть киоск';
 if(!g.hired)return 'Нанять продавца';
 if(g.facade<2)return 'Установить подсветку';
 return g.crown?'★ Лидер района':'Два бизнеса в плюсе · '+(g.joint||0)+'/3'
}
function cityMenu(){
 const tier=g.facade||0,price=tier?800:450;
 const shopBtn=(id:string,label:string,cost:number)=>`<button id="${id}" class="invest" ${g.cash<cost?'disabled':''}>${label} · ${money(cost)}${g.cash<cost?' · не хватает '+money(cost-g.cash):''}</button>`;
 const b=g.branch?stands[g.branch]:null;
 const choices=(Object.keys(stands) as Biz[]).filter(key=>key!==g.biz);
 const stages=Number(tier>0)+Number(tier===2)+Number(!!b)+Number(!!g.hired);
 panel('Развитие района',`<section class="district-plan">
 <div class="summary">На счету ${money(g.cash)} · Сделано ${stages} из 4</div>
 <h3>01 · Мой магазин</h3>
 ${!tier?'<p>На фасаде появится название твоего бренда. Спрос +10%, репутация +4, качество +1 до максимума 5.</p>'+shopBtn('facade','Заказать вывеску',price):tier===1?'<p>Вывеска готова. Подсветка увеличит общий бонус к спросу с 10% до 20%.</p>'+shopBtn('facade','Установить подсветку',price):'<p>✓ Вывеска и подсветка · +20% к спросу</p>'}
 <h3>02 · ${b?'Киоск «'+b.name+'»':'Вторая точка'}</h3>
 ${!b?'<p>Выбери одно направление. Заказы и закупки идут автоматически. Аренда — $35 в день. Выбор сохраняется до сброса игры.</p>'+choices.map(key=>shopBtn('open-'+key,stands[key].name,branchCost)).join(''):
 `<p>Закупка ${money(b.cost)} за единицу. Аренда $35 в день. Более высокая цена снижает спрос.</p><div class="pricing">${[.8,1,1.25].map((rate,j)=>`<button data-rate="${j}" aria-pressed="${(g.rate??1)===j}">${['Скидка','Обычно','Премиум'][j]}<br>${money(Math.round(rate*b.price))}</button>`).join('')}</div>
 <p>Прибыль за всё время до вычета вложений — ${money(g.branchProfit||0)}. ${(g.branchProfit||0)>=branchCost?'Киоск окупился!':'До окупаемости осталось '+money(branchCost-(g.branchProfit||0))+'.'}</p>`}
 <h3>03 · Продавец Лео</h3>
 <p>Пополняет запас магазина до 60 шт. перед продажами и повышает спрос на 12%. Смена стоит $55 в день, её можно отключить. Товар оплачивается при продаже.</p>
 ${g.hired?'<button class="invest" id="shift">'+(g.staff?'Отключить смены':'Включить смены · $55 в день')+'</button>':shopBtn('hire','Нанять',200)}
 <h3>${g.crown?'★ Лидер района':'Цель · Лидер района'}</h3>
 <p>${g.crown?'Корона на крыше и премия $500 уже твои.':'Заверши все четыре улучшения и получи прибыль в обеих точках в течение трёх дней. Дни можно набирать с перерывами. Награда — корона на крыше и $500. Прогресс '+(g.joint||0)+'/3.'}</p>
 <button class="primary full" id="backCity">На площадь →</button></section>`);
 function buy(cost:number,change:()=>void,msg:string){
  if(g.cash<cost)return;
  g.cash-=cost;change();save();render();avatar.position.set(0,0,5);focus=0;toast(msg)
 }
 const on=(id:string,fn:()=>void)=>ui.querySelector('#'+id)?.addEventListener('click',fn);
 on('backCity',()=>ui.querySelector('#modal')?.classList.remove('open'));
 on('facade',()=>buy(price,()=>{
  g.facade=tier+1;g.level++;
  if(!tier){g.quality=Math.min(5,g.quality+1);g.rep=Math.min(100,g.rep+4)}
 },tier?'Подсветка включена!':'Новая вывеска готова!'));
 on('hire',()=>buy(200,()=>{g.hired=g.staff=true},'Лео вышел на смену'));
 on('shift',()=>buy(0,()=>{g.staff=!g.staff},g.staff?'Смены отключены':'Лео вышел на смену'));
 choices.forEach(key=>on('open-'+key,()=>{
  const item=stands[key];
  panel('Открыть киоск?',`<p class="story">${item.name} · Открытие ${money(branchCost)}. На счету останется ${money(g.cash-branchCost)}.</p><p class="story">Цена ${money(item.price)} · закупка ${money(item.cost)}. Аренда $35 в день. Для покрытия аренды нужно продать ${Math.ceil(35/(item.price-item.cost))} шт. в день.</p><button class="primary full" id="confirmStand">Открыть за ${money(branchCost)}</button><button class="text-btn" id="cancelStand">Вернуться к выбору</button>`);
  on('cancelStand',cityMenu);on('confirmStand',()=>buy(branchCost,()=>{g.branch=key;g.rate=1;g.branchProfit=0},'Киоск открыт! Нажми на него, чтобы изменить цену.'))
 }));
 ui.querySelectorAll<HTMLButtonElement>('[data-rate]').forEach(btn=>btn.onclick=()=>{
  g.rate=Number(btn.dataset.rate);save();
  ui.querySelectorAll<HTMLButtonElement>('[data-rate]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)))
 })
}
function settleStand(traffic:number){
 if(!g.branch)return {profit:0,sold:0,cost:0,revenue:0};
 const b=stands[g.branch],price=Math.round(b.price*[.8,1,1.25][g.rate??1]);
 const demand=b.traffic*traffic*(.75+g.rep/200)*Math.exp((1-price/b.price)*1.78);
 const sold=Math.round(demand*(.75+Math.random()*.5)),revenue=price*sold,cost=35+sold*b.cost;
 const profit=revenue-cost;g.branchProfit=(g.branchProfit||0)+profit;
 return {profit,sold,cost,revenue}
}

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
 paint();cityView();keys.clear();
 if(!started){parcel.visible=halo.visible=false;return}
 const nav=document.createElement('nav');nav.id='routes';
 nav.innerHTML=names().map((n,i)=>'<button><b>'+n+'</b><small>'+tasks()[i]+'</small></button>').join('');
 nav.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>go(i));
 ui.querySelector('#hud')!.append(nav)
 const mission=document.createElement("button");mission.id="mission";mission.textContent='↗ Развитие · '+stepName();mission.onclick=cityMenu;nav.after(mission);daily()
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
 if(parcel.visible&&ray.intersectObject(parcel,true).length){surprise();return}
 if(stand.visible&&ray.intersectObject(stand,true).length){cityMenu();return}
 const h=ray.intersectObjects(hits,false)[0];
 if(h){go(hits.indexOf(h.object as THREE.Mesh));return}
 visit=-1;goal=ray.ray.intersectPlane(floor,new THREE.Vector3());
 goal?.clamp(new THREE.Vector3(-11,0,1.25),new THREE.Vector3(11,0,8))
});
function animate(now:number){
 requestAnimationFrame(animate);
 const dt=Math.min(.15,(now-previous)/1000);previous=now;
 const pos=avatar.position;
 if(worker.root.visible){worker.face.rotation.y=.35*Math.sin(now*.0018);worker.arms[1].rotation.z=.15+Math.max(0,Math.sin(now*.001))**10*1.93}
 
 parcel.position.set(1.95,.81+.13*Math.sin(now*.003),5.2);
 parcel.rotation.y=now*.001;
 halo.position.set(parcel.position.x,.045,parcel.position.z);
 if(started&&!paused()){
 const has=(a:string,b:string)=>Number(keys.has(a)||keys.has(b));
 const v=new THREE.Vector3(has('arrowright','d')-has('arrowleft','a'),0,has('arrowdown','s')-has('arrowup','w'));
 if(v.lengthSq()){visit=-1;goal=null;v.normalize().multiplyScalar(5*dt)}
 else if(goal)v.subVectors(goal,pos).clampLength(0,6*dt);
 pos.add(v);pos.x=THREE.MathUtils.clamp(pos.x,-11,11);pos.z=THREE.MathUtils.clamp(pos.z,1.25,8);
 const avoid=(p:THREE.Vector3)=>{if(g.branch&&p.x> -3.72&&p.x< -1.03)p.z=Math.max(2.07,p.z);if(g.staff&&Math.abs(p.x-1.65)<.61)p.z=Math.max(1.86,p.z)};
 if(goal)avoid(goal);avoid(pos);
 walk(v,now,dt);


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
#ui .avatars{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:9px 0 16px}
#ui .avatars .av{color:white;background:#203438;font:bold 11px sans-serif;letter-spacing:0;border-radius:10px;width:100%;height:auto;padding:0 0 6px;overflow:hidden}
#ui .avatars img{width:100%;display:block;margin-bottom:5px}
#ui .avatars .on{background:#d7fa35;color:#14251e;outline-offset:0}
#ui #extra{position:absolute;top:66px;right:22px;pointer-events:auto;background:#ffca56;color:#2d1f17;border:1px solid #fff4bc;border-radius:18px;padding:10px 13px;font:700 13px sans-serif;box-shadow:0 3px 12px #29160224}
#ui #extra:disabled{background:#263e3c;color:white;border:0}
#ui .story{font:500 17px/1.45 sans-serif}
.story strong{display:block;text-align:center;font-size:26px;margin:22px 0}
.picks{display:grid;gap:9px;margin-top:18px}
.picks button{min-height:48px;padding:10px;border-radius:12px;background:#d7fa35;color:#192522;border:none;font:bold 16px sans-serif}
.picks button:hover{background:#ffe27e}
.picks.grid{grid-template-columns:repeat(3,1fr)}
.picks.grid button{font-size:23px}
@media(max-width:760px){#ui #extra{top:111px;right:9px;font-size:12px;padding:9px 11px}}
@media(max-height:520px){#ui #extra{top:48px;right:6px;font-size:11px;padding:8px}}
@media(max-height:820px){#intro .intro-copy{padding-top:15px;padding-bottom:15px}#intro .logo{font-size:clamp(44px,7vw,72px)}#intro .creator label{margin:9px 0}#intro .choice{min-height:60px}}
@media(prefers-reduced-motion:no-preference){
#collect{animation:prize .35s ease-out}
#modal .modal-card:has(#collect) .event-banner{animation:prize .4s ease-out}
@keyframes prize{0%{transform:scale(.75);opacity:0}70%{transform:scale(1.05)}100%{transform:scale(1)}}
}
#modal .score,#modal .progress{font:600 13px/1.5 sans-serif;color:var(--text);margin:8px 0}
#modal .clue,#modal #estimate{font:500 14px/1.42 sans-serif;margin:12px 0}
#modal .challenge .picks button{min-width:0;overflow-wrap:anywhere;touch-action:manipulation}
#modal .challenge button:disabled{opacity:.52}
#modal .challenge button.tile{font:700 26px/1 sans-serif;min-height:54px;padding:5px;background:#30435c;color:#ffe9a4;opacity:1}
#modal .challenge .picks .found{background:#ffcb46;color:#15232b;opacity:1}
#modal .challenge .tile:focus:not(:focus-visible){outline:none}
#modal .trail{font:24px/1.5 sans-serif;text-align:center}
.track{height:28px;position:relative;background:#405267;border-radius:20px;margin:26px 8px}
.track span,.track i{display:block;position:absolute;top:0;height:100%;background:#76e390}
.track i{height:44px;width:7px;top:-8px;margin-left:-3px;border-radius:5px;background:#ffb741;box-shadow:0 0 0 2px #172531}
#modal .modal-card .modal-note{font-size:13px;margin:12px 0}
#modal .day-result b{font-size:clamp(14px,4vw,21px)}
#modal .day-result>div{padding:10px 4px}
#modal .control-row input{min-height:28px}
@media(max-height:520px){#modal .modal-card:has(.challenge){padding:14px 20px;max-height:96vh}#modal .challenge .picks{gap:4px;margin-top:8px}#modal .challenge .picks button{min-height:35px;padding:5px}#modal .challenge .story,#modal .modal-card:has(.challenge) h2{margin:4px 0;font-size:15px}#modal .modal-card:has(.challenge) .eyebrow{display:none}}
#hud #mission{pointer-events:auto;border:1px solid #29331530;box-shadow:0 3px 9px #13241425;cursor:pointer;width:max-content;padding:10px 15px}
#hud #mission:hover{background:#ffde78}
#hud .district-plan{font:14px/1.4 sans-serif}
.district-plan h3{margin:18px 0 5px;font:bold 17px sans-serif}
.district-plan p{margin:6px 0 10px}
.district-plan .summary{padding:10px;background:#95b79025;border-radius:10px;font-weight:bold}
.district-plan button.invest,.pricing button{display:block;width:100%;margin:5px 0;border-radius:9px;padding:12px 6px;font:bold 13px sans-serif;background:#d7fa35;color:#14251e;border:0}
.district-plan .invest:disabled{background:#89969726;color:var(--text);cursor:default}
.pricing{display:flex;gap:4px}
.pricing button[aria-pressed=false]{background:#89969726;color:var(--text)}
@media(max-height:520px){#hud #mission{display:block;left:8px;top:48px;bottom:auto;transform:none;font-size:10px;padding:7px;max-width:49%}}
@media(max-width:760px){#hud .toast{top:155px;white-space:normal;width:max-content;max-width:88%}}
</style>
<div id="intro" class="intro ${started?'hidden':''}"><div class="intro-copy"><div class="eyebrow">✳ БИЗНЕС-СИМУЛЯТОР</div><div class="logo">MARKET<br/><span>LEAGUE</span><i>ОТКРЫТЫЙ МИР</i></div><p class="lead">${q.welcome}</p><p class="sub">${q.choose}</p><div class="creator"><label>${q.brand}<input id="brand" maxlength="14" value="${g.brand.split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;')}"/></label><div class="choices"><button class="choice ${g.biz==='sneakers'?'selected':''}" data-biz="sneakers"><b>01</b><span>✦</span>${q.sneakers}</button><button class="choice ${g.biz==='cafe'?'selected':''}" data-biz="cafe"><b>02</b><span>◉</span>${q.cafe}</button><button class="choice ${g.biz==='tech'?'selected':''}" data-biz="tech"><b>03</b><span>⌁</span>${q.tech}</button></div><div>ПЕРСОНАЖ${picker()}</div><button class="primary launch" id="launch">${q.launch} <span>↗</span></button>${g.day>1?`<button class="text-btn" id="resume">${q.resume}</button>`:''}</div></div><div class="intro-art"><div class="art-tag">ГОРОД НОВА / 2026</div><div class="art-stamp">ТВОЙ<br/>ХОД</div><div class="art-bottom">СОЗДАЙ СВОЙ БРЕНД</div></div></div>
<div id="hud" class="hud ${started?'':'hidden'}"><header class="topbar"><div class="mini-logo">M<span>/</span>L <small>ОТКРЫТЫЙ МИР</small></div><div class="district"><span class="live-dot"></span>${q.district}<small> • ${(g.weather==='Rain'?'ДОЖДЬ':g.weather==='Cloudy'?'ОБЛАЧНО':'ЯСНО')}</small></div><div class="top-actions"><button id="theme" class="icon-btn">◐</button><button id="settings" class="icon-btn">⚙</button></div></header><section class="stats"><div><small>${q.day}</small><b>${String(g.day).padStart(2,'0')}</b></div><div><small>${q.cash}</small><b>${money(g.cash)}</b></div><div><small>${q.rep}</small><b>${Math.round(g.rep)}<em>/100</em></b></div><div><small>${q.sales}</small><b>${g.units}</b></div></section><div class="bottom-ui"><div class="business-card"><div class="card-head"><div><small>${q.business}</small><h3>${g.brand.split('&').join('&amp;').split('<').join('&lt;').split('"').join('&quot;')}</h3><span class="sector">${p.label.toUpperCase()} · УР. ${g.level}</span></div><div class="brand-mark">${g.biz==='sneakers'?'✦':g.biz==='cafe'?'◉':'⌁'}</div></div><div class="metrics"><div><small>${q.profit}</small><b class="${lastReport.profit>=0?'positive':'negative'}">${money(lastReport.profit)}</b></div><div><small>${q.demand}</small><b>${Math.round(lastReport.demand||p.demand)}%</b></div></div><div class="bar"><span style="width:${g.rep}%"></span></div><div class="card-actions"><button class="action active" data-panel="business">▦ ${q.shop}</button><button class="action" data-panel="city">⌖ ${q.city}</button><button class="action" data-panel="rivals">⇄ ${q.rivals}</button></div></div><div class="playbook"><div class="play-head"><span>✳ ${q.tip}</span><small>01 / 03</small></div><p>${lastReport.lesson||q.hint}</p><button class="primary" id="next">${q.next} <span>→</span></button></div></div><div class="controls-hint">⌨ ${q.move}</div><div class="toast" id="toast"></div><div class="modal" id="modal"></div><div class="touch-controls"><button id="up">▲</button><div><button id="left">◀</button><button id="down">▼</button><button id="right">▶</button></div></div></div>`;
wire();routes();}
function wire(){const $=(s:string)=>ui.querySelector(s);ui.querySelectorAll<HTMLElement>('[data-biz]').forEach(b=>b.onclick=()=>{g.brand=(ui.querySelector('#brand') as HTMLInputElement).value;const selected=b.dataset.biz as Biz;if(selected===g.branch){alert('Это направление уже занимает киоск. Выбери другое.');return}if(g.biz!==selected){g.biz=selected;g.price=products[g.biz].base;}render()});bindPicker();$('#launch')?.addEventListener('click',()=>{g.brand=(($('#brand') as HTMLInputElement).value||'МОЙ БРЕНД').toUpperCase();start()});$('#resume')?.addEventListener('click',start);$('#theme')?.addEventListener('click',()=>{g.theme=g.theme==='dark'?'light':'dark';document.body.classList.toggle('light',g.theme==='light')});$('#settings')?.addEventListener('click',settings);$('#next')?.addEventListener('click',()=>nextDay());ui.querySelectorAll<HTMLElement>('[data-panel]').forEach(b=>b.onclick=()=>openPanel(b.dataset.panel!));ui.querySelectorAll<HTMLElement>('.touch-controls button').forEach(b=>{const k=b.id==='up'?'w':b.id==='down'?'s':b.id==='left'?'a':'d';b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys.delete(k)))})}
function openPanel(which:string){const q=t(),p=products[g.biz];if(which==='business'){panel(q.market,`<div class="control-row"><label>${q.price}<strong id="pricev">${money(g.price)}</strong><input id="price" type="range" min="${Math.round(p.cost*1.1)}" max="${Math.round(p.base*2.2)}" value="${g.price}"/></label><label>${q.stock}<strong id="stockv">${g.stock}</strong><input id="stock" type="range" min="0" max="100" value="${g.stock}"/></label><label>${q.ads}<strong id="adsv">${money(g.ads)}</strong><input id="ads" type="range" min="0" max="300" step="10" value="${g.ads}"/></label><label>${q.quality}<strong id="qualityv">${g.quality}/5</strong><small>Повысить можно у поставщика на рынке</small></label></div><div id="estimate" aria-live="polite"></div><button class="primary full" id="apply">ПРИМЕНИТЬ</button><button class="text-btn" id="upgrade">↗ Развитие района</button>`);function estimate(){
 const val=(id:string)=>Number(ui.querySelector<HTMLInputElement>('#'+id)!.value);
 const margin=val('price')-p.cost;
 const count=Math.ceil(val('ads')/margin-1e-9);
 ui.querySelector('#estimate')!.textContent='С продажи остаётся '+margin.toLocaleString('ru-RU',{maximumFractionDigits:2})+' $. '+(count?'Чтобы окупить рекламу, нужно продать '+count+' шт.':'Сегодня реклама без затрат.')+(Math.max(val('stock'),g.staff?60:0)<count?' Запаса не хватит.':'')+(g.staff?' Лео доведёт запас минимум до 60 шт. Смена — $55.':'')+' Товар оплачивается при продаже.'
 }
 estimate();['price','stock','ads'].forEach(id=>{const el=document.querySelector<HTMLInputElement>('#'+id)!;el.oninput=()=>{const v=Number(el.value);const target=document.querySelector('#'+id+'v')!;target.textContent=id==='price'||id==='ads'?money(v):id==='quality'?v+'/5':String(v);estimate()}});document.querySelector('#upgrade')?.addEventListener('click',cityMenu);document.querySelector('#apply')!.addEventListener('click',()=>{g.price=Number((document.querySelector('#price') as HTMLInputElement).value);g.stock=Number((document.querySelector('#stock') as HTMLInputElement).value);g.ads=Number((document.querySelector('#ads') as HTMLInputElement).value);document.querySelector('#modal')?.classList.remove('open');render();toast('Настройки сохранены. Заверши день, чтобы увидеть результат.');save()})}
else if(which==='city'){panel(q.city,names().map((name,i)=>'<button class="primary full" style="margin:6px 0" data-go="'+i+'">'+name+' · '+tasks()[i]+'</button>').join(''));ui.querySelectorAll<HTMLElement>('[data-go]').forEach((b,i)=>b.onclick=()=>{ui.querySelector('#modal')?.classList.remove('open');go(i)})}
else{panel(q.rivals,`<div class="rival-card"><div class="rival-logo">${p.competitor.slice(0,2)}</div><div><b>${p.competitor}</b><small>Ориентир цены</small></div><strong>${money(p.base)}</strong></div><p class="modal-note">Цена выше обычной снижает спрос. Сравни свою цену с ориентиром для этой категории.</p><button class="primary full" id="deal">${q.deal} ↗</button>`);document.querySelector('#deal')?.addEventListener('click',()=>{if(g.quality>=5){panel('Качество 5 из 5','У тебя уже максимальное качество.');return}panel(q.negotiate,`<div class="deal-offer"><small>ПРЕДЛОЖЕНИЕ ПОСТАВЩИКА</small><h2>УЛУЧШЕНИЕ ТОВАРА</h2><p>За ${money(180)} поставщик повысит качество товара на один уровень. Максимальный уровень — 5.</p><button class="primary full" id="accept">ПРИНЯТЬ</button><button class="text-btn" id="decline">ОТКАЗАТЬСЯ</button></div>`);document.querySelector('#accept')?.addEventListener('click',()=>{if(g.quality>=5){panel('Качество 5 из 5','У тебя уже максимальное качество.');return}if(g.cash>=180){g.cash-=180;g.quality=Math.min(5,g.quality+1);save();render();toast('Качество выросло до '+g.quality+' из 5.')}else panel('Не хватает денег','Для сделки нужно 180 $.')});document.querySelector('#decline')?.addEventListener('click',()=>document.querySelector('#modal')?.classList.remove('open'))})}}
function nextDay(force=false){
 if(!g.stock&&!force&&!g.staff){
 panel('Полки пусты','<p class="story">Без товара продаж не будет. Реклама обойдётся в '+money(g.ads)+'.</p><button class="primary full" id="refill">Пополнить запасы</button><button class="text-btn" id="skip">Всё равно завершить день</button>');
 ui.querySelector('#refill')!.addEventListener('click',()=>openPanel('business'));
 ui.querySelector('#skip')!.addEventListener('click',()=>nextDay(true));return
 }
 const p=products[g.biz];const weatherRoll=Math.random();g.weather=weatherRoll<.15?'Rain':weatherRoll<.3?'Cloudy':'Clear';rain.visible=g.weather==='Rain';const eventRoll=Math.random();let event='';let multiplier=1;let extraCost=0;if(eventRoll<.18){event='festival';multiplier=1.38}else if(eventRoll<.32){event='supply';extraCost=90;multiplier=.82}else if(eventRoll<.45){event='trend';multiplier=1.22}else if(eventRoll<.55){event='slow';multiplier=.78}const priceFit=Math.max(.08,Math.exp((1-g.price/p.base)*1.48));const qualityBoost=.72+g.quality*.085;const marketing=1+Math.min(g.ads/500,.6);const reputation=.7+g.rep/160;const weatherFactor=g.weather==='Rain'?.88:1;const replenished=g.staff?Math.max(0,60-g.stock):0;
 g.stock+=replenished;
 const wages=g.staff?shiftCost:0;
 const kiosk=settleStand(multiplier*weatherFactor);
 const demand=(1+(g.facade||0)*.1)*(g.staff?1.12:1)*p.demand*priceFit*qualityBoost*marketing*reputation*multiplier*weatherFactor;const potential=Math.max(0,Math.round(demand*(.78+Math.random()*.45)));const sold=Math.min(g.stock,potential);const revenue=sold*g.price;const cost=sold*p.cost+g.ads+extraCost+wages;
 const storeProfit=revenue-cost;
 const profit=storeProfit+kiosk.profit;
 const milestone=!!(g.branch&&g.hired&&g.facade===2&&!g.crown&&storeProfit>0&&kiosk.profit>0);
 if(milestone)g.joint=(g.joint||0)+1;
 const unlocked=milestone&&g.joint===3;
 if(unlocked){g.crown=true;g.cash+=500}
 g.cash+=profit;g.stock-=sold;g.units+=sold+kiosk.sold;g.profit+=profit;g.rep=THREE.MathUtils.clamp(g.rep+(profit>0?1.5: -1)+(sold>potential*.8?1:0)+(g.quality>=4?1:0),0,100);g.day++;const rescue=Math.max(0,-g.cash);if(rescue)g.cash=0;if(g.day%4===0&&g.cash>0){g.level++;g.rep=Math.min(100,g.rep+2)}if(!g.stock&&g.staff)lastReport.lesson='Лео пополнит запасы перед следующей сменой.';else if(!g.stock)lastReport.lesson='Товар закончился. Пополни запас в магазине.';else if(event==='festival')lastReport.lesson='На фестиваль пришло много людей. В такие дни стоит увеличить запас товара.';else if(event==='supply')lastReport.lesson='Из-за задержки поставки расходы выросли. Оставляй деньги на непредвиденные траты.';else if(event==='trend')lastReport.lesson='Спрос вырос из-за нового тренда. Проверь, хватит ли товара на завтра.';else if(storeProfit<0)lastReport.lesson='Расходы превысили выручку. Проверь цену и рекламный бюджет.';else if(g.price>p.base*1.35)lastReport.lesson='Покупатели сравнивают цену и качество. Подумай, за что они готовы платить больше.';else if(g.ads>storeProfit*.45&&g.ads>0)lastReport.lesson='На рекламу ушла значительная часть выручки. Попробуй уменьшить бюджет и сравни прибыль.';else lastReport.lesson='Сегодня продажи покрыли расходы. Попробуй изменить один параметр и сравни результаты.';lastReport={...lastReport,sold:sold+kiosk.sold,revenue:revenue+kiosk.revenue,cost:cost+kiosk.cost,profit,demand:Math.round(demand),event};save();render();const eventText=event==='festival'?t().eventGood:event==='supply'?t().eventBad:event==='trend'?'Новый тренд повысил спрос.':event==='slow'?'Сегодня покупатели тратят меньше.':'Ситуация на рынке стабильна.';panel(t().newDay,`<div class="day-result"><div><small>${t().sales}</small><b>${sold+kiosk.sold}</b></div><div><small>ВЫРУЧКА</small><b>${money(revenue+kiosk.revenue)}</b></div><div><small>${t().profit}</small><b class="${profit>=0?'positive':'negative'}">${money(profit)}</b></div></div><div class="event-banner">✳ ${unlocked?'Лидер района! Корона на крыше и +500 $':eventText}</div><p class="modal-note">${lastReport.lesson}</p><p class="modal-note">${milestone?'★ Обе точки в плюсе · '+g.joint+'/3<br>':''}
 <b>Магазин · прибыль ${money(storeProfit)}</b><br>Продано ${sold} шт. · Выручка ${money(revenue)}<br>Расходы · ${money(cost)}<br>Товар ${money(sold*p.cost)} · Реклама ${money(g.ads)}${extraCost?" · Задержка "+money(extraCost):""}${g.staff?'<br>Смена '+money(wages)+' · Лео добавил '+replenished+' шт.':''}<br>Остаток · ${g.stock} шт.${potential>sold?"<br>Не хватило товара ещё на "+(potential-sold)+" продаж.":""}</p>${g.branch?`<p class="modal-note"><b>Киоск · прибыль ${money(kiosk.profit)}</b><br>Продано ${kiosk.sold} шт. · Выручка ${money(kiosk.revenue)}<br>Расходы ${money(kiosk.cost)}, включая аренду $35</p>`:""}${rescue?'<p>Помощь при убытке · '+money(rescue)+'</p>':''}${g.stock||g.staff?"":'<button class="primary full" id="refill">Пополнить запасы →</button>'}<button class="primary full" id="continue">ПРОДОЛЖИТЬ →</button>`);ui.querySelector('#refill')?.addEventListener('click',()=>openPanel('business'));document.querySelector('#continue')?.addEventListener('click',()=>document.querySelector('#modal')?.classList.remove('open'))}
function settings(){panel('НАСТРОЙКИ',`ПЕРСОНАЖ${picker()}<div class="settings-list"><button id="sound">♫ ${t().sound} <span>ВКЛ. / ВЫКЛ.</span></button><button id="mode">◐ ${g.theme==='dark'?t().light:t().dark}</button><button id="reset">↻ НАЧАТЬ ЗАНОВО</button></div><p class="modal-note">${t().save} ${t().move}</p>`);bindPicker();document.querySelector('#mode')?.addEventListener('click',()=>{g.theme=g.theme==='dark'?'light':'dark';document.body.classList.toggle('light',g.theme==='light');settings();save()});document.querySelector('#reset')?.addEventListener('click',()=>{if(confirm('Начать игру заново? Текущий прогресс будет потерян.')){g={...defaults};chooseAvatar();save();started=false;render();}});document.querySelector('#sound')?.addEventListener('click',()=>{soundOn=!soundOn;toast(soundOn?'Звук включён':'Звук выключен')})}
let soundOn=true;let audio:AudioContext|null=null;function blip(){if(!soundOn||!audio)return;const osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(620,audio.currentTime);osc.frequency.exponentialRampToValueAtTime(360,audio.currentTime+.07);gain.gain.setValueAtTime(.035,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.08);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.085)}document.addEventListener('pointerdown',()=>{if(soundOn&&!audio)audio=new AudioContext();blip()});
// restore theme and boot
if(g.theme==='light')document.body.classList.add('light');if(g.day>1){started=false}render();

