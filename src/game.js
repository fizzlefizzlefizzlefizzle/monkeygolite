// Monkey Go Lite: the game itself. Made for three-year-olds: one thing to do (hold to swing, let go to fly),
// no way to lose, nothing to buy, nothing to read.
// ---------- the places ----------
const PLACES=['Sunny Jungle','Bamboo Grove','Dino Valley','Coral Reef','Candy Land','Frozen Peaks','Pirate Cove','Cherry Blossom','Toy Town','Cloud Kingdom','Rainbow Road','Banana Planet'];
const zoneIdx=PLACES.map(n=>ZONES.findIndex(z=>z.name===n));
const zone=()=>ZONES[zoneIdx[place]],zoneAt=()=>({i:zoneIdx[place],n:zoneIdx[place],h:1});
const FRIENDS=[['toucan','coconut','bee'],['dragonfly','coconut','toucan'],['toucan','boulder','dragonfly'],['jelly','marlin','puffer'],['mint','bee','toucan'],['snowball','toucan','ghost'],['toucan','coconut','cannonball'],['bee','dragonfly','leafblade'],['boomerang','rocket','bee'],['toucan','mint','bee'],['comet','ufo','bee'],['coconut','ufo','bee']]; // what flies about, per place
const SHROOMS=['#e5484d','#f08a24','#e0567a','#ff8fab','#ff5da2','#4aa8e8','#f5a623','#f48fb5','#4c8df0','#b48cff','#ff6b6b','#ffb021'];

// ---------- the monkey's own things ----------
const PLAIN=ITEM['look:brown'].k,KIT={id:'coco',vid:'coco',fur:PLAIN.fur,dark:PLAIN.dark,skin:PLAIN.skin,acc:'#c9a27a',gear:'none'};
const kit=()=>KIT;
const SLOTNAMES=['look','style','hat','face','shirt','back','trail','swing'];
const cleanWear=w=>{const o={};for(const s of SLOTNAMES)if(w&&typeof w[s]==='string'&&(ITEM[s+':'+w[s]]))o[s]=w[s];return o};
save.wear=cleanWear(save.wear);
const NAMES=['Banana','Mango','Coco','Peanut','Biscuit','Noodle','Pickle','Waffle','Bongo','Kiwi','Muffin','Pepper','Cookie','Pumpkin','Jelly','Sunny'];
const cleanName=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,16);
if(!save.name){save.name=NAMES[Math.random()*NAMES.length|0];store()}

// ---------- sound ----------
SOUNDS.swish=(k=1)=>hiss(.34,{f:260*k,to:620*k,q:.8,vol:.1*k,attack:.14});
const wantSong=()=>'s',wantBed=()=>'w'+zoneIdx[place];
// ---------- the course ----------
// One long, tall field: soft ground with springy mushrooms below, vines hanging down from far above, bananas in between.
const FLOOR=1250,LEN=24000,STAGE=FLOOR-112,GAP=460,MS=2.1,ROPE=340,GRAV=1100,BOUNCE=-Math.sqrt(2*GRAV*430);
let vines=[],shrooms=[],bananas=[],critters=[],parts=[],trail=[],party=null,got=0,seed=1;
let lane=()=>600;                                // how high the vines carry you, along the way
function build(n,s){
 place=n;seed=s;const R=seeded(1+s%2147483000);R();R();
 const a=R()*6,b=R()*6;lane=x=>650+190*Math.sin(x/1500+a)+80*Math.sin(x/640+b);
 vines=[];shrooms=[];bananas=[];critters=[];parts=[];trail=[];party=null;got=0;
 for(let x=0,i=0;x<LEN-380;i++){vines.push({i,x,seed:1+i*1.7,tip:clamp(lane(x)+300,820,FLOOR-190),pic:i%3});x+=GAP+(R()-.5)*90}
 for(let x=250,i=0;x<LEN-250;i++){shrooms.push({x,k:.9+R()*.3,seed:i,sq:0,v:0});x+=340+R()*70}
 for(let i=1;i<vines.length-1;i++){
  const p=vines[i],q=vines[i+1],mid=(p.x+q.x)/2,y=lane(mid)+ROPE*.2,kind=i%4;
  if(kind!==3)for(let k=-1;k<2;k++)bananas.push({x:mid+k*78,y:y-70+Math.abs(k)*34});
  if(i>2&&i%3===0){const list=FRIENDS[place],type=list[(i/3|0)%list.length];critters.push({type,x:mid+20,x0:mid+20,y0:y-20,y,age:R()*9,k:1.15,amp:80+R()*60,sp:.9+R()*.5,vx:0,vy:0,hit:0,vis:true})}
 }
 for(let i=1;i<shrooms.length-1;i+=2){const p=shrooms[i],q=shrooms[i+1];for(let k=0;k<3;k++){const u=.3+k*.2;bananas.push({x:p.x+(q.x-p.x)*u,y:FLOOR-150-Math.sin(u*Math.PI)*330})}}
 SHROOMPIC.clear();RESTPIC.clear();
}
// ---------- playing ----------
const fresh=(x,y)=>({x,y,vx:0,vy:0,rot:0,rotV:0,on:null,py:0,a:0,w:0,L:ROPE,ex:0,ey:0,hang:0,safe:0,st:0,free:false,want:false,last:null,h:1,bub:0,sq:0,sqV:0,joy:0,pose:clonePose('hang')});
function hangOn(v,free){ // take hold of a vine at the height he is at
 m.L=ROPE+(duoOn()?(duo.me-1.5)*46:0); // friends hang at different heights, so nobody is hidden behind somebody else
 const dx=m.x-v.x,a=Math.asin(clamp(dx/m.L,-.82,.82)),py=m.y-Math.cos(a)*m.L;
 m.on=v;m.a=a;m.py=py;m.swung=0;m.ex=m.x-(v.x+Math.sin(a)*m.L);m.ey=0;m.hang=0;m.free=!!free;m.last=v;
 let w=(m.vx*Math.cos(a)-m.vy*Math.sin(a))/m.L;if(a<.35)w=Math.max(w,.9);m.w=clamp(w,-2.6,2.6);
 m.rot=norm(m.rot);v.tug=1;
}
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
const behind=()=>{const x=lead();return x!==null&&x-m.x>800}; // friends are far ahead: a little wind in his back
function findVine(reach){let best=null,d=1e9;for(const v of vines){if(v===m.last&&m.x>v.x-60)continue;const dx=v.x-m.x;if(dx<-90||dx>reach)continue;if(Math.abs(dx)<d){d=Math.abs(dx);best=v}}return best}
const fingers=new Set();
function press(){
 if(state!=='play'||m.st)return;m.want=true;
 if(m.on){if(m.free){m.free=false;if(!real())m.go=true}return}
 const v=findVine(real()?help().far:430);if(v)grab(v);
}
function lift(){m.want=false;if(state==='play'&&m.on&&!m.free)m.go=true}
function grab(v){hangOn(v);sfx('grab');buzz(8);if(!m.st)monkeyCall('grab',{chance:.25})}
function flight(){ // how he would fly if he let go right now
 const v=m.on,good=goodMoment(),big=real()?good&&m.a>.45:m.w>.4&&m.a>.2||behind(),ahead=vines.filter(q=>q.x>Math.max(v.x,m.x)+(big?560:170)),to=ahead[0];
 const T=(big?1.22:.98)*(behind()?.85:1),tx=(to?to.x:LEN+100)-110,ty=lane(tx)+90;
 let vx=clamp((tx-m.x)/T,240,1150),vy=clamp((ty-m.y)/T-GRAV*T/2,-900,-330);
 if(real()){const k=good?help().aim:0,own=m.w*m.L,ox=Math.cos(m.a)*own,oy=-Math.sin(m.a)*own;vx=ox*1.1+(vx-ox*1.1)*k;vy=oy*1.1+(vy-oy*1.1)*k}
 return{vx,vy,good,big};
}
function letGo(){
 const v=m.on;if(!v)return;const f=flight();
 m.on=null;m.go=false;m.free=false;m.ex=m.ey=0;m.vx=f.vx;m.vy=f.vy;m.air=0;
 m.rotV=f.big?6.6:0;m.joy=f.big?1:0;sfx('release',f.big?1500:700);
 if(f.big){monkeyCall('bigswing',{chance:.7,gap:2.5});puffAt(m.x,m.y,10,'star')}
 if(real()){if(f.good){save.goods=(save.goods||0)+1;if(!f.big)puffAt(m.x,m.y,5,'star')}else if(m.vx<0)m.last=null}
}
// two ways to play. Easy: any touch will do, and he gets there by himself. Real: he swings and flies the way he is let go, nothing happens by itself,
// and HELP says how much a letting go at a good moment is steered towards the next vine, and from how far away he can catch one
const EASY=0,REAL=1,real=()=>save.mode===REAL,HELP=[{aim:.25,near:170,far:260,top:.92},{aim:.55,near:200,far:330,top:.96},{aim:.9,near:240,far:430,top:1.02}],help=()=>HELP[clamp(save.help|0,0,2)];
const swingTop=()=>real()?help().top:1.02;
const goodMoment=()=>!!m.on&&m.a>.24&&(m.w>0||m.a>.7); // on the way up at the front: the time to let go
function swing(o,dt,top){ // topped up to a good size, and never past it
 o.w+=-GRAV/o.L*Math.sin(o.a)*dt;const e=Math.cos(o.a)-Math.cos(top),need=e>0?Math.sqrt(2*GRAV/o.L*e):0,s=o.w<0?-1:1;
 if(Math.abs(o.w)<need)o.w+=s*1.7*dt;else o.w-=s*Math.min(1.7*dt,Math.abs(o.w)-need);
 o.a+=o.w*dt;if(Math.abs(o.a)>1.15){o.a=1.15*Math.sign(o.a);o.w*=-.2}
}
const vinePull=(x,py)=>clamp((lane(x)-ROPE+120-py)*60,-190,190); // the height a vine eases him to
function step(dt){
 m.safe=Math.max(0,m.safe-dt);
 if(m.st){partyStep(dt);return}
 if(m.bub){m.bub+=dt;m.x+=950*ease(Math.min(1,m.bub))*dt;const oy=m.y;m.y+=(lane(m.x)+80-m.y)*Math.min(1,dt*2);m.vy=(m.y-oy)/dt;m.vx=950*ease(Math.min(1,m.bub));m.rot*=1-Math.min(1,dt*4);if(m.x>LEN-420){m.bub=0;m.vy=-300}return}
 if(m.on){
  const v=m.on;m.hang+=dt;
  const wasA=m.a;swing(m,dt,swingTop());if(wasA*m.a<0){m.swung=(m.swung||0)+1;if(state==='play')sfx('swish',.7+Math.min(.5,Math.abs(m.w)*.16))} // a whoosh at the bottom of every swing
  const off=Math.exp(-dt*9);m.ex*=off;m.py+=vinePull(v.x,m.py)*dt; // the vine eases him to its own height
  const ox=m.x,oy=m.y;m.x=v.x+Math.sin(m.a)*m.L+m.ex;m.y=m.py+Math.cos(m.a)*m.L;m.vx=(m.x-ox)/dt;m.vy=(m.y-oy)/dt;
  m.rot+=(-m.a-m.rot)*(1-Math.exp(-dt*14));m.rotV=0;
  if(!real()&&m.hang>(m.free?8:2.7)&&m.a>.5&&m.w>0&&state==='play')m.go=true; // held for ages: he hops on by himself, and catches the next one
  if(m.go&&(real()||m.hang>.3&&!(m.a<-.5&&m.w<0&&m.hang<.6)))letGo();
  return;
 }
 m.vy+=GRAV*dt;
 const drop=(FLOOR-64)-m.y;
 if(m.vy>0&&(!m.want||drop<240)){ // coming down: he drifts to the next mushroom, so he always lands on one
  const T=(-m.vy+Math.sqrt(m.vy*m.vy+2*GRAV*Math.max(0,drop)))/GRAV,land=m.x+m.vx*T;let s=null,d=1e9;for(const q of shrooms){const e=Math.abs(q.x-land);if((real()||q.x>m.x-60)&&e<d){d=e;s=q}}
  if(s&&drop<760)m.vx+=clamp((s.x-m.x)/Math.max(.05,T)-m.vx,-1500*dt,1500*dt);
 }
 m.x+=m.vx*dt;m.y+=m.vy*dt;
 if(m.rotV){m.rot+=m.rotV*dt;const turns=m.rot/(Math.PI*2);if(turns>=1){m.rot=norm(m.rot);m.rotV=0}}else m.rot+=(clamp(m.vy/1600,-.3,.3)-m.rot)*(1-Math.exp(-dt*5));
 if(m.want){const near=real()?help().near:230,v=findVine(near);if(v&&v.x-m.x<near&&m.y>lane(v.x)-330)grab(v)}
 if(!m.on&&m.y>FLOOR-64)bounce();
 if(m.x>LEN-460)finish();
}
function bounce(){
 let s=null,d=1e9;for(const q of shrooms){const e=Math.abs(q.x-m.x);if(e<d){d=e;s=q}}
 m.y=FLOOR-64;if(s&&d<150){s.v=-9;s.hit=1}
 const far=behind()?700:300,to=shrooms.find(q=>q.x>m.x+far);
 m.vy=BOUNCE;m.vx=((to?to.x:LEN)-m.x)/(-2*BOUNCE/GRAV);
 if(real()){const v=vines.reduce((a,b)=>Math.abs(b.x-m.x)<Math.abs(a.x-m.x)?b:a);m.vx=clamp((v.x-20-m.x)/(-BOUNCE/GRAV),-330,330)} // here a mushroom only throws him up beside the nearest vine. Catching it and getting on is his own work
m.sqV=7;m.last=null;if(Math.abs(m.rot)<.5)m.rotV=0;
 sfx('boing');buzz(12);puffAt(m.x,m.y+40,7,'dot');monkeyCall('happy',{chance:.35});
}
function touchThings(dt){
 for(const b of bananas){if(b.gone)continue;const dx=m.x-b.x,dy=m.y+30-b.y,d=Math.hypot(dx,dy);
  if(d<150&&!m.st){const q=Math.min(1,dt*(6+(150-d)*.09));b.x+=dx*q;b.y+=dy*q}
  if(d<62){b.gone=true;got++;sfx('banana',1+got%7);puffAt(b.x,b.y,5,'star','#ffe45c')}}
 for(const c of critters){
  if(!c.vis)continue;c.age+=dt;
  if(c.hit){c.hit+=dt;c.vy+=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.spin+=dt*9;if(c.hit>2.2)c.vis=false;continue}
  c.y=c.y0+Math.sin(c.age*c.sp)*c.amp;c.x=c.x0+Math.sin(c.age*.7)*26;
  if(save.hard&&!m.st&&!m.bub&&m.safe<=0&&Math.hypot(c.x-m.x,c.y-m.y-30)<72)bonk(c);
 }
}
// bumping into something is a joke, not a punishment: both of them bounce, and off he goes again
function bonk(c){
 c.hit=.01;c.spin=0;c.vx=m.vx>0?330:-200;c.vy=-520;m.safe=1.6;sfx('boing');sfx('bonk');buzz(25);monkeyCall('tickled',{force:true,at:.12});puffAt((c.x+m.x)/2,(c.y+m.y)/2,14,'star');
 if(m.on)m.w=-Math.abs(m.w)*.6;else{m.vx=Math.max(90,m.vx*.3);m.vy=-470;m.rot=norm(m.rot);m.rotV=9;m.last=null}
 m.dizzy=1.3;
}
// ---------- the end of a place: everybody dances on the tree stump ----------
const spotX=n=>LEN+150+n*165;
function finish(){m.st=1;m.fly=0;m.from=[m.x,m.y];m.on=null;m.want=false;m.bub=0;monkeyCall('bigswing',{force:true})}
function partyStep(dt){
 const n=duo?duo.me:1,x=spotX(n),y=STAGE-53; // his feet on the wood
 if(m.st===1){m.fly+=dt/1.25;const u=Math.min(1,m.fly),ox=m.x,oy=m.y;m.x=m.from[0]+(x-m.from[0])*u;m.y=m.from[1]+(y-m.from[1])*u-Math.sin(u*Math.PI)*260;m.rot=ease(u)*Math.PI*2;m.vx=(m.x-ox)/dt;m.vy=(m.y-oy)/dt;
  if(u>=1){m.st=2;m.rot=0;m.vx=m.vy=0;m.sqV=7;m.y=y;m.x=x;m.danced=t;nearDoor(true);sfx('level');monkeyCall('cheer',{force:true,at:.15});party=party||{t0:t,next:0}}return}
 party.next-=dt;if(party.next<=0){party.next=.8;confetti(rnd(LEN,LEN+800),STAGE-rnd(330,520),16);if(Math.random()<.35)sfx(['jig','jig2','jig3','jig4'][Math.random()*4|0])}
 if(!party.go&&t-party.t0>2.2&&everyoneIn()){party.go=true;$('goAgain').hidden=false}
}
const DANCELEN=3.2;
function danceAt(time,n){const q=time%DANCELEN,d=DANCES[(n*3+Math.floor(time/DANCELEN))%DANCES.length],from=Math.max(.5,DANCELEN-1.15);
 const W=ease(q/.4)*ease((DANCELEN-q)/.45),v=d.go({q,len:DANCELEN,b:Math.max(0,q-.16)*2.7,f:span(q,from,DANCELEN-.3)}),idle=idlePose(time),P={};
 for(const l of LIMBS)P[l]=mixPt(idle[l],v.pose[l],W);
 return{pose:Object.assign(clonePose('idle'),P,{lean:idle.lean+((v.lean||0)-idle.lean)*W}),dx:(v.dx||0)*W*110*MS,dy:(v.dy||0)*W*110*MS,rot:(v.rock||0)*W+(v.turn||0),sq:(v.squash||0)*W,yaw:v.yaw===undefined?(v.rock||0)*3*W:v.yaw}}
// ---------- little bits that fly about ----------
function puffAt(x,y,n,shape,col){for(let i=0;i<n;i++){const a=Math.random()*7,v=rnd(60,260);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:240,life:rnd(.4,.8),max:.8,r:rnd(5,10),col:col||['#ffffff','#ffe45c','#ffb3d1','#9be7ff'][i%4],shape,a:Math.random()*6})}}
function confetti(x,y,n){for(let i=0;i<n;i++)parts.push({x:x+rnd(-60,60),y:y+rnd(-30,30),vx:rnd(-170,170),vy:rnd(-260,20),g:260,drag:1.6,life:rnd(1.6,2.8),max:2.8,r:rnd(6,11),col:['#ff5d6c','#ffd23f','#4cc9f0','#8ee000','#b48cff','#ff8fc4'][i%6],shape:'confetti',a:Math.random()*6,s:rnd(-6,6)})}
function stepParts(dt){for(const p of parts){p.life-=dt;p.vy+=(p.g||0)*dt;if(p.drag){const q=Math.exp(-dt*p.drag);p.vx*=q;p.vy*=q}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.s)p.a+=p.s*dt}parts=parts.filter(p=>p.life>0);if(parts.length>260)parts.splice(0,parts.length-260)}
function drawParts(){for(const p of parts){const a=clamp(p.life/p.max*1.8,0,1);ctx.globalAlpha=a;
 if(p.shape==='confetti'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(1,Math.cos(p.a*1.7));ctx.fillStyle=p.col;ctx.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66);ctx.restore()}
 else if(p.shape==='dot')disc(ctx,p.x,p.y,p.r*a,p.col);else trailShape(ctx,p.shape,p.x,p.y,p.r*(.5+a*.5),p.col,p.a)}ctx.globalAlpha=1}
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};

// ---------- drawing ----------
const RESTPIC=new Map(),SHROOMPIC=new Map(),PICLEN=1350;
function restVine(v){ // a hanging vine is painted once per kind and then only moved
 let c=RESTPIC.get(v.pic);
 if(!c){const r=clamp(S*zm,.6,1.6);c=document.createElement('canvas');c.width=Math.ceil(130*r);c.height=Math.ceil((PICLEN+70)*r);const g=c.getContext('2d'),was=ctx;g.scale(r,r);g.translate(65,PICLEN);ctx=g;try{worldVine({x:0,seed:1+v.pic*2.3},p=>[0,-PICLEN*(1-p)],PICLEN)}finally{ctx=was}RESTPIC.set(v.pic,c)}
 const tug=v.tug?Math.sin((1-v.tug)*15)*v.tug*v.tug*.09:0,sway=Math.sin(t*1.1+v.seed)*.012+tug;
 ctx.save();ctx.translate(v.x,v.tip-PICLEN);ctx.transform(1,0,-sway,1,sway*200,0);ctx.drawImage(c,-65,0,130,PICLEN+70);ctx.restore();
}
function heldVine(x,py,hx,hy,seed,wear,vx,tip,grown){ // from far above, round the bend, to his hand, and what is left below it
 const top=Math.min(camY-30,py-200),len=py-top+Math.hypot(hx-x,hy-py),v={x,seed};
 worldVine(v,p=>{const q=1-p;return[q*q*x+2*q*p*x+p*p*hx,q*q*top+2*q*p*py+p*p*hy]},len,{tip:false});
 const l=clamp(tip-hy,70,420)*Math.min(1,grown*4),lag=clamp(-vx*.07,-60,60);
 if(l>20)worldVine(v,p=>[hx+lag*p*p,hy+l*p],l);
 if(wear.swing&&wear.swing!=='coco'){const was=m,w=save.wear;m={x:hx,y:hy,streak:0};save.wear=wear;try{const u=.52,q=1-u;strand({x:q*q*x+2*q*u*x+u*u*hx,y:q*q*top+2*q*u*py+u*u*hy},zone())}finally{m=was;save.wear=w}}
}
// one monkey, mine or a friend's: o has x, y (his hand), r, on, vx, vy, st and wear
function drawOne(o,P){
 const g=ctx;P.h=(P.h===undefined?1:P.h)+((o.on?1:0)-(P.h===undefined?1:P.h))*(1-Math.exp(-frameDt*13));P.pose=P.pose||clonePose('hang');
 let x=o.x,y=o.y,r=o.r,pose=P.pose,yaw=0,sq=o.sq||0,joy=o.joy||0;
 if(o.st===2){P.t0=P.t0||t;const d=danceAt(t-P.t0,o.n||0);pose=P.pose=d.pose;x+=d.dx;y+=d.dy;r=d.rot;yaw=d.yaw;sq+=d.sq;joy=1;P.h=0}
 else{P.t0=0;let goal;if(o.on){goal=clonePose('hang');const s=clamp(o.vx/700,-1,1);goal.l1=[-10-s*18,31];goal.l2=[5-s*21,33];goal.a2=[-19-s*8,9-Math.abs(s)*14];yaw=.35}
  else if(o.bub)goal=clonePose('idle');else{goal=clonePose('rise');mixPose(goal,POSES.fall,ease((o.vy+230)/520))}
  easePose(P.pose,goal,1-Math.exp(-frameDt*13))}
 const h=P.h,k=MS/1.3,ox=(-Math.cos(r)-Math.sin(r)*44)*h*k,oy=(-Math.sin(r)+Math.cos(r)*44)*h*k;
 g.save();g.translate(x+ox,y+oy);g.rotate(r);if(sq){g.translate(0,45);g.scale(1+sq*.8,1-sq);g.translate(0,-45)}g.scale(MS,MS);
 drawMonkey(g,KIT,pose,t,Math.min(1,Math.abs(o.vx)/800),{wear:o.wear,yaw,joy,pin:h>.05&&o.st!==2?'a1':null});g.restore();
 P.at=[x+ox,y+oy];
 if(o.dizzy>0)for(let i=0;i<4;i++){const a=t*5+i*1.57;trailShape(g,'star',x+ox+Math.cos(a)*46,y+oy-72+Math.sin(a)*12,8,'#ffe45c',a)}
 if(o.bub){const q=1+Math.sin(t*4)*.02;g.fillStyle='rgba(190,235,255,.24)';g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=5;g.beginPath();g.ellipse(x,y+10,108*q,108/q,0,0,7);g.fill();g.stroke();g.lineWidth=8;g.beginPath();g.arc(x,y+10,84,3.6,4.5);g.stroke()}
}
function drawTrail(o,P,dt){
 const it=worn(o.wear,'trail');if(!it)return;P.tr=P.tr||[];
 if(it.shape==='rainbow'){if(!o.st&&dt>0)P.tr.push([o.x,o.y+30]);while(P.tr.length>26||o.st&&P.tr.length)P.tr.shift();
  it.cols.forEach((col,c)=>{ctx.strokeStyle=col;ctx.lineWidth=8;for(let i=1;i<P.tr.length;i++){ctx.globalAlpha=i/P.tr.length*.8;ctx.beginPath();ctx.moveTo(P.tr[i-1][0],P.tr[i-1][1]+(c-2.5)*7);ctx.lineTo(P.tr[i][0],P.tr[i][1]+(c-2.5)*7);ctx.stroke()}});ctx.globalAlpha=1;return}
 if(o.st||state!=='play'||Math.hypot(o.vx,o.vy)<150)return;P.next=(P.next||0)-dt;if(P.next<=0){P.next=.06;parts.push({x:o.x+rnd(-12,12),y:o.y+30+rnd(-14,14),vx:-o.vx*.06,vy:rnd(-20,20),g:20,life:.9,max:.9,r:rnd(9,14),col:it.cols[Math.random()*it.cols.length|0],shape:it.shape,a:Math.random()*6})}
}
function shroomArt(s){
 const key=s.seed%3;let c=SHROOMPIC.get(key);if(c)return c;
 const r=clamp(S*zm*1.1,.6,2);c=document.createElement('canvas');c.width=Math.ceil(220*r);c.height=Math.ceil(130*r);const g=c.getContext('2d');g.scale(r,r);g.translate(110,120);
 const cap=key===1?shade(SHROOMS[place],26):key===2?shade(SHROOMS[place],-16):SHROOMS[place];
 g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=4;g.fillStyle=lin(g,-28,0,28,0,'#fff3dc','#f2dcb8','#cfae84');g.beginPath();g.moveTo(-24,-58);g.quadraticCurveTo(-18,-20,-32,4);g.lineTo(32,4);g.quadraticCurveTo(18,-20,24,-58);g.closePath();g.fill();g.stroke();
 const shape=()=>{g.beginPath();g.moveTo(-98,-46);g.bezierCurveTo(-92,-124,92,-124,98,-46);g.quadraticCurveTo(92,-34,0,-34);g.quadraticCurveTo(-92,-34,-98,-46);g.closePath()};
 g.fillStyle=lin(g,0,-108,0,-34,shade(cap,40),cap,shade(cap,-44));shape();g.fill();g.save();shape();g.clip();g.fillStyle='#fff8ea';for(const [x,y,a,b] of [[-52,-66,14,10],[-8,-86,17,11],[42,-70,15,10],[78,-54,9,7],[-80,-50,8,6],[14,-54,10,6]]){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}g.restore();shape();g.stroke();
 SHROOMPIC.set(key,c);return c;
}
function drawShroom(s){const q=clamp(s.sq,-.5,.5);ctx.save();ctx.translate(s.x,FLOOR+16);ctx.scale(s.k*(1-q*.4),s.k*(1+q));ctx.drawImage(shroomArt(s),-110,-120,220,130);ctx.restore()}
function drawGround(x0,x1){
 const z=zone(),b=camY+viewH()+4,top=mix(z.leaf,z.floor,.25),q=ctx.createLinearGradient(0,FLOOR,0,FLOOR+240);q.addColorStop(0,shade(mix(z.floor,z.leaf,.35),14));q.addColorStop(1,shade(z.floor,-20));
 const y=x=>FLOOR+Math.sin(x/170)*7+Math.sin(x/61)*3;
 ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(x0,b);for(let x=x0;x<=x1+30;x+=30)ctx.lineTo(x,y(x));ctx.lineTo(x1+30,b);ctx.fill();
 ctx.strokeStyle=shade(top,-34);ctx.lineWidth=20;ctx.lineJoin='round';ctx.beginPath();for(let x=x0;x<=x1+30;x+=30)ctx.lineTo(x,y(x)+3);ctx.stroke();
 ctx.strokeStyle=top;ctx.lineWidth=13;ctx.beginPath();for(let x=x0;x<=x1+30;x+=30)ctx.lineTo(x,y(x));ctx.stroke();
 ctx.fillStyle=shade(top,16);ctx.beginPath();for(let i=Math.floor(x0/42);i<=x1/42;i++){const x=i*42+hash(i)*24,h=13+hash(i+5)*13,w=Math.sin(t*1.4+i)*3;ctx.moveTo(x-7,y(x)+2);ctx.quadraticCurveTo(x-4,y(x)-h*.6,x-5+w,y(x)-h);ctx.quadraticCurveTo(x,y(x)-h*.5,x+1,y(x)+2);ctx.quadraticCurveTo(x+4,y(x)-h*.5,x+9+w,y(x)-h*.8);ctx.quadraticCurveTo(x+7,y(x)-h*.3,x+9,y(x)+2)}ctx.fill();
}
function drawBushes(x0,x1){const z=zone();for(let i=Math.floor(x0/300)-1;i<=x1/300+1;i++){const x=i*300+hash(i+70)*210;if(x>LEN-160&&x<LEN+1010)continue;bush(x,FLOOR+4,46+hash(i+31)*30,i%3?z.leaf:shade(z.leaf,-22),i)}}
function drawStage(){
 const x0=LEN,x1=LEN+800,g=ctx,wood='#a9713f';if(x1<cam-100||x0>cam+viewW()+100)return;
 for(const [x,k] of [[x0+30,0],[x1-30,1]]){path(g,OUT,20,()=>{g.moveTo(x,STAGE+10);g.lineTo(x,STAGE-470)});path(g,'#c98d52',13,()=>{g.moveTo(x,STAGE+10);g.lineTo(x,STAGE-470)});orb(g,x,STAGE-478,15,'#ffd23f',5);
  for(let i=0;i<3;i++){const bx=x+(i-1)*46+Math.sin(t*1.3+i+k)*7,by=STAGE-600-i%2*52+Math.sin(t*1.7+i*2+k)*8;path(g,'rgba(255,255,255,.8)',2.5,()=>{g.moveTo(x,STAGE-470);g.quadraticCurveTo(x,by+90,bx,by+38)});inked(g,['#ff5d6c','#4cc9f0','#ffd23f','#8ee000','#b48cff','#ff8fc4'][i+k*3],()=>g.ellipse(bx,by,31,38,0,0,7),4);egg(g,bx-10,by-14,7,11,'rgba(255,255,255,.6)',.5)}}
 for(let i=0;i<=9;i++){const u=i/9,x=x0+30+(x1-x0-60)*u,y=STAGE-462+Math.sin(u*Math.PI)*74;if(i<9){const u2=(i+1)/9,X=x0+30+(x1-x0-60)*u2,Y=STAGE-462+Math.sin(u2*Math.PI)*74;path(g,OUT,4,()=>{g.moveTo(x,y);g.lineTo(X,Y)});facet(g,['#ff5d6c','#ffd23f','#4cc9f0','#8ee000','#b48cff'][i%5],[[x+10,y+(Y-y)*.13],[X-10,Y-(Y-y)*.13],[(x+X)/2,(y+Y)/2+50+Math.sin(t*3+i)*4]],3)}}
 g.save();g.translate(LEN+400,STAGE-88);g.scale(4.6*(1+Math.sin(t*2)*.012),4.6);glow(g,0,0,100,'#ffe45c',.5);g.rotate(-.12);ICONS.banana(g);g.restore(); // the giant banana that everybody was after
 // the stump
 inked(g,lin(g,x0,0,x1,0,shade(wood,20),wood,shade(wood,-46)),()=>{g.moveTo(x0-14,STAGE+12);g.quadraticCurveTo(x0+4,STAGE+70,x0-46,FLOOR+30);g.lineTo(x1+46,FLOOR+30);g.quadraticCurveTo(x1-4,STAGE+70,x1+14,STAGE+12);g.closePath()},6);
 g.strokeStyle=shade(wood,-40);g.lineWidth=4;g.lineCap='round';g.beginPath();for(let i=1;i<14;i++){const x=x0+i*57;g.moveTo(x,STAGE+44);g.lineTo(x+(i%3-1)*6,FLOOR+6)}g.stroke();
 inked(g,'#e8bd84',()=>g.ellipse(LEN+400,STAGE+10,418,32,0,0,7),6);for(const k of [.78,.52,.26])path(g,'#c9955a',3,()=>g.ellipse(LEN+400,STAGE+10,418*k,32*k,0,0,7));
}
function drawFlight(){ // dots along the way he would fly. They turn gold and grow when it is time to let go
 if(state!=='play'||!m.on||m.free||m.st||m.hang<.12)return;const f=flight(),k=m.shine=(m.shine||0)+((f.good?1:0)-(m.shine||0))*(1-Math.exp(-frameDt*14)),learnt=real()?1:.75;
 ctx.fillStyle=k>.5?'#ffe14d':'#ffffff';ctx.strokeStyle='rgba(20,40,20,.55)';ctx.lineWidth=3;
 for(let i=1;i<9;i++){const u=i*.085+(t*.5%1)*.085,x=m.x+f.vx*u,y=m.y+f.vy*u+GRAV*u*u/2;if(y>FLOOR-20)break;ctx.globalAlpha=(.22+.7*k)*learnt*(1-i/11);ctx.beginPath();ctx.arc(x,y,(5+7*k)*(1-i*.05),0,7);ctx.fill();if(k>.3)ctx.stroke()}
 ctx.globalAlpha=1;
}
function drawCatch(){ // flying without a finger down: a ring round the vine he could catch now
 if(state!=='play'||!real()||m.on||m.st||m.bub||m.want)return;const v=findVine(help().far);if(!v)return;const y=clamp(m.y-40,lane(v.x)-200,v.tip-30),q=1+Math.sin(t*9)*.12;
 ctx.strokeStyle='#ffe14d';ctx.lineWidth=8;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(v.x,y,44*q,0,7);ctx.stroke();ctx.globalAlpha=.25;ctx.fillStyle='#ffe14d';ctx.fill();ctx.globalAlpha=1;
}
function world(dt){
 const x0=cam-160,x1=cam+viewW()+160,held=new Set(),mine=state==='play'||state==='home'?{x:m.x,y:m.y,r:m.rot,on:!!m.on,vx:m.vx,vy:m.vy,st:m.st,n:duo?duo.me:1,wear:save.wear,sq:m.sq,joy:m.joy,bub:m.bub,dizzy:m.dizzy}:null;
 const pl=duoOn()?pals().map(P=>[P,palAt(P)]).filter(a=>a[1]):[];
 if(m.on)held.add(m.on.i);for(const [,p] of pl)if(p.on)held.add(p.vi);
 for(const v of vines){if(v.tug)v.tug=Math.max(0,v.tug-dt);if(v.x>x0&&v.x<x1&&!held.has(v.i))restVine(v)}
 drawStage();drawGround(x0,x1);
 for(const s of shrooms){s.v+=(-s.sq*190-s.v*9)*dt;if(s.hit){s.v=-5.4;s.hit=0}s.sq+=s.v*dt;if(s.x>x0&&s.x<x1)drawShroom(s)}
 for(const b of bananas)if(!b.gone&&b.x>x0&&b.x<x1)banana(b.x,b.y);
 if(save.hard)for(const c of critters)if(c.vis&&c.x>x0-80&&c.x<x1+80){if(c.hit){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.spin);ctx.translate(-c.x,-c.y);drawHazard(c);ctx.restore()}else drawHazard(c)}
 for(const [P,p] of pl){if(p.x<x0-200||p.x>x1+200)continue;const o={...p,wear:P.wear,n:P.id,joy:p.st===2?1:0};drawTrail(o,P,dt);if(p.on)heldVine(p.ax,p.ay,p.x,p.y,1+p.vi*1.7,P.wear,p.vx,vines[p.vi]?vines[p.vi].tip:900,1);drawOne(o,P)}
 if(mine){drawFlight();drawCatch();drawTrail(mine,m,dt);if(m.on)heldVine(m.on.x,m.py,m.x,m.y,m.on.seed,save.wear,m.vx,m.on.tip,m.hang);drawOne(mine,m)}
 drawParts();drawBushes(x0,x1);
}
function draw(dt){
 frameDt=dt;const g=ctx;g.setTransform(S,0,0,S,0,OY*S);
 bgY=clamp(camY+viewH()/2-560,-300,500);focus=0;backdrop(zoneIdx[place]);if(fine>.65)particlesFx(zone().fx,1);
 g.save();g.translate(0,-OY);g.scale(zm,zm);g.translate(-cam,-camY);world(dt);g.restore();
 if(state==='play')edges();
}
// friends out of sight show up as a face at the side of the screen
function edges(){
 if(!duoOn())return;let l=0,r=0;for(const P of pals()){const p=palAt(P);if(!p)continue;const sx=(p.x-cam)*zm,out=sx<-40?-1:sx>W+40?1:0;if(!out)continue;
  const n=out<0?l++:r++,x=out<0?64:W-64,y=H*.42+n*112;ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(7,28,19,.62)';ctx.strokeStyle='#ffd23f';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,44,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(out*60,0);ctx.lineTo(out*42,-15);ctx.lineTo(out*42,15);ctx.fill();ctx.translate(-2,17);ctx.scale(1.25,1.25);drawMonkey(ctx,KIT,clonePose('idle'),t,0,{wear:P.wear,head:true});ctx.restore()}
}
// ---------- the view ----------
function aim(dt,now){
 if(state==='home'){zm=.95;cam=m.on.x-viewW()*.27;camY=m.py+ROPE-viewH()*.44;return}
 let want=.8,lx=m.x,look=.36;
 if(duoOn())want=.68; // together the view is wider, and it stays that way: zooming along with friends made everything wobble
 const e=now?1:1-Math.exp(-dt*1.6);m.camP=now||m.camP===undefined?0:m.camP;zm+=(want-zm)*e;
 let tx=lx-viewW()*look;if(m.st){tx=LEN+400-viewW()/2}
 const ty=clamp(m.y-viewH()*.46,-300,FLOOR+(m.st?300:150)-viewH());
 m.cx=now||m.cx===undefined?tx:m.cx+(tx-m.cx)*(1-Math.exp(-dt*(m.st?2:5.5)));m.cy=now||m.cy===undefined?ty:m.cy+(ty-m.cy)*(1-Math.exp(-dt*3.4));cam=m.cx;camY=m.cy;
}
// ---------- coming and going ----------
let runs=0;
function begin(n,s,x=0){ // start in a place, at its beginning or beside friends who are already on their way
 lampOn();
 wipe(()=>{
  build(n,s);save.place=n;store();show(null);state='play';began=t;runs++;x=clamp(x,0,LEN-1200);const v=vines.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a);
  m=fresh(v.x-150,lane(v.x)+60);hangOn(v,true);m.py=lane(v.x)-ROPE+120;m.a=-.6;m.w=.4;m.ex=0;m.rot=.6;m.x=v.x+Math.sin(m.a)*m.L;m.y=m.py+Math.cos(m.a)*m.L;aim(0,true);idleFor=0;
  layer(zoneIdx[n],0);layer(zoneIdx[n],1);layer(zoneIdx[n],2);$('goAgain').hidden=true;shownGot=-1;tapeReady();
 });
}
function goHome(){wipe(()=>{state='home';build(save.place,7);const v=vines[3];m=fresh(v.x,lane(v.x));hangOn(v,true);m.py=lane(v.x)-ROPE;m.a=-.3;m.w=.6;critters=[];bananas=[];aim(0,true);show('home');tapeReady()})}
let wiping=0,fine=1,began=0;
function wipe(fn){const w=$('wipe'),id=++wiping;w.classList.add('on');setTimeout(()=>{if(id!==wiping)return;fn();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(id===wiping)w.classList.remove('on')}))},260)}
const nextPlace=()=>(place+1)%PLACES.length,newSeed=()=>1+(Math.random()*1e9|0);
function goNext(){ // the big GO! after a party. Together, whoever presses it takes everybody along
 if(!duoOn()){begin(nextPlace(),newSeed());return}
 if(duo.host)hostGo(nextPlace());else if(!duo.up){duo.back=null;wifiAwake(false);RADIO().stop();duo=null;begin(nextPlace(),newSeed())}else tellPal({k:'next',from:place});
}
function leave(){if(duo)duoStop();goHome()}

// ---------- playing together ----------
const LITEV=4,AHEAD=.4;let duo=null,hosts=new Map(),sendT=0,arrived=0;
const RADIO=()=>window.MonkeyLink||WEBPLAY?hub:null;
const num=(v,lo,hi,or=0)=>Number.isFinite(v)?clamp(v,lo,hi):or;
const pals=()=>duo?[...duo.pals.values()].filter(p=>p.told):[],now=()=>performance.now()/1000;
const quiet=P=>now()-P.seen>8; // the party does not wait for a phone that went quiet
const duoOn=()=>!!(duo&&duo.playing);
const lead=()=>{if(!duoOn())return null;let x=null;for(const P of pals())if(P.buf.length&&!quiet(P))x=Math.max(x===null?-1e9:x,P.buf[P.buf.length-1].x);return x};
const tellPal=o=>{const r=RADIO();if(r&&duo&&duo.up)r.send(JSON.stringify(o))};
const hello=()=>tellPal({k:'hi',v:LITEV,name:save.name,wear:save.wear});
// on the website nothing else keeps the screen on, and a phone that goes to sleep loses the others
let lamp=null;async function lampOn(){try{if(!IN_APP&&navigator.wakeLock&&!document.hidden&&(!lamp||lamp.released))lamp=await navigator.wakeLock.request('screen')}catch(e){}}
const wifiAwake=on=>{const n=window.MonkeyLink;if(n&&n.awake)n.awake(on)}; // otherwise the phone lets its Wi-Fi doze between messages
function duoStop(){wifiAwake(false);const r=RADIO();if(duo&&duo.up)tellPal({k:'bye'});if(r)r.stop();duo=null;hosts.clear()}
function duoStart(host){const r=RADIO();if(!r)return;duoStop();duo={host,me:0,up:false,playing:false,say:'',pals:new Map(),code:''};if(host)r.host(save.name);else r.find();wifiAwake(true);lampOn();buildDuo()}
function joinGame(id){ // a game that does not answer is given up after a while, instead of saying Joining for ever
 const d=duo,go=duo.joining={id};duo.via=id;if(!d.back)duo.say='';RADIO().join(id);buildDuo();setTimeout(()=>{if(duo===d&&!d.up&&d.joining===go)linkSays('failed')},22000)}
function linkSays(what,text,more){
 if(!duo)return;const id=num(parseInt(more,10),0,3,0);
 if(what==='found'){const was=hosts.get(String(text));hosts.set(String(text),{name:cleanName(more)||was&&was.name||'Monkey',at:now()});if(duo.back&&!duo.up&&!duo.joining&&duo.via[0]!=='c'&&hosts.get(String(text)).name===duo.back.name)joinGame(String(text));if(!duo.up)buildDuo()}
 else if(what==='wifi'){duo.say=text==='no'?'All phones need the same Wi-Fi':text==='off'?'Turn on Bluetooth, or use the same Wi-Fi':text==='old'?'Use the same Wi-Fi on every phone':'';if(!duo.up)buildDuo()}
 else if(what==='open'){duo.up=true;if(duo.host){duo.pals.delete(id);}if(!duo.host){duo.me=id;duo.back=null;hello()}duo.joining=false;duo.say='';buildDuo()}
 else if(what==='failed'&&duo.back)comeBack(2500);
 else if(what==='failed'){const id=duo.joining&&duo.joining.id;duo.joining=false;duo.say='That did not work. Try again';if(id&&!duo.up&&id[0]!=='c')RADIO().find();buildDuo()} // the app stops listening when it joins, so it looks again
 else if(what==='closed'){if(duo.host)palGone(id);else if(duo.up)lineLost()}
 else if(what==='line'&&(duo.host?id>0:true))heardPal(String(text),id);
}
// Being found close by costs a phone a lot of its radio, so it stops while everybody swings, and starts again when somebody was lost and at the
// party. Joining by code goes another way and always works
function nearDoor(on){const n=window.MonkeyLink;if(duo&&duo.host&&n&&n.door&&duo.shut===on){duo.shut=!on;n.door(on)}}
function palGone(id){if(!duo||!duo.pals.delete(id))return;if(duo.playing){nearDoor(true);const d=duo;clearTimeout(d.doorT);d.doorT=setTimeout(()=>{if(duo===d&&d.playing&&!m.st)nearDoor(false)},50000)}if(duo.host){tellPal({k:'gone',id});const r=RADIO();if(r)r.drop(id)}buildDuo()}
// the line to the host broke. The game goes on, and meanwhile this phone tries to get back in: by the same code, or to the same game close by
function lineLost(){
 if(!duo.back){if(!duo.pals.size)return lobbyGone();duo.back={until:now()+45,name:(duo.pals.get(0)||{}).name}}
 duo.up=false;duo.joining=false;duo.pals.clear();if(!duo.playing)duo.say='Lost the others. Looking for them...';buildDuo();comeBack(300);
}
function comeBack(wait){const d=duo;setTimeout(()=>{
 if(duo!==d||d.up||!d.back)return;if(now()>d.back.until){if(d.playing){wifiAwake(false);RADIO().stop();duo=null}else lobbyGone();return} // the others are gone: he plays on by himself
 d.joining=false;if(d.via[0]==='c')joinGame(d.via);else{hosts.clear();RADIO().find();comeBack(9000)}},wait)}
function lobbyGone(){if(!duo)return;const was=duo.playing,r=RADIO();if(r)r.stop();duo=null;if(was)goHome();else if(current==='together')buildDuo()}
function heardPal(line,id){
 if(id===duo.me)return;let P=duo.pals.get(id);if(P)P.seen=now();
 if(line[0]==='p'){if(P)hearPlace(P,line);return}
 let o;try{o=JSON.parse(line)}catch(e){return}if(!o||typeof o!=='object')return;
 if(o.k==='hi'){
  if(o.v!==LITEV){duo.say='Every phone needs the same version of the game';buildDuo();return}
  const isNew=!P;if(!P)duo.pals.set(id,P={id,buf:[]});P.name=cleanName(o.name)||'Monkey';P.wear=cleanWear(o.wear);P.told=true;P.seen=now();if(isNew){hello();sfx('ready');monkeyCall('happy',{force:true})}
  if(isNew&&duo.host&&duo.playing)tellPal({k:'go',place,seed,run:duo.run,x:Math.round(m.x),late:id}); // somebody came later, or came back: straight into the game beside us
  buildDuo()}
 else if(o.k==='go'&&id===0){if(o.late!==undefined&&o.late!==duo.me)return;if(o.late!==undefined&&duo.playing&&state==='play'&&o.place===place&&o.seed===seed){duo.run=num(o.run,0,1e6)|0;return} // back in the same game: he just goes on
  startTogether(num(o.place,0,PLACES.length-1)|0,num(o.seed,1,2e9,1)|0,num(o.run,0,1e6)|0,num(o.x,0,LEN))}
 else if(o.k==='next'&&duo.host&&duo.playing){if(o.from===place&&party&&party.go)hostGo(nextPlace())}
 else if(o.k==='bye'){if(id===0)lobbyGone();else palGone(id)}
 else if(o.k==='gone'&&id===0){duo.pals.delete(num(o.id,0,3));buildDuo()}
}
function hostGo(n){if(now()-(duo.went||-9)<1.5)return;duo.went=now();const s=newSeed(),run=(duo.run||0)+1;tellPal({k:'go',place:n,seed:s,run});startTogether(n,s,run,0)}
function startTogether(n,s,run,x){duo.playing=true;duo.run=run;if(duo.shut===undefined)duo.shut=false;nearDoor(false);arrived=0;for(const P of duo.pals.values()){P.buf=[];P.shown=P.off=null;P.sent=P.clock=P.way=undefined;P.seen=now();P.t0=0;P.tr=[]}duo.mine=null;sendT=0;begin(n,s,Math.max(0,x-duo.me*GAP)+duo.me*GAP)}
// ---- where everybody is. A phone says where its monkey is, how fast it goes and what it hangs from about 13 times a second, and at
// once when it grabs, lets go or bounces. The others carry on from there with the same physics, so a friend is shown where he is now and
// not where he was when the message left. What turns out wrong is smoothed away in a few frames. Late or lost messages are never waited for
const placeKind=()=>m.st===2?3:m.st||m.bub?2:m.on?1:0; // 0 flying, 1 swinging, 2 carried along, 3 dancing at the party
function tellPlace(dt){
 const kind=placeKind(),q=duo.mine||(duo.mine={}),fresh=q.kind!==kind||q.on!==m.on||Math.abs(m.vy-q.vy)>260;q.kind=kind;q.on=m.on;q.vy=m.vy;
 if((sendT-=dt)>0&&!fresh)return;sendT=.075+.012*(duo.pals.size-1);const r=Math.round;
 RADIO().send('p'+JSON.stringify([r(performance.now()),r(m.x),r(m.y),+norm(m.rot).toFixed(2),kind,m.on?m.on.i:0,m.on?r(m.py):0,r(m.vx),r(m.vy),+(kind?0:m.rotV).toFixed(1),m.st,m.bub?1:0,duo.run%100,swingTop()]));
}
const last=P=>P.buf[P.buf.length-1];
function hearPlace(P,line){
 let a;try{a=JSON.parse(line.slice(line.indexOf('[')))}catch(e){return}if(!Array.isArray(a)||!a.every(Number.isFinite))return;const at=performance.now();P.seen=now();
 if(line[1]==='q'){if(a[0]===duo.me)RADIO().send('pr['+P.id+','+num(a[1],0,1e10)+']');return} // how long is the way there and back?
 if(line[1]==='r'){if(a[0]===duo.me){const way=at-a[1];if(way>=0&&way<5000)P.way=P.way===undefined?way:Math.min(way,P.way*1.02+1)}return}
 if(!duo.playing||a.length!==14||a[12]!==duo.run%100||P.sent!==undefined&&a[0]<=P.sent)return;P.sent=a[0]; // overtaken by a newer one
 // both clocks run alike, so the quickest message so far tells how they differ
 const lag=at-a[0];P.clock=P.clock===undefined||lag<P.clock?lag:Math.min(lag,P.clock+1.5);
 const old=P.buf.length?palGuess(P,at):null,vi=clamp(a[5]|0,0,vines.length-1);
 P.buf.push({t:a[0],x:clamp(a[1],-1e3,LEN+2e3),y:clamp(a[2],-3e3,3e3),r:clamp(a[3],-9,9),kind:a[4]|0,on:a[4]===1,vi,ax:vines[vi].x,ay:clamp(a[6],-4e3,3e3),vx:clamp(a[7],-2e3,2e3),vy:clamp(a[8],-2e3,2e3),spin:clamp(a[9],-30,30),st:a[10]|0,bub:a[11],top:clamp(a[13],.5,1.1)});if(P.buf.length>3)P.buf.shift();
 const is=palGuess(P,at),e=P.off||(P.off={x:0,y:0,r:0});if(old){e.x+=old.x-is.x;e.y+=old.y-is.y;e.r=norm(e.r+old.r-is.r)}if(!old||Math.hypot(e.x,e.y)>900)e.x=e.y=e.r=0;
}
function palGuess(P,at){
 const s=last(P),q={...s},age=clamp((at-s.t-P.clock+Math.min(400,P.way||0)/2)/1000,0,AHEAD);
 if(s.kind===1){let L=Math.max(60,Math.hypot(s.x-s.ax,s.y-s.ay)),o={a:Math.atan2(s.x-s.ax,s.y-s.ay),w:0,L};o.w=(s.vx*Math.cos(o.a)-s.vy*Math.sin(o.a))/L;const a0=o.a,n=Math.ceil(age*90),h=n?age/n:0;let py=s.ay;
  for(let i=0;i<n;i++){swing(o,h,s.top);py+=vinePull(s.ax,py)*h}
  q.x=s.ax+Math.sin(o.a)*L;q.y=py+Math.cos(o.a)*L;q.ay=py;q.vx=Math.cos(o.a)*o.w*L;q.vy=-Math.sin(o.a)*o.w*L;q.r=s.r-(o.a-a0)}
 else if(s.kind===0){q.x+=s.vx*age;q.y+=s.vy*age+GRAV*age*age/2;q.vy+=GRAV*age;q.r+=s.spin*age;
  if(q.y>FLOOR-64&&q.vy>0){const f=FLOOR-64,back=(q.vy-Math.sqrt(Math.max(0,q.vy*q.vy-2*GRAV*(q.y-f))))/GRAV;q.vy=BOUNCE+GRAV*back;q.y=f+BOUNCE*back+GRAV*back*back/2}} // he has landed on a mushroom by now
 else if(s.kind===2){q.x+=s.vx*age;q.y+=s.vy*age}
 return q;
}
function palsStep(dt){if(!duoOn())return;const at=performance.now(),k=Math.exp(-dt*11);for(const P of duo.pals.values()){if(!P.buf.length){P.shown=null;continue}const q=palGuess(P,at),e=P.off;if(e){e.x*=k;e.y*=k;e.r*=k;q.x+=e.x;q.y+=e.y;q.r+=e.r}P.shown=q}}
const palAt=P=>P.shown;
const everyoneIn=()=>!duoOn()||pals().every(P=>quiet(P)||P.buf.length&&P.buf[P.buf.length-1].st===2);
function duoTick(dt){
 if(!duo||!duo.up)return;
 if((duo.beat=(duo.beat||0)-dt)<=0){
  duo.beat=1;tellPal({k:'hb'});for(const P of pals())RADIO().send('pq['+P.id+','+Math.round(performance.now())+']');
  if(duo.host){for(const P of pals())if(now()-P.seen>60)palGone(P.id)}else if(duo.pals.size&&pals().every(P=>now()-P.seen>60)){lineLost();return}}
 if(!duo.playing||state!=='play')return;
 tellPlace(dt);
 // when somebody has been waiting at the party for a while, a bubble brings the last ones there
 if(!m.st&&pals().some(P=>P.buf.length&&P.buf[P.buf.length-1].st===2)){arrived+=dt;if(arrived>(real()?50:18)&&!m.bub){m.on=null;m.bub=.01;m.want=false;sfx('ready')}}
}

// ---------- pages ----------
let current=null;
function show(id){for(const s of document.querySelectorAll('.screen'))s.hidden=s.id!==id;current=id;$('hud').hidden=id!==null;if(id!=='monkey')$('fitDone').blur()}
let shownGot=-1,idleFor=0;
function hud(dt){
 if(got!==shownGot){shownGot=got;$('count').textContent=got;const e=$('bunch');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
 // the hand: hold now, or let go now. In the real way of playing it stays until he has got the hang of it, and comes back when he is stuck
 if(fingers.size)idleFor=0;else idleFor+=dt;m.air=m.on?0:(m.air||0)+dt;const on=state==='play'&&!m.st&&!m.bub,learning=real()&&(save.goods||0)<12,lost=real()&&(m.swung||0)>5&&!m.free;
 const lets=on&&m.on&&!m.free&&fingers.size&&(learning||lost)&&goodMoment(),hold=on&&!fingers.size&&(m.free||idleFor>(learning?1:5));
 $('hint').hidden=!hold&&!lets;$('hint').classList.toggle('up',!!lets);
}
// My Monkey: everything is free. A tap puts it on, another tap takes it off
const TABS=[['look','Fur'],['style','Shape'],['hat','Hats'],['face','Face'],['shirt','Shirts'],['back','Wings'],['trail','Trails'],['swing','Vines']];
let tab='look',thumbs=[];
const inTab=s=>ITEMS.filter(it=>it.slot===s&&(s!=='swing'||it.id!=='coco'));
const wearing=it=>save.wear[it.slot]===it.id||!save.wear[it.slot]&&(it.slot==='look'&&it.id==='brown'||it.slot==='style'&&it.id==='classic');
const TABPIC={look:'cherry',style:'big',hat:'cap',face:'shades',shirt:'stripes',back:'butterfly',trail:'hearts',swing:'dare'};
function buildMonkey(){
 const bar=$('tabs');if(!bar.children.length)for(const [id,name] of TABS){const b=document.createElement('button'),c=document.createElement('canvas');c.width=c.height=96;b.dataset.tab=id;b.setAttribute('aria-label',name);b.append(c);b.onclick=()=>{tab=id;sfx('tap');buildMonkey();$('things').scrollTop=0};bar.append(b);thumbs.push([c,ITEM[id+':'+TABPIC[id]]])}
 for(const b of bar.children)b.classList.toggle('on',b.dataset.tab===tab);
 const g=$('things');g.textContent='';thumbs=thumbs.filter(q=>q[0].closest('#tabs'));
 for(const it of inTab(tab)){const b=document.createElement('button'),c=document.createElement('canvas');c.width=c.height=150;b.append(c);b.setAttribute('aria-label',it.name);b.classList.toggle('on',wearing(it));
  b.onclick=()=>{if(wearing(it))delete save.wear[it.slot];else save.wear[it.slot]=it.id;store();sfx('ready');monkeyCall('happy',{chance:.5,gap:1.5});for(const e of g.children)e.classList.toggle('on',wearing(e.it));if(duo&&duo.up)hello()};b.it=it;g.append(b);thumbs.push([c,it])}
}
function surprise(){for(const s of SLOTNAMES){const l=inTab(s);if(s==='look'||Math.random()<.72)save.wear[s]=l[Math.random()*l.length|0].id;else delete save.wear[s]}store();sfx('crate');monkeyCall('cheer',{force:true});buildMonkey();tryT0=t}
function paintThumbs(){for(let i=0;i<4&&thumbs.length;i++){const [c,it]=thumbs.shift();thumb(c,it)}}
let tryT0=0;
function paintTry(){const c=$('tryOn'),g=c.getContext('2d'),s=c.width,d=danceAt(t-tryT0,2);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,s,s);
 g.translate(s*.54,s*.6);g.scale(s/122,s/122);const it=worn(save.wear,'trail');if(it)for(let i=0;i<7;i++){const q=(t*.5+i/7)%1;g.globalAlpha=Math.sin(q*Math.PI);if(it.shape==='rainbow')disc(g,-20-q*36,Math.sin(q*6+i)*18,5,it.cols[i%6]);else trailShape(g,it.shape,-18-q*38,Math.sin(i*2.4)*32,6,it.cols[i%it.cols.length],i)}g.globalAlpha=1;
 g.translate(d.dx/MS*.8,d.dy/MS*.8);g.rotate(d.rot);drawMonkey(g,KIT,d.pose,t,.1,{wear:save.wear,yaw:d.yaw,joy:1})}
// Places
const PICS=JSON.parse($('pics').textContent);
function buildPlaces(){const g=$('placeGrid');g.textContent='';PLACES.forEach((n,i)=>{const b=document.createElement('button');b.style.backgroundImage='url('+PICS[i]+')';b.innerHTML='<b></b>';b.firstChild.textContent=n;b.classList.toggle('on',i===save.place);b.onclick=()=>{sfx('ready');if(duo&&duo.host&&duo.up)hostGo(i);else begin(i,newSeed())};g.append(b)})}
// Together
const LETTERS=[...'BCDFGHJKMNPQRTVWXY'];let typed='';
// games close by. One that is heard over Wi-Fi and over Bluetooth is listed once
const gamesNear=()=>{const l=[...hosts].filter(([,h])=>now()-h.at<9);return l.filter(([id,h],i)=>id[0]==='w'||!l.some(([o,q],j)=>q.name.startsWith(h.name)&&(o[0]==='w'||j>i)))};
let duoShown='';
function buildDuo(){
 if(current!=='together')return;const box=$('duoBox'),r=RADIO();
 // Bluetooth reports a game many times a second. Only something new may redraw the buttons, because a finger that is just pressing one would miss it
 const key=JSON.stringify([!!r,save.name,save.wear,duo&&[duo.host,duo.up,duo.code,duo.say,!!duo.joining,typed,[...duo.pals.values()].filter(p=>p.told).map(p=>[p.id,p.name,p.wear]),duo.host||duo.up?0:gamesNear().map(([,h])=>h.name)]]);
 if(key===duoShown&&box.firstChild)return;duoShown=key;box.textContent='';
 const el=(tag,cls,text,on)=>{const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=text;if(on)e.onclick=()=>{sfx('tap');on()};box.append(e);return e};
 if(!r){el('p','big','Playing together works in the Android app.');return}
 if(!duo){el('p','big','Up to 4 monkeys, each on their own phone or tablet');const row=el('div','row');box.append(row);row.append(el('button','go','Start a game',()=>{duoStart(true)}),el('button','go blue','Join a game',()=>{typed='';duoStart(false)}));
  const n=el('button','soft','My name: '+save.name,()=>{save.name=NAMES[(NAMES.indexOf(save.name)+1)%NAMES.length];store();buildDuo()});n.setAttribute('aria-label','Change my name, now '+save.name);return}
 if(duo.host||duo.up){
  const row=el('div','row crew');for(const q of [{name:save.name,wear:save.wear},...[...duo.pals.values()].filter(p=>p.told)]){const d=document.createElement('div'),c=document.createElement('canvas');c.width=c.height=220;d.append(c);const b=document.createElement('b');b.textContent=q.name;d.append(b);row.append(d);const g=c.getContext('2d');g.translate(118,124);g.scale(2.1,2.1);drawMonkey(g,KIT,clonePose('idle'),1,.1,{wear:q.wear})}
  for(let i=row.children.length;i<4;i++){const d=document.createElement('div');d.className='free';d.textContent='?';row.append(d)}
  if(duo.host){const line=el('p','big','');line.innerHTML=duo.code?'Code: <strong></strong>':'';if(duo.code)line.querySelector('strong').textContent=duo.code;el('p','say',duo.say||(duo.pals.size?'Press GO! when everybody is here':'On the other phones, press Join a game'));if(duo.pals.size)el('button','go huge','GO!',()=>hostGo(save.place))}
  else if(duo.say)el('p','big',duo.say);
  else el('p','big','Waiting for '+((duo.pals.get(0)||{}).name||'the first monkey')+' to press GO!');
  return}
 if(duo.joining){el('p','big','Joining...');return}
 const list=gamesNear();
 if(window.MonkeyLink){el('p','say',duo.say||(list.length?'Tap a game to join it':'Looking for games close by...'));const row=el('div','row');list.forEach(([,h],i)=>{const b=document.createElement('button');b.className='go';b.textContent=h.name;b.onclick=()=>{const g=gamesNear()[i];sfx('tap');if(g)joinGame(g[0])};row.append(b)})}
 else if(duo.say)el('p','say',duo.say);
 if(WEBPLAY){el('p','say','Or tap the 4 letters shown on the other phone');el('p','code',(typed+'____').slice(0,4));const pad=el('div','pad');
  for(const c of [...LETTERS,'⌫']){const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-label',c==='⌫'?'Delete':c);b.onclick=()=>{sfx('tap');if(c==='⌫')typed=typed.slice(0,-1);else if(typed.length<4)typed+=c;if(typed.length===4){const code=typed;typed='';joinGame('c'+code)}buildDuo()};pad.append(b)}}
}
setInterval(()=>{if(current==='together'&&duo&&!duo.up&&!duo.host&&!duo.joining&&window.MonkeyLink)buildDuo()},2500);
// Grown-ups
function buildGrown(){for(const [id,on] of [['optMusic',save.musicVol>0],['optSound',save.masterVol>0],['optHard',save.hard]]){$(id).classList.toggle('on',on);$(id).setAttribute('aria-pressed',on)}
 $('optHelp').lastChild.textContent=['A little','Some','Lots'][clamp(save.help|0,0,2)]}
const flip={optHelp(){save.help=((save.help|0)+2)%3},optMusic(){save.musicVol=save.musicVol>0?0:.6;save.ambVol=save.musicVol},optSound(){save.masterVol=save.masterVol>0?0:.85},optHard(){save.hard=!save.hard}};
for(const id in flip)$(id).onclick=()=>{flip[id]();store();audioStart();setLevels();buildGrown();sfx('tap')};
// a button for grown-ups: it only works when it is held for a second, so little fingers do not leave by accident
function holdButton(e,fn){let timer=0;const off=()=>{clearTimeout(timer);timer=0;e.classList.remove('hold')};e.addEventListener('pointerdown',ev=>{ev.stopPropagation();off();e.classList.add('hold');timer=setTimeout(()=>{off();sfx('ready');fn()},1000)});for(const n of ['pointerup','pointercancel','pointerleave'])e.addEventListener(n,off);e.addEventListener('keydown',ev=>{if(ev.key==='Enter')fn()})}
holdButton($('leave'),leave);holdButton($('gear'),()=>{buildGrown();show('grown')});
const open=(id,fn)=>()=>{sfx('tap');fn&&fn();show(id);if(id==='together')buildDuo()};
$('play').onclick=()=>{sfx('ready');goFull();begin(save.place,newSeed())};
function showMode(){for(const [id,n] of [['modeEasy',EASY],['modeReal',REAL]]){const on=(save.mode|0)===n;$(id).classList.toggle('on',on);$(id).setAttribute('aria-pressed',on)}}
for(const [id,n] of [['modeEasy',EASY],['modeReal',REAL]])$(id).onclick=()=>{if((save.mode|0)!==n){save.mode=n;if(n===REAL)save.goods=0;store()}sfx('ready');showMode()};
showMode();
$('toMonkey').onclick=open('monkey',()=>{tryT0=t;buildMonkey()});$('toPlaces').onclick=open('places',buildPlaces);$('toTogether').onclick=open('together');
$('fitDone').onclick=$('placesDone').onclick=$('grownDone').onclick=open('home');$('togetherDone').onclick=()=>{sfx('tap');if(duo){duoStop();buildDuo()}else show('home')};
$('dice').onclick=surprise;$('goAgain').onclick=()=>{sfx('ready');goNext()};

// ---------- fingers ----------
cv.addEventListener('pointerdown',e=>{e.preventDefault();audioStart();if(!fingers.size){fingers.add(e.pointerId);press()}else fingers.add(e.pointerId)});
const up=e=>{if(!fingers.delete(e.pointerId)||fingers.size)return;lift()};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&state==='play'){e.preventDefault();if($('goAgain').hidden){fingers.add('key');press()}else $('goAgain').click()}});addEventListener('keyup',e=>{if(e.code==='Space')up({pointerId:'key'})});
addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('pointerdown',()=>audioStart(),true);
document.addEventListener('pointerup',()=>audioStart(),true);
// ---------- screen ----------
const portrait=()=>innerHeight>innerWidth;
function resize(){
 const w=Math.max(innerWidth,innerHeight),h=Math.min(innerWidth,innerHeight),a=$('app');a.style.width=w+'px';a.style.height=h+'px';a.style.transform=portrait()?`translateX(${innerWidth}px) rotate(90deg)`:'none';a.classList.toggle('turned',portrait());a.style.setProperty('--u',Math.min(h/100,w/178)+'px');
 DPR=Math.min(devicePixelRatio||1,2)*fine;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);S=Math.min(cv.height/H,cv.width/1170);if(Math.abs(S-S0)>.01){cache.clear();RESTPIC.clear();SHROOMPIC.clear()}S0=S;W=cv.width/S;OY=Math.max(0,cv.height/S-H)/2;if(state==='play'||m.on)aim(0,true);
}
addEventListener('resize',resize);addEventListener('orientationchange',()=>{resize();setTimeout(resize,300)});
function goFull(){if(IN_APP||!matchMedia('(pointer: coarse)').matches||document.fullscreenElement)return;const el=document.documentElement;try{const r=el.requestFullscreen&&el.requestFullscreen({navigationUI:'hide'});if(r&&r.then)r.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(e){}}
function appInsets(l,t0,r,b){const a=$('app').style;a.setProperty('--sl',l+'px');a.setProperty('--st',t0+'px');a.setProperty('--sr',r+'px');a.setProperty('--sb',b+'px')}
let backAt=-9;
function appBack(){ // the phone's own back button: two quick presses to leave a game, so one stray press does nothing
 if(state==='play'){if(now()-backAt<2)leave();backAt=now();return true}
 if(current&&current!=='home'){const b=document.querySelector('#'+current+' .done');if(b)b.click();return true}return false}
function pause(){fingers.clear();if(state==='play'&&m.on&&!m.free)m.free=true;m.want=false;if(AC)AC.suspend().catch(()=>{})}
function resumed(){if(state==='play'||duo)lampOn();prev=performance.now();if(AC&&!document.hidden)AC.resume().catch(()=>{})}
document.addEventListener('visibilitychange',()=>document.hidden?pause():resumed());
addEventListener('blur',()=>{if(fingers.size){fingers.clear();lift()}});
// ---------- every frame ----------
let prev=performance.now();
// a slow tablet gets a picture with fewer dots, step by step, until it runs smoothly. The first seconds of a place do not count, because then it is still painting
let slowSum=0,slowN=0;
function keepUp(ms){
 if(state!=='play'||t-began<2.5||$('wipe').classList.contains('on')||ms>400||document.hidden){slowSum=slowN=0;return}slowSum+=ms;slowN++;if(slowSum<1600)return;
 const each=slowSum/slowN;slowSum=slowN=0;if(each>25&&fine>.5){fine=Math.max(.5,fine*(each>42?.62:.8));resize()}
}
function frame(at){
 keepUp(at-prev);
 const dt=clamp((at-prev)/1000,0,.05);prev=at;t+=dt;const n=Math.max(1,Math.ceil(dt/.009));
 if(dt>0){for(let i=0;i<n;i++)step(dt/n);
  m.sqV+=(-m.sq*260-m.sqV*14)*dt;m.sq=clamp(m.sq+m.sqV*dt,-.3,.35);m.dizzy=Math.max(0,(m.dizzy||0)-dt);
  if(state==='play'){touchThings(dt);palsStep(dt);score=m.x/PX}stepParts(dt);aim(dt);duoTick(dt)}
 draw(dt);if(state==='play')hud(dt);if(current==='monkey')paintTry();if(current==='monkey')paintThumbs();requestAnimationFrame(frame);
}
for(const [id,name] of [['icMonkey','monkey'],['icPlaces','map'],['icBanana','banana']])$(id).style.backgroundImage='url('+iconURL(name)+')';
$('icTwo').style.backgroundImage='url('+iconURL('monkey')+'),url('+iconURL('monkey')+')';
resize();build(save.place,7);{const v=vines[3];m=fresh(v.x,lane(v.x));hangOn(v,true);m.py=lane(v.x)-ROPE;m.a=-.3;m.w=.6;critters=[];bananas=[];aim(0,true);show('home')}
requestAnimationFrame(frame);
