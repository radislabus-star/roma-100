// The islands share the reef, animal illustrations and audio settings with word play.
(() => {
'use strict';
const room=$('islands'), map=$('islandMap'), game=$('islandGame'), board=$('islandBoard');
const back=$('islandBack'), title=$('islandTitle'), note=$('islandNote'), cue=$('islandCue');
const next=$('islandNext'), help=$('islandHint'), family=$('islandFamily');
const rounds=6, storageKey='romas.islands.1';
const modes={
 ...VOYAGE.modes,
 count:['Счёт','РЫБА','Коснись каждого друга и посчитай.','Посчитай, сколько пальцев у тебя на одной руке.'],
 shadow:['Тени','КРАБ','Посмотри на форму. Сравни хвостики и лапки.','Покажи руками тень зайчика на стене.'],
 memory:['Пары','ОСЬМИНОГ','Запомни, где спрятались друзья.','Попроси взрослого спрятать одну из трёх игрушек. Что пропало?'],
 pattern:['Узоры','МЕДУЗА','Смотри, как повторяются картинки.','Хлопни, топни, хлопни, топни. Что дальше?'],
 compare:['Стайки','ДЕЛЬФИН','Сравни две стайки. Посчитай друзей в каждой.','Положи две ложки и три кубика. Чего больше?']
};
const sea=['РЫБА','КРАБ','ОСЬМИНОГ','КИТ','МЕДУЗА','ДЕЛЬФИН','СКАТ','МОРЖ','ТЮЛЕНЬ','АКУЛА'];
const prompts={
 ...VOYAGE.prompts,
 count:'Сколько здесь друзей? Выбери число.', more:'Где больше друзей?', less:'Где меньше друзей?',
 shadow:'Кто здесь спрятался? Найди по тени.', pattern:'Кто следующий? Продолжи ряд.',
 memory:'Открой две одинаковые картинки.'
};
let progress={};
try{
 const raw=JSON.parse(localStorage.getItem(storageKey));
 for(const k in modes)if(Number.isInteger(raw?.[k])&&raw[k]>=0&&raw[k]<=rounds)progress[k]=raw[k]
}catch{}
let mode='',level=0,won=false,request='map',muted=false,assist=null,attempts=0;
let timer=0, hintTimer=0, dispose=[], replay=null, source='', aided=false,asked=false;
let group=VOYAGE.read('group',0);
if(![0,1,2].includes(group))group=0;
const visited=()=>Object.keys(modes).filter(k=>countDone(k)>0).length;
const friends=()=>['КИТ','РЫБА','СКАТ','МЕДУЗА','КРАБ','АКУЛА','ОСЬМИНОГ','ДЕЛЬФИН','МОРЖ','ТЮЛЕНЬ'].slice(0,visited()+1);
let context;
const playing=new Set();
function tone(frequency,seconds=.28){
 if(!fxLevel||document.hidden)return;
 try{
  context??=new (window.AudioContext||window.webkitAudioContext)();
  if(context.state!=='running')context.resume().catch(()=>{});
  const t=context.currentTime,amp=fxLevel*.0017;
  const g=context.createGain(),o=context.createOscillator();
  o.frequency.value=frequency;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.014);
  g.gain.exponentialRampToValueAtTime(.0001,t+seconds);
  o.connect(g);g.connect(context.destination);playing.add(o);
  o.onended=()=>{playing.delete(o);o.disconnect();g.disconnect()};
  o.start(t);o.stop(t+seconds+.01)
 }catch{}
}
function silence(){for(const o of playing)o.stop();playing.clear()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
function common(){
 return {board,level,win,wrong,say:sayIsland,picture,svg,icon,tone,note,popUp:pop,
  assist:fn=>assist=fn,dispose:fn=>dispose.push(fn),listen:fn=>replay=fn,
  soft:VOYAGE.stats(mode).support&&source!=='practice'}
}
const star=icon('star');
const picture=name=>'<span class="isPhoto">'+draw(name)+'</span>';
const chooseAnimals=(n,pool=sea)=>mix([...pool]).slice(0,n);
const countDone=k=>progress[k]||0;
const svg=(body,viewBox='0 0 240 158')=>`<svg aria-hidden="true" viewBox="${viewBox}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

// A tiny sandy reef with a different host on every island.
function atoll(k){
 const palm=`<path d="M56 107Q59 80 38 53" stroke="#925633" stroke-width="10"/>
 <path d="M54 103Q58 76 37 53" stroke="#eaa95b" stroke-width="6" stroke-dasharray="6 4"/>
 <path d="M38 52Q14 39 5 64Q23 50 38 57Q15 54 22 82Q25 66 40 56Q61 56 70 76Q73 50 41 52" fill="#14906c"/>
 <path d="M39 54Q19 27 3 48Q24 43 39 54Q22 25 37 19Q37 34 41 51Q46 25 71 33Q55 36 42 53Q63 37 76 56Q58 49 39 54" fill="#a3e663"/>
 <circle cx="35" cy="56" r="5" fill="#b56634"/><circle cx="43" cy="57" r="5" fill="#864a26"/>`;
 const sand=svg(`<ellipse cx="120" cy="125" rx="119" ry="29" fill="#18c6c5" opacity=".8"/>
 <ellipse cx="120" cy="121" rx="110" ry="26" fill="#adffef"/>
 <path d="M14 117C18 84 190 72 215 107C256 145 41 158 14 117" fill="#e99f53"/>
 <ellipse cx="118" cy="112" rx="104" ry="24" fill="#ffdf91"/>
 <path d="M22 111Q35 93 86 91M145 90Q201 91 214 110" stroke="#fff4ba" stroke-width="5"/>
 <g transform="${['shadow','pattern'].includes(k)?'translate(240 0) scale(-1 1)':''}">${palm}
 <path d="M28 115Q16 88 47 101Q58 68 75 97Q82 90 97 113" fill="#23b28d"/>
 <path d="M44 114Q29 90 56 107Q63 89 78 112M161 109Q170 82 182 99Q206 78 207 113" fill="#9ae965"/>
 <path d="M192 111l-4-17m3 9 10-10m-13 6-9-5" stroke="#ff786b" stroke-width="6"/></g>
 <ellipse cx="122" cy="117" rx="51" ry="7" fill="#b76338" opacity=".24"/>
 <path d="M24 139Q31 143 43 143M186 146Q200 144 208 140" stroke="#bffffc" stroke-width="3"/>`);
 return `<span class="isLand">${sand}${picture(modes[k][1])}</span>`
}
const speaker=svg('<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" stroke-width="2"/>','0 0 24 24');
const silent=svg('<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 9l6 6m0-6-6 6" stroke="currentColor" stroke-width="2"/>','0 0 24 24');
function audioState(){
 const off=muted||!voiceLevel||!promptsOn||typeof ISLAND_VOICE==='undefined';
 const btn=$('islandMute');
 btn.innerHTML=off?silent:speaker;
 btn.setAttribute('aria-label',off?'Включить голос':'Выключить голос');
 btn.title=btn.getAttribute('aria-label');
 btn.disabled=typeof ISLAND_VOICE==='undefined';
 $('islandSpeak').disabled=off||mode==='parents';
}
function sayIsland(id){
 stopPrompt();
 if(!id||muted||!promptsOn||!voiceLevel||document.hidden||typeof ISLAND_VOICE==='undefined'||!ISLAND_VOICE[id])return;
 promptPlayer.src='data:audio/mpeg;base64,'+ISLAND_VOICE[id];
 promptPlayer.volume=voiceLevel/100;
 promptPlayer.play().catch(()=>{})
}
$('islandMute').onclick=()=>{
 if(!promptsOn||!voiceLevel){
  promptsOn=true;if(!voiceLevel)voiceLevel=70;
  applyMix();save();muted=false
 }else muted=!muted;
 audioState();sayIsland(request)
};
$('islandSpeak').onclick=()=>{if(replay&&!won)replay();else sayIsland(request)};
function clear(){
 clearTimeout(timer);clearTimeout(hintTimer);assist=null;replay=null;
 for(const cleanup of dispose)cleanup();
 dispose=[];silence();won=false;room.scrollTop=0;
 $('islandQuestion').hidden=$('islandTools').hidden=false;
 board.removeAttribute('data-game');
 $('islandSpeak').hidden=$('islandMute').hidden=false;
 stopPrompt();fx.clear();clearFeedback();
 board.replaceChildren();note.textContent=''
}
function showMap(announce='map'){
 clear();source=mode='';game.hidden=true;map.hidden=false;audioState();
 title.textContent='Выбери остров';back.querySelector('span').textContent='Меню';
 const total=Object.keys(modes).reduce((sum,k)=>sum+countDone(k),0);
 map.innerHTML=`<div class="voyTabs">
 ${VOYAGE.groups.map(([label],i)=>`<button data-group="${i}" aria-pressed="${i===group}">${label}</button>`).join('')}
 <span class="isScore">${star} ${total} из ${rounds*Object.keys(modes).length}</span></div>
 <div class="isChart">
 ${svg('<path d="M172 145Q500 14 828 145T668 410Q500 483 332 410T172 145" stroke="#dbffef" opacity=".65" stroke-width="4" stroke-dasharray="6 14"/>','0 0 1000 550')}
 <svg class="isNarrow" aria-hidden="true" viewBox="0 0 360 660" preserveAspectRatio="none" fill="none">
  <path d="M92 101Q180 42 268 101T268 325Q180 265 92 325T180 555Q316 545 268 325" stroke="#dcfff8" stroke-opacity=".52" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 10"/>
 </svg>
 ${VOYAGE.groups[group][1].map(k=>`<button data-mode="${k}">${atoll(k)}<span class="isName">${modes[k][0]}<small>${star}${countDone(k)}/${rounds}</small></span></button>`).join('')}
 </div>
 <div class="voyDock">
 <button id="toAquarium">${picture('РЫБА')}Аквариум</button>
 <button id="toLighthouse">${VOYAGE.lamp}Маяк</button>
 <button id="toTeach">${icon('team')}Научи папу</button>
 <button id="toParents" aria-label="Родителям" title="Родителям">${svg('<path d="M4 20V12m8 8V4m8 16V9" stroke="currentColor" stroke-width="4"/>','0 0 24 24')}</button>
 </div>`;
 for(const node of map.querySelectorAll('[data-mode]'))node.onclick=()=>begin(node.dataset.mode);
 for(const btn of map.querySelectorAll('[data-group]'))btn.onclick=()=>{
  group=Number(btn.dataset.group);VOYAGE.save('group',group);showMap(['themeA','themeB','themeC'][group])
 };
 $('toAquarium').onclick=()=>special('aquarium');
 $('toLighthouse').onclick=()=>special('lighthouse');
 $('toTeach').onclick=()=>special('teach');
 $('toParents').onclick=()=>special('parents');
 request=announce;sayIsland(request);title.focus({preventScroll:true})
}
function begin(k,origin='',number=countDone(k)%rounds){
 source=origin;mode=k;level=number;startRound()
}
function special(id){
 clear();map.hidden=true;game.hidden=false;mode=id;source='';
 $('islandQuestion').hidden=$('islandTools').hidden=true;
 $('islandMute').hidden=$('islandSpeak').hidden=id==='parents';
 title.textContent={aquarium:'Мой аквариум',lighthouse:'Маяк',teach:'Научи папу',parents:'Родителям'}[id];
 back.querySelector('span').textContent='Карта';board.dataset.game=id;
 request=id;audioState();
 const ctx={...common(),earned:friends(),progress,names:modes,map:()=>showMap(),
  refresh:()=>special(id),go:k=>begin(k,'lighthouse'),practice:(k,n)=>begin(k,'practice',n)};
 if(id==='aquarium'){showAquarium(ctx);sayIsland(id)}
 else VOYAGE[id](ctx);
 title.focus({preventScroll:true})
}
function open(){
 if(!room.hidden)return;
 leavePicture();endParty();fx.clear();cancelDrag();clearClue();
 $('app').inert=true;intro.hidden=true;document.body.classList.add('welcoming');
 room.hidden=false;audioState();showMap()
}
function close(){
 if(room.hidden)return;
 clear();room.hidden=true;$('app').inert=false;
 intro.hidden=false;document.body.classList.add('welcoming');$('toIslands').focus({preventScroll:true})
}
$('toIslands').hidden=false;
$('toIslands').onclick=()=>{
 try{history.pushState({islands:true},'','#islands')}catch{}
 open()
};
back.onclick=()=>{
 if(source){special(source==='practice'?'parents':source);return}
 if(mode){showMap();return}
 close();
 if(location.hash==='#islands'){
  if(history.state?.islands)history.back();
  else history.replaceState(null,'',location.href.split('#')[0])
 }
};
window.addEventListener('popstate',()=>{
 if(location.hash==='#islands')open();
 else if(!room.hidden)close()
});
window.addEventListener('keydown',e=>{
 if(!room.hidden&&e.key==='Escape'){e.preventDefault();if(!e.repeat)back.click()}
});
function trail(){
 $('islandTrail').innerHTML=Array.from({length:rounds},(_,i)=>
  `<span class="${i<level+Number(won)?'filled':i===level?'here':''}">${star}</span>`).join('');
 $('islandTrail').setAttribute('aria-label',`Задание ${level+1} из ${rounds}`)
}
function startRound(){
 clear();aided=false;asked=false;attempts=0;map.hidden=true;game.hidden=false;audioState();
 back.querySelector('span').textContent=source==='lighthouse'?'Маяк':source==='practice'?'Отчёт':'Карта';
 title.textContent=({music:'Музыкальный риф',cafe:'Подводное кафе',captain:'Капитан Рома'})[mode]||modes[mode][0];
 board.dataset.game=mode;help.hidden=false;next.hidden=family.hidden=true;
 trail();request=mode;
 const ctx=common();
 if(mode==='feelings'||mode==='time')request=mode+level;
 aided=ctx.soft||(mode==='listenSea'&&!fxLevel);
 const lesson=ADVENTURES[mode]||DISCOVER[mode]||({count,shadow,pattern,compare,memory})[mode];
 lesson(ctx);
 if(ctx.soft&&['pattern','count','shadow','compare'].includes(mode))assist?.();
 cue.textContent=prompts[request]||prompts[mode];sayIsland(request);
 title.focus({preventScroll:true});switchView(board)
}
function hint(){
 if(won)return;
 asked=aided=true;note.textContent=modes[mode][2];sayIsland(mode+'Hint');assist?.()
}
help.onclick=hint;
function wrong(button){
 attempts++;
 if(button)effect(button,[{translate:'0'},{translate:'-4px'},{translate:'4px'},{translate:'0'}],310);
 if(attempts>1&&mode!=='memory'){hint();return}
 note.textContent='Попробуй ещё раз!';sayIsland('again')
}
function win(el){
 if(won)return;
 won=true;
 VOYAGE.record(mode,level,aided,attempts,asked);
 const gift=!countDone(mode)&&visited()<9;
 if(source==='lighthouse')VOYAGE.setRoute(VOYAGE.story.route,VOYAGE.story.step+1);
 progress[mode]=Math.max(countDone(mode),level+1);
 try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{}
 for(const n of board.querySelectorAll('button'))n.disabled=true;
 el.classList.add('isRight');pop(el);mark(el);trail();
 const final=level===rounds-1;
 cue.textContent=final?'Ура! Остров пройден!':'Верно!';
 request=gift?'earned':final?'finish':level%2?'next':'right';
 help.hidden=true;next.hidden=false;family.hidden=!final;
 note.textContent=gift?'Новый друг в аквариуме!':'';
 next.innerHTML=source==='lighthouse'?'К маяку '+icon('right'):source==='practice'?'К отчёту':final?'К островам '+icon('grid'):'Дальше '+icon('right');
 next.focus({preventScroll:true});
 fx.play('stars','islands',0,1,.46);sayIsland(request)
}
next.onclick=()=>{
 if(!won)return;
 if(source){special(source==='practice'?'parents':source);return}
 if(level===rounds-1)showMap();
 else{level++;startRound()}
};
family.onclick=()=>{
 note.textContent=modes[mode][3];sayIsland(mode+'Home')
};
function choices(values,correct,render,after){
 const row=document.createElement('div');row.className='isOptions';
 for(const value of values){
  const btn=document.createElement('button');btn.className='answer';
  btn.innerHTML=render(value);btn.setAttribute('aria-label',String(value).toLowerCase());
  btn.onclick=()=>{
   if(won)return;
   if(value!==correct){wrong(btn);return}
   after?.(btn);win(btn)
  };
  row.append(btn)
 }
 board.append(row)
}
function dots(n){
 return '<span class="isDots" aria-hidden="true">'+'<i></i>'.repeat(n)+'</span>'
}
function count(){
 const n=[2,3,4,5,7,10][level], animal=chooseAnimals(1,sea.slice(0,6))[0];
 const group=document.createElement('div');group.className='isShoal';
 group.style.setProperty('--cols',n>5?Math.ceil(n/2):n>3?Math.ceil(n/2):n);
 let touched=0;
 for(let i=0;i<n;i++){
  const btn=document.createElement('button');btn.className='friend';
  btn.setAttribute('aria-label',animal.toLowerCase()+' '+(i+1));
  btn.innerHTML=picture(animal);
  btn.onclick=()=>{
   if(btn.disabled||won)return;
   note.textContent='';
   btn.disabled=true;btn.classList.add('counted');touched++;
   btn.insertAdjacentHTML('beforeend',`<b>${touched}</b>`);pop(btn);sayIsland(touched)
  };
  group.append(btn)
 }
 board.append(group);
 assist=()=>{
  group.classList.add('isCounting');
  group.querySelectorAll(':enabled').forEach((b,i)=>pop(b,140*i))
 };
 const options=n===10?[8,9,10]:[n-1,n,n+1];
 choices(mix(options),n,x=>`<b>${x}</b>${dots(x)}`,()=>{
  for(const btn of group.querySelectorAll(':enabled')){
   btn.insertAdjacentHTML('beforeend',`<b>${++touched}</b>`);btn.classList.add('counted')
  }
 })
}
function compare(){
 const [a,b]=[[1,3],[2,4],[2,3],[3,5],[4,6],[5,6]][level];
 const more=[true,true,false,false,true,false][level];
 request=more?'more':'less';
 const animal=chooseAnimals(1,sea.slice(0,6))[0];
 const reveal=()=>board.querySelectorAll('.answer b').forEach(n=>n.hidden=false);
 choices(mix([a,b]),more?b:a,n=>`<span class="isGroup">${picture(animal).repeat(n)}</span><b hidden>${n}</b>`,reveal);
 board.querySelectorAll('.answer').forEach((btn,i)=>{
  btn.setAttribute('aria-label',(i?'Правая':'Левая')+' стайка, '+btn.querySelectorAll('.isPhoto').length);
  btn.style.setProperty('--cols',b<=4?2:3)
 });
 assist=reveal
}
function shadow(){
 const group=level<3?sea:words.slice(10,50);
 const values=chooseAnimals([2,2,3,3,4,4][level],group), correct=values[rnd(values.length)];
 board.innerHTML=`<div class="isMoon">${picture(correct)}</div>`;
 const shape=board.firstElementChild;
 assist=()=>shape.classList.add('lit');
 choices(values,correct,picture,()=>shape.classList.add('revealed'))
}
function pattern(){
 const unit=['AB','AB','AAB','ABB','ABC','ABC'][level];
 const names=chooseAnimals(level<2?2:3);
 const series=Array.from(unit.repeat(3),c=>names[c.charCodeAt(0)-65]);
 const length=[4,5,6,6,6,7][level], correct=series[length];
 const row=document.createElement('div');row.className='isPattern';
 row.style.setProperty('--length',length+1);
 row.innerHTML=series.slice(0,length).map((w,i)=>`<span class="isStep" style="--band:${Math.floor(i/unit.length)%2?'#ffcd71':'#91ffeb'}" role="img" aria-label="${w.toLowerCase()}">${picture(w)}</span>`).join('')+'<span class="isMissing">?</span>';
 board.append(row);
 assist=()=>{
  row.classList.add('lit');
  [...row.children].forEach((el,i)=>pop(el,i*240))
 };
 choices(mix(names),correct,picture,()=>row.lastElementChild.innerHTML=picture(correct))
}
function memory({soft}){
 const n=[2,3,3,4,5,6][level], names=chooseAnimals(n,level===2?words.slice(10,30):sea);
 const deck=mix([...names,...names]);
 const grid=document.createElement('div');grid.className='isDeck';
 grid.dataset.pairs=n;
 const shell=svg('<path d="M48 75C35 73 4 51 9 35Q10 25 22 24Q23 13 36 15Q49 1 62 15Q77 12 78 25Q93 27 90 41C87 56 65 71 55 75L59 82H40Z" fill="#8de3e1" stroke="#d6fffc" stroke-width="3"/><path d="M24 33l20 31M37 24l10 36m16-36L53 60m23-27L57 64" stroke="#36a4c4" stroke-width="5"/><circle cx="50" cy="68" r="9" fill="#fff5da" stroke="#fff" stroke-width="2"/>','0 0 100 94');
 let first=null,busy=false,pairs=0;
 function reveal(btn,show){
  btn.classList.toggle('open',show);
  btn.setAttribute('aria-label',show?btn.dataset.animal.toLowerCase():'Ракушка '+(deckButtons.indexOf(btn)+1))
 }
 const deckButtons=deck.map(animal=>{
  const btn=document.createElement('button');btn.className='flip';btn.dataset.animal=animal;
  btn.innerHTML=shell+picture(animal);
  btn.onclick=()=>{
   if(won||busy||btn===first||btn.disabled)return;
   note.textContent='';stopPrompt();reveal(btn,true);pop(btn);
   if(!first){
    first=btn;
    if(soft)deckButtons.find(other=>other!==btn&&other.dataset.animal===animal).classList.add('guide');
    return
   }
   for(const other of deckButtons)other.classList.remove('guide');
   if(first.dataset.animal===animal){
    for(const card of [first,btn]){card.classList.add('matched');card.disabled=true}
    first=null;pairs++;
    if(pairs===n)win(btn);
    else{note.textContent='Есть пара!';sayIsland('pair')}
   }else{
    busy=true;
    timer=setTimeout(()=>{
     reveal(btn,false);reveal(first,false);first=null;busy=false;wrong()
    },1050)
   }
  };
  grid.append(btn);return btn
 });
 deckButtons.forEach(btn=>reveal(btn,false));
 board.append(grid);
 assist=()=>{
  if(busy)return;
  const left=deckButtons.filter(btn=>!btn.disabled&&btn!==first);
  const animal=(first||left[0]).dataset.animal;
  const peek=left.filter(btn=>btn.dataset.animal===animal);
  busy=true;peek.forEach(btn=>reveal(btn,true));
  hintTimer=setTimeout(()=>{peek.forEach(btn=>reveal(btn,false));busy=false},1900)
 }
}
if(location.hash==='#islands')open()
})();
