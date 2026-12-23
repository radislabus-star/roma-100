// Short, tap-first challenges for the two new parts of the map.
const DISCOVER=(()=>{
 const sea=['КИТ','РЫБА','СКАТ','ОСЬМИНОГ','МЕДУЗА','КРАБ','АКУЛА','МОРЖ'];
 const glow=(row,el)=>{
  for(const n of row.querySelectorAll('.guide'))n.classList.remove('guide');
  if(el)el.classList.add('guide')
 };
 function detective({board,level,assist,wrong,win,picture,tone,soft,note}){
  const n=3+Math.floor(level/2);
  const items=mix([...sea]).slice(0,n+2);
  const top=items.slice(0,n),bottom=[...top];
  const changed=mix(top.map((_,i)=>i)).slice(0,level<3?1:2);
  changed.forEach((j,i)=>bottom[j]=items[n+i]);
  board.innerHTML=`<div class="detPanel" style="--n:${n}">
  <div class="detRow">${top.map(w=>`<span role="img" aria-label="${w}">${picture(w)}</span>`).join('')}</div>
  <div class="detRow">${bottom.map(w=>`<button aria-label="${w}">${picture(w)}</button>`).join('')}</div></div>`;
  const buttons=[...board.querySelectorAll('button')];
  let guided=soft;
  const hint=()=>{
   guided=true;
   const i=changed[0];
   glow(board,board.querySelector('.detRow').children[i]);
   pop(buttons[i])
  };
  buttons.forEach((b,i)=>b.onclick=()=>{
   const at=changed.indexOf(i);
   if(at===-1){wrong(b);return}
   changed.splice(at,1);b.disabled=true;b.classList.add('detFound');pop(b);tone(494);
   glow(board,null);
   if(!changed.length){win(b);return}
   note.textContent='Ещё одно отличие!';
   if(guided)hint()
  });
  assist(hint);if(guided)hint()
 }
 function puzzle({board,level,assist,wrong,win,picture,tone,soft,note}){
  const hero=['РЫБА','КИТ','КРАБ','ПАНДА','МЕДУЗА','СОВА'][level];
  const nx=[2,2,2,2,3,3][level],ny=level<2?1:2,n=nx*ny;
  const pieces=Array.from({length:n},(_,i)=>i);
  const sequence=level%2?mix([...pieces]):pieces;
  let step=0,guided=soft;
  const part=i=>`<div class="puzzleSlice" style="--x:${i%nx};--y:${Math.floor(i/nx)}">${picture(hero)}</div>`;
  board.innerHTML=`<div class="puzzleWrap" style="--xCount:${nx};--yCount:${ny}">
  <div class="puzzleFrame">${pieces.map(i=>`<div class="puzzleSlot" data-tile="${i}">${part(i)}</div>`).join('')}</div>
  <div class="puzzleParts">${mix([...pieces]).map((i,j)=>`<button data-tile="${i}" aria-label="Кусочек ${j+1}">${part(i)}</button>`).join('')}</div></div>`;
  const slots=[...board.querySelectorAll('.puzzleSlot')];
  const guide=()=>glow(board,board.querySelector('button[data-tile="'+sequence[step]+'"]'));
  function advance(){
   slots[sequence[step]].classList.add('waiting');
   if(guided)guide()
  }
  for(const b of board.querySelectorAll('button'))b.onclick=()=>{
   const i=Number(b.dataset.tile);
   if(sequence[step]!==i){wrong(b);return}
   b.disabled=true;note.textContent='';glow(board,null);
   const p=slots[i];p.classList.remove('waiting');p.classList.add('placed');pop(p);tone(392+step*55,.22);
   if(++step===n)win(p.parentElement);else advance()
  };
  assist(()=>{guided=true;guide()});advance()
 }

 // Pigment pairs, with shape badges as an alternative to relying on colour alone.
 function paint({board,level,assist,wrong,win,picture,tone,note,soft}){
  const jars=[['Красная','#ff534d','●'],['Жёлтая','#ffdf32','▲'],['Синяя','#4d93fa','■'],['Белая','#fffcf2','★']];
  const [a,b,color,label]=[[0,1,'#ff912a','оранжевый'],[1,2,'#60d158','зелёный'],[0,2,'#a46dec','фиолетовый'],[0,3,'#ff9fc6','розовый'],[2,3,'#a7defe','голубой'],[1,3,'#fff3a7','светло-жёлтый']][level];
  const swatches=mix(level<3?[0,1,2]:[0,1,2,3]);
  const fish=picture('РЫБА');
  const colored=fish.replace(/fill="(url\([^)]+\)|#[a-fA-F0-9]{6})"/g,(all,col)=>{
   const rgb=parseInt(col.slice(1,3),16);
   return (col.startsWith('url')||rgb>212&&parseInt(col.slice(3,5),16)<209)?'fill="currentColor"':all
  });
  board.innerHTML=`<div class="paintGoal"><div class="paintFish" aria-label="${label}" style="color:${color}">${colored}</div>
    <div class="paintMix" aria-live="polite"><b>?</b><span>+</span><b>?</b></div></div>
    <div class="paintJars">${swatches.map(i=>`<button data-ink="${i}" aria-label="${jars[i][0]} краска" style="--inkColor:${jars[i][1]}"><span>${jars[i][2]}</span></button>`).join('')}</div>`;
  const bowls=board.querySelectorAll('.paintMix b');
  const buttons=[...board.querySelectorAll('.paintJars button')];
  let selected=[],guided=soft;
  function show(){
   bowls.forEach((bowl,i)=>{
    const ink=jars[selected[i]];
    bowl.textContent=ink?ink[2]:'?';bowl.style.background=ink?ink[1]:'';
    bowl.classList.toggle('hasInk',!!ink)
   });
   const suggested=selected.includes(a)?b:a;
   glow(board,guided?buttons.find(el=>Number(el.dataset.ink)===suggested):null)
  }
  for(const button of buttons)button.onclick=()=>{
   const ink=Number(button.dataset.ink);
   if(selected.length===2)selected=[];
   selected.push(ink);note.textContent='';tone(320+ink*95);show();
   if(selected.length===1)return;
   if(selected.includes(a)&&selected.includes(b)){
    glow(board,null);
    board.querySelector('.paintMix').innerHTML=`<b class="mixed" style="background:${color}">✓</b>`;
    win(board.querySelector('.mixed'))
   }else{selected=[];wrong(button)}
  };
  assist(()=>{guided=true;selected=selected.filter(i=>i===a||i===b).slice(0,1);show()});show()
 }

 function build({board,level,assist,win,wrong,tone,picture,icon,note,soft}){
  const [goal,stock]=[[2,[1,2]],[3,[1,2]],[4,[1,2,3]],[5,[1,2,3]],[6,[1,2,4]],[8,[1,3,4]]][level];
  const plank=n=>`<span class="bridgeWood" style="--length:${n}">${'<i></i>'.repeat(n)}</span>`;
  board.innerHTML=`<div class="bridge" style="--lengthGoal:${goal}"><div class="bridgeTop">${picture('КРАБ')}<div class="bridgeGap">${'<i></i>'.repeat(goal)}<div class="built"></div></div>${picture('ДОМ')}</div>
   <div class="bridgeStock">${mix(stock).map(n=>`<button data-length="${n}" aria-label="Длина ${n}">${plank(n)}</button>`).join('')}</div></div>
   <button class="bridgeUndo" aria-label="Убрать доску">${icon('undo')} Убрать</button>`;
  const undo=board.querySelector('.bridgeUndo'),built=board.querySelector('.built'),path=[];
  let guided=soft;
  const total=()=>path.reduce((sum,x)=>sum+x,0);
  function show(){
   undo.disabled=!path.length;
   built.innerHTML=path.map(plank).join('');
   const remaining=goal-total();
   board.querySelector('.bridge').style.setProperty('--across',total()/goal);
   const best=Math.max(...stock.filter(n=>n<=remaining));
   glow(board,guided&&remaining?board.querySelector('[data-length="'+best+'"]'):null)
  }
  for(const b of board.querySelectorAll('[data-length]'))b.onclick=()=>{
   const n=Number(b.dataset.length);
   if(n+total()>goal){wrong(b);return}
   path.push(n);note.textContent='';tone(320+45*total());show();
   if(total()===goal)win(board.querySelector('.bridgeGap'))
  };
  undo.onclick=()=>{path.pop();note.textContent='';show()};
  assist(()=>{guided=true;show()});show()
 }

 function time({board,level,picture,svg,assist,wrong,win,soft,tone,note}){
  const stages=[3,3,3,4,4,4][level];
  const story=['Растёт дерево','Надувается шар','Тает снеговик','Строится дом','Распускается цветок','Кораблик плывёт к острову'][level];
  function frame(i){
   const f=i/(stages-1);
   const ground='<ellipse cx="70" cy="106" rx="66" ry="12" fill="#79ce73"/>';
   const art=(w,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${ART[w]}</g>`;
   let scene;
   if(level===0)scene=ground+(i===2?art('ДУБ',70,60,.55):`<path d="M70 101V${90-38*i}" stroke="#3c9651" stroke-width="5"/><path d="M70 89Q45 94 44 72Q55 67 70 89" fill="#55bd69"/>${i?'<path d="M70 69Q72 38 102 37Q100 63 70 69" fill="#5aca6c"/>':''}`);
   if(level===1)scene=`<path d="M70 94q7 10 0 17" stroke="#085275" stroke-width="2"/><ellipse cx="70" cy="${94-(10+33*f)}" rx="${10+f*26}" ry="${10+f*33}" fill="#ff7080"/><path d="M66 96l4-7 4 7" fill="#fc5765"/><circle cx="${67-13*f}" cy="${80-43*f}" r="${3+3*f}" fill="#fff7"/>`;
   if(level===2)scene=`<ellipse cx="70" cy="99" rx="${26+32*f}" ry="10" fill="#4aafe9"/>${i<2?`<g transform="translate(70 100) scale(${1-f*.72})"><circle cy="-24" r="29" fill="white"/><circle cy="-65" r="20" fill="#fffffe"/><circle cx="-6" cy="-69" r="3" fill="#10385a"/><circle cx="6" cy="-69" r="3" fill="#10385a"/><path d="M1-65l18 6H1Z" fill="#ffa037"/></g>`:''}<path d="M${i===2?50:52} ${i===2?95:30}h36m-26-5h16" stroke="#403565" stroke-width="8"/>`;
   if(level===3)scene=ground+`<rect x="25" y="92" width="90" height="13" fill="#c97b48"/>${i>0?'<path d="M32 92V49H108V92" fill="#ffd28a"/>':''}${i>1?'<path d="M19 48L70 10L121 48Z" fill="#fa664f"/>':''}${i>2?'<path d="M45 62h20v19H45Z" fill="#64c8ed"/><path d="M79 94V60h20V94Z" fill="#784641"/>':''}`;
   if(level===4)scene=ground+`<path d="M70 103V46" stroke="#358650" stroke-width="6"/><path d="M68 90Q38 86 39 61Q65 67 68 90" fill="#64bd52"/>${Array.from({length:i*2},(_,j)=>`<ellipse cx="70" cy="27" rx="13" ry="20" transform="rotate(${j*60} 70 46)" fill="#ff6279"/>`).join('')}<circle cx="70" cy="46" r="13" fill="#ffbd41"/>`;
   if(level===5)scene=`<path d="M0 85Q25 72 50 85T100 85T150 85V122H0Z" fill="#4db9cf"/><path d="M94 87Q115 61 140 87" fill="#ffd88b"/><path d="M121 71V49" stroke="#955931" stroke-width="4"/><path d="M105 55q4-15 16-9q14-10 18 7l-18-3Z" fill="#4fb85f"/>`+art('ЛОДКА',25+63*f,66,.23);
   return svg(scene,'0 0 140 120')
  }
  const numbers=Array.from({length:stages},(_,i)=>i),order=mix([...numbers]);
  if(order.every((x,i)=>x===i))order.push(order.shift());
  board.innerHTML=`<h4>${story}</h4><div class="timePath">${numbers.map(i=>`<span>${i+1}</span>`).join('')}</div>
  <div class="timeCards">${order.map((i,j)=>`<button data-scene="${i}" aria-label="Картинка ${j+1}">${frame(i)}</button>`).join('')}</div>`;
  let step=0,guided=soft;
  const guide=()=>glow(board,board.querySelector('[data-scene="'+step+'"]'));
  for(const b of board.querySelectorAll('[data-scene]'))b.onclick=()=>{
   if(Number(b.dataset.scene)!==step){wrong(b);return}
   const target=board.querySelector('.timePath').children[step++];
   target.innerHTML=b.innerHTML;target.classList.add('complete');pop(target);tone(330+step*72);
   note.textContent='';b.disabled=true;
   if(step===stages){glow(board,null);win(target)}else if(guided)guide()
  };
  assist(()=>{guided=true;guide()});if(guided)guide()
 }

 function feelings({board,level,assist,wrong,win,soft,picture}){
  const [pet,what,...other]=[
   ['КОТ','ЗОНТ','ЧАСЫ','МЯЧ'],['ЗАЯЦ','ШАПКА','ЧАЙ','ПОЕЗД'],['ЁЖ','ЯБЛОКО','МЯЧ','ЗОНТ'],
   ['МЕДВЕДЬ','МЯЧ','ЧАСЫ','ШАПКА'],['ПЁС','ДОМ','ЧАСЫ','ЗОНТ'],['ЛИСА','МАК','ШАПКА','ЧАСЫ']
  ][level];
  const opts=mix([what,...other]);
  board.innerHTML=`<div class="kindHero">${picture(pet)}<span class="kindNeed">${[picture('ДОЖДЬ'),picture('СНЕГ'),'?',picture('ЗАЯЦ'),'Zz',picture('♥')][level]}</span></div>
  <div class="isOptions">${opts.map(w=>`<button class="answer" aria-label="${w}">${picture(w)}</button>`).join('')}</div>`;
  const guide=()=>glow(board,board.querySelector('[aria-label="'+what+'"]'));
  for(const b of board.querySelectorAll('.answer'))b.onclick=()=>{
   if(b.getAttribute('aria-label')!==what){wrong(b);return}
   glow(board,null);board.querySelector('.kindNeed').innerHTML=picture(what);
   pop(board.firstElementChild);win(b)
  };
  assist(guide);if(soft)guide()
 }

 function listenSea({board,level,assist,wrong,win,soft,picture,say,note}){
  const names=['КОТ','ПЁС','КОРОВА','ПЕТУХ','УТКА','ОВЦА'];
  const right=names[level];
  const options=mix([right,...mix(names.filter(n=>n!==right)).slice(0,level<2?1:2)]);
  const guide=()=>glow(board,board.querySelector('[aria-label="'+right+'"]'));
  board.innerHTML=`<button class="soundWave" aria-label="Послушать звук"><span>${'<i></i>'.repeat(7)}</span>Слушать</button>
    <div class="isOptions">${options.map(n=>`<button class="answer" aria-label="${n}">${picture(n)}</button>`).join('')}</div>`;
  const sound=board.firstElementChild;
  const unlock=()=>board.querySelectorAll('.answer').forEach(b=>b.disabled=false);
  for(const b of board.querySelectorAll('.answer'))b.disabled=!!fxLevel;
  sound.onclick=()=>{
   stopPrompt();unlock();pop(sound);
   fx.play(right,'animalSound');
   if(!fxLevel)guide()
  };
  for(const b of board.querySelectorAll('.answer'))b.onclick=()=>{
   fx.stop('animalSound');
   if(b.getAttribute('aria-label')!==right){wrong(b);return}
   glow(board,null);win(b)
  };
  assist(()=>{unlock();guide()});if(soft||!fxLevel)guide()
 }
 return {detective,puzzle,paint,build,time,feelings,listenSea}
})();
