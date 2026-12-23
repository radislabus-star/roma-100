// Each adventure owns its board and cancels pending playback on departure.
const ADVENTURES = {
 captain({board, level, picture, svg, icon, win, wrong, assist, dispose, tone, soft, note}){
  const courses=[
   ['...', 'C.H', '...'],
   ['..H', '.#.', 'C..'],
   ['...H', '.##.', 'C.#.'],
   ['.#.H', '...#', 'C#..'],
   ['C.#.H', '#...#', '..#..'],
   ['C#..H', '.#.#.', '...#.']
  ];
  const rows=courses[level].slice();
  if(level>1 && Math.random()<.5)rows.reverse();
  if(level>1 && Math.random()<.5)rows.forEach((s,i)=>rows[i]=[...s].reverse().join(''));
  const cols=rows[0].length, sea=rows.join(''), start=sea.indexOf('C'), home=sea.indexOf('H');
  const reef=svg(`<ellipse cx="50" cy="79" rx="45" ry="11" fill="#092f55" opacity=".35"/>
   <path d="M56 70 Q37 41 50 27 M58 50Q74 37 66 18 M64 42L79 33" stroke="#e78b84" stroke-width="7"/>
   <path d="M6 76Q10 51 24 48L30 31Q39 23 51 35L63 60Q86 45 95 76Q72 88 6 76" fill="#38536e"/>
   <path d="M8 70Q10 51 25 48L30 31Q39 23 50 35L36 42L32 62Z" fill="#8fb5bd"/>
   <path d="M33 62L36 42L50 35L60 57L47 66Z M56 67Q74 43 90 66L73 62Z" fill="#63859b"/>`, '0 0 100 100');
  const flag=svg('<path d="M9 35V5" stroke="#083658" stroke-width="3"/><path d="M11 6Q18 0 24 5Q30 9 36 4V22Q30 27 24 23Q18 18 11 23Z" fill="#ef5a46" stroke="#fff4dd" stroke-width="2"/>','0 0 40 40');
  board.innerHTML=`<div class="routeWrap">
   <div class="routeGrid" data-cols="${cols}" style="--cols:${cols}"></div>
   <div class="routePad">
    <button class="routeUndo" aria-label="Шаг назад" title="Шаг назад">${icon('undo')}</button>
    <button class="routeReset" aria-label="Сначала" title="Сначала">${icon('reset')}</button>
    <button class="routeFlag" aria-label="Плыви домой!">${flag}<span>В путь!</span></button>
   </div></div>`;
  const grid=board.querySelector('.routeGrid'), go=board.querySelector('.routeFlag');
  const undo=board.querySelector('.routeUndo'), reset=board.querySelector('.routeReset');
  const path=[start], x=i=>i%cols, y=i=>Math.floor(i/cols);
  const adjacent=(i,j)=>Math.abs(x(i)-x(j))+Math.abs(y(i)-y(j))===1;
  let moving=false, timer, guided=soft, mistakes=0;
  const tiles=[...sea].map((s,i)=>{
   const el=document.createElement('button');
   el.className='routeTile'+({C:' routeStart',H:' routeHome','#':' routeRock'}[s]||'');
   el.dataset.cell=i;
   el.innerHTML=s==='H'?picture('ДОМ'):s==='#'?reef:'<span class="routeDot"></span>';
   el.setAttribute('aria-label',({C:'Старт',H:'Дом','#':'Камни'}[s]||'Вода')+', ряд '+(y(i)+1)+', место '+(x(i)+1));
   el.disabled=s==='#';
   el.onclick=()=>{
    if(moving)return;
    const past=path.indexOf(i);
    if(past>=0)path.length=past+1;
    else if(path.at(-1)!==home&&adjacent(path.at(-1),i))path.push(i);
    else{if(++mistakes>=2)guided=true;wrong(el);if(guided)hint();return}
    note.textContent='';tone(325+path.length*28,.11);paint()
   };
   grid.append(el);return el
  });
  const crab=document.createElement('span');
  crab.className='routeCrab';crab.innerHTML=picture('КРАБ');grid.append(crab);
  function place(i){crab.style.left=(100*x(i)/cols)+'%';crab.style.top=(100*y(i)/3)+'%'}
  place(start);
  // Search from home so the hint can also guide the child out of a cul-de-sac.
  function hint(){
   if(moving)return;
   const end=path.at(-1);
   if(end===home){go.classList.add('routeHint');return}
   const queue=[home], parent=new Map([[home,null]]);
   for(const to of queue){
    if(to===end)break;
    tiles.forEach((t,i)=>{
     if(!parent.has(i)&&sea[i]!=='#'&&adjacent(i,to)){parent.set(i,to);queue.push(i)}
    })
   }
   tiles[parent.get(end)].classList.add('routeHint')
  }
  function paint(){
   const end=path.at(-1);
   go.disabled=end!==home;go.classList.remove('routeHint');
   undo.disabled=reset.disabled=path.length===1;
   tiles.forEach((tile,i)=>{
    const step=path.indexOf(i), next=path[step+1];
    tile.classList.remove('routeHint');
    tile.classList.toggle('onRoute',step>=0);
    tile.classList.toggle('nearRoute',end!==home&&adjacent(end,i)&&sea[i]!=='#'&&step<0);
    tile.classList.toggle('routeTip',step>0&&i===end);
    tile.querySelector('.routeArrow')?.remove();
    if(step>0&&next!==undefined){
     const angle=Math.atan2(y(next)-y(i),x(next)-x(i));
     tile.insertAdjacentHTML('beforeend',`<span class="routeArrow" style="rotate:${angle}rad">${icon('right')}</span>`)
    }
   });
   if(guided)hint()
  }
  undo.onclick=()=>{path.pop();note.textContent='';paint()};
  reset.onclick=()=>{path.length=1;note.textContent='';paint()};
  go.onclick=()=>{
   if(moving||path.at(-1)!==home)return;
   moving=true;note.textContent='';
   for(const el of board.querySelectorAll('button'))el.disabled=true;
   go.classList.remove('routeHint');
   let step=0;
   function travel(){
    if(step===path.length-1){crab.classList.add('atHome');win(tiles[home]);return}
    place(path[++step]);tone(370+step*32,.13);
    timer=setTimeout(travel,quietUI?90:335)
   }
   travel()
  };
  dispose(()=>clearTimeout(timer));assist(hint);paint()
 },

 cafe({board,level,picture,icon,win,wrong,assist,tone,note,soft}){
  const hero=['ЗАЯЦ','КОТ','ЛИСА','МЕДВЕДЬ','ПАНДА','КИТ'][level];
  const options=mix(['ЯБЛОКО','ГРУША','БАНАН','СЫР','ВИШНЯ','ХЛЕБ','АРБУЗ','ЯЙЦО']).slice(0,[2,3,3,3,4,4][level]);
  const counts=[[1],[2],[1,1],[2,1],[2,2],[2,1,2]][level];
  const order=counts.flatMap((count,i)=>Array(count).fill(options[i]));
  board.innerHTML=`<div class="cafeWrap" style="--items:${order.length};--choices:${options.length}">
   <div class="cafeGuest">${picture(hero)}
    <div class="cafeOrder" role="group" aria-label="Заказ">
    ${order.map(name=>`<span class="orderFood" data-food="${name}" role="img" aria-label="${name.toLowerCase()}">${picture(name)}${icon('check')}</span>`).join('')}
    </div>
   </div>
   <div class="cafePlate" aria-label="Тарелка">${order.map(()=>'<span class="plateSlot"></span>').join('')}</div>
   <div class="cafeShelf">${mix(options).map(name=>`<button class="dish" data-food="${name}" aria-label="${name.toLowerCase()}">${picture(name)}</button>`).join('')}</div></div>`;
  const wanted=[...board.querySelectorAll('.orderFood')], dishes=[...board.querySelectorAll('.dish')];
  const plate=board.querySelector('.cafePlate'), slots=plate.children;
  let served=0, mistakes=0, guided=soft;
  function clear(){
   board.querySelectorAll('.dishHint').forEach(el=>el.classList.remove('dishHint'))
  }
  function hint(){
   clear();
   const item=wanted.find(el=>!el.classList.contains('served'));
   if(!item)return;
   item.classList.add('dishHint');
   dishes.find(btn=>btn.dataset.food===item.dataset.food).classList.add('dishHint')
  }
  for(const dish of dishes)dish.onclick=()=>{
   const food=dish.dataset.food;
   const target=wanted.find(el=>el.dataset.food===food&&!el.classList.contains('served'));
   if(!target){wrong(dish);if(++mistakes>1){guided=true;hint()}return}
   clear();note.textContent='';
   target.classList.add('served');
   target.setAttribute('aria-label',food.toLowerCase()+', готово');
   const slot=slots[served++];
   slot.innerHTML=picture(food);slot.classList.add('plated');pop(slot);
   if(served===order.length){win(plate);return}
   tone(350+served*65,.19);
   if(guided)hint()
  };
  assist(hint);if(guided)hint()
 },

 music({board,level,svg,assist,listen,dispose,win,wrong,tone,soft,note,say}){
  const total=[2,2,3,3,4,4][level], notes=['до','ре','ми','соль'];
  const freq=[523.25,587.33,659.26,783.99];
  const theme=['#ff9b83','#ffdc70','#69efd6','#c8aeff'];
  const transpose=mix(Array.from({length:total},(_,i)=>i));
  const tune=Array.from(['01','010','021','0112','0213','01320'][level],i=>transpose[+i]);
  const shell=svg(`<path d="M40 89L28 93L29 78Q5 60 4 41Q3 31 16 28Q14 15 34 14Q50 -2 66 14Q86 15 84 28Q97 31 96 41Q95 60 71 78L72 93L60 89Z" fill="currentColor" stroke="#fff7df" stroke-width="3"/>
   <path d="M13 49Q32 73 49 75Q67 74 87 49Q77 76 60 83H40Q22 75 13 49Z" fill="#ab4864" opacity=".2"/>
   <path d="M16 28Q25 55 42 73M34 14Q35 40 46 72M84 28Q75 55 58 73M66 14Q65 40 54 72" stroke="#fff8d5" stroke-width="5" opacity=".66"/>
   <path d="M8 38Q9 33 14 33M21 25Q22 20 29 19M41 16Q49 10 57 16" stroke="white" stroke-width="3" opacity=".8"/>`,'0 0 100 100');
  const musicNote=svg('<path d="M12 24V9L30 4V23M12 15L30 10" stroke="currentColor" stroke-width="3.5"/><g fill="currentColor"><ellipse cx="7" cy="25" rx="7" ry="5"/><ellipse cx="25" cy="24" rx="7" ry="5"/></g>','0 0 34 32');
  board.innerHTML=`<div class="shellWrap" style="--n:${total}">
   <button class="shellPlay">${musicNote}Послушать</button>
   <div class="melody" aria-label="Мелодия">${tune.map(()=>'<span class="melodyStep"></span>').join('')}</div>
   <div class="shellRack">${transpose.map((_,i)=>`<button disabled class="shellKey" aria-label="Нота ${notes[i]}" data-tone="${i}" style="--shell:${theme[i]};--pitch:${i}">${shell}<b>${notes[i]}</b></button>`).join('')}</div></div>`;
  const play=board.querySelector('.shellPlay'), keys=[...board.querySelectorAll('.shellKey')];
  const steps=[...board.querySelectorAll('.melodyStep')];
  let timer, done=0, mistakes=0, guided=soft, finished=false;
  function clear(){
   keys.forEach(key=>key.classList.remove('sounding','shellHint'));
   steps.forEach((el,k)=>el.classList.toggle('playingStep',k===done))
  }
  function show(k){
   const i=tune[k];
   steps[k].dataset.tone=i;steps[k].style.setProperty('--shell',theme[i]);
   steps[k].textContent=notes[i];
   steps[k].classList.add('litStep')
  }
  function repeat(slow=false){
   if(finished)return;
   clearTimeout(timer);clear();note.textContent='';say('');play.classList.remove('shellHint');
   play.disabled=true;keys.forEach(key=>key.disabled=true);
   let pos=0;
   function beat(){
    if(pos===tune.length){
     clear();play.disabled=false;keys.forEach(key=>key.disabled=false);
     steps.forEach((el,k)=>{
      if(k>=done&&!guided&&level>0){el.classList.remove('litStep');el.textContent=''}
     });
     if(guided)keys[tune[done]].classList.add('shellHint');
     return
    }
    const i=tune[pos];
    steps.forEach((el,k)=>el.classList.toggle('playingStep',k===pos));
    show(pos++);keys[i].classList.add('sounding');tone(freq[i],slow ? .61 : .43);
    timer=setTimeout(()=>{
     keys[i].classList.remove('sounding');
     timer=setTimeout(beat,slow?330:185)
    },slow?700:490)
   }
   beat()
  }
  play.onclick=()=>repeat(guided);
  keys.forEach((key,i)=>key.onclick=()=>{
   clearTimeout(timer);clear();play.classList.remove('shellHint');say('');tone(freq[i],.35);
   if(i!==tune[done]){
    if(++mistakes>=2)guided=true;
    wrong(key);
    if(guided)keys[tune[done]].classList.add('shellHint');
    return
   }
   note.textContent='';show(done++);clear();pop(key);
   if(done===tune.length){finished=true;win(key);return}
   if(guided)keys[tune[done]].classList.add('shellHint')
  });
  listen(()=>repeat(guided));
  assist(()=>{
   if(finished)return;
   clearTimeout(timer);clear();guided=true;play.disabled=false;play.classList.add('shellHint');
   timer=setTimeout(()=>repeat(true),3200)
  });
  dispose(()=>clearTimeout(timer))
 }
};
