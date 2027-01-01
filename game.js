'use strict';
{
const $=i=>document.getElementById(i),popup=()=>!!document.querySelector('dialog[open]'); // a menu, Feedback or a message from the shared kit
// ---------- worlds: name, base colour, number colour, scale, surface, behind, in front
const crater=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const rays=(n,c,a,b)=>{let s='';for(let i=0;i<n;i++)s+=`<path d="M44 ${50-a}L50 ${50-b}L56 ${50-a}Z" fill="${c}" transform="rotate(${360/n*i} 50 50)"/>`;return s};
const W=[
['Dust','#e3cfb8','#4a3020',.68,crater(28,30,5,'#c9ae92')+crater(70,72,7,'#c9ae92')],
['Pebble','#bf9a7c','#2f1a0e',.74,crater(26,64,9,'#a37e62')+crater(74,28,7,'#a37e62')],
['Comet','#c4eef0','#0b3f4a',.72,crater(30,26,8,'#e8fbfb'),'<path d="M22 24L98 -4L78 24L112 22L80 66Z" fill="#7fd0d6"/>'],
['Asteroid','#8f5231','#fff4df',.84,crater(24,34,9,'#703d22')+crater(76,70,11,'#703d22')+crater(68,18,5,'#703d22')],
['Moon','#eeeae0','#3b3a44',.86,crater(24,30,10,'#d3cdc0')+crater(78,62,9,'#d3cdc0')+crater(42,84,8,'#d3cdc0')],
['Red world','#ee6a48','#140a0c',.9,'<path d="M0 66Q30 54 56 72T100 64V84Q60 92 0 80Z" fill="#dd5735"/><ellipse cx="46" cy="9" rx="22" ry="8" fill="#fff0e4"/>'],
['Ocean world','#3f9fe6','#140a0c',.94,'<path d="M4 30Q24 6 44 18Q46 32 28 36Q22 50 6 46Z" fill="#46b86a"/><path d="M62 66Q84 56 96 66V92H66Q54 80 62 66Z" fill="#46b86a"/><path d="M52 14h30M10 74h28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>'],
['Ice giant','#86e6da','#0a4547',.96,'<path d="M0 26H100V36H0ZM0 68H100V74H0Z" fill="#b9f5ec"/><path d="M0 76H100V88H0Z" fill="#5cc9be"/>'],
['Ringed giant','#f4bf62','#4a2705',.78,'<path d="M0 24H100V34H0ZM0 70H100V82H0Z" fill="#dc9a3e"/>','<ellipse cx="50" cy="54" rx="66" ry="17" fill="none" stroke="#ffe7b5" stroke-width="7" transform="rotate(-16 50 54)"/>','<path d="M-16 54A66 17 0 0 0 116 54" fill="none" stroke="#ffe7b5" stroke-width="7" transform="rotate(-16 50 54)"/>'],
['Gas giant','#f08a5d','#2a0903',1.06,'<path d="M0 18H100V28H0ZM0 66H100V78H0Z" fill="#ffd0a6"/><path d="M0 28H100V34H0Z" fill="#dd6f48"/><ellipse cx="70" cy="74" rx="13" ry="7" fill="#d8603c"/>'],
['Sun','#ffd24a','#5a2b00',.86,'<circle cx="50" cy="50" r="33" fill="#ffe588"/>',rays(12,'#ff9a3d',38,58)],
['Blue star','#8fd6ff','#06324f',.88,'<circle cx="50" cy="50" r="32" fill="#e6f7ff"/>',rays(8,'#fff',38,62)],
['Black hole','#0a0508','#fff4df',.8,'','<circle cx="50" cy="50" r="50" fill="none" stroke="#ff7a59" stroke-width="9"/><ellipse cx="50" cy="50" rx="66" ry="13" fill="none" stroke="#ffd24a" stroke-width="7" transform="rotate(-14 50 50)"/>']];
const lv=v=>Math.min(Math.log2(v),W.length)-1;
const art=l=>{const w=W[l];return `<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 50) scale(${w[3]}) translate(-50 -50)">${w[5]||''}<g clip-path="url(#cp)"><circle cx="50" cy="50" r="42" fill="${w[1]}"/>${w[4]}${l<10?'<path fill-rule="evenodd" d="M0 0H100V100H0ZM-4 42a45 45 0 1 0 90 0a45 45 0 1 0 -90 0" fill="#1a0a20" opacity=".25"/>':''}</g>${w[6]||''}</g></svg>`};
const rock=hp=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 20L52 9L82 24L92 56L74 88L38 92L10 66Z" fill="#6d4a50"/><path d="M82 24L92 56L74 88L38 92L58 62Z" fill="#4d3038"/><path d="M22 20L52 9L46 34L26 42Z" fill="#94696c"/>${hp<2?'<path d="M50 9L42 34L60 50L44 68L52 91" fill="none" stroke="#ff7a59" stroke-width="6" stroke-linejoin="round"/>':''}</svg>`;

const wild=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4L64 34L97 38L73 61L79 94L50 78L21 94L27 61L3 38L36 34Z" fill="#ff5fa2" stroke="#fff4df" stroke-width="5" stroke-linejoin="round"/><path d="M50 4L64 34L50 52Z" fill="#ffd24a"/><path d="M97 38L73 61L50 52Z" fill="#5fe08a"/><path d="M79 94L50 78L50 52Z" fill="#4fb8ff"/><path d="M21 94L27 61L50 52Z" fill="#b58cff"/><path d="M3 38L36 34L50 52Z" fill="#ff8a4a"/><circle cx="50" cy="52" r="11" fill="#fff"/></svg>`;
const BOSS=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 16L46 4L76 10L95 36L93 68L72 93L36 96L9 76L4 42Z" fill="#7b4f58"/><path d="M76 10L95 36L93 68L72 93L36 96L62 80L80 50Z" fill="#54333d"/><path d="M20 16L46 4L40 20L16 34Z" fill="#a8767b"/><circle cx="22" cy="60" r="7" fill="#5f3a44"/><circle cx="66" cy="19" r="6" fill="#5f3a44"/><circle cx="35" cy="42" r="10" fill="#fff4df"/><circle cx="64" cy="42" r="10" fill="#fff4df"/><circle cx="37" cy="45" r="4.5" fill="#1c0d12"/><circle cx="62" cy="45" r="4.5" fill="#1c0d12"/><path d="M20 27L46 37M80 27L54 37" stroke="#2c171d" stroke-width="7" stroke-linecap="round"/><path d="M32 70Q50 56 68 70Q50 66 32 70Z" fill="#1c0d12" stroke="#1c0d12" stroke-width="4" stroke-linejoin="round"/></svg>`;

const M={
 learn:['Learn',4,"Drag a world onto its match. Nothing else moves, and you can't lose."],
 classic:['Classic',4,'The original rules, with no wild stars. Make a Sun at 2048, then keep going.'],
 meteors:['Meteors',4,'A space rock lands every 12 moves. Merge right beside it twice to smash it.'],
 boss:['Boss rounds',5,'Merge beside the giant asteroid to hurt it. Bigger merges hit harder. Beat it before its rubble fills the board.'],
 rush:['Rush',4,'60 seconds on the clock. Merging 16 or higher wins time back.'],
 daily:['Daily',4,'Everyone gets the same tiles today. No powers, just skill.'],
 big:['Big sky',5,'A roomy 5 by 5 board, for long games and black holes.'],
 friends:['Friends',4,'Everyone in the room gets the same tiles.']}; // only listed while it's in use
const calmMode=()=>D.mode==='classic'||D.mode==='friends';
const G=[
 ['triple','Triple play','Merge three pairs in one swipe'],
 ['streak','On a roll','Merge something 10 swipes in a row'],
 ['fast','Fast orbit','Make a 128 within 80 moves'],
 ['noup','Never look up','Make a 256 without once swiping up'],
 ['eight','Full collection','Have 8 different worlds on the board at once'],
 ['pure','Purist','Make a 512 without using a power'],
 ['rocks','Rock breaker','Smash 5 meteors in one game'],
 ['rush','Beat the clock','Last 3 minutes in Rush'],
 ['daily','Daily hero','Score 3,000 in a Daily game'],
 ['sun','Star maker','Make a Sun']];

// ---------- saved data
const KEY='stardust2048';
let D={mode:'classic',best:{},saves:{},goals:{},seen:1,sound:false};
const load=d=>{if(d&&d.saves)D={...D,...d}};
load(Saves.read(KEY,x=>x?.saves));
const save=()=>{if(tour!==null)return;D.saves[D.mode]=S;Saves.write(KEY,JSON.stringify(D))};
let hitT=0,tour=null,S,aim=null,first=null,running=false,last=0,paintT=0;
const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const rnd=()=>{S.rng=(S.rng+0x6D2B79F5)|0;let t=Math.imul(S.rng^S.rng>>>15,1|S.rng);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const at=(r,c)=>S.tiles.find(t=>t.r===r&&t.c===c);
const empties=()=>{const a=[];for(let r=0;r<S.n;r++)for(let c=0;c<S.n;c++)if(!at(r,c))a.push([r,c]);return a};
function spawn(v){const e=empties();if(!e.length)return;
 const w=v==null&&!calmMode()&&D.mode!=='learn'&&S.moves>=8&&!S.tiles.some(t=>t.w)&&rnd()<.05;if(w)v=1;const [r,c]=e[Math.floor(rnd()*e.length)];
 const t={id:S.id++,v:v??(rnd()<.9?2:4),r,c};if(v===0)t.hp=2;if(w)t.w=1;S.tiles.push(t);return t}
// boss: four blocked cells plus health; throws rubble as moves pass
const chunk=()=>Math.max(6,11-S.round);
function land(){let b=null;
 for(let r=0;r<S.n-1;r++)for(let c=0;c<S.n-1;c++){const sum=S.tiles.filter(t=>t.r>=r&&t.r<=r+1&&t.c>=c&&t.c<=c+1).reduce((a,t)=>a+t.v,0)+rnd()*.9;if(!b||sum<b.sum)b={r,c,sum}}
 const {r,c}=b,moved=S.tiles.filter(t=>t.r>=r&&t.r<=r+1&&t.c>=c&&t.c<=c+1).sort((a,b)=>b.v-a.v);
 S.tiles=S.tiles.filter(t=>!moved.includes(t));
 for(let i=0;i<4;i++)S.tiles.push({id:S.id++,v:0,b:1,hp:9,r:r+(i>>1),c:c+i%2});
 for(const t of moved){const e=empties();if(!e.length)break;[t.r,t.c]=e[Math.floor(rnd()*e.length)];S.tiles.push(t)}
 S.round++;const hp=10+8*S.round;S.boss={r,c,hp,max:hp,age:0}}
function hurt(d){const b=S.boss;b.hp-=d;hitT=1;if(b.hp>0)return;
 S.tiles=S.tiles.filter(t=>t.v);S.boss=null;S.next=10;S.score+=500*S.round;S.pow.zap++;toast(`Boss ${S.round} beaten! +${500*S.round} and a zap`);beep(660,.5)}
function rubble(){const near=empties().filter(([r,c])=>S.tiles.some(t=>!t.v&&Math.abs(t.r-r)+Math.abs(t.c-c)===1));if(!near.length||empties().length<2)return;
 const [r,c]=near[Math.floor(rnd()*near.length)];S.tiles.push({id:S.id++,v:0,hp:1,r,c});beep(70,.3,'sawtooth')}
// learn: drag or tap one tile onto its match
const pair=()=>{for(const a of [...S.tiles].sort((a,b)=>b.v-a.v)){const b=S.tiles.find(o=>o!==a&&o.v===a.v);if(b)return[a,b]}};
const ensure=()=>{while(!pair()&&empties().length)spawn(2)};
const unmark=()=>document.querySelectorAll('.match,.held,.pick').forEach(e=>e.classList.remove('match','held','pick'));
const mark=a=>a.forEach(t=>$('t'+t.id)?.classList.add('match'));
function join(a,b){unmark();first=null;b.v*=2;a.r=b.r;a.c=b.c;S.tiles.splice(S.tiles.indexOf(a),1);S.moves++;S.score+=b.v;tally();spawn();ensure();
 beep(180*2**(lv(b.v)/5));if(lv(b.v)+1>D.seen){D.seen=lv(b.v)+1;lists()}draw([b],[a]);save();
 if(!pair())panel('Board full','Nice work getting this far.',[['New game',fresh]]);
 else if(S.moves===10){const g=S;setTimeout(()=>{if(S===g&&tour===null&&!sheetOpen())panel("You've got it!",'In the real game you swipe, and every tile slides together.',[['Try Classic',()=>open('classic')],['Keep learning',()=>hud()]])},1100)}}
let drag=null;
const cellAt=(x,y)=>{const b=$('grid').getBoundingClientRect();return at(Math.floor((y-b.top)/b.height*S.n),Math.floor((x-b.left)/b.width*S.n))};
function grab(e){const t=cellAt(e.clientX,e.clientY);if(!t)return;
 if(first&&first!==t&&first.v===t.v&&S.tiles.includes(first)){join(first,t);return}
 unmark();first=null;drag={t,x:e.clientX,y:e.clientY,id:e.pointerId,far:false};$('t'+t.id).classList.add('held');mark(S.tiles.filter(o=>o!==t&&o.v===t.v))}
function pull(e){if(drag.id!==e.pointerId)return;const {t}=drag,x=e.clientX-drag.x,y=e.clientY-drag.y;if(Math.hypot(x,y)>10)drag.far=true;$('t'+t.id).style.transform=`translate(calc(${t.c*100}% + ${x}px),calc(${t.r*100}% + ${y}px))`}
function drop(e){const {t,far}=drag,o=e&&cellAt(e.clientX,e.clientY),el=$('t'+t.id);drag=null;
 if(far&&o&&o!==t&&o.v===t.v){el.classList.remove('held');join(t,o);return}
 el.classList.remove('held');place(el,t);
 if(!far&&e){first=t;el.classList.add('pick')}else{unmark();if(o&&o!==t)toast('Those two don\u2019t match')}}

// ---------- walkthrough: scripted boards, played with real swipes
let todo=[];
const Q=[
 ['Swipe to slide','Swipe right. Every tile slides as far as it can go.','See? They all moved together.',['right'],84,[[2,1,0],[4,2,1]]],
 ['Matching worlds merge','These two match. Swipe left to bring them together.','Two 2s became a 4. That is the whole idea.',['left'],70,[[2,1,1],[2,1,3]]],
 ['One new tile each swipe','Swipe down and watch for the new tile that fades in.','A new tile arrives after every swipe, so keep merging to make room.',['down'],30,[[4,2,0],[8,3,1],[2,1,2]],1],
 ['One merge at a time','Swipe left. The 2s join, but the new 4 waits for the next swipe. Then swipe left again.','A tile can only merge once per swipe.',['left','left'],75,[[2,1,0],[2,1,1],[4,1,2]]],
 ['Keep your biggest cornered','Line up big worlds beside it, then swipe left three times and watch the chain.','That chain is how big scores happen.',['left','left','left'],35,[[64,3,0],[32,3,1],[16,3,2],[16,3,3]]],
 ['When the board fills up','No room and no matches ends the game, but Undo, Zap or Swap can save you.','',[],0,[2,8,4,16,32,4,64,2,8,128,2,32,4,16,8,2].map((v,i)=>[v,i>>2,i%4])],
 ['Do you want sound?','Merges chime and falling rocks rumble. The music note at the top changes it any time. To play with friends, tap Pause. It’s up to you.','',[],0,[[2048,1,1],[1024,1,2],[512,2,1],[256,2,2]]]];
const ARROW={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
function step(i){tour=i;const q=Q[i];todo=[...q[3]];S={n:4,id:100,rng:7,moves:0,tiles:q[5].map(([v,r,c],k)=>({id:k+1,v,r,c}))};
 document.querySelector('main').classList.add('touring');document.querySelector('main').classList.remove('learn');
 $('over').hidden=true;$('tiles').innerHTML='';board();draw();
 $('tn').textContent=`Step ${i+1} of ${Q.length}`;$('th').textContent=q[0];$('tp').textContent=q[1];$('tback').disabled=!i;$('tback').style.opacity=i?1:.45;coach();Back.need(depth())}
function coach(){const q=Q[tour],end=tour===Q.length-1,h=$('hand');
 $('tskip').textContent=end?'Keep it quiet':'Skip';$('tgo').textContent=end?'Sound on':todo.length?'Show me':'Next';
 h.hidden=!todo.length;if(todo.length){const [x,y]=ARROW[todo[0]];h.style.cssText=`top:${q[4]}%;--x:${x};--y:${y}`;h.innerHTML=`<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(${Math.atan2(y,x)}rad)"><path d="M5 17H28M19 8l9 9-9 9"/></svg>`}
 else if(q[2])$('tp').textContent=q[2];if(reading)say()}
function tourMove(d){if(!todo.length)return;if(d!==todo[0]){toast('Try swiping '+todo[0]);return}
 const {merged,dead}=slide(d);todo.shift();if(Q[tour][6])spawn(2);if(merged.length)beep(180*2**(lv(merged[0].v)/5));draw(merged,dead);coach()}
function tourStart(){running=false;if(aim)setAim(null);save();$('menu').hidden=true;step(0)}
// read the walkthrough out loud with the phone's own voice
let reading=false;$('aloud').hidden=!Kit.speech;$('aloud').innerHTML=icon('aloud');
function say(){Kit.speak($('th').textContent.replace(/[?.!]?$/,m=>m||'.')+' '+$('tp').textContent)}
$('aloud').onclick=()=>{reading=!reading;$('aloud').setAttribute('aria-pressed',reading);reading?say():hush()};
function pickSound(on){const was=D.sound,first=!D.toured;D.sound=on;snd();if(on)beep(523,.25);else if(was)redFlash();tourEnd(D.mode);
 if(first&&$('over').hidden)panel('Ready to play?','Learn lets you drag one tile at a time. Classic is the real thing.',[['Play Classic',()=>D.mode==='classic'?hud():open('classic')],['Try Learn',()=>open('learn')]])}
function tourEnd(m){hush();reading=false;$('aloud').setAttribute('aria-pressed',false);tour=null;D.toured=true;$('hand').hidden=true;document.querySelector('main').classList.remove('touring');if(D.saves[m])D.saves[m].hist??=[];open(m)}
function fresh(){
 const daily=D.mode==='daily';
 S={n:M[D.mode][1],tiles:[],id:1,score:0,moves:0,streak:0,ups:0,used:0,cracked:0,got:64,won:false,over:false,boss:null,round:0,next:0,time:60,played:0,hist:[],day:today(),
  rng:daily?today():D.mode==='friends'&&D.room?D.room.seed:Math.floor(Math.random()*2**31),pow:daily?{undo:0,zap:0,swap:0}:{undo:3,zap:1,swap:1}};
 spawn();spawn();if(D.mode==='boss')land();if(D.mode==='learn'){for(let i=0;i<4;i++)spawn();ensure()}start()}
function start(){running=false;setAim(null);$('tiles').innerHTML='';board();draw();check();save();Back.need(depth())}
function open(mode){if(mode!=='friends'&&self.ROOM&&!ROOM.on){delete D.room;delete D.saves.friends}D.mode=mode;const s=D.saves[mode];if(s&&!(mode==='daily'&&s.day!==today())){S=s;start()}else fresh()}

// ---------- drawing
function board(){const b=$('board');b.style.setProperty('--n',S.n);size();
 let h='';for(let r=0;r<S.n;r++)for(let c=0;c<S.n;c++)h+=`<i style="transform:translate(${c*100}%,${r*100}%)"></i>`;$('grid').innerHTML=h}
const ms=()=>D.quick?110:240;
const pace=()=>{$('board').style.setProperty('--ms',ms()+'ms');$('speed').textContent=D.quick?'Speed: quick':'Speed: calm'};
const size=()=>$('board').style.setProperty('--u',(($('board').clientWidth-16)/(S?S.n:4)/100)+'px');
function look(el,t){const k=t.v+'/'+(t.hp||0)+(t.w||'');if(el.dataset.k===k)return;el.dataset.k=k;
 if(!t.v){el.innerHTML=`<div>${rock(t.hp)}</div>`;return}
 if(t.w){el.innerHTML=`<div role="img" aria-label="Wild star">${wild}</div>`;return}
 const l=lv(t.v),d=String(t.v).length;el.innerHTML=`<div>${art(l)}<b style="color:${W[l][2]};--f:${[0,38,37,33,27,23][d]||19};--m:${d>3?1.08:d>2?1.2:9}">${t.v}</b></div>`}
function place(el,t){el.style.transform=`translate(${t.c*100}%,${t.r*100}%)`}
function draw(merged=[],dead=[]){
 const box=$('tiles'),live=new Set(S.tiles.map(t=>'t'+t.id));
 for(const t of dead){const el=$('t'+t.id);if(el)place(el,t);live.add('t'+t.id)}
 if(S.boss)live.add('boss');for(const el of [...box.children])if(!live.has(el.id))el.remove();
 for(const t of S.tiles){if(t.b)continue;let el=$('t'+t.id);
  if(!el){el=document.createElement('div');el.id='t'+t.id;el.className='t new';look(el,t);place(el,t);box.append(el)}
  else{place(el,t);if(!merged.includes(t))look(el,t)}}
 if(S.boss){let el=$('boss');const b=S.boss;if(!el){el=document.createElement('div');el.id='boss';el.className='t boss new';el.innerHTML=`<div>${BOSS}<u><i></i></u></div>`;box.append(el)}
  el.style.transform=`translate(${b.c*50}%,${b.r*50}%)`;el.querySelector('i').style.width=b.hp/b.max*100+'%';if(hitT){el.className='t boss';void el.offsetWidth;el.className='t boss hit'}}
 hitT=0;clearTimeout(paintT);
 if(merged.length||dead.length)paintT=setTimeout(()=>{
  for(const t of dead)$('t'+t.id)?.remove();
  for(const t of S.tiles){const el=$('t'+t.id);if(!el)continue;look(el,t);
   if(merged.includes(t)){el.className='t';void el.offsetWidth;el.className='t pop'}}},ms());
 hud()}
const mult=()=>calmMode()?1:S.streak>=10?3:S.streak>=5?2:1;
function hud(){
 if(tour!==null)return;document.querySelector('main').classList.toggle('learn',D.mode==='learn');
 $('score').textContent=S.score.toLocaleString();
 D.best[D.mode]=Math.max(D.best[D.mode]||0,S.score);$('best').textContent=D.best[D.mode].toLocaleString();
 modes();$('mode').value=D.mode;
 $('rule').textContent=M[D.mode][2]+(D.mode==='friends'&&D.room?` Your goal: ${W[lv(D.room.goal)][0]}, at ${D.room.goal}.`:'');
 $('streak').innerHTML=S.streak>1?`Streak ${S.streak}${mult()>1?` <b>x${mult()}</b>`:''}`:'';
 for(const p of ['undo','zap','swap']){const b=$(p);b.querySelector('small').textContent=S.pow[p]+' left';b.disabled=!S.pow[p]||(p==='undo'&&!S.hist.length)}clock()}
function clock(){if(tour!==null)return;const m=S.moves,i=$('info');let s;
 if(aim)s=aim==='zap'?'Tap a tile to remove it':first?'Now tap the tile to swap it with':'Tap the first tile to swap';
 else if(D.mode==='rush')s=`${Math.ceil(S.time)} seconds${running?'':S.moves?', swipe to resume':', swipe to start'}`;
 else if(D.mode==='meteors')s=`Next rock in ${12-m%12}`;
 else if(D.mode==='learn')s=`${m} ${m===1?'merge':'merges'}`;
 else if(D.mode==='boss')s=S.boss?`Boss ${S.round}: ${S.boss.hp} health, rubble in ${chunk()-S.boss.age%chunk()}`:`Next boss in ${S.next}`;
 else s=`${m} ${m===1?'move':'moves'}`;
 if(i.textContent!==s)i.textContent=s}
function lists(){
 $('life').innerHTML=W.map((w,i)=>`<div class="${i<D.seen?'':'no'}">${art(i)}<b>${2**(i+1)}</b>${i<D.seen?w[0]:'Not yet'}</div>`).join('');
 $('goals').innerHTML=G.map(g=>{const y=D.goals[g[0]];return `<li class="${y?'yes':''}"><svg viewBox="0 0 32 32" role="img" aria-label="${y?'Done':'Not done'}"><circle cx="16" cy="16" r="13" fill="${y?'var(--sun)':'none'}" stroke="${y?'var(--sun)':'var(--soft)'}" stroke-width="2.5"/>${y?'<path d="M10 16l4 5 8-10" fill="none" stroke="var(--onsun)" stroke-width="3.5"/>':''}</svg><span>${g[1]}<small>${g[2]}</small></span></li>`}).join('');
 stats()}
let listed='';function modes(){const l=Object.keys(M).filter(k=>k!=='friends'||D.room||D.mode==='friends');if(l.join()!==listed){listed=l.join();$('mode').innerHTML=l.map(k=>`<option value="${k}">${M[k][0]}</option>`).join('')}}
let toastT;function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
// games are counted from their first move
function tally(){const st=(D.stats??={})[D.mode]??={games:0,big:0};if(!S.counted){S.counted=1;st.games++}st.big=Math.max(st.big,...S.tiles.map(t=>t.v))}
function stats(){$('stats').innerHTML='<thead><tr><th>Mode</th><th>Games</th><th>Best</th><th>Top world</th></tr></thead><tbody>'+Object.keys(M).filter(k=>k!=='friends').map(k=>{const s=D.stats?.[k],b=s?.big>1?s.big:0;return `<tr><th>${M[k][0]}</th><td>${s?.games||0}</td><td>${(D.best[k]||0).toLocaleString()}</td><td>${b?art(lv(b))+b:'None yet'}</td></tr>`}).join('')+'</tbody>'}
function win(id){if(D.goals[id])return;D.goals[id]=1;toast('Challenge done: '+G.find(g=>g[0]===id)[1]);lists()}

// ---------- sound (off until switched on)
let ac;function beep(f,d=.12,type='triangle'){if(!D.sound)return;try{ac??=new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.13,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}

// ---------- rules
const snap=()=>{const {hist,pow,got,time,played,used,counted,...k}=S;S.hist.push(JSON.stringify(k));if(S.hist.length>12)S.hist.shift()};
function slide(d){const n=S.n;
 const merged=[],dead=[];
 for(let a=0;a<n;a++){let prev=null,pos=0;
  for(let i=0;i<n;i++){
   const cell=j=>d==='left'?[a,j]:d==='right'?[a,n-1-j]:d==='up'?[j,a]:[n-1-j,a];
   const t=at(...cell(i));if(!t)continue;
   if(!t.v){prev=null;pos=i+1;continue}
   if(prev&&(prev.v===t.v||prev.w||t.w)&&!merged.includes(prev)){prev.v=Math.max(prev.v,t.v)*2;delete prev.w;merged.push(prev);t.r=prev.r;t.c=prev.c;dead.push(t);S.tiles.splice(S.tiles.indexOf(t),1);prev=null}
   else{[t.r,t.c]=cell(pos++);prev=t}}}
 return {merged,dead}}
function move(d){
 if(tour!==null)return tourMove(d);if(D.mode==='learn'){toast('Drag one tile onto its match');return}
 if(S.over||aim||!$('over').hidden)return;
 const n=S.n,before=S.tiles.map(t=>t.r+','+t.c).join(),was=JSON.stringify((({hist,pow,got,time,played,used,counted,...k})=>k)(S));
 const {merged,dead}=slide(d);
 if(!dead.length&&before===S.tiles.map(t=>t.r+','+t.c).join())return;
 S.hist.push(was);if(S.hist.length>12)S.hist.shift();
 S.moves++;if(d==='up')S.ups++;S.streak=merged.length?S.streak+1:0;
 let gain=0,sec=0,smashed=0;
 for(const t of merged){gain+=t.v;if(t.v>=16)sec+=t.v>=256?4:t.v>=64?2:1;
  for(const o of S.tiles)if(!o.v&&!o.b&&Math.abs(o.r-t.r)+Math.abs(o.c-t.c)===1&&--o.hp<=0)smashed++}
 if(smashed){S.tiles=S.tiles.filter(t=>t.v||t.hp>0);if(D.mode==='meteors')S.cracked+=smashed;gain+=100*smashed;toast((D.mode==='boss'?'Rubble':'Meteor')+' smashed! +100')}
 S.score+=gain*mult();
 if(S.boss){const b=S.boss;b.age++;const d=merged.filter(t=>S.tiles.some(o=>o.b&&Math.abs(o.r-t.r)+Math.abs(o.c-t.c)===1)).reduce((a,t)=>a+lv(t.v),0);if(d)hurt(d)}
 else if(D.mode==='boss'&&--S.next<=0){land();toast(`Boss ${S.round} lands!`);beep(60,.5,'sawtooth')}
 if(D.mode==='rush'){S.time=Math.min(90,S.time+sec);if(!running){running=true;last=performance.now()}}
 spawn();if(S.boss&&S.boss.age&&S.boss.age%chunk()===0)rubble();
 if(D.mode==='meteors'&&S.moves%12===0&&S.tiles.filter(t=>!t.v).length<3&&empties().length>1){spawn(0);beep(70,.3,'sawtooth')}
 if(merged.length)beep(180*2**(Math.max(...merged.map(t=>lv(t.v)))/5));
 // rewards and challenges
 const top=Math.max(...S.tiles.map(t=>t.v));
 if(top>S.got){S.got=top;if(D.mode!=='daily'){const p=['zap','swap','undo'][lv(top)%3];S.pow[p]++;toast(`${W[lv(top)][0]}! You earned a${p==='undo'?'n':''} ${p}`)}}
 if(lv(top)+1>D.seen){D.seen=lv(top)+1;lists()}
 if(merged.length>=3)win('triple');if(S.streak>=10)win('streak');
 if(top>=128&&S.moves<=80)win('fast');if(top>=256&&!S.ups)win('noup');
 if(new Set(S.tiles.filter(t=>t.v>1).map(t=>t.v)).size>=8)win('eight');
 if(top>=512&&!S.used)win('pure');if(S.cracked>=5)win('rocks');
 if(D.mode==='daily'&&S.score>=3000)win('daily');if(top>=2048)win('sun');
 if(D.mode==='friends'&&D.room){D.room.pct=Math.max(D.room.pct||0,Math.min(100,Math.floor(100*Math.log2(top)/Math.log2(D.room.goal))));if(top>=D.room.goal&&!D.room.done){D.room.done=1;self.ROOM?.poke()}}
 tally();draw(merged,dead);check(top);save()}
function brag(){const t=Math.max(...S.tiles.map(t=>t.v)),b=S.score>=(D.best[D.mode]||0)&&S.score>0;Kit.shareText(`I scored ${S.score.toLocaleString()} in Stardust 2048${D.mode==='classic'?'':', '+M[D.mode][0]+' mode'}, and reached ${t}.${b?' My best yet!':''}`);if($('over').hidden)check()}
const stuck=()=>!empties().length&&!S.tiles.some(t=>t.v&&[[0,1],[1,0]].some(([r,c])=>{const o=at(t.r+r,t.c+c);return o&&o.v&&(o.v===t.v||o.w||t.w)}));
function panel(title,text,btns){const o=$('over');delete o.dataset.ask;o.hidden=false;o.innerHTML=`<strong>${title}</strong><span>${text}</span><div>${btns.map((b,i)=>`<button class="${i?'':'go'}">${b[0]}</button>`).join('')}</div>`;
 o.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{o.hidden=true;btns[i][1]()})}
function check(top=0){
 $('over').hidden=true;if(D.mode==='learn')return;
 const score=D.mode==='boss'?`Score ${S.score.toLocaleString()}, bosses beaten: ${S.round-(S.boss?1:0)}`:`Score ${S.score.toLocaleString()} in ${S.moves} moves`;
 if(D.mode==='rush'&&S.time<=0){S.over=true;running=false;panel("Time's up",score,[['Play again',fresh],['Share',brag]]);return}
 if(D.mode==='friends'&&D.room&&top>=D.room.goal&&!S.won){S.won=true;running=false;panel(`You made ${lv(top)===6?'an':'a'} ${W[lv(top)][0]}!`,'That was your goal. Well done.',[['Keep going',()=>hud()],...(self.ROOM?.on?[['See the room',()=>{hud();ACTIONS.room()}]]:[]),['Share',()=>{brag();S.won=false;check(top)}]]);return}
 if(top>=2048&&!S.won){S.won=true;running=false;panel('You made a Sun!',score,[['Keep going',()=>hud()],['New game',fresh],['Share',()=>{brag();S.won=false;check(2048)}]]);return}
 if(stuck()){running=false;const b=[['New game',fresh],['Share',brag]];
  if(S.pow.undo&&S.hist.length)b.push(['Undo',undo]);if(S.pow.zap)b.push(['Zap a tile',()=>setAim('zap')]);
  panel('No moves left',D.mode==='friends'?'That’s fine. Start over with the same tiles as often as you like.':score,b);beep(110,.5)}}
function undo(){if(!S.pow.undo||!S.hist.length)return;const h=JSON.parse(S.hist.pop()),id=S.id;Object.assign(S,h);S.id=id;S.over=false;S.pow.undo--;S.used++;setAim(null);$('tiles').innerHTML='';draw();check();save()}
function setAim(a){aim=a;first=null;$('board').classList.toggle('aim',!!a);for(const p of ['zap','swap'])$(p).setAttribute('aria-pressed',a===p);document.querySelectorAll('.pick').forEach(e=>e.classList.remove('pick'));if(S)clock()}
function tap(x,y){const b=$('grid').getBoundingClientRect(),t=at(Math.floor((y-b.top)/b.height*S.n),Math.floor((x-b.left)/b.width*S.n));if(!t)return;
 if(aim==='zap'){snap();if(t.b)hurt(10);else S.tiles.splice(S.tiles.indexOf(t),1);if(!S.tiles.some(t=>t.v>1))spawn();S.pow.zap--;beep(620,.2,'square')}
 else{if(!t.v){toast('Rocks are too heavy to swap');return}
  if(!first){first=t;$('t'+t.id).classList.add('pick');clock();return}
  if(first===t){setAim('swap');return}
  snap();const f=first;[f.r,f.c,t.r,t.c]=[t.r,t.c,f.r,f.c];S.pow.swap--;beep(440,.2)}
 S.used++;setAim(null);draw();check();save()}

// ---------- controls

$('mode').onchange=e=>{const m=e.target.value;e.target.blur();if(m!==D.mode){save();open(m)}};
$('new').onclick=()=>{if(S.moves>15&&!S.over&&$('over').hidden){running=false;panel('Start over?','This game will be lost.',[['Keep playing',()=>hud()],['New game',fresh]]);$('over').dataset.ask='1'}else fresh()};
$('undo').onclick=undo;
$('hint').onclick=()=>{const p=pair();if(p&&$('over').hidden){unmark();first=null;mark(p);setTimeout(unmark,2500)}};
$('how').onclick=tourStart;
$('tskip').onclick=()=>tour===Q.length-1?pickSound(false):tourEnd(D.mode);
$('tback').onclick=()=>step(tour-1);
$('tgo').onclick=()=>{if(todo.length)tourMove(todo[0]);else if(tour<Q.length-1)step(tour+1);else pickSound(true)};
for(const p of ['zap','swap'])$(p).onclick=()=>{if($('over').hidden||stuck()){$('over').hidden=true;setAim(aim===p?null:p);if(!aim)check()}};
const menu=(o,title='Paused')=>{$('menu').hidden=!o;running=false;if(o){$('menuh').textContent=title;$('resume').textContent=title==='Paused'?'Resume':'Play';$('menup').textContent=title==='Paused'?`Score: ${S.score.toLocaleString()}. ${Object.keys(D.goals).length} of ${G.length} challenges done`:`Your ${M[D.mode][0]} game is waiting. Score: ${S.score.toLocaleString()}`;lists();$('resume').focus()}else $('board').focus({preventScroll:true});hud();save();Back.need(depth())};
const sheet=id=>{running=false;for(const s of ['menu','look'])$(s).hidden=s!==id;if(id)$(id).scrollTop=0;hud();save();Back.need(depth())};
const sheetOpen=()=>popup()||['menu','look'].some(s=>!$(s).hidden);
ACTIONS.help=()=>{help(TOPICS,'<button class="btn main" type="button" data-do="tour">Show me the walkthrough</button>');Kit.allSafe()}; // nothing a person typed is in Help, so a picture for Feedback can show it
$('helpb').onclick=$('help2').onclick=()=>ACTIONS.help();
ACTIONS.tour=()=>{close();sheet(null);tourStart()};
$('pause').onclick=()=>menu(true);$('resume').onclick=()=>menu(false);
$('speed').onclick=()=>{D.quick=!D.quick;pace();save()};
const TABS={tabg:'goals',tabl:'life',tabs3:'stats'};for(const k in TABS)$(k).onclick=()=>{for(const j in TABS){$(TABS[j]).hidden=j!==k;$(j).setAttribute('aria-pressed',j===k)}};
// ---- colors and text
const THEMES={space:['Deep space','#07403f','#042b2c','#ff7a59'],nebula:['Nebula','#4a1a47','#2c0d2b','#ff9a5c'],mars:['Mars','#6b2414','#3f1208','#ffb43d'],ocean:['Ocean','#0b3c6b','#062443','#ffb84d'],moon:['Moonlight','#e6eae6','#2f4a4c','#b0361c'],dawn:['Daybreak','#ffd3b0','#5a2a35','#a32347'],fantastic:['Fantastic','#3a0f49']};
const LOOK={color:'space',mode:'auto',size:1,font:'play',hc:false}; // mode is for menus and pop-ups. The board keeps its theme
document.querySelector('[data-o=mode]').innerHTML=Object.entries(Kit.MODES).map(([k,t])=>`<button data-v="${k}">${t}</button>`).join('');
document.querySelector('[data-o=color]').innerHTML=Object.entries(THEMES).map(([k,t])=>`<button data-v="${k}"><span class="sw" aria-hidden="true">${(k==='fantastic'?['#fff','#ffafc8','#74d7ee','#613915','#000','#e40303','#ff8c00','#ffed00','#008026','#004dff','#750787']:t.slice(1)).map(c=>`<b style="background:${c}"></b>`).join('')}</span><span>${t[0]}</span></button>`).join('');
$('eg').innerHTML=[2,64,2048].map((v,i)=>`<i>${art(lv(v))}<b style="color:${W[lv(v)][2]};--f:${[38,37,27][i]};--m:${i>1?1.08:9}">${v}</b></i>`).join('');
function dress(){const R=document.documentElement,o=D.look={...LOOK,...D.look};if(!THEMES[o.color])o.color='space';if(!Kit.MODES[o.mode])o.mode='auto';R.dataset.c=o.color;R.dataset.mode=o.mode;R.dataset.z=o.size;R.dataset.f=o.font;R.classList.toggle('hc',!!o.hc);
 for(const g of document.querySelectorAll('[data-o]'))for(const b of g.children)b.setAttribute('aria-pressed',b.dataset.v===String(o[g.dataset.o]));$('hc').setAttribute('aria-pressed',!!o.hc);
 document.querySelector('meta[name=theme-color]').content=o.hc?'#000000':THEMES[o.color][1]}
$('look').addEventListener('click',e=>{const b=e.target.closest('[data-o] button');if(!b)return;const k=b.parentNode.dataset.o;D.look[k]=k==='size'?+b.dataset.v:b.dataset.v;dress();save()});
$('hc').onclick=()=>{D.look.hc=!D.look.hc;dress();save()};$('lookreset').onclick=()=>{D.look={};dress();save()};
$('lookb').onclick=()=>{sheet('look');$('lookx').focus()};$('lookx').onclick=()=>{sheet(null);menu(true)};
// ---- games brought over from the old Claude version arrive after the # in the address; only known fields and whole numbers get in
function bring(){const m=location.hash.match(/^#from=([\w-]+)$/);if(!m)return false;try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}
 try{return take(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))))}catch(e){return false}}
function take(d){
 try{const int=(v,hi=1e9)=>Math.min(hi,Math.max(0,Math.floor(+v)||0));
  for(const k in M)if(d.best?.[k])D.best[k]=Math.max(D.best[k]||0,int(d.best[k]));
  for(const g of G)if(d.goals?.[g[0]])D.goals[g[0]]=1;
  D.seen=Math.max(D.seen,int(d.seen,W.length));if(d.toured===true)D.toured=true;
  for(const k in M){const o=d.saves?.[k],n=M[k][1];if(!o||!Array.isArray(o.tiles)||D.saves[k]?.moves>0)continue;
   const seen=new Set(),tiles=[];let id=1;
   for(const t of o.tiles.slice(0,25)){const r=int(t.r),c=int(t.c),v=int(t.v,2**30);if(r>=n||c>=n||seen.has(r*n+c)||(v>1&&!Number.isInteger(Math.log2(v))))continue;seen.add(r*n+c);
    const q={id:id++,v,r,c};if(v===1)q.w=1;if(!v){q.hp=int(t.hp,9)||1;if(t.b)q.b=1}tiles.push(q)}
   const bs=o.boss&&tiles.filter(t=>t.b).length===4?{r:int(o.boss.r),c:int(o.boss.c),hp:int(o.boss.hp)||1,max:int(o.boss.max)||1,age:int(o.boss.age)}:null;
   if(!tiles.some(t=>t.v>1)||(tiles.some(t=>t.b)&&!bs))continue;
   D.saves[k]={n,tiles,id,score:int(o.score),moves:int(o.moves),streak:int(o.streak),ups:int(o.ups),used:int(o.used),cracked:int(o.cracked),got:int(o.got)||64,won:!!o.won,over:false,boss:bs,round:int(o.round),next:int(o.next),time:Math.min(90,+o.time||60),played:int(o.played),hist:[],day:int(o.day),rng:Math.floor(+o.rng)||1,pow:{undo:int(o.pow?.undo,99),zap:int(o.pow?.zap,99),swap:int(o.pow?.swap,99)}}}
  if(M[d.mode])D.mode=d.mode;return true}catch(e){return false}}
addEventListener('hashchange',()=>{if(location.hash.startsWith('#from=')){save();if(bring()){tour=null;$('hand').hidden=true;document.querySelector('main').classList.remove('touring');lists();open(D.mode);toast('Your games and scores are here')}}});
const redFlash=()=>{const b=$('sound');b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash')};
const snd=()=>$('sound').setAttribute('aria-pressed',D.sound);
$('sound').onclick=()=>{D.sound=!D.sound;snd();if(D.sound)beep(440);else redFlash();save()};
let p0=null;const B=$('board');
B.addEventListener('pointerdown',e=>{if(e.target.closest('#over'))return;if(D.mode==='learn'&&tour===null){if(!drag){try{B.setPointerCapture(e.pointerId)}catch(_){}grab(e)}return}p0={x:e.clientX,y:e.clientY,id:e.pointerId};try{B.setPointerCapture(e.pointerId)}catch(_){}});
B.addEventListener('pointermove',e=>{if(drag){pull(e);return}if(!p0||aim||p0.id!==e.pointerId)return;const x=e.clientX-p0.x,y=e.clientY-p0.y;if(Math.max(Math.abs(x),Math.abs(y))<22)return;p0=null;move(Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up')});
B.addEventListener('pointerup',e=>{if(drag){if(drag.id===e.pointerId)drop(e);return}if(p0&&aim)tap(e.clientX,e.clientY);p0=null});B.addEventListener('pointercancel',()=>{p0=null;if(drag)drop()});
addEventListener('keydown',e=>{if(popup())return;if(sheetOpen()){if(e.key==='Escape'){sheet(null);$('board').focus({preventScroll:true})}return}if(e.target.tagName==='SELECT')return;const d={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'}[e.key];
 if(d&&!e.ctrlKey&&!e.metaKey){e.preventDefault();move(d)}else if(e.key==='Escape'&&aim){setAim(null);check()}});
setInterval(()=>{const n=performance.now();if(running&&popup()){running=false;clock()}if(running&&D.mode==='rush'){const s=Math.min(.5,(n-last)/1000);S.time-=s;S.played+=s;if(S.played>=180)win('rush');if(S.time<=0){S.time=0;setAim(null);hud();check();save()}else clock()}last=n},100);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S){running=false;hud();save()}});
const ro=new ResizeObserver(size);ro.observe(B);
let up=false,lastVer;const boot=d=>{if(up)return;up=true;load(d);lastVer=D.ver;const moved=bring();
 // the first time with stats: start them from the games already saved
 if(!D.stats){D.stats={};for(const k in M){const g=D.saves[k];if(g?.moves>0||D.best[k]){D.stats[k]={games:1,big:g?Math.max(0,...g.tiles.map(t=>t.v)):0};if(g)g.counted=1}}}
 dress();snd();pace();lists();open(M[D.mode]?D.mode:'classic');D.ver=APP.version;if(!D.toured){tourStart();return}
 save();
 if(moved)toast('Your games and scores are here');
 if(!sheetOpen()&&S.moves>0&&!S.over&&$('over').hidden)menu(true,'Welcome back')};
boot();

// ---- backups
ACTIONS.backup=()=>{kitOpen('Backup',`<p>Saves your games, scores and settings to a small file, so you can bring them back or move to a new phone.</p><button class="btn main" type="button" data-do="bksave">Save a backup</button><label class="btn filel">Bring back a backup<input type="file" id="bkload" accept=".json,application/json"></label><p class="soft small">Bringing one back replaces what’s on this phone.</p>`);Kit.allSafe();
 $('bkload').onchange=async e=>{let j=null;try{j=JSON.parse(await e.target.files[0].text())}catch(x){}
  if(j?.app!==APP.id||!j.save||typeof j.save!=='object'){close();kitToast('That isn’t a Stardust 2048 backup.');return}
  const old=D,d=j.save,int=v=>Math.min(1e9,Math.max(0,Math.floor(+v)||0));D={mode:'classic',best:{},saves:{},goals:{},seen:1,sound:d.sound===true,quick:d.quick===true,toured:true,ver:APP.version,stats:{}};
  if(!take(d)){D=old;close();kitToast('That backup couldn’t be read. Nothing was changed.');return}
  for(const k in M)if(d.stats?.[k])D.stats[k]={games:int(d.stats[k].games),big:int(d.stats[k].big)};for(const k in D.saves)D.saves[k].counted=1;
  const o=d.look||{};D.look={color:THEMES[o.color]?o.color:'space',mode:Object.hasOwn(Kit.MODES,o.mode??'')?o.mode:'auto',size:[0,1,2,3].includes(o.size)?o.size:1,font:['play','clean','clear','wide'].includes(o.font)?o.font:'play',hc:o.hc===true};
  dress();snd();pace();lists();close();sheet0();open(D.mode);kitToast('Your backup is back.')}};
const sheet0=()=>{for(const s of ['menu','look'])$(s).hidden=true};
ACTIONS.bksave=()=>{save();const o={...D,saves:Object.fromEntries(Object.entries(D.saves).map(([k,v])=>[k,{...v,hist:[]}]))},a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:APP.id,version:APP.version,save:o})],{type:'application/json'}));a.download='stardust-2048-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);close();kitToast('Backup saved to your downloads.')};
for(const s of ['menu','look'])$(s).querySelector('.top').lastElementChild.insertAdjacentHTML('beforebegin',(Kit.speech?`<button class="ico rd" type="button" data-do="read" aria-label="Read this screen aloud">${icon('aloud')}</button>`:'')+(s==='look'?Kit.talkBtn('ico'):''));
const TOPICS=[
['The basics',['Swipe, and every tile slides that way until it hits something. Two matching worlds merge into the next one up.','One new tile arrives after each swipe. Make a Sun at 2048, then keep going.']],
['Game modes',['<b>Learn:</b> drag one tile onto its match. You can’t lose.','<b>Classic:</b> the original rules.','<b>Meteors:</b> a rock lands every 12 moves. Merge right beside it twice to smash it.','<b>Boss rounds:</b> merge beside the giant asteroid to hurt it. Bigger merges hit harder.','<b>Rush:</b> 60 seconds. Merging 16 or higher wins time back.','<b>Daily:</b> the same tiles for everyone that day, with no powers.','<b>Big sky:</b> a roomy 5 by 5 board.']],
['Playing with friends',['It’s optional, and it’s on the pause screen. One person starts a room and shares its code, like DUCK42. Everyone gets the same tiles on their own device, with the original rules.','Pick your own goal: Moon at 32, Ocean world at 128, Ringed giant at 512 or Sun at 2048. You can change it any time by tapping the code at the top.','<b>Together</b> has no places or progress. The room only shows who has reached their goal.','<b>Friendly race</b> shows how far along everyone is and who gets there first. Check “Keep my progress private” and nobody sees yours.','If the board fills up, start over with the same tiles. Your best progress counts, and there’s no limit.','When the host deals another game, start it when you’re ready. Leave any time: nobody gets a message.']],
['Undo, Zap, Swap and wild stars',['Undo takes back a move. Zap removes a tile, or hits a boss for 10. Swap trades two tiles. You earn more by reaching new worlds from 128 up.','A rainbow wild star merges with any number and doubles it. Wild stars don’t appear in Learn, Classic or Friends.']],
['Tips, score and streaks',['Pick a corner and keep your biggest tile there. Swipe mostly in the two directions that push toward it.','Line up big worlds beside it in order, so one merge sets off the next.','Each merge scores the number it makes. Outside Learn, Classic and Friends, merging on 5 swipes in a row doubles your score, and 10 in a row triples it.']],
['The pause screen',['It lists your challenges, the worlds you’ve reached, and your games, best score and top world in each mode.','Colors and text has seven themes, four number sizes, four fonts and a high contrast look. Menus and messages can be System, Light or Dark. System matches your phone. The board keeps its own colors.','Speed switches between calm and quick slides.','Your phone’s Back button pauses the game, or closes what’s open. From the pause screen, press it twice to leave.','Feedback is on every screen: tap the speech bubble, or <b>Feedback</b> on the pause screen.','You can add a picture of the screen. Tap it to see all of it first. From the pause screen, it shows your game. Names and room codes are covered.']],
['Sound and reading aloud',['The music note turns sound on or off, and the game remembers your choice.','The letter A with sound waves on a screen reads it aloud in your phone’s own voice. Tap it again to stop. To change the voice or speed, use your phone’s text-to-speech settings.']],
Vote.topic('Pause, then tap <b>Vote on ideas</b>.'),
['Saving, backups and privacy',['Games, scores and challenges save by themselves on this device. There are no accounts, ads or tracking.','Playing with friends is optional. If you use a room, your name, level and progress go to the app’s private storage so the room can work, and your friends see them. If you keep your progress private, it isn’t sent at all. Rooms clear after about a day, and nothing about who won is kept.','Clearing your browser’s data erases them. Backup, on the pause screen, saves a file you can bring back on any phone.','If you send feedback, it includes your stars, your comment, the game’s version and a random number that stays the same for this game on this phone. It also says which screen, mode and settings you were using, unless you untick that. You can add a picture of the screen. It goes only if you tick its box, and names and room codes are covered. Feedback doesn’t include your name or email.',Vote.privacy]],
['Installing and updates',['<button class="btn" type="button" data-do="install">Put it on your phone</button>','When there’s an update, a message says which version you have, which one is ready and the main change. In the middle of a game, a dot on the Pause button waits instead.','It installs only when you tap Update now, and your games stay put.']]];
APP.invite='Try Stardust 2048. Swipe to merge matching worlds, from dust to a sun.';
APP.thanks='With thanks to Gabriele Cirulli, who made the original 2048, the makers of the Fredoka, Figtree, Lexend and Atkinson Hyperlegible fonts, and Kazuhiko Arase for the code that draws room QR codes. Read aloud icon by Microsoft, from Fluent System Icons.';
let touched=false;B.addEventListener('pointerdown',()=>touched=true);
APP.busy=()=>touched||tour!==null||sheetOpen();
APP.waiting=()=>{$('newb').hidden=false;$('pause').classList.add('dot');$('pause').setAttribute('aria-label','Pause. An update is ready')};
// what the optional rooms need to know about this game
self.RG={game:'stardust',noun:'game',word:'goal',easy:'128',ask:'Pick your goal',safe:'Your other games and scores stay just as you left them.',levels:{32:['Moon','32, nice and short'],128:['Ocean world','128, relaxed'],512:['Ringed giant','512, a good stretch'],2048:['Sun','2048, the full climb']},
 free:()=>tour===null&&!!D.toured&&!sheetOpen()&&$('over').hidden,active:()=>D.mode==='friends',
 start(seed,goal){sheet0();save();D.room={seed,goal:+goal,pct:0,done:0};D.mode='friends';fresh()},
 back(){sheet0();if(D.room&&D.mode!=='friends'){save();open('friends')}},
 changed(){if(!self.ROOM?.on&&D.mode!=='friends'){delete D.room;delete D.saves.friends}hud();save()},
 progress:()=>({pct:D.room?.pct||0,done:!!D.room?.done})};
// ---- the phone's Back button. The pause screen is the first screen, and leaving from it takes two presses
function depth(){return tour!==null?(D.toured?2:1)+tour:$('menu').hidden?2:1}
function goBack(){
 if(tour!==null){if(tour)step(tour-1);else if(D.toured){tourEnd(D.mode);menu(true)}else return false;return true}
 if(!$('menu').hidden)return false;
 if(!$('look').hidden){sheet(null);menu(true)}
 else if(aim){setAim(null);check()}
 else if(!$('over').hidden&&$('over').dataset.ask)$('over').querySelector('button').click();
 else menu(true);
 return true}
// Back starts once rooms.js has taken a room's code out of the address. Otherwise going back would open that link again
addEventListener('DOMContentLoaded',()=>{Back.start({back:goBack,depth});Back.need(depth())});
// ---- what Feedback can say about the game. Never the room code, a name or anything else about the person
const screenName=()=>tour!==null?`Walkthrough, step ${tour+1} of ${Q.length}`:!$('menu').hidden?$('menuh').textContent==='Paused'?'Pause':'Welcome back':!$('look').hidden?'Colors and text':!$('over').hidden?$('over').querySelector('strong').textContent:'Playing';
APP.context=()=>{const o=D.look,top=Math.max(0,...S.tiles.map(t=>t.v));
 return `Screen: ${screenName()}. ${tour===null?`Mode: ${M[D.mode][0]}. Score: ${S.score}, ${S.moves} ${S.moves===1?'move':'moves'}, biggest world ${top}.${D.mode==='rush'?` ${Math.ceil(S.time)} seconds left.`:''}${S.boss?` Boss ${S.round}.`:''} `:''}Theme: ${THEMES[o.color][0]}, menus ${Kit.MODES[o.mode]}, number size ${['Small','Medium','Large','Extra'][o.size]}, font ${{play:'Playful',clean:'Clean',clear:'Easy to read',wide:'Wide'}[o.font]}${o.hc?', high contrast':''}. Sound ${D.sound?'on':'off'}, speed ${D.quick?'quick':'calm'}.`};
Kit.startUpdates(lastVer);navigator.storage?.persist?.().catch(()=>{});
}
