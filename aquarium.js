'use strict';
// Free play. The island map owns the friends. Only scenery is saved here.
function showAquarium({board,dispose,picture,svg,tone,earned}){
 const key='romas.aquarium.1';
 const settings={reef:0,treasure:0,night:Number(document.body.classList.contains('night'))};
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  for(const name in settings){
   const value=saved?.[name];
   if(Number.isInteger(value)&&value>=0&&value<(name==='night'?2:3))settings[name]=value;
  }
 }catch{}
 const group=[...new Set(['КИТ',...earned])];
 const heart='<path fill="#ff7895" stroke="#fff1eb" stroke-width="2" d="M25 42C16 35 1 26 5 14Q11 2 25 13Q39 2 45 14C49 26 34 35 25 42Z"/><path d="M11 19q0-4 5-5" stroke="white" stroke-width="3"/>';
 const food='<path fill="#ffad54" stroke="#fff5c0" stroke-width="2" d="M11 14L18 44Q25 48 32 44L39 14Z"/><path fill="#ee6d4e" d="M15 28Q24 35 35 28L33 38Q24 44 17 38Z"/><ellipse cx="25" cy="14" rx="14" ry="5" fill="#ffc057" stroke="#fff5c0" stroke-width="2"/><g fill="#ffef81"><circle cx="18" cy="10" r="4"/><circle cx="27" cy="9" r="5"/><circle cx="33" cy="12" r="3"/></g>';
 const sun='<g stroke="#ffe884" stroke-width="4"><circle cx="25" cy="25" r="12" fill="#ffbd51"/><path d="M25 2v4m0 38v4M2 25h4m38 0h4M9 9l3 3m26 26 3 3M41 9l-3 3M12 38l-3 3"/></g>';
 const moon='<path d="M31 4A21 21 0 1 0 46 32Q23 33 31 4" fill="#fff3ac"/><path d="M39 7l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z" fill="#adeefa"/>';
 const coral=`<path d="M23 45Q28 21 20 9M24 33Q7 31 6 16M25 28Q39 24 36 5M24 40Q44 40 44 25M20 31Q13 24 16 21M35 17L43 11" stroke="currentColor" stroke-width="6"/>`;
 const spark='<path d="M24 0Q28 21 46 23Q28 25 24 46Q20 25 2 23Q20 21 24 0" fill="#fff9cd"/>';
 const troves=[
  `<path d="M21 39Q-8 22 9 16Q8 4 19 9Q25-3 32 9Q43 4 42 17Q58 21 30 39Z" fill="#eb899f" stroke="#ffceb0" stroke-width="2"/>
   <path d="M25 38L11 18M25 38L20 11M25 38L31 11M25 38L39 18" stroke="#ffbbab" stroke-width="2"/>
   <ellipse cx="25" cy="38" rx="21" ry="8" fill="#fbadad"/><ellipse cx="25" cy="36" rx="19" ry="6" fill="#a84983"/>
   <circle cx="25" cy="29" r="10" fill="#c1e0ff"/><circle cx="24" cy="27" r="8" fill="#fff4e8"/><circle cx="21" cy="25" r="4" fill="white"/>`,
  `<path d="M6 22Q2 4 16 4H36Q49 4 45 22M4 23H46L43 44H7Z" stroke="#ffd368" fill="#ad5c40" stroke-width="3"/>
   <g fill="#ffcf44" stroke="#fff0a1" stroke-width="1.5"><circle cx="12" cy="18" r="5"/><circle cx="20" cy="15" r="6"/><circle cx="36" cy="17" r="6"/><circle cx="27" cy="18" r="6"/></g>
   <path d="M5 25H45M13 25L15 43M37 25L35 43" stroke="#ffca64" stroke-width="4"/>
   <path d="M25 23L31 29L25 36L19 29Z" fill="#54f3ea" stroke="#fff9bf" stroke-width="2"/>`,
  `<path d="M19 41V14H31V41" fill="#ffd981"/><path d="M16 14L25 1L34 14Z" fill="#ff827a"/>
   <path d="M4 44V19H8V23H12V19H16V28H34V19H38V23H42V19H46V44Z" fill="#f3a965" stroke="#ffe29d" stroke-width="2"/>
   <path d="M20 44V38A5 5 0 0 1 30 38V44M10 28V33M40 28V33M25 19V23" fill="#854b57" stroke="#854b57" stroke-width="3"/>`
 ];
 const sticker=body=>svg(body,'0 0 50 50');
 const buttons=[
  ['feed','Угостить',food],['reef','Кораллы',coral],['treasure','Клад',troves[1]],['night','Ночь',moon]
 ];
 board.innerHTML=`
 <div class="aqTank">
  <div class="aqRays"></div>
  <div class="aqBubbles" aria-hidden="true">${Array.from({length:16},(_,i)=>
   `<i style="left:${(i*61)%97}%;top:${i*37%83+5}%;width:${i%4*3+4}px;animation-delay:-${i}s"></i>`).join('')}</div>
  <div class="aqBeach" aria-hidden="true"></div>
  <div class="aqGarden" aria-hidden="true"></div>
  <div class="aqTreasure" aria-hidden="true"></div>
  <div class="aqSchool">
   ${group.map((name,i)=>`<button class="aqPet" aria-label="${name}" style="animation-delay:-${3+i*3.1}s;animation-duration:${14+i%5*2}s">${picture(name)}</button>`).join('')}
  </div>
  ${group.length<10?'<div class="aqTip">Пройди задание на новом острове, и приплывёт друг!</div>':''}
 </div>
 <div class="aqTray">${buttons.map(([k,label,art])=>
  `<button data-aq="${k}">${sticker(art)}<span>${label}</span></button>`).join('')}</div>
 <span class="aqStatus" role="status"></span>`;
 const find=sel=>board.querySelector(sel);
 const tank=find('.aqTank'),school=find('.aqSchool'),garden=find('.aqGarden');
 const treasure=find('.aqTreasure'),status=find('.aqStatus');
 const pets=[...school.children];
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const notes=[262,294,330,392,440,523,587,659,784,880];
 function scenery(){
  const {reef,night}=settings;
  const [leaves,tips,branch]=[['#099e92','#71dfae','#ff856e'],['#156f9d','#65d8eb','#bf98fa'],['#157d6f','#b1ec6e','#ffcc54']][reef];
  const blades=Array.from({length:8},(_,i)=>`<path transform="translate(${i*14+12} 145) rotate(${(i*37)%86-44}) scale(${.55+(i+reef)%4*.16})" d="M0 0C-35-29 18-63-4-110C41-70 2-25 0 0" fill="${i%2?leaves:tips}"/>`).join('');
  const grove=svg(`${blades}
    <g color="${branch}" transform="translate(9 ${12+reef*10}) scale(2.4)">${coral}</g>
    <path d="M0 140Q11 93 35 132Q45 101 66 138Q97 101 117 150H0" fill="${leaves}"/>
    <path d="M49 145Q69 99 90 134Q116 117 132 147" fill="${tips}"/>
    <g fill="#ffe1a3"><ellipse cx="129" cy="153" rx="16" ry="6"/><ellipse cx="39" cy="157" rx="11" ry="5"/></g>`,'0 0 150 168');
  garden.innerHTML=grove+grove;
  treasure.innerHTML=sticker(troves[settings.treasure]) + sticker(spark);
  tank.classList.toggle('aqDark',!!night);
  const light=find('[data-aq=night]');
  light.innerHTML=sticker(night?sun:moon)+'<span>'+(night?'День':'Ночь')+'</span>';
  find('[data-aq=reef]').style.color=branch;
 }
 scenery();
 // Divide the water into lanes, with a large target for each friend even in landscape.
 function arrange(){
  const w=school.clientWidth,h=school.clientHeight,n=pets.length;
  if(!w||!h)return;
  let rows=1,best=0;
  for(let r=1;r<=n;r++){
   const score=Math.min(w/Math.ceil(n/r),h/r*1.25);
   if(score>best){best=score;rows=r}
  }
  let i=0;
  for(let j=0;j<rows;j++){
   const cols=Math.ceil((n-i)/(rows-j));
   const width=w/cols,height=h/rows;
   const size=Math.max(44,Math.min(width*.8,height*1.03,260));
   for(let c=0;c<cols;c++,i++){
    const pet=pets[i],ph=Math.max(44,size*.8);
    Object.assign(pet.style,{width:size+'px',height:ph+'px',left:((c+.5)*width-size/2)+'px',top:((j+.5)*height-ph/2)+'px'});
    pet.style.setProperty('--swim',Math.max(0,(width-size)*.4)+'px');
    pet.style.setProperty('--bob',Math.max(0,(height-ph)*.39)+'px');
   }
  }
 }
 const observer=new ResizeObserver(arrange);
 observer.observe(school);
 let toast;
 dispose(()=>{observer.disconnect();clearTimeout(toast)});
 arrange();
 function float(pet,art,from,to,delay=0){
  if(motion.matches||!pet.animate)return;
  const el=document.createElement('span');
  el.className='aqGift';
  el.innerHTML=sticker(art);
  pet.append(el);
  const a=el.animate([{opacity:0,transform:from},{opacity:1,offset:.21},{opacity:1,offset:.8},{opacity:0,transform:to}],
   {duration:980,easing:'ease-out',delay});
  a.onfinish=()=>el.remove()
 }
 function greet(pet,feed){
  for(const child of pet.querySelectorAll('.aqGift'))child.remove();
  if(feed)float(pet,'<g stroke="#fff1aa" stroke-width="2.5" fill="#ffb448"><circle cx="11" cy="31" r="8"/><circle cx="37" cy="34" r="6"/><circle cx="26" cy="12" r="8"/></g>',
   'translate(-72%, -160%) scale(.83)','translate(0, 0) scale(.55)');
  float(pet,heart,'translate(0, 0) scale(.5)','translate(50%, -125%)',feed?430:0);
  if(!motion.matches&&pet.animate){
   const face=pet.firstElementChild;
   face.getAnimations().forEach(a=>a.cancel());
   face.animate([{transform:'rotate(0)'},{transform:'rotate(-10deg) scale(1.13)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}],{duration:570,delay:feed?240:0})
  }
 }
 pets.forEach((pet,i)=>pet.onclick=()=>{
  tone(notes[i],.28);
  greet(pet,false);
  announce(group[i])
 });
 function announce(text){
  status.textContent=text;
  status.classList.toggle('aqVisible',motion.matches);
  clearTimeout(toast);
  if(motion.matches)toast=setTimeout(()=>status.classList.remove('aqVisible'),1350)
 }
 // Tap an empty patch of water to call the nearest friend, without changing its home.
 tank.onclick=e=>{
  if(e.target.closest('button'))return;
  const {left,top,width,height}=school.getBoundingClientRect();
  const x=e.clientX-left,y=e.clientY-top;
  const distance=pet=>{
   const r=pet.getBoundingClientRect();
   return Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
  };
  const pet=pets.reduce((a,b)=>distance(a)<distance(b)?a:b);
  pet.click();
  if(motion.matches||!pet.animate)return;
  const r=pet.getBoundingClientRect();
  const dx=Math.min(width-r.width,Math.max(0,x-r.width/2))+left-r.left;
  const dy=Math.min(height-r.height,Math.max(0,y-r.height/2))+top-r.top;
  pet.getAnimations().filter(a=>a.id==='aqVisit').forEach(a=>a.cancel());
  pet.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px)`,offset:.4},
   {transform:`translate(${dx}px,${dy}px)`,offset:.55},{transform:'none'}],
   {id:'aqVisit',duration:1700,easing:'ease-in-out'})
 };
 let fed=0;
 find('.aqTray').onclick=e=>{
  const action=e.target.closest('button')?.dataset.aq;
  if(!action)return;
  if(action==='feed'){
   pets.forEach(pet=>greet(pet,true));
   announce('Друзья угощаются!');
   tone(notes[fed++%5],.32);
   return
  }
  settings[action]=(settings[action]+1)%(action==='night'?2:3);
  try{localStorage.setItem(key,JSON.stringify(settings))}catch{}
  scenery();
  if(action==='treasure'){
   announce(['Жемчужина','Сундук','Замок'][settings.treasure]);pop(treasure)
  }else if(action==='reef'){
   announce(['Розовые кораллы','Сиреневые кораллы','Золотые кораллы'][settings.reef]);pop(garden)
  }else announce(settings.night?'Ночь':'День');
  tone(({reef:392,treasure:660,night:294})[action],.35)
 };
}
