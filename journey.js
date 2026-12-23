// Island groups and shared activities. All media and progress stay on this device.
const VOYAGE = (() => {
 const groups=[
  ['Приключения',['captain','cafe','music','detective','puzzle']],
  ['Загадки',['count','shadow','memory','pattern','compare']],
  ['Открытия',['paint','build','time','feelings','listenSea']]
 ];
 // Name, illustration, spoken hint and optional family activity.
 const modes={
  captain:['Капитан','ЛОДКА','Выбери соседнюю клетку. Обходи камни.','Спрячь игрушку. Подскажи взрослому, как до неё дойти.'],
  cafe:['Кафе','ТОРТ','Посмотри, чего не хватает в заказе.','Накрой стол для двух игрушек. Что им понадобится?'],
  music:['Музыка','КИТ','Послушай ещё раз. Я сыграю медленнее.','Придумай ритм и попроси взрослого повторить его хлопками.'],
  detective:['Детектив','СОВА','Сравни картинки по одной. Начни слева.','Закрой глаза и попроси взрослого поменять местами две игрушки. Что изменилось?'],
  puzzle:['Пазлы','ПАНДА','Посмотри, какой кусочек подходит по форме и цвету.','Нарисуй рыбку. Вместе со взрослым разрежь рисунок и собери его снова.'],
  paint:['Краски','РАДУГА','Коснись подсвеченной краски. Потом добавь ещё одну.','Найди в комнате три предмета одного цвета.'],
  build:['Мосты','КУБИК','Посчитай, сколько клеток осталось до берега.','Построй из кубиков мост для игрушки.'],
  time:['Порядок','ЧАСЫ','Посмотри, что меняется на картинках.','Расскажи, что ты делал утром, днём и вечером.'],
  feelings:['Забота','ЗАЯЦ','Посмотри, что случилось с героем. Что ему поможет?','Спроси у близких, что их сегодня обрадовало.'],
  listenSea:['Звуки','ПЕТУХ','Нажми на кнопку со звуком и послушай ещё раз.','Закрой глаза и назови три звука вокруг тебя.']
 };
 const prompts={
  captain:'Покажи крабу путь домой и нажми на флажок.',cafe:'Собери заказ. Нажми на нужную еду.',
  music:'Нажми на ноту. Послушай ракушки и повтори.',
  detective:'Сравни две дорожки. Что изменилось внизу?',puzzle:'Выбери кусочек для светлого окошка.',
  paint:'Смешай две краски, чтобы получить цвет рыбки.',build:'Построй мост для краба.',
  time:'Что было сначала? Нажми на картинки по порядку.',
  feelings0:'Котёнок промок. Что укроет его от дождя?',feelings1:'Зайчику холодно. Что согреет его ушки?',
  feelings2:'Ёжик проголодался. Чем его угостить?',feelings3:'Мишка скучает. Чем можно поиграть вдвоём?',
  feelings4:'Щенок устал. Где ему отдохнуть?',feelings5:'Лисёнок хочет порадовать друга. Подари ему цветок.',
  listenSea:'Послушай звук. Что так звучит?'
 };
 const routes={bay:['captain','cafe','puzzle'],reef:['shadow','pattern','music']};
 const names={bay:'Бухта',reef:'Риф'};
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('roma.voyage.'+key))??fallback}catch{return fallback}};
 function save(key,data){try{localStorage.setItem('roma.voyage.'+key,JSON.stringify(data))}catch{}}
 // Only counters, with a record of the last level that could use more practice.
 const stored=read('practice',{});
 const records=stored&&typeof stored==='object'&&!Array.isArray(stored)?stored:{};
 function stats(id){
  const entry=records?.[id];
  const number=key=>Number.isSafeInteger(entry?.[key])&&entry[key]>0?entry[key]:0;
  return {solved:number('solved'),alone:number('alone'),aided:number('aided'),retry:number('retry'),support:!!entry?.support}
 }
 function record(id,level,assisted,errors,asked){
  const s=stats(id);
  s.solved++;
  if(assisted)s.aided++;
  // A hard round can soften the next one. A successful guided round
  // does not generate another hint or erase the original practice item.
  s.support=asked||errors>1;
  if(asked||errors)s.retry=level+1;
  else if(!assisted){s.alone++;if(s.retry===level+1)s.retry=0}
  records[id]=s;save('practice',records)
 }
 const saved=read('story',{});
 const story={route:Object.hasOwn(routes,saved?.route)?saved.route:'',step:[0,1,2,3].includes(saved?.step)?saved.step:0};
 function setRoute(route,step){
  story.route=route;story.step=step;save('story',story)
 }

 const lamp=`<svg aria-hidden="true" viewBox="0 0 180 170" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path class="beam" d="M88 51L1 15V80ZM95 51L179 15V80Z" fill="#fff394" opacity=".45"/>
 <path d="M50 145L60 128L123 123L144 146" stroke="#106278" stroke-width="20"/>
 <path d="M73 67H109L123 142H59Z" fill="#fffae2"/>
 <path d="M70 82H112L115 99H67ZM64 114H118L122 131H60Z" fill="#ff755f"/>
 <path d="M80 142V130a11 11 0 0122 0V142" fill="#183d5a"/>
 <rect x="73" y="37" width="36" height="27" fill="#fff7c0" stroke="#184777" stroke-width="6" rx="3"/>
 <path d="M91 13V27M63 64H119" stroke="#0f395e" stroke-width="9"/>
 <path d="M63 36L91 12L119 36Z" fill="#ff7265"/><circle cx="91" cy="12" r="6" fill="#fed682"/>
 <circle class="lampLight" cx="91" cy="50" r="10" fill="#ffdc51"/>
 <path d="M14 145Q33 135 52 145T90 145T128 145T166 145M32 157Q51 147 70 157T108 157T146 157" stroke="#a2fbff" stroke-width="7"/></svg>`;
 function lighthouse(ctx){
  const {board,picture,say,refresh,go,listen,tone}=ctx;
  let tune;
  const route=story.route,step=story.step;
  const ended=route&&step===3;
  const sentence=ended?(route==='bay'?'Краб привёл друзей на праздник!':'Дельфин играет для нас песенку!'):route?'Путь через '+(route==='bay'?'бухту':'риф'):'Маяк погас. Выбери путь!';
  const line=ended?route+'End':route||'lighthouse';
  board.innerHTML=`<div class="voyBeacon ${ended?'lit':''}">${picture(ended&&route==='bay'?'КРАБ':'КИТ')}${lamp}${picture(ended&&route==='reef'?'ДЕЛЬФИН':'ЗВЕЗДА')}</div>
  <h3>${sentence}</h3><div class="voyFork"></div>`;
  const row=board.lastElementChild;
  const action=(html,fn)=>{
   const b=document.createElement('button');b.innerHTML=html;b.onclick=fn;row.append(b);
  };
  if(!route){
   for(const k of Object.keys(routes))action(picture(k==='bay'?'КРАБ':'ДЕЛЬФИН')+names[k],()=>{setRoute(k,0);refresh()})
  }else if(!ended){
   const stops=routes[route];
   action(`<small>${step+1} / 3</small>${picture(stops[step]==='shadow'?'КРАБ':(modes[stops[step]]?.[1]||'МЕДУЗА'))}${ctx.names[stops[step]][0]} ${ctx.icon('right')}`,()=>go(stops[step]));
   action('Другой путь',()=>{setRoute('',0);refresh()})
  }else{
   action('Новая история',()=>{setRoute('',0);refresh()});
   action('К островам',ctx.map);
   const song=route==='bay'?[392,523,659,784,1046]:[523,784,659,523,659,880,784];
   let i=0;
   tune=setInterval(()=>{if(i<song.length)tone(song[i++],.26);else clearInterval(tune)},300)
  }
  ctx.dispose(()=>clearInterval(tune));listen(()=>say(line));say(line)
 }

 function teach(ctx){
  const {board,picture,say,popUp}=ctx;
  const shell=ctx.svg('<path d="M47 85Q-5 50 12 35Q13 17 30 24Q39 0 52 16Q70 6 76 25Q92 20 93 41Q93 61 54 85Z" fill="#ffb28e" stroke="#fff9cc" stroke-width="5"/><path d="M24 39L44 70M48 30L50 68M74 39L57 70" stroke="#ef7465" stroke-width="6"/>','0 0 100 100');
  const pals=['КРАБ','РЫБА','МЕДУЗА','КИТ','ДЕЛЬФИН','МОРЖ'];
  const chosen=[];
  let secret=-1;
  function step(){
   const picking=chosen.length<2;
   const msg=picking?'Выбери двух друзей':secret<0?'Спрячь одну картинку':'Кто спрятался? Передай ход!';
   const line=picking?'teach':secret<0?'hide':'guess';
   const list=Array.from({length:6},(_,i)=>chosen[i%2]);
   const options=picking?pals:secret<0?[]:mix([...chosen]);
   board.innerHTML=`<h3>${msg}</h3>
    <div class="voyLine">${list.map((name,i)=>`<button data-index="${i}" ${picking||secret>=0?'disabled':''} aria-label="Картинка ${i+1}">${secret===i?shell:name?picture(name):'?'}</button>`).join('')}</div>
    <div class="voyPick">${options.map(name=>`<button aria-label="${name}" data-pick="${name}" ${picking&&chosen.includes(name)?'disabled':''}>${picture(name)}</button>`).join('')}</div>
    <button class="voyAgain">${icon('reset')} Сначала</button>`;
   ctx.listen(()=>say(line));
   if(chosen.length!==1)say(line);
   board.querySelector('.voyAgain').onclick=ctx.refresh;
   for(const b of board.querySelectorAll('[data-index]'))b.onclick=()=>{secret=Number(b.dataset.index);step()};
   for(const b of board.querySelectorAll('[data-pick]'))b.onclick=()=>{
    if(picking){chosen.push(b.dataset.pick);step();return}
    if(list[secret]!==b.dataset.pick){say('again');popUp(b);return}
    board.querySelector('[data-index="'+secret+'"]').innerHTML=picture(list[secret]);
    board.querySelector('h3').textContent='Получилось! Поменяйтесь ролями.';
    for(const n of board.querySelectorAll('[data-pick]'))n.disabled=true;
    popUp(b);say('right');ctx.listen(()=>say('right'))
   }
  }
  step()
 }

 function parents(ctx){
  const {board,names,progress,practice}=ctx;
  const report=document.createElement('div');report.className='voyReport';report.tabIndex=0;
  report.innerHTML=`<p>Звёзды сохраняют весь пройденный путь. В столбце «Сам» — решения с первой попытки без подсказки после обновления. «С помощью» означает, что игра показала подсказку.</p>
   <table><thead><tr><th>Остров</th><th>Звёзды</th><th>Сам</th><th>С помощью</th><th>Повтор</th></tr></thead><tbody>
   ${groups.flatMap(g=>g[1]).map(id=>{
    const s=stats(id);
    return `<tr><th>${names[id][0]}</th><td>${progress[id]||0}/6</td><td>${s.alone}/${s.solved}</td><td>${s.aided}</td>
    <td>${s.retry>0&&s.retry<=6?`<button data-retry="${id}" aria-label="Повторить задание ${s.retry}">№ ${s.retry}</button>`:'—'}</td></tr>`
   }).join('')}</tbody></table>
   <p>Если понадобилась помощь или повторная попытка, можно вернуться к заданию. Все данные остаются в этом браузере. Это история игр, без оценки способностей ребёнка.</p>`;
  board.append(report);
  for(const b of report.querySelectorAll('[data-retry]'))b.onclick=()=>practice(b.dataset.retry,stats(b.dataset.retry).retry-1)
 }
 return {groups,modes,prompts,stats,record,story,routes,setRoute,read,save,lighthouse,parents,teach,lamp}
})();
