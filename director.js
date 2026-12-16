// Рома — режиссёр. An SVG puppet theatre. One clock drives the actors,
// their props and scenery. Nothing runs between films.
(()=>{
'use strict';
const names=['КОТ','СЛОН','КИТ','ОСЬМИНОГ','МЕДВЕДЬ','ПИНГВИН','ЖИРАФ','ЗАЯЦ','ЛЕВ','ЛЯГУШКА'];
const items=['РАКЕТА','ШАРИК','ШЛЯПА','ПИАНИНО','ВЕЛОСИПЕД','СОЛНЦЕ','ШАРФ','МАШИНА','ФЕН','ЗОНТ'];
const ink='#263155',milk='#fff8e0',gold='#ffcf42',coral='#ff5261',aqua='#21cec7',blue='#469df2';
const palette=[coral,gold,aqua,'#f489ef','#abe85f','#ff883c','#ac93ff','#60dffe'];
const coat=['#ff9b40','#9bb9ef','#57c7f5','#ff8a93','#b57148','#28375d','#ffcd57','#fffaf2','#ffba41','#83de63'];
const shade=['#be592f','#607bb8','#2778c1','#c64075','#703d37','#182443','#be7023','#ae86b3','#c9671f','#258a66'];
const pi=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const both=fn=>fn(-1)+fn(1);
const cap=x=>Math.min(1,Math.max(0,x));
const tween=(x,a,b)=>cap((x-a)/(b-a));
const ease=x=>x*x*(3-2*x);
const path=(d,c='none',s='none',w=5)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const pen=(d,s=ink,w=5)=>path(d,'none',s,w);
const oval=(x,y,r,h,c,s='none',w=4)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const dot=(x,y,r,c,s,w)=>oval(x,y,r,r,c,s,w);
const rect=(x,y,w,h,r,c,s='none',sw=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
const tr=(x=0,y=0,z=1,r=0,h=z)=>'translate('+x+' '+y+') rotate('+r+') scale('+z+' '+h+')';
const at=(s,...t)=>'<g transform="'+tr(...t)+'">'+s+'</g>';
const part=(id,s,...t)=>'<g data-j="'+id+'" transform="'+tr(...t)+'">'+s+'</g>';
const line=(id,c,w)=>'<path data-j="'+id+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const svg=(body,view='-120 -120 240 240')=>'<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const star=(c=gold)=>path('M0-27Q3-29 5-23L11-11 24-9Q30-8 26-3L16 7 19 21Q20 27 14 24L0 17-14 24Q-20 27-19 21L-16 7-26-3Q-30-8-24-9L-11-11-5-23Q-3-29 0-27',c,'#ffb13b',2)+pen('M-14-4L-8-5-3-15','#fff9bd',3);
const gleam=path('M0-22Q3-3 17 0Q3 3 0 22Q-3 3-17 0Q-3-3 0-22','#fffacf');
const eye=(x,y,r=10)=>oval(x,y,r,r*1.22,'#202647')+dot(x-r*.28,y-r*.46,r*.38,'white')+dot(x+r*.36,y+r*.4,r*.15,'#96cdf3');
const grin=path('M-13 0Q0 4 13 0Q10 14 0 14T-13 0','#55314d')+oval(0,10,7,3.8,'#ff8186');
const earInside='#ff9eab';
function head(i){
 const c=coat[i],s=shade[i],wide=i===2||i===3,dx=[32,33,45,34,32,31,27,34,31,39][i],dy=i===9?-31:0;
 const round=(w,h)=>oval(0,0,w,h,c,s,4)+pen('M-47-33Q-28-51-6-50','#ffffff59',7);
 let back='',face='',snout='',front='';
 if(i===0){
  back=both(d=>at(path('M-23-44 Q-64-96-70-74 Q-79-47-68-10Z',c,s,4)+path('M-40-47L-62-67-61-32Z',earInside),0,0,d,0,1));
  face=round(80,65)+both(d=>at(path('M-76-13Q-50-14-59-6L-79 0M-78 9Q-53 6-59 15L-73 21','#e97329'),0,0,d,0,1))+
   many(3,j=>at(path('M-6-1Q-2 34 5-1','#d76422'),(j-1)*17,-62+(j===1?0:3),1,-(j-1)*12));
  front=both(d=>part('whisk'+d,pen('M0-2L33-11M0 5L35 11M-1 10L24 25','#7d3b46',3.3),60*d,17,d,0,1));
 }
 if(i===1){
  back=both(d=>part('ear'+d,oval(15,0,48,61,c,s)+oval(20,2,34,45,'#f19eb5')+oval(20,10,27,36,'#ffbcbb'),49*d,-4,d,0,1));
  face=round(70,67)+path('M-24-55Q-29-79 5-79L-1-70Q27-79 32-52',c);
  snout=both(d=>at(path('M-29 24Q-36 46-53 38Q-44 66-21 46',milk,s,2),0,0,d,0,1));
  front=line('trunkEdge',s,36)+line('trunk',c,28)+part('tip',oval(0,0,18,14,'#839ad3',s)+oval(0,0,9,6,'#465b91'),11,64);
 }
 if(i===2){
  face=oval(0,1,105,73,c,s)+path('M-92 32Q-50 14-14 28T91 35 Q70 74 0 73 Q-68 72-92 32','#c8fcff')+
   both(d=>pen('M'+(42*d)+' 45l'+(-5*d)+' 15','#76d1e8',3))+pen('M-67-38Q-49-54-22-56','#adf8ff',9)+dot(-6,-57,4,'#adf8ff');
 }
 if(i===3)face=round(82,73)+many(3,j=>dot(19+j*13,-49+j*8,6-j*.7,'#ffc1b3'));
 if(i===4||i===8){
  if(i===8)back=part('mane',dot(0,0,92,'#c24c29')+many(14,j=>at(oval(0,-75,29,39,'#e55d29')+oval(-3,-74,24,33,'#f8742f')+pen('M-12-94Q-2-106 9-94','#ff9b45',5),0,0,1,360*j/14)));
  back+=both(d=>dot(d*56,-49,27,c,s)+dot(d*56,-49,15,i===4?'#693643':'#c75434'));
  face=round(79,67);
 }
 if(i===5)face=round(77,78)+both(d=>oval(d*25,10,39,51,milk));
 if(i===6){
  back=both(d=>at(pen('M29-49L37-82',s,13)+dot(37,-85,12,'#99532e')+path('M43-40Q90-86 94-63 Q86-24 52-17Z',c,s,4)+path('M56-36L83-58Q77-35 56-32',earInside),0,0,d,0,1));
  face=round(64,68)+both(d=>oval(d*50,-24,8,11,'#eb8543'));
  snout=oval(0,39,62,35,'#ffe9a7',s,3)+both(d=>oval(d*21,31,5,7,'#ab643e'));
 }
 if(i===7){
  back=both(d=>part('ear'+d,oval(0,-44,23,71,c,s)+oval(0,-48,13,51,earInside),33*d,-36,1,d*14));
  face=round(80,66);
  snout=rect(-8,24,16,19,4,'white',s,2)+pen('M0 29V42',s,1);
 }
 if(i===9)face=oval(0,6,88,58,c,s)+both(d=>dot(d*39,-36,37,c,s))+oval(0,0,71,41,c)+oval(0,34,63,26,'#d7f899')+both(d=>dot(d*39,-32,23,'white'));
 if([0,4,7,8].includes(i)){
  snout+=both(d=>oval(15*d,20,23,20,i===4?'#ffd89c':milk))+
   path('M-11 10Q-13 4 0 4T11 10Q0 26-11 10',i===7?'#d2788c':'#513044')+
   pen('M0 16Q-2 32-17 24M0 16Q2 32 17 24','#562c42',3.7);
 }else if(i===5)snout=path('M-18 17Q0-3 18 17L0 33Z','#ffb627','#de7021',3);
 else if(i!==1)snout+=at(grin,0,i===6?47:i===9?10:17,i===9?1.45:1);
 return back+face+both(d=>oval(d*(dx+17),dy+19+(i===9?12:0),12,7,'#ff8492b8'))+
  part('eyes',both(d=>eye(d*dx,0,i===9?13:wide?11:10)),0,dy)+snout+front;
}
const glasses=pen('M-65-7H65',ink,8)+both(d=>at(rect(-27,-12,54,33,12,'#24355c','#543651',3)+pen('M-12 4L-3-5M-4 9L10-5','#6bd7eb',5),32*d,0));
const helmet=dot(0,0,96,'#ceffff25','#e6fff9',8)+pen('M-74-22Q-65-55-39-65','#fff',10)+dot(46,-52,8,'#fff9')+both(d=>rect(89*d-10,-13,20,43,9,'#ffb32f',ink,4));
const hat=rect(-59,-51,118,71,16,'#814fc2','#4a3186',5)+rect(-59,-10,118,22,6,coral)+oval(0,20,92,16,'#7344b2','#462481')+at(star(),9,-1,.58,-9)+pen('M-43-36L-43-26','#c397ff',7);
const crown=path('M-55-33L-27-12 0-48 27-12 55-33 41 21-41 21Z',gold,'#d7842d',5)+rect(-45,9,90,17,7,'#ffb629')+dot(0,-6,9,coral);
const ribbon=(c=coral)=>both(d=>at(path('M0 0Q-48-36-49-16T-47 20Q-44 34 0 0',c,'#ad335a',4)+pen('M-9 0L-25-3','#ffd0ac',4),0,0,d,0,1))+rect(-12,-13,24,27,6,'#ffbd42','#c24c42',3);
function puppet(i){
 let body='',under='',paws='';
 const c=coat[i],s=shade[i],leg=i===5?'#ffb72f':c;
 if(i===2){
  under=part('tail',path('M-5 8Q-28-41-66-34Q-58 7-25 16L-25 35Q6 39 15 7Q48 4 57-31Q20-39-5 8',c,s,5),-114,-45,.88,-25)+path('M-136-38Q-112-5-67-18L-59 46Q-112 47-136-38',c);
 }else if(i!==3){
  if(i===0||i===8)under+=part('tail',pen('M0 0Q-62 19-58-40T-83-76',s,22)+pen('M0 0Q-62 19-58-40T-83-76',c,15)+oval(-82,-76,13,16,i===0?milk:'#da4d20'),-36,109);
  if(i===7)under+=dot(-51,108,23,milk,s,3);
  body=both(d=>part('foot'+d,rect(-15,0,30,39,12,leg,s,4)+oval(0,34,26,15,leg,s,4)+pen('M-6 44V39M4 44V39',s,2),d*29,98))+
   oval(0,78,56,62,c,s,4)+oval(0,87,38,44,i===4?'#ffc38b':i===9?'#d8fc99':milk);
  if(i===6)body+=part('neck',rect(-24,-4,48,105,19,c,s,4)+many(6,j=>oval(j%2?-11:12,7+j*14,10,7,'#d58335')),0,-46);
 }
 if(i===3)paws=many(8,j=>part('tent'+j,line('edge'+j,s,23)+line('hand'+j,c,17)+dot(0,0,7,'#fc7ab0')));
 else paws=both(d=>part('arm'+d,oval(0,25,i===2?23:17,42,c,s,4)+oval(0,49,11,8,'#ffffff3d'),d*(i===2?84:45),i===2?29:61,1,-d*23));
 return part('actor',under+body+(i!==2?paws:'')+
  part('head',head(i)+part('helmet',helmet,0,0,0)+part('specs',glasses,0,0,0)+part('bow',ribbon(),0,0,0),0,i===6?-57:0)
  +(i===2?paws:'')+part('costume',ribbon(aqua),0,65,0));
}
// Objects are drawn in local coordinates so they can be worn, held or spun.
const yarn=dot(0,0,45,'#fc6486','#b54067',4)+pen('M-41-6Q-10-25 26-31M-38 7Q0-14 37-18M-31 20Q2 1 43-6M-18 29Q0 17 42 8M-10-40Q-11-34-8-22M4 22Q13 30 23 33','#ffbcc3',5);
const carrot=path('M-15-39Q-44-93-16-75L-5-57Q-3-99 9-91Q19-88 12-55Q41-86 39-66L17-35Z','#73cd49','#288361',5)+path('M-32-37Q-32-55 0-55T32-37Q10 80 0 77T-32-37','#ff8a25','#db562b',4)+pen('M-27-26L-8-23M25-8L13-6M-16 16L0 19M12 38L6 40','#c44728',4);
const honey=rect(-43,-40,86,86,24,'#c77337','#824538',5)+oval(0,5,24,21,'#ffd966')+pen('M-45 26H45M-43-23H42','#7e4442',7)+path('M-41-33Q-50-56 0-56T41-32Q36-17 24-29Q14-37 14-14T-7-14Q-5-33-18-26Q-39-14-41-33',gold,'#fc9e30',3)+at(star('#fff4aa'),0,4,.55);
const scoop=path('M-31-8L0 70 31-8Z','#ed9844','#a95d39',4)+pen('M-18 5L12 31M16 5L-9 35','#ffdb81',4)+dot(0,-22,37,'#fc90bb','#ca4e73',4)+rect(-41,-10,82,17,8,'#ffb5d1')+pen('M-19-33L-14-38M3-20L9-13M17-35L24-37',milk,5)+dot(3,-58,11,coral);
const bee=both(d=>oval(d*14,-21,14,19,'#ebffff','#82d6ef',3))+oval(0,0,32,23,gold,ink,4)+pen('M-13-19V19M-1-20V20',ink,7)+eye(16,-4,4)+path('M-31-6L-46 0-31 6',ink);
const leaf=path('M-60-6Q-24-57 52-28Q30 34-60-6','#80d345','#20895b',4)+pen('M-67 4L26-22','#2a8961',4);
const lily=oval(0,0,86,23,'#62cb64','#148970',4)+at(leaf,51,-13,.56,-13)+many(5,j=>at(oval(0,-15,9,18,'#ffb7d9','#ed6aa9',2),55,-11,.9,(j-2)*31))+dot(56,-15,7,gold);
const flower=pen('M0 0Q-12 38 0 94','#408c42',8)+at(leaf,-30,54,-.54,13,.54)+at(leaf,20,72,.5,-16)+many(7,j=>at(oval(0,-26,15,23,'#ff767e','#d14659',3),0,0,1,j*360/7))+dot(0,0,25,gold)+eye(-9,-2,3)+eye(9,-2,3)+at(grin,0,6,.37);
const snowman=dot(0,48,57,'white','#bad5ff',4)+dot(0,-30,44,'#efffff','#bad5ff',4)+eye(-17,-31,5)+eye(15,-31,5)+at(carrot,7,-17,.22,-76)+at(hat,0,-70,.54,9)+many(3,j=>dot(0,28+22*j,5,ink));
const note=(c=coral)=>pen('M-19 18V-22L19-30V10M-19-14L19-22',c,7)+oval(-28,18,13,10,c)+oval(10,11,13,10,c);
const fish=path('M24 0L59-28 55 26Z',gold,'#e86a2f')+oval(0,0,39,27,coral,'#dd5261')+pen('M2-21V20',milk,12)+eye(-18,-5,6);
const heart=path('M0 25C-85-23-20-55 0-24C20-55 85-23 0 25','#ff5272',milk,4);
const flake=many(6,j=>at(pen('M0 0V-22M-6-18L0-12 6-18','#fff',3),0,0,1,j*60));
const rocket=both(d=>at(path('M34 14Q67 17 75 82L29 62Z',coral,'#a32e55',4),0,0,d,0,1))+rect(-32,56,64,28,8,'#6087b5',ink,4)+path('M-34 61Q-77-35 0-111Q77-35 34 61Z',milk,'#374f87',5)+path('M-33-64Q-19-93 0-110Q20-90 33-64Q0-56-33-64',coral)+rect(-40,44,80,17,7,coral)+dot(0,-10,36,'#76effe',ink,7)+dot(0,-10,28,'#237bcc')+pen('M-15-17Q-13-24-3-26','#c2fcff',7);
const fire=path('M-27 0Q-42 29 0 89Q45 21 27 0Z','#ff6f32')+path('M-18 2Q-22 26 0 63Q23 19 18 2Z','#ffd434')+path('M-9 4L0 39 9 4Z','#fffbe1');
const balloon=(c=coral)=>oval(0,0,60,70,c,'#8e3d6c44')+oval(-22,-29,13,22,'#fff8')+dot(-4,-49,5,'#fff8')+path('M0 64L-9 80H9Z',c);
const orb=dot(0,0,42,'#edffff42','#dfffff',3)+pen('M-28-15Q-22-27-10-29','white',7)+pen('M30 15Q24 29 11 31','#ffbae5',5);
const sun=many(12,j=>at(rect(-6,-94,12,23,6,'#ffb329'),0,0,1,j*30))+dot(0,0,63,gold,'#ffab2d',5)+pen('M-37-29Q-22-45-11-43','#fff494',8)+both(d=>eye(d*23,-2,7)+oval(d*35,12,9,5,'#ff8574'))+at(grin,0,14,.91);
const scarf=path('M15-31Q5 66 66 88L96 54Q40 48 46-35Z','#de3358','#923767',4)+rect(-79,-52,154,58,22,'#fb4960','#992850',4)+pen('M-52-43V-4M-25-43V-4M2-43V-4M29-43V-4M56-43V-4M38 43L68 29M53 63L78 45','#ffba4e',12)+many(6,j=>pen('M'+(67+6*j)+' '+(87-6*j)+'l8 9','#ce295a',4));
const fan=at(rect(0,0,38,103,16,'#8058c9','#513287',5)+rect(8,28,13,27,5,gold),-6,-6,1,-14)+path('M-88-46L-40-54C95-128 113 48-40-13L-88-18Z','#ff6c91','#943877',6)+rect(-98,-54,22,44,7,'#7958ca',ink,4)+dot(26,-37,32,'#633c96')+many(5,j=>pen('M'+(10+8*j)+' -55v36','#fdbbd9',4));
const umbrella=pen('M0-104V64q0 39-25 34Q-44 97-40 76','#643957',10)+path('M-107-4C-91-128 91-128 107-4Q86-28 55-4Q26-26 0-4Q-24-26-55-4Q-85-27-107-4',coral,'#a03664',4)+both(d=>at(path('M0-96Q-46-83-56-5Q-26-28 0-5Z',d===1?'#ffcd42':'#32cfdf'),0,0,d,0,1))+dot(0,-99,8,gold)+pen('M-82-44Q-74-58-61-65','#ffffff99',7);
const wheel=dot(0,0,44,'#e1fcff9c',ink,9)+many(5,j=>at(pen('M0-38V38','#5777a3',3),0,0,1,j*36))+dot(0,0,9,gold,ink,3);
const chassis=pen('M-65 25L-30-37 0 25H-65M0 25L43-31H-27M66 25L39-53H61',coral,11)+pen('M-30-37L-37-56M38-53H63',ink,8)+rect(-62,-65,46,16,8,ink)+dot(0,25,17,gold,'#a94452',4)+pen('M-10 15L12 36H24',ink,5);
const rideWheel=dot(0,0,28,ink)+dot(0,0,16,'#b4ceee')+pen('M-8-4L7 5','#6576a7',5);
const wagon=path('M-90-12H-55L-26-56Q-20-64-4-64H30Q50-64 71-15H91Q118-15 118 18V32H-111V8Q-111-12-90-12','#ff5152','#ae3357',5)+path('M-36-14L-15-52H23Q36-52 54-14Z','#cff9ff')+pen('M6-52V-15','#d74262',9)+rect(-110,20,225,13,6,'#cb3545')+dot(103,7,11,'#ffeb99')+at(star(),0,6,.58);
const piano=rect(-112,-61,224,137,19,'#6643ad',ink,5)+rect(-116,-78,232,26,10,'#9661db',ink,5)+at(note(gold),-4,-28,.56)+both(d=>rect(77*d-12,65,26,32,8,ink))+many(8,j=>rect(-106+26.6*j,4,26,54,4,milk,ink,3))+[1,2,4,5,6].map(j=>rect(-114+26.6*j,4,16,31,3,ink)).join('');
const icons=[at(rocket,0,0,1,25)+at(fire,-38,75,.38,25),pen('M0 26C32 51-29 66 2 103',ink,3)+at(balloon(),0,-27),at(hat,0,9,1.08,-11),piano,both(d=>at(wheel,d*65,25))+chassis,sun,at(scarf,0,-13,.96,8),wagon+both(d=>at(rideWheel,d*69,35)),at(fan,8,0,1,16),at(umbrella,0,0,1,14)];
const portrait=i=>{
 if(i===2)return at(path('M-102-21Q-158-30-157-98Q-135-98-113-74Q-108-111-77-120Q-67-88-96-58L-85-37','#57c7f5','#2778c1',5)+head(i)+oval(-62,54,30,18,'#66cfff','#2778c1'),20,14,.86);
 if(i===3)return at(many(8,j=>{
  const k=j-3.5,d='M'+(k*14)+' 43Q'+(k*25)+' '+(121-6*k*k)+' '+(k*32)+' '+(96-4*k*k);
  return pen(d,shade[3],22)+pen(d,coat[3],16)
 })+head(i),0,-20,.97);
 return at(head(i),i===2?2:0,i===7?31:i===6?13:0,[1.22,.96,1,1.16,1.15,1.15,1.02,.92,.92,1.14][i])+(i===1?pen('M0 22Q-7 84 25 64','#6580bc',32)+pen('M0 22Q-7 84 25 64',coat[i],24):'');
};
// Wide backgrounds extend past the proscenium for travelling shots.
const grad=(id,colors)=>'<linearGradient id="'+id+'" x2="0" y2="1">'+colors.map((c,j)=>'<stop offset="'+j/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const cloud=(c='white')=>path('M-108 0Q-130-39-79-44Q-58-99-18-71Q35-126 68-46Q122-44 105 0Z',c);
const moon=dot(0,0,96,'#ffecab','#fffadd',5)+[[-54,-34,22],[38,-62,14],[47,34,32],[-28,52,16],[18,-34,7],[-65,10,9]].map(([x,y,r])=>dot(x,y,r,'#f8cb79')+dot(x+2,y+5,r*.88,'#ffdf91')).join('');
const rainbow=['#ff686b','#ffa941','#ffe479','#6ce8bb','#37bdfa','#ac87fa'].map((c,j)=>pen('M'+(-175+j*15)+' 0a'+(175-j*15)+' '+(175-j*15)+' 0 0 1 '+(350-30*j)+' 0',c,16)).join('');
const palm=path('M-19 0Q1-77-31-164L-11-162Q25-65 19 0Z','#b27447')+many(5,j=>pen('M-12 '+(-20-j*26)+'l19 -6','#854335',6))+many(7,j=>at(path('M0 0Q-5-111 109-82Q42-61 0 0',j%2?'#11867b':'#22bc83','#178471',3),-16,-159,1,j*42-80));
const pine=(c,h)=>rect(-10,-49,20,51,5,'#866056')+path('M0-212L61-99 39-102 79-47 57-48 83-16Q0-3-83-16L-57-48-79-47-39-102-61-99Z',c)+path('M0-212L61-99 40-105 74-56 55-62 80-19Q15-9 0-22Z',h);
const curtain=path('M-22-20H184Q157 52 114 93Q87 125 45 175Q91 278 75 476H-22Z','url(#dirVelvet)','#a02956',4)+
 pen('M50-13Q34 131 15 144M123-11Q83 99 32 155M19 191Q44 270 34 442M37 188Q79 274 65 373','#9b1655',12)+
 pen('M102-7Q66 90 23 144M26 195Q57 259 54 366','#ff7580',8)+pen('M171-6Q142 55 39 172',gold,6)+
 pen('M0 157L55 176 50 193-5 177',gold,9)+dot(49,184,12,'#ffab3d','#fff3ab',4)+pen('M51 193Q73 209 77 236',gold,6)+path('M69 257Q67 225 80 229T99 254Z',gold);
const sparkles=(n,seed=0)=>many(n,j=>at(j%4?dot(0,0,2+j%3,'#fffada'):gleam,(j*337+seed*79)%787+7,(j*131+43)%410,0.24+(j*9%7)*.11));
const waveBed=(c,y)=>path('M-100 '+y+many(12,j=>'q36 '+(j%2?-21:21)+' 76 0')+' V550H-100Z',c);
const waves=(water='#32bfe5')=>waveBed('#caffff',-6)+waveBed(water,0)+waveBed('#178ed2',48)+many(15,j=>at(pen('M-22 0q20 8 44 0','#cffbff97',4),(j*387)%772,18+j*173%77,.6+j%4*.18));
function setDesign(p,i){
 const top=['#1b196d','#48b1f1','#58c5f7','#452397','#40aedf','#43bef8','#6998e4','#59beef','#5dc9cf','#82abe3'][p];
 const night=p===0||p===3,ice=p===6||i===5&&[1,4,8,9].includes(p),beach=p===5||p===2||i===2&&[4,7].includes(p);
 let s='<defs>'+grad('dirVelvet',['#ff4959','#c31d4d','#7c1758'])+grad('dirSky',[top,night?'#6140a6':p===9?'#9de9ed':'#a0edff',night?'#ffa883':'#fff3b1'])+grad('dirGround',['#b7ed69','#43c489'])+grad('dirSand',['#ffdf96','#ffb46f'])+grad('dirStage',['#da70cd','#6138ac'])+'</defs>'+rect(-10,-10,820,470,0,'url(#dirSky)');
 if(night)s+=part('skyLights',sparkles(96,i));
 else s+=part('clouds',many(7,j=>at(cloud(p===9?'#f4fcffca':'#ffffffae'),-105+j*201,54+(j*53)%118,.44+.16*(j%4))));
 if(p===0){
  s+=at(dot(0,0,45,'#ff8570')+pen('M-37-15Q-5-3 39-14M-23 23Q12 34 30 18','#ec565d',9)+oval(0,0,73,11,'none','#ffda7e',7),127,120,.86,-25)+part('moon',i===5?dot(0,0,91,'#ffc4e3','white',4)+at(scoop,0,0,1.12,-17):moon,664,96,.82);
  s+=part('terrain',path('M0 324Q201 243 380 336Q665 252 800 328V450H0','#5b55af')+path('M0 364Q356 290 804 388V460H0','#3d3288')+many(14,j=>oval(37+j*56,371+j*53%77,18+9*(j%4),7,'#24236769')));
 }else if(p===3){
  s+=both(d=>at(path('M-20 0L-146 411H146L20 0','#fffca32e')+oval(0,0,27,19,gold),400+254*d,0,1,d*20))+
   rect(0,311,800,159,1,'url(#dirStage)')+many(15,j=>pen('M400 311L'+(-928+j*190)+' 453','#ffe6f22b',3))+
   many(20,j=>dot(11+j*41,309,6,'#ffe889'))+oval(398,367,288,49,'#ffefd537')+
   both(d=>at(note('#f8c1fd7a'),400+d*235,148,.94,d*12));
 }else if(beach){
  s+=path('M0 246Q121 121 248 252L570 253Q733 139 800 238V278H0','#46cabb')+at(waves(),0,250);
  if(i!==2&&!(p===5&&i===9))s+=path('M0 320Q200 270 407 327Q664 396 800 291V450H0','url(#dirSand)')+many(27,j=>oval((167*j)%800,366+(j*41)%80,5+j%6,3,'#e6965e66'));
  if((p===5&&i!==9)||i===4)s+=at(palm,114,335,1,7)+at(palm,746,300,.69,-16);
 }else{
  s+=path('M0 282Q103 178 267 246T607 215Q722 180 811 248V392H0',ice?'#adcafa':'#67cec1')+
   path('M0 300Q325 198 624 287T812 250V390H0',ice?'#e7f6ff':'#8adb8b');
  if([4,6,7,9].includes(p))s+=part('trees',many(17,j=>at(pine(ice?'#68a9c5':'#28af84',ice?'#d1feff':'#158b81'),j*139-95,312+22*sin(j*4),.37+.43*(1+sin(j*3.7)))));
  s+=path('M0 318Q290 293 509 320T800 313V450H0',ice?'#e6faff':'url(#dirGround)');
  if(p===4||p===7)s+=rect(0,339,800,93,0,ice?'#b9e8ff':p===7?'#64759a':'#ffc779')+part('road',many(22,j=>rect(j*100,407,58,8,4,ice?'white':'#fff1c5')));
  else s+=many(18,j=>at(ice?flake:j%3?pen('M0 0l-9-13M0 0l8-19','#3aad76',4):flower,(391*j)%800,360+89*abs(sin(j)),ice?.4:.16));
 }
 return s;
}
const lengthMs=6000;
const panel=$('movieScreen');
let joints={},time=0;
const u=(a,b)=>ease(tween(time,a,b));
const pop=(a,d=.42)=>{const k=tween(time,a,a+d);return 1+2.52*(k-1)**3+1.52*(k-1)**2};
const jump=(a,b)=>sin(pi*tween(time,a,b));
const windowed=(a,b,d=.35)=>u(a,a+d)*(1-u(b-d,b));
function move(id,...v){joints[id].setAttribute('transform',tr(...v))}
function paint(id,d){joints[id].setAttribute('d',d)}
function light(id,v){joints[id].setAttribute('opacity',cap(v))}
const fade=(id,v)=>{if(joints[id])light(id,v)};
const prop=(s,id='prop')=>part(id,s,0,0,0);
const scatter=(n,s,id='bit')=>many(n,j=>prop(typeof s==='function'?s(j):s,id+j));
function shower(n,x,y,a,spread,h,size=.55,id='bit'){
 for(let j=0;j<n;j++){
  const k=tween(time,a+.11*(j%3),a+1.35+.12*(j%4));
  move(id+j,x+spread*cos(2.4*j)*k,y-h*(.62+.38*abs(cos(j)))*sin(pi*k)+k*32,size*sin(pi*k)**.5,322*k+j*31)
 }
}
function spray(x,y,dx,dy,k,w=1){
 const endX=x+dx*k,endY=y+dy*k;
 paint('jet','M'+x+' '+y+'Q'+(x+dx*k*.5)+' '+(endY-35*k)+' '+endX+' '+endY);light('jet',k);
 for(let j=0;j<15;j++){
  const a=(time*1.7+j*.513)%1;
  move('drop'+j,endX+sin(j*3.86)*a*88*w,endY-42*sin(a*pi)+(58+j%4*22)*a*a,k*(1-a*.45)*w,40*sin(j))
 }
}
let X,Y,Z,R,L,arm,ear,reach,tips,tilt,scaleMane,hideLegs,foot,headTurn;
function pose(x,y,z=1,r=0){X=x;Y=y;Z=z;R=r}
function reset(i){
 pose(263,213,1);L=i===6?57:0;arm=[26,-26];ear=[-16,16];reach=null;tips=[];tilt=0;scaleMane=1;hideLegs=false;foot=[0,0];headTurn=0;
}
function perform(i,p,poster){
 const wave=sin(time*6),v=poster?0:windowed(0,5.92);
 move('actor',X,Y,Z,R);move('head',0,-L,1,headTurn+sin(time*4)*v*3);
 move('eyes',0,i===9?-31:0,1,0,1-.94*(jump(.68,.84)+jump(3.43,3.62)));
 if(i===4&&p===5&&!poster)move('eyes',0,0,1,0,1-.94*u(1.37,2.95));
 if(i===6)move('neck',0,-L,1,0,(L+62)/105);
 if(i===8)move('mane',0,0,scaleMane,tilt+3*v*wave);
 if(i===0)for(const d of [-1,1])move('whisk'+d,60*d,17,d*(1+tilt/90),d*tilt*.19,1);
 if(i===0||i===8)move('tail',-36,109,1,18*wave*v);
 if(i===2)move('tail',-114,-45,.88,-25+wave*v*21);
 if(i===3){
  for(let j=0;j<8;j++){
   const k=j-3.5,f=sin(5.5*time+j*1.4)*v;
   const dest=tips[j]||[k*33+12*f,104-k*k*6+31*f];
   const sx=k*15,ex=dest[0],ey=dest[1],bend=15*sin(3*time+j)+k*10;
   const d='M'+sx+' 33C'+(sx+bend)+' 100 '+(ex-bend)+' '+(ey+45)+' '+ex+' '+ey;
   paint('edge'+j,d);paint('hand'+j,d)
  }
 }else for(let j=0;j<2;j++){
  const d=2*j-1;
  move('arm'+d,d*(i===2?84:45),i===2?29:61,1,arm[j]+v*wave*6);
  if(i!==2)move('foot'+d,d*29,98,hideLegs?0:1,foot[j]);
  if(i===1)move('ear'+d,49*d,-4,d,ear[j]+wave*4*v,1);
  if(i===7)move('ear'+d,d*33,-36,1,ear[j]+wave*5*v);
 }
 if(i===1){
  const [x,y]=reach||[25+wave*11,66+v*7*sin(4*time)];
  const d='M0 19C0 93 '+(x*.56-22)+' '+(y+32)+' '+x+' '+y;
  paint('trunkEdge',d);paint('trunk',d);move('tip',x,y)
 }
}
const fountain=line('jet','#72ecff',13)+scatter(15,j=>oval(0,0,6+j%4,10+j%5,'#59d9ff','#cdffff',2),'drop');
const confetti=scatter(17,j=>j%3?at(star(palette[j%8]),0,0,.65):gleam,'spark');
function build(i,p,poster=false){
 let behind='',over='',front='',extra='',far='';
 const pick=(...options)=>options[i]||'';
 const ground=part('shadow',oval(0,0,97,15,'#152c642c'));
 if(poster)over=part('posterItem',icons[p],545,215,1.18,p===8?0:-6)+both(d=>at(gleam,545+d*119,225+72*d,.88));
 else switch(p){
 case 0:
  behind=prop(fire,'fire')+prop(rocket)+scatter(10,j=>dot(0,0,18+j%3*9,'#f3d9ffae'),'smoke');
  far=i===8?prop(dot(0,0,104,'none','#ffb43a',17)+many(16,j=>at(fire,103*sin(j*pi/8),-103*cos(j*pi/8),.42,180+j*22.5)),'hoop'):'';
  extra=pick('','',fountain,'',prop(honey,'gift'),'',prop(star(),'gift'),prop(carrot,'gift'));
  break;
 case 1:
  over=line('string','#41426d',3)+prop(balloon())+pick(
   line('wool','#dc3761',4)+prop(yarn,'gift'),'',scatter(11,orb),many(8,j=>line('lace'+j,ink,2)+prop(balloon(palette[j]),'little'+j)),
   scatter(3,bee),prop(snowman,'gift'),prop(heart,'gift'),prop(balloon(blue),'gift'),'',line('tongue','#eb577a',10));
  break;
 case 2:
  if(i===2)over=fountain;
  over+=prop(hat)+pick('','','',scatter(2,hat),prop(honey,'gift'),'', '',prop(carrot,'gift'),prop(crown,'gift'),scatter(2,hat));
  if(i===5)front=part('seaFront',waves(),0,366);
  break;
 case 3:
  behind=part('stand',rect(-292,-22,584,122,26,'#462679',ink,6)+many(8,j=>part('key'+j,rect(-33,0,66,79,8,'#fff5db',ink,3),-238+j*68,0))+[1,2,4,5,6].map(j=>rect(-290+68*j,-2,36,49,6,ink)).join(''),400,300);
  over=scatter(16,j=>j%3===0&&i===8?star():note(palette[j%8]))+pick(prop(yarn,'gift'),'',fountain,'',scatter(3,bee,'bee'));
  break;
 case 4:
  over=prop(part('wheelL',i===0?yarn:wheel)+part('wheelR',i===0?yarn:wheel)+chassis,'bike');
  extra=pick('',fountain,fountain,'',prop(honey,'gift'),'',scatter(4,leaf),scatter(4,carrot),'',prop(lily,'gift'));
  break;
 case 5:
  if(i===9)front=part('ripple',waves(),0,392);
  far=prop(sun)+pick('','',prop(rainbow,'rainbow'),'','','','','',prop(many(20,j=>at(rect(-8,-153,16,43,9,gold),0,0,1,18*j)),'rays'));
  over=pick(prop(gleam,'gift'),fountain+prop(flower,'gift'),fountain,scatter(8,star()),prop('<text font-size="55" font-weight="900" fill="#4354a1">Z</text>','gift'),prop(scoop,'gift'),'',scatter(3,carrot),'',prop(lily,'gift')+fountain);
  break;
 case 6:
  behind=pick('','','','','',prop(snowman,'gift'));
  over=line('stripe','#eb3454',29)+line('seam','#ffd166',13)+prop(scarf)+pick(prop(yarn,'gift'),prop(ribbon(),'gift'),'',scatter(8,j=>rect(-11,-28,22,56,7,palette[j])), '', '',scatter(5,j=>rect(-39,-10,78,20,10,j%2?gold:coral,'#ad3257',2)));
  break;
 case 7:
  over=prop((i===7?at(carrot,0,5,1.22,-90,1.27):wagon.replace('M-90-12H-55L-26-56Q-20-64-4-64H30Q50-64 71-15H91','M-90-12H91').replace(/<path d="M-36.*?\/><path d="M6.*?\/>/,''))
   +part('wheelL',rideWheel,-69,35)+part('wheelR',rideWheel,69,35),'car');
  extra=pick(prop(yarn,'gift'),fountain+prop(rect(-24,-14,48,28,8,coral,'white',4),'gift'),scatter(10,orb)+prop(orb,'dome'),scatter(4,wheel),prop(honey,'gift')+scatter(3,bee),scatter(3,scoop),
   prop(pen('M-81 19L-65-43H59L84 19',coral,11),'gift'),'',prop(pen('M0 0V-198',ink,9)+many(15,j=>rect((j%5)*18,-195+18*Math.floor(j/5),18,18,0,j%2?'white':ink)),'gift'));
  break;
 case 8:
  over=prop(fan)+scatter(7,j=>pen('M0 0q-49-22-125 2t-35-16','#ffffffae',5),'wind')+pick('','',scatter(12,orb),'',prop(bee,'gift'),scatter(48,flake),scatter(12,oval(0,0,12,8,'#e98728')),'','',prop(pen('M0 0V108','#239950',7)+dot(0,0,14,gold),'gift')+scatter(23,pen('M0 0V21M-8-7L0 0 8-7M0 0V-11','white',3)));
  break;
 case 9:
  behind=part('rainCloud',cloud('#7293c6'))+scatter(46,pen('M0 0l-4 12','#f2fdff',4),'rain');
  over=pick(prop(fish,'gift'),fountain,fountain,'',prop(bee,'gift'),'','',scatter(3,carrot),'',prop(cloud(),'gift'));
  if(i===0||i===4)over+=prop(umbrella);
  else behind+=prop(umbrella);
  break;
 }
 panel.innerHTML=svg(setDesign(p,i)+far+ground+behind+extra+puppet(i)+over+front+(poster?'':confetti)+
  both(d=>part('wing'+d,curtain,d===1?0:800,1,d,0,1)),'0 0 800 450');
 joints=Object.fromEntries(Array.from(panel.querySelectorAll('[data-j]'),el=>[el.dataset.j,el]));
 if(poster){
  time=0;reset(i);pose(264,i===2||i===3?245:211,i===6||i===7?.96:1.04,-3);
  move('shadow',263,i===2?339:363);arm=[23,-87];perform(i,p,true)
 }
}
// The ten sets share a running time, but each character has its own action.
function launch(i,t){
 const launchAt=i===1?2.54:1.55, fly=u(launchAt,4.52), land=u(4.44,5.55);
 const dock=u(.53,launchAt-.18),shipX=435+136*fly+23*sin(pi*fly),shipY=279-178*fly-18*sin(pi*fly);
 const angle=26*jump(launchAt,4.52),size=1.19-.5*fly;
 const pilot=[0,1,4,5,8].includes(i),late=i===9?u(3.55,5.82):fly;
 const x=i===9?511+156*late:shipX,y=i===9?275-180*late:shipY;
 const vibration=sin(t*39)*windowed(.9,launchAt+.38)*(i===1?8:3);
 move('terrain',0,fly*173);move('moon',677-61*fly,103+146*fly,.81+.54*fly,15*fly);
 move('prop',x+vibration,y,size*(1+(i===1?.19*jump(.8,2.52)*abs(sin(t*7)):0)),angle);
 move('fire',x-33*jump(launchAt,4.52),y+size*79,size*windowed(i===9?3.5:launchAt-.23,5.2)*(.91+.17*sin(34*t)),angle);
 for(let j=0;j<10;j++){
  const age=tween(t,(i===9?3.56:launchAt)+.035*j-.25,(i===9?4.95:launchAt+1.4)+.04*j);
  move('smoke'+j,(i===9?506:435)+cos(j*4)*age*212,365-70*age*abs(sin(j)),1.44*sin(pi*age))
 }
 if(pilot){
  const squeeze=i===1?sin(11*t)*windowed(.79,2.48):0;
  pose(215+(x-215)*dock-80*land+vibration,222+(y-234)*dock-72*jump(.5,launchAt)+143*land,
   1-.64*dock-.14*fly+.49*land+.072*squeeze,angle-9*jump(.12,1)+squeeze*14-11*land);
  arm=[52+103*land,-62-90*land];hideLegs=dock>.8&&land<.24;
  if(i===0)move('helmet',0,0,pop(.16,.54));
  if(i===1){reach=[26+29*sin(t*9),57-56*jump(.8,2.6)];ear=[-28+18*squeeze,29-18*squeeze]}
  if(i===4)move('gift',X+90*Z,Y+83*Z,(.62+.42*land)*Z,-10+12*land);
  if(i===5)move('specs',0,0,pop(3.71));
  if(i===8)move('hoop',519,147,1.08*windowed(1.49,4.68));
 }else if(i===2){
  pose(267,324-28*jump(1,4.2),.9,6*sin(3*t));
  spray(X,Y-60,x-X,y+63-Y+60,windowed(.9,4.68),.85)
 }else if(i===3){
  pose(213+65*fly,281-90*jump(1.2,4.5),.9,-8);
  for(let j=0;j<8;j++){
   const k=jump(.5+j*.22,2.76+j*.21);
   tips[j]=[(j-3.5)*29+k*158,99-j*j*.63-k*(86+14*j)]
  }
 }else if(i===6){
  const stretch=u(.5,2.43);
  pose(267+59*stretch,285,.87,5*stretch);L=60+151*stretch;
  move('gift',379-14*stretch,50+15*stretch,1.17+.24*sin(t*5),t*64)
 }else if(i===7){
  const rush=u(.41,2.91),coast=u(3.1,5.4);
  pose(206+359*rush-165*coast,238-133*rush+70*coast,.68,30*jump(.51,4.3)-7*coast);
  move('gift',X-22,Y+83,1.52,49+42*coast);arm=[116,-78]
 }else{
  const hop=u(.42,2.68);
  pose(222+403*hop,238-104*hop-115*jump(.42,2.68)-37*jump(3.2,4.31),.83,-23*jump(.45,2.57)+16*u(3.2,4.61));
  arm=[117,-134];headTurn=27*jump(3.21,5.7)
 }
}
function floatUp(i,t){
 const fill=u(.16,1.86),lift=u(1.65,4.17),tilt=sin(2.94*t),hover=sin(4*t)*10;
 let x=474+54*lift+16*tilt,y=189-94*lift+hover,z=.23+.83*fill;
 pose(320+94*lift,235-78*lift+hover,.91,tilt*7);arm=[36,-146];
 if(i===0){
  const snag=u(1.01,2.38);
  move('gift',X-102,Y+123+hover,.78,90*t);
  paint('wool','M'+(X-44)+' '+(Y+65)+'q-35 '+(44*snag)+' -58 '+(58+hover));arm[0]=58
 }else if(i===1){
  pose(321+57*lift,233-65*lift+hover,.98,-10+16*lift);
  reach=[124-22*lift,29-48*lift];x=X+131-15*lift;y=Y+11-66*fill-21*lift;
  z=.18+.86*fill+.08*sin(11*t)*jump(.12,2.11)
 }else if(i===2){
  pose(342,301+hover,1,tilt*7);z*=1-u(1.62,2);x=X;y=189;
  for(let j=0;j<11;j++){
   const k=(t*.41+j*.21)%1;
   move('bit'+j,X+sin(j*3.71)*208*k,260-k*293,fill*(.38+.52*abs(cos(j)))*sin(pi*k)**.4)
  }
 }else if(i===3){
  pose(402,287-26*lift+hover,.86);
  z=0;
  for(let j=0;j<8;j++){
   const a=(j-3.5)*.37,b=pop(.42+j*.31,.58),bx=400+sin(a)*264+tilt*13,by=Y-62-157*cos(a);
   const ex=sin(a)*177,ey=59-107*cos(a)+17*sin(5*t+j);
   tips[j]=[ex,ey];paint('lace'+j,'M'+(X+ex*Z)+' '+(Y+ey*Z)+'L'+bx+' '+by);
   light('lace'+j,cap(b));move('little'+j,bx,by,.58*b,tilt*8)
  }
 }else if(i===4){
  for(let j=0;j<3;j++)move('bit'+j,264-110*j+lift*119+41*sin(t*3+j),126+49*j+22*cos(6*t+j),.71+sin(t+j)*.11,21*sin(7*t+j))
 }else if(i===5){
  const k=pop(2.2);pose(265,232+hover,.92,tilt*5);
  x=525;y=232;z*=1-u(2.1,2.41);move('gift',x,y+12,k*1.24,tilt*3)
 }else if(i===6){
  const k=u(.85,2.4)-u(3.69,5.42);pose(298,269,.86,k*17);L=58+122*k;
  x=508-89*k;y=134;z=.94;
  move('gift',382,77-27*u(2.74,4),windowed(2.23,4.87)*(.82+.21*sin(9*t)),8*tilt)
 }else if(i===7){
  pose(400,248-43*lift+hover,.95,tilt*5);ear=[-29,29];x=X+68;y=Y-138;z=fill*.77;
  move('gift',X-68,y,z,-9*tilt)
 }else if(i===8){
  pose(390,236-24*lift,.82,tilt*6);const spin=u(1.1,5.75)*pi*3.85;
  x=X+234*cos(spin);y=173+121*sin(spin);z=.82;scaleMane=1+.1*sin(t*8)
 }else{
  pose(254,234+hover,.98);x=561-144*u(2.2,4.8);y=126+hover;
  const k=u(1.66,2.22);paint('tongue','M264 '+(Y+24)+'Q344 '+(Y+13)+' '+(285+(x-285)*k)+' '+(Y+30+(y+28-Y)*k));light('tongue',k)
 }
 const tether=i===7||i===8||i===9||i===3||i===2?0:cap(z*4);
 move('prop',x,y,z,8*tilt);
 paint('string','M'+(X+(i===1?reach[0]:73))+' '+(Y+(i===1?reach[1]:12))+' Q'+(x+22*tilt)+' '+(y+109)+' '+x+' '+(y+68*z));
 light('string',tether)
}
function magicHat(i,t){
 const turn=sin(3*t),bounce=jump(.91,3.54),lift=u(.93,3.4);
 pose(396,225+8*turn,1,turn*4);arm=[60,-60];
 let x=X,y=Y-84,z=1,r=turn*8;
 if(i===0){
  const hide=windowed(.64,3.43,.85);Z=1-.96*hide;Y+=112*hide;
  y=135+171*hide-39*jump(3.42,3.99);r+=16*sin(11*t)*hide;z=1+.55*hide
 }else if(i===1){
  reach=[41+83*lift,50-81*lift];x=X+40+100*lift;y=Y-23-61*lift;z=.73;r-=20
 }else if(i===2){
  pose(396+23*turn,290,1.1,turn*3);
  const k=jump(.6,4.47);x=X+39*sin(t*4)*k;y=Y-102-138*k;z=.95;r+=37*turn*k;
  spray(X,Y-75,x-X,y+96-Y,k**.38)
 }else if(i===3){
  pose(396,267,.9);
  for(let j=0;j<3;j++){
   const a=pi*(.82*t+2*j/3);
   move(j?'bit'+(j-1):'prop',X+187*cos(a),158+100*sin(a),.68,180*t+60*j);
   tips[j<2?j:7]=[178*cos(a),-58+72*sin(a)]
  }return
 }else if(i===4||i===7){
  X=259;x=538;y=314;r=180;z=1.15;arm[1]=-88;
  const k=pop(1.52,.83);move('gift',x,284-121*k-13*turn,1.15*k,12*turn+(i===7?20:0))
 }else if(i===5){
  X=180+410*u(.24,5.5);Y=242+15*turn;R=10*turn;arm=[103,-113];
  x=X;y=333+12*turn;z=1.59;r=180+R;move('seaFront',23*turn-27,367+8*turn)
 }else if(i===6){
  Z=.07+.85*lift;Y=333-75*lift;L=68+99*lift;x=394;y=347;z=1.29;r=180+4*turn
 }else if(i===8){
  scaleMane=1+.19*sin(18*t)*bounce;y=Y-113-77*bounce;z=1-u(1.7,2.41);
  move('gift',X,y,1.13*pop(2.18),r)
 }else{
  const phase=tween(t,.29,5.28)*3;
  X=99+198*phase;Y=247-139*abs(sin(pi*phase));R=8*sin(pi*2*phase);Z=.73;
  x=198;y=323;z=.83;r=0;
  for(let j=0;j<2;j++)move('bit'+j,396+198*j,y,z)
 }
 move('prop',x,y,z,r)
}
const melody=[[0,2,3,4,5,3,2,0],[0,0,3,2,0,2,3,5],[2,3,4,5,3,4,5,6],[0,2,3,5,7,5,3,2],[0,0,1,2,3,2,1,0],[0,1,2,3,4,5,6,7],[2,4,2,5,2,6,4,3],[3,3,2,2,1,1,2,3],[5,4,5,3,5,2,3,0],[0,1,3,2,3,5,4,5]];
function recital(i,t){
 const beat=cap((t-.65)/(16*.273))*16,b=Math.floor(beat)%8,phase=beat%1,k=sin(pi*phase);
 const key=j=>162+j*68,atKey=melody[i][b],next=melody[i][(b+1)%8];
 const x=key(atKey+(next-atKey)*ease(phase)),w=sin(pi*beat);
 pose(396+17*w,174+8*k,.87,6*w);arm=[49+32*w,-49+32*w];
 for(let j=0;j<8;j++){
  const strike=i===3?.59+.39*sin(beat*pi*2+j):j===atKey?1-k:0;
  move('key'+j,-238+j*68,12*strike);
  joints['key'+j].firstChild.setAttribute('fill',strike>.46?palette[j]:milk)
 }
 for(let j=0;j<16;j++){
  const a=tween(t,.65+j*.273,1.76+j*.273);
  move('bit'+j,i===2?X+160*sin(j*4)*a:key(melody[i][j%8])+46*a*cos(j*2.7),i===2?Y-73-76*sin(pi*a):286-259*a,.69*sin(pi*a)**.44,25*sin(j*4+a*7))
 }
 if(i===0)move('gift',x,287-116*k,.59,beat*46);
 if(i===1){X=314+x*.18;reach=[(x-X)/Z,161]}
 if(i===2){Y=233;spray(X,Y-55,0,-94,windowed(.39,5.6),.61)}
 if(i===3){
  Y=187;Z=.96;
  for(let j=0;j<8;j++)tips[j]=[(key(j)-X)/Z,117+sin(beat*pi*2+j)*23]
 }
 if(i===4)for(let j=0;j<3;j++)move('bee'+j,201+206*j+32*w,81+22*sin(beat+j),.71,19*w);
 if(i===5){X=x;Y=252;R=-80+w*9;Z=.75}
 if(i===6){L=74+22*w;Y=207;headTurn=22*w}
 if(i===7){R=180;Y=208;Z=.72;ear=[-20-42*abs(w),20+42*abs(k)];X=x;hideLegs=true}
 if(i===8){scaleMane=1+.09*k;arm=[125+35*w,-125+35*w]}
 if(i===9){X=x;Y=225-86*k;R=10*w;Z=.63}
}
function cycling(i,t){
 const s=u(.16,5.41),roll=sin(15*t),leap=jump(2.23,3.98);
 let x=202+245*s,y=310+4*roll,rot=0;
 if(i===5){rot=360*u(2.2,3.85);y-=118*jump(2.09,4)}
 if(i===7)y-=72*leap;
 if(i===8){rot=-34*windowed(1.51,5.4,.91);y+=rot*.85}
 const a=rot*pi/180, size=i===6||i===7?.65:.74;
 pose(x+127*sin(a)-22*cos(a),y-127*cos(a)-22*sin(a),size,rot+5*roll);
 arm=[56,-40];foot=[37*roll,-37*roll];
 move('bike',x,y,1.19,rot);
 move('wheelL',-65,25,1,872*s);move('wheelR',65,25,1,872*s);
 if(i===1){
  reach=[133,59];spray(X+100,Y+45,0,86,windowed(.83,5.36),.71)
 }else if(i===2){
  Y-=1;spray(x-48,y+22,-73,-51,windowed(.4,5.83),.73)
 }else if(i===3){
  tips[7]=[124,33];
  for(let j=0;j<7;j++)tips[j]=[(j-3.5)*53+32*sin(t*9+j),58-94*abs(sin(t*4+j))]
 }else if(i===4){
  const k=u(3.2,4.27);move('gift',626-90*k,308-68*k,.86,13*jump(3.19,4.71));arm[1]=-35-53*k
 }else if(i===6){
  L=94+29*sin(5*t);headTurn=9+11*sin(5*t);
  for(let j=0;j<4;j++){
   const k=u(.27+j,1.48+j);move('bit'+j,589-230*k+74*j-92*s,69+95*k,.76*(1-u(1.39+j,1.68+j)),-26+50*k)
  }
 }else if(i===7){
  for(let j=0;j<4;j++)move('bit'+j,756+j*56-864*s,337,.46,22*cos(j*3))
 }else if(i===8)arm[0]=142;
 else if(i===9){
  const hop=u(2.65,4.4);X+=196*hop;Y+=92*hop-122*jump(2.65,4.4);
  move('gift',620,388,1.1)
 }
}
function sunny(i,t){
 const w=sin(3*t),high=u(.94,3.93);
 pose(367,221+8*w,.97,5*w);arm=[41,-58];
 let x=608,y=110+6*w,z=.82;
 if(i===0){
  const spot=284+128*sin(3.4*t);
  X=384+99*sin(3.4*t-.5);Y-=53*abs(w);R=-w*15;
  arm=[37+57*abs(w),-28-70*abs(w)];
  move('gift',spot+70,153+140*cos(t*3.4),1.1+.4*sin(9*t),t*107)
 }else if(i===1){
  X=248;reach=[125,33];arm[1]=-44;
  const g=u(1.51,4.23);spray(X+118,Y+32,128,56-110*g,windowed(.88,4.92),.78);
  move('gift',514,358-145*g,.19+1.43*g,w*5)
 }else if(i===2){
  pose(374,314,.96,4*w);x=585;y=111;
  move('rainbow',394,238,1.2*pop(1.69,1.4));spray(X,Y-67,53,-124,windowed(.72,4.94),1.1)
 }else if(i===3){
  pose(399,257,.91,0);x=399;y=92;z=.69;
  for(let j=0;j<8;j++){
   const a=(j-3.5)*.51,b=pop(.29+j*.38);
   tips[j]=[sin(a)*247,-cos(a)*139+15*sin(5*t+j)];
   move('bit'+j,X+tips[j][0]*Z,Y+tips[j][1]*Z,.97*b,t*49+j*71)
  }
 }else if(i===4){
  X=368-130*high;Y+=69*high;R=-81*high;Z=.85;
  move('gift',202,213-92*((t*.68)%1),high*.81,w*7)
 }else if(i===5){
  X=327;move('specs',0,0,pop(.98));move('gift',445,213+8*w,pop(2.98)*1.13,13+7*w);arm[1]=-121
 }else if(i===6){
  X=367;Y=270;L=72+46*high;x=608-233*high;y=94-38*high;z=.55;R=2*w
 }else if(i===7){
  X=253;Z=.9;Y-=47*abs(w);
  for(let j=0;j<3;j++){const v=pop(.97+j*.81,.82);move('bit'+j,395+j*92,372-72*v,.89*v,17*sin(j*3+2*t))}
 }else if(i===8){
  Z=1+.08*high;tilt=28*w;scaleMane=1+.16*high;move('rays',X,Y,high,t*23)
 }else{
  const hop=u(3,4.37);X=319+196*hop;Y=209-123*jump(2.94,4.37)+144*hop;Z=.88-.29*hop;
  move('gift',313,349,1.29,w*3);move('ripple',0,400-29*hop+6*w);spray(521,381,12,-87,jump(3.67,5.53),1)
 }
 move('prop',x,y,z,6*w)
}
function winter(i,t){
 const w=sin(t*3),k=u(.61,4.2);
 pose(380,226+6*w,.9,4*w);arm=[64,-73];
 let x=X,y=Y+81,z=.95,r=9*w,d='M0 0';
 switch(i){
 case 0:
  X=254;z=1-k;move('gift',436+140*k,345-30*k,.25+.78*k,310*k);
  d='M294 288Q383 356 '+(436+140*k)+' '+(345-30*k);break;
 case 1:
  reach=[36+61*k,31-51*k];x=X+38+67*k;y=Y+40-61*k;z=.7*(1-k);
  move('gift',x,y,pop(2.35,.67),r);break;
 case 2:
  Y=253;Z=1;z=.61;X=218;x=X+99;y=Y+46;
  d='M323 285q85 '+(-86*w)+' 161 0t148 0t152 0';break;
 case 3:
  z=0;Y=192;
  for(let j=0;j<8;j++){
   const h=46*sin(4*t+j);
   tips[j]=[(j-3.5)*68,103+h];move('bit'+j,X+tips[j][0]*Z,Y+(100+h)*Z,pop(.36+j*.36),18*sin(t+j))
  }break;
 case 4:
  z=1+.35*k;x=385;y=Y+119;Y-=14*k;arm=[7,-7];break;
 case 5:
  X=249;x=X+273*k;y=Y+64-13*k;z=.76;r=9*w+360*k;arm[1]=-94;move('gift',524,243,1.26);break;
 case 6:
  Y=278;L=68+115*k;z=.38;x=X+42*cos(9*pi*k);y=265-81*k;
  for(let j=0;j<5;j++)move('bit'+j,X,266-22*j,pop(.54+j*.7),6);
  break;
 case 7:
  Y=222+22*w;z=0;X+=62*sin(2*t);R=11*w;
  d='M121 183Q'+X+' '+(502+48*w)+' 675 183';break;
 case 8:
  X=265+55*w;R=19*w;z=.67;x=X+123;y=272+68*w;arm=[133,-108];
  d='M'+x+' '+y+'C616 39 252 421 693 '+(135+123*w);break;
 case 9:
  X=201+442*k;Y=96+166*k+22*sin(pi*k);R=19*w;Z=.71;z=0;
  d='M105 155Q390 309 708 391';break;
 }
 for(const j of ['stripe','seam'])paint(j,d);
 move('prop',x,y,z,r)
}
function motor(i,t){
 const s=u(.22,5.25),w=sin(14*t),swim=u(1.16,3.54);
 let x=236+263*s,y=288+4*w,angle=0;
 if(i===2)y+=40*swim;
 if(i===8)x+=107*u(3.21,4.96);
 if(i===9){y-=113*abs(sin(3*pi*s));angle=12*sin(6*pi*s)}
 move('car',x,y,1.32,angle);
 move('wheelL',-69,35,1,1455*s);move('wheelR',69,35,1,1455*s);
 pose(x-4,y-87,i===2?.66:.77,angle+w*2);arm=[-14,11];hideLegs=true;
 switch(i){
 case 0:{
  const roll=u(1.91,4.88);
  move('gift',x-115-283*roll,y-50+101*roll-68*jump(1.91,3.61),.81,-806*roll);break
 }
 case 1:
  reach=[129,41];spray(x+99,Y+30,165,-80,windowed(1.85,4.94));move('gift',x-93,y-23,.91+.19*sin(9*t));break;
 case 2:
  move('dome',X,Y,2.38*pop(.65));
  for(let j=0;j<10;j++){const v=(t*.47+.19*j)%1;move('bit'+j,x-144-137*v,314-v*251,.54*swim*sin(pi*v))}break;
 case 3:
  for(let j=0;j<4;j++){
   const dx=(j-1.5)*87;move('bit'+j,x+dx,y-36,.71,148*sin(t*4+j));
   tips[j*2]=[dx/.77-23,57];tips[j*2+1]=[dx/.77+23,61]
  }break;
 case 4:
  move('gift',x-98,y-47,.86);
  for(let j=0;j<3;j++)move('bit'+j,x-179-j*62,211+37*sin(5*t+j*4),.75,16*sin(4*t+j));break;
 case 5:
  for(let j=0;j<3;j++)move('bit'+j,x+99+(j*71)*u(1.8+j*.61,3.18+j*.61),y-82-32*sin(t*4+j),.68*pop(.31+j*.75),17*sin(j+t*3));break;
 case 6:
  L=18+102*swim;move('gift',x-118*swim,y-118,1.14,-102*swim);break;
 case 7:
  ear=[-44-13*w,-28-9*w];break;
 case 8:
  move('gift',622-288*u(4.26,5.84),372,1.3);scaleMane=1.04+.08*w;break;
 case 9:
  arm=[93,-97];break
 }
}
function blow(i,t){
 const k=windowed(.44,5.73,.51),s=u(.71,4.19),w=sin(14*t)*k;
 pose(307,220+4*w,i===7?.91:.99,5*w-10*k);arm=[26,-62];
 move('prop',595,235+22*sin(3*t),1.21,12*sin(3*t)+6);
 for(let j=0;j<7;j++){
  const h=(t*1.63+j*.381)%1;
  move('wind'+j,534-h*280,143+j*22+12*w,.48+j%3*.15,6*w);light('wind'+j,sin(h*pi)*k*.8)
 }
 switch(i){
 case 0:tilt=116*s+17*w;break;
 case 1:ear=[53*w,-53*w];Y-=81*k;reach=[61*w,49];break;
 case 2:
  for(let j=0;j<12;j++)move('bit'+j,451+cos(4*j)*135*(1-s)-273*s,118+sin(4*j)*89*(1-s),j===0?.37+1.16*s:.56*(1-s));
  break;
 case 3:
  for(let j=0;j<8;j++){
   const a=jump(.44+j*.42,2.24+j*.42);
   tips[j]=[(j-3.5)*43+146*a,111-181*a+38*a*w]
  }break;
 case 4:
  move('gift',X-152*s,Y+14-151*s+19*s*sin(t*7),.67,-34*s);break;
 case 5:
  for(let j=0;j<48;j++){
   const a=(t*.51+j*.482)%1;
   move('bit'+j,566-553*a,184+188*sin(j*4+a*1.7),k*abs(sin(j))*.62,t*111+j*59)
  }break;
 case 6:
  for(let j=0;j<12;j++){
   const a=u(.52+j*.21,2.16+j*.25);move('bit'+j,X+17*cos(j*4)-246*a,Y-52+13*j+158*a*sin(j),1-a,t*156+j)
  }break;
 case 7:
  ear=[26*s+12*w,-26*s-12*w];move('bow',0,-111,pop(2.26,.62));break;
 case 8:
  scaleMane=1+.59*s+.087*w;tilt=6*w;break;
 case 9:
  X=205;move('gift',422,225,1.17);
  for(let j=0;j<23;j++){
   const a=u(1+j*.071,3.61+j*.072);
   move('bit'+j,422+cos(j*4)*39*(1-a)-367*a,225+sin(j*4)*39*(1-a)-a*165*cos(j),1-a*.41,a*370+j*25)
  }break
 }
}
function rainy(i,t){
 const w=sin(4*t),lift=u(1.05,4.52);
 let x=447+12*w,y=152+5*w,angle=6*w,z=1.21,cx=488,cy=53;
 pose(366,243+4*w,.81,4*w);arm=[47,-144];
 switch(i){
 case 0:
  X=254;x=504;y=259;angle=180+12*w;
  move('gift',x,y-58-181*(1-lift)-41*jump(3.21,4.16),.94*pop(.69),-35*w);break;
 case 1:
  reach=[-128,-16];spray(X-104,Y-13,185,-174,windowed(.73,5.17));break;
 case 2:
  Y=314;Z=1.03;x=X;y=221-116*lift;
  spray(X,Y-64,5,y+67-Y+64,windowed(0,6,.1));break;
 case 3:
  Y=278;angle=720*lift;x=X+92*cos(4*pi*lift);y=140+34*sin(4*pi*lift);z=.93;
  for(let j=0;j<8;j++)tips[j]=[151*cos(j*.79+t*3),114*sin(j*.79+t*3)];break;
 case 4:
  X=277;x=403+66*lift;y=149;angle=6*lift;
  move('gift',567-7*lift,225+16*w,.88,12*w);break;
 case 5:
  X=158+434*lift;R=12*w;x=X+69;y=127;angle=19*w;foot=[-44,67];break;
 case 6:
  Y=280;L=50+91*lift;x=X+88;y=141-40*lift;z=.85;cx=547;cy=63+144*lift;break;
 case 7:
  X=228+328*lift;Y=282-62*lift+16*w;Z=.63;x=X+68;y=Y-109;z=.97;ear=[-53,55];
  for(let j=0;j<3;j++){const k=u(.8+j*1.05,2.1+j*1.05);move('bit'+j,357+j*116-69*k,333-52*k,.57*(1-k),19+81*k)}break;
 case 8:
  scaleMane=1.07;z=1.45;y=178;x=413;angle=0;break;
 case 9:
  X=233+274*lift;Y=311-118*lift+11*w;Z=.75;x=X+62;y=Y-67;angle=14*w;z=1.03;
  move('gift',381+102*lift,543-217*lift,1.31);cx=215;cy=101;break
 }
 move('rainCloud',cx,cy,1.44);
 move('prop',x,y,z,angle);
 for(let j=0;j<46;j++){
  const px=(j*273)%767+13,py=(t*189+j*173)%412;
  const under=abs(px-x)<103*z&&py>y-55*z;
  move('rain'+j,px,py,under?0:.74+j%4*.13)
 }
}
const direct=[launch,floatUp,magicHat,recital,cycling,sunny,winter,motor,blow,rainy];
function frame(i,p,sec){
 time=sec;reset(i);direct[p](i,sec);perform(i,p,false);
 for(const d of [-1,1])move('wing'+d,(d===1?0:800)-d*126*u(0,.66),0,d,0,1);
 if(joints.trees)move('trees',-(p===7||p===4?1071*u(.22,5.46):0),0);
 if(joints.road)move('road',-1208*u(.22,5.46),0);
 if(joints.clouds)move('clouds',-11*sec,0);
 fade('skyLights',.81+.16*sin(4*sec));
 move('shadow',X,371,Math.min(1.1,Z));light('shadow',p===0?1-u(.61,1.91):p===3||p===4||p===7||p===5&&i===9?0:.75);
 shower(17,397,179,4.19,341,185,1.03,'spark')
}
// The studio is a mode of this page. The word board stays mounted behind it.
const room=$('cinema'),screen=$('movieScreen'),storageKey='roma.cinema.v1';
let memory={};
try{memory=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
const valid=n=>Number.isInteger(n)&&n>=0&&n<100;
const watched=new Set(Array.isArray(memory.watched)?memory.watched.filter(valid):[]);
let choice=valid(memory.choice)?memory.choice:0,muted=memory.muted===true,returnTo='menu';
let ticket=0,running=false,ready=typeof cartoonScores!=='undefined',noAudio=false;
const shortIcon=s=>'<svg aria-hidden="true" viewBox="0 0 32 32" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>';
const watchIcon=shortIcon(path('M7 5Q7 1 11 3L28 13.5Q32 16 28 18.5L11 29Q7 31 7 27Z','currentColor'));
const littleStar=shortIcon(at(star(),16,16,.52));
const stopIcon=shortIcon(rect(4,4,24,24,6,'currentColor'));
const diceIcon=shortIcon(rect(3,3,26,26,6,'none','currentColor',2.6)+[[10,10],[22,10],[10,22],[22,22],[16,16]].map(([x,y])=>dot(x,y,2.1,'currentColor')).join(''));
const repeatIcon=shortIcon(pen('M6 17A10 10 0 1 0 9 9L5 13M4 5L5 13 13 12','currentColor',3.3));
const backIcon=shortIcon(pen('M14 6L4 16 14 26M5 16H28','currentColor',3.7));
const speakerIcon=off=>shortIcon(path('M2 12H8L15 5V27L8 20H2Z','currentColor')+pen(off?'M20 11L29 21M20 21L29 11':'M20 11Q25 16 20 21M24 6Q34 16 24 26','currentColor',2.6));
let tiles=[];
function fillRack(id,data,paint){
 const rack=$(id),group=[];
 for(let j=0;j<10;j++){
  const el=document.createElement('button');el.className='flat';el.type='button';
  el.innerHTML=svg(paint(j))+'<span>'+littleStar+'</span>';
  el.setAttribute('aria-label',data[j]);el.title=data[j];
  el.onclick=()=>select(id==='cast'?choice-choice%10+j:choice%10+j*10);
  rack.append(el);group.push(el)
 }
 tiles.push(group)
}
function storeChoice(){
 try{localStorage.setItem(storageKey,JSON.stringify({choice,watched:[...watched],muted}))}catch{}
}
function badges(){
 const i=choice%10,p=Math.floor(choice/10);
 $('filmTally').textContent=watched.size+' / 100';
 $('filmCount').setAttribute('aria-label','Просмотрено '+watched.size+' из 100');
 tiles.forEach((row,k)=>row.forEach((button,j)=>{
  const checked=k?watched.has(10*j+i):watched.has(10*p+j);
  button.classList.toggle('viewed',checked);button.setAttribute('aria-pressed',j===(k?p:i));
  button.setAttribute('aria-label',button.title+(checked?', уже смотрели':''))
 }))
}
function audioBadge(){
 const hasSound=fxLevel||(narrator&&voiceLevel);
 const off=muted||noAudio||!hasSound;
 $('movieMute').innerHTML=speakerIcon(off);
 $('movieMute').setAttribute('aria-label',off?'Включить звук мультфильмов':'Выключить звук мультфильмов');
 $('movieMute').title=$('movieMute').getAttribute('aria-label');
 $('movieMute').disabled=!hasSound||noAudio;
 if($('movieMute').disabled)$('movieMute').title=noAudio?'Звук не загрузился':'Громкость в настройках игры выключена'
}
function label(repeat=false){
 const loading=!ready&&!noAudio&&!muted;
 const action=running?'Стоп':loading?'Загрузка…':repeat?'Ещё раз':'Смотреть';
 $('cinemaPlay').innerHTML=(running?stopIcon:repeat?repeatIcon:watchIcon)+action;
 $('cinemaPlay').disabled=loading;
 screen.disabled=loading;
 screen.setAttribute('aria-label',action+'. '+$('filmPair').textContent);
 room.classList.toggle('showing',running)
}
function warm(){
 if(!ready||muted)return;
 const key='film'+choice;
 SOUNDS[key]=cartoonScores[choice];fx.prepare?.(key,narrator?cartoonVoices[choice]:null)
}
function sound(){
 if(muted||!ready||document.hidden)return;
 const key='film'+choice,data=cartoonVoices[choice];
 warm();
 if(!narrator){fx.play(key,'picture');return}
 if(fx.scene?.(voicePlayer,data,voiceLevel,key,0,1))return;
 fx.play(key,'picture');
 if(voiceLevel){
  voicePlayer.volume=voiceLevel/100;voicePlayer.muted=false;
  voicePlayer.src='data:audio/mpeg;base64,'+data;
  voicePlayer.play().catch(()=>{})
 }
}
function stop(){
 cancelAnimationFrame(ticket);ticket=0;running=false;
 stopReaction();fx.clear()
}
function select(n){
 stop();choice=n;
 const i=n%10,p=Math.floor(n/10);
 $('filmHero').textContent=names[i];$('filmItem').textContent=items[p];
 build(i,p,true);badges();label();audioBadge();warm();storeChoice()
}
function play(){
 if(room.hidden)return;
 if(running){select(choice);return}
 const i=choice%10,p=Math.floor(choice/10);
 stop();running=true;label();build(i,p);frame(i,p,0);sound();
 const start=performance.now();
 function step(now){
  if(!running)return;
  const ms=Math.max(0,now-start);
  frame(i,p,Math.min(lengthMs,ms)*.001);
  if(ms<lengthMs){ticket=requestAnimationFrame(step);return}
  running=false;ticket=0;watched.add(choice);storeChoice();badges();label(true)
 }
 ticket=requestAnimationFrame(step)
}
function dice(){
 let possible=Array.from({length:100},(_,j)=>j).filter(j=>!watched.has(j));
 if(!possible.length)possible=Array.from({length:100},(_,j)=>j);
 if(possible.length>1)possible=possible.filter(j=>j!==choice);
 select(possible[Math.floor(Math.random()*possible.length)])
}
function welcome(){
 cancelDrag();clearClue();update();leavePicture();endParty();fx.clear();
 document.body.classList.add('welcoming');intro.hidden=false;
 fx.prepare?.('bubbles',spoken('РОМА'))
}
function enter(origin,push){
 if(!room.hidden)return;
 if(!tiles.length){
  fillRack('cast',names,portrait);fillRack('things',items,j=>icons[j])
 }
 returnTo=origin;
 if($('settings').open)$('settings').close();
 if(!seaLayer.hidden)closeWater(false);
 cancelDrag();clearClue();update();leavePicture();endParty();dismissIntro();
 $('app').inert=true;room.hidden=false;
 $('movieHome').innerHTML=backIcon+(origin==='words'?'К словам':'Меню');
 if(push)try{history.pushState({director:origin},'','#cinema')}catch{}
 select(choice)
}
function leave(push){
 if(room.hidden)return;
 stop();room.hidden=true;screen.replaceChildren();joints={};$('app').inert=false;
 if(returnTo==='menu')welcome();
 if(push&&location.hash==='#cinema'){
  if(history.state?.director)history.back();
  else history.replaceState(null,'',location.href.split('#')[0])
 }
}
$('movieHome').onclick=()=>leave(true);
$('movieMute').onclick=()=>{
 muted=!muted;
 if(muted){stopReaction();fx.clear()}else warm();
 audioBadge();storeChoice();label(!running&&screen.querySelector('[data-j="spark0"]'))
};
$('cinemaPlay').onclick=screen.onclick=play;
$('filmDice').innerHTML=diceIcon+'<span>Сюрприз</span>';
$('filmDice').onclick=dice;$('filmCount').insertAdjacentHTML('afterbegin',littleStar);
$('toStudio').onclick=()=>enter('menu',true);
$('fromWords').onclick=()=>enter('words',true);
$('wordMenu').onclick=welcome;
window.addEventListener('keydown',e=>{
 if(room.hidden)return;
 if(e.key==='Escape'){e.preventDefault();if(!e.repeat)leave(true)}
 else if((e.key===' '||e.key==='Enter')&&!e.target.closest('button')){e.preventDefault();if(!e.repeat)play()}
});
window.addEventListener('popstate',()=>{
 if(location.hash==='#cinema')enter(history.state?.director||'menu',false);
 else if(!room.hidden)leave(false)
});
function suspend(){if(running)select(choice)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()});
window.addEventListener('pagehide',suspend);
if(!ready){
 const source=$('cartoonAudio');
 source.onload=()=>{ready=true;if(!room.hidden){warm();label();audioBadge()}};
 source.onerror=()=>{noAudio=true;if(!room.hidden){label();audioBadge()}}
}
if(location.hash==='#cinema')enter('menu',false)
})();
