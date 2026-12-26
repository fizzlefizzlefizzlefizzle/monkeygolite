// Art from MonkeyGo! 5.5: the monkey, what it wears, the critters and the painted scenery. Made by tools/extract.js.
const MONKEYS=[
 {id:'coco',name:'Coco',lv:1,cost:0,fur:'#9a6a43',dark:'#664024',skin:'#f4cfa4',acc:'#c9a27a',gear:'none',abil:'none',label:'FLOURISH',desc:'Does flips and poses in mid-air.'},
 {id:'lucky',passive:true,name:'Lucky',lv:2,cost:15,fur:'#8b5530',dark:'#5a3219',skin:'#f1c99d',acc:'#2fae60',gear:'bandana',abil:'save',cd:0,label:'LUCKY SAVE',desc:'10% chance to survive a fall.'},
 {id:'bounce',name:'Bounce',lv:3,cost:25,fur:'#e8761c',dark:'#a8480c',skin:'#ffd7a3',acc:'#8ee000',gear:'band',abil:'jump',cd:18,label:'JUMP',desc:'Double jump.'},
 {id:'dash',name:'Dash',lv:16,cost:95,fur:'#3d3f55',dark:'#23243a',skin:'#d9bfae',acc:'#e0314b',gear:'ninja',abil:'dash',cd:15,label:'DASH',desc:'A long, fast dash.'},
 {id:'pogo',passive:true,name:'Pogo',lv:9,cost:65,fur:'#4f9d69',dark:'#2c6943',skin:'#ffe1b5',acc:'#ff5d8f',gear:'spring',abil:'pogo',label:'POGO',desc:'Jumps higher and bounces off obstacles it lands on.'},
 {id:'magnet',passive:true,name:'Magnet',lv:7,cost:50,fur:'#8f9bab',dark:'#566274',skin:'#f3d2b3',acc:'#ff2e2e',gear:'magnet',abil:'magnet',label:'MAGNET',desc:'Pulls in 20 bananas, then recharges.'},
 {id:'moon',passive:true,name:'Moon',lv:19,cost:110,fur:'#59648f',dark:'#353d64',skin:'#dcd6f0',acc:'#ffe66d',gear:'helmet',abil:'moon',label:'LOW GRAVITY',desc:'Low gravity.'},
 {id:'stretch',passive:true,name:'Stretch',lv:14,cost:90,fur:'#e0609a',dark:'#a13466',skin:'#ffd9c4',acc:'#25c2c2',gear:'sweat',abil:'stretch',label:'LONG ARMS',desc:'Longer reach.'},
 {id:'tick',name:'Tick',lv:18,cost:105,fur:'#a8793a',dark:'#6e4a1c',skin:'#ffe3bd',acc:'#f6c945',gear:'clock',abil:'slow',cd:20,label:'SLOW',desc:'Slows time for 3 seconds.'},
 {id:'rewind',name:'Howler',lv:21,cost:130,fur:'#b4491f',dark:'#722a10',skin:'#e9b98e',acc:'#ffb347',gear:'none',abil:'howl',cd:18,label:'HOWL',desc:'A huge howl scares obstacles away.'},
 {id:'monkeyman',cd:15,name:'Monkey Man',lv:4,cost:35,fur:'#4a3428',dark:'#2a1c14',skin:'#e8bd94',acc:'#ffc62e',gear:'hero',abil:'cape',label:'MONKEY MAN',desc:'Cape glide.'},
 {id:'spider',cd:10,name:'Spider Monkey',lv:6,cost:45,fur:'#2c2630',dark:'#17131c',skin:'#d9b79a',acc:'#8bffb0',gear:'spider',abil:'web',label:'SPIDER MONKEY',desc:'Swing on a web anywhere, but it soon snaps.'},
 {id:'blade',passive:true,name:'Blade',lv:12,cost:80,fur:'#7a3b34',dark:'#4c1f1a',skin:'#f6cfa8',acc:'#d62839',gear:'samurai',abil:'slice',label:'BLADE',desc:'Slices an obstacle for a speed boost, then recharges.'},
 {id:'pixel',passive:true,name:'Scout',lv:20,cost:120,fur:'#8a6b3a',dark:'#57411f',skin:'#f5dbae',acc:'#6f9a35',gear:'sheriff',abil:'sight',label:'SCOUT',desc:'Shows your path, in gold when it is perfect to let go.'},
 {id:'midas',passive:true,name:'Midas',lv:22,cost:145,fur:'#d99a0b',dark:'#9a6a00',skin:'#fff0b8',acc:'#1f4fbf',gear:'pharaoh',abil:'gold',label:'MIDAS',desc:'Bananas count double, for rides too.'},
 {id:'reel',passive:true,name:'Reel',lv:10,cost:70,fur:'#b5651d',dark:'#7a3f0c',skin:'#ffd9a8',acc:'#ff8c1a',gear:'climber',abil:'reel',label:'REEL',desc:'Drag up or down to climb the vine.'},
 {id:'dare',passive:true,name:'Daredevil',lv:13,cost:85,fur:'#c92a3d',dark:'#861624',skin:'#ffe0c4',acc:'#ff2e4d',gear:'stunt',abil:'dare',label:'DAREDEVIL',desc:'Land long flips to win up to 3 bananas.'},
 {id:'shroom',cd:25,name:'Shroom',lv:25,cost:160,fur:'#c98bb9',dark:'#8f557f',skin:'#ffe8d6',acc:'#e5386d',gear:'mushcap',abil:'shroom',label:'SHROOM',desc:'Grows 3 mushrooms to bounce along.'},
 {id:'comet',passive:true,name:'Comet',lv:30,cost:200,fur:'#27346e',dark:'#141c45',skin:'#cfe9ff',acc:'#7de8ff',gear:'cometstar',abil:'comet',label:'COMET',desc:'Quick swings build speed.'},
 {id:'slam',cd:12,name:'Slam',lv:8,cost:60,fur:'#6b6f7a',dark:'#3f424b',skin:'#e9c7a6',acc:'#ffd60a',gear:'crash',abil:'slam',label:'SLAM',desc:'Dive, then catch for a huge launch.'},
 {id:'cannon',cd:25,name:'Cannon',lv:23,cost:150,fur:'#5a4636',dark:'#33261c',skin:'#f0c49c',acc:'#c1121f',gear:'pirate',abil:'cannon',label:'CANNON',desc:'Freeze, then aim your launch.'},
 {id:'flip',cd:28,name:'Whirly',lv:28,cost:185,fur:'#7c5cd6',dark:'#4a319c',skin:'#ead9ff',acc:'#22b8cf',gear:'propeller',abil:'gravflip',label:'WHIRLY',desc:'Flies up on a propeller hat.'},
 {id:'dice',cd:26,name:'Nana',lv:26,cost:170,fur:'#6d8f3c',dark:'#45601f',skin:'#ffeab8',acc:'#ffd92e',gear:'bananahat',abil:'bunch',label:'NANA',desc:'Shakes 5 bananas out of the trees.'}].sort((a,b)=>a.lv-b.lv||a.cost-b.cost);

const OUT='#22130b';
let LIMBLINE=1; // set by whichever style is being drawn
function limb(c,x0,y0,kx,ky,x1,y1,w,col,paw,foot){
 c.lineCap='round';c.lineJoin='round';
 const run=(ox,oy,from=0)=>{c.beginPath();c.moveTo(x0+ox,y0+oy);c.quadraticCurveTo(kx+ox,ky+oy,x1+ox,y1+oy);c.stroke()};
 c.strokeStyle=OUT;c.lineWidth=w+3*LIMBLINE;run(0,0);
 if(paw){ // hand or foot goes under the cuff of fur, with fingers or toes
  const a=Math.atan2(y1-ky,x1-kx),ca=Math.cos(a),sa=Math.sin(a),at=(u,v)=>[x1+ca*u-sa*v,y1+sa*u+ca*v],parts=foot?[[w*.62,-w*.34,w*.27],[w*.74,0,w*.28],[w*.6,w*.34,w*.27]]:[[w*.7,-w*.3,w*.25],[w*.8,.2,w*.26],[w*.64,w*.34,w*.25],[w*.02,-w*.62,w*.25]];
  c.fillStyle=OUT;for(const [u,v,r] of parts){const p=at(u,v);c.beginPath();c.arc(p[0],p[1],r+1.5,0,7);c.fill()}
  const p0=at(w*.16,0);c.beginPath();c.ellipse(p0[0],p0[1],w*.68+1.4,w*.6+1.4,a,0,7);c.fill();
  c.fillStyle=paw;for(const [u,v,r] of parts){const p=at(u,v);c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill()}
  c.beginPath();c.ellipse(p0[0],p0[1],w*.68,w*.6,a,0,7);c.fill();
  c.fillStyle=shade(paw,-24);c.beginPath();c.ellipse(p0[0]+w*.08,p0[1]+w*.16,w*.34,w*.26,a,0,7);c.fill();
 }
 c.strokeStyle=col;c.lineWidth=w;if(paw){const u=.9;c.beginPath();c.moveTo(x0,y0);const mx=x0+(kx-x0)*u,my=y0+(ky-y0)*u,ex=(1-u)*(1-u)*x0+2*u*(1-u)*kx+u*u*x1,ey=(1-u)*(1-u)*y0+2*u*(1-u)*ky+u*u*y1;c.quadraticCurveTo(mx,my,ex,ey);c.stroke()}else run(0,0);
 // light falls from the upper left: a bright strip along the lit side, a dark one opposite
 const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,lit=(nx*-.45+ny*-.9)*w*.27,ex=paw?.84:1,qx=x0+(kx-x0)*ex,qy=y0+(ky-y0)*ex,fx=(1-ex)*(1-ex)*x0+2*ex*(1-ex)*kx+ex*ex*x1,fy=(1-ex)*(1-ex)*y0+2*ex*(1-ex)*ky+ex*ex*y1;
 for(const [k,m,q] of [[-26,-1,.42]]){c.strokeStyle=shade(col,k);c.lineWidth=w*q;const ox=nx*lit*m,oy=ny*lit*m;c.beginPath();c.moveTo(x0+ox,y0+oy);c.quadraticCurveTo(qx+ox,qy+oy,fx+ox,fy+oy);c.stroke()}
}
function blob(c,x,y,rx,ry,a,b,rot=0,line=true){
 const g=c.createRadialGradient(x-rx*.35,y-ry*.4,1,x,y,Math.max(rx,ry)*1.25);g.addColorStop(0,a);g.addColorStop(1,b);
 c.fillStyle=g;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fill();
 if(line){c.strokeStyle=OUT;c.lineWidth=1.6;c.stroke()}
}
// pose: arm/leg end points. The monkey faces right.
const POSES={
 hang:{a1:[2,-38],a2:[-19,9],l1:[-10,31],l2:[5,33],lean:0},
 rise:{a1:[26,-22],a2:[20,-8],l1:[-27,18],l2:[-19,29],lean:.35},
 fall:{a1:[21,-27],a2:[-23,-23],l1:[19,27],l2:[-13,31],lean:-.08},
 dash:{a1:[33,-10],a2:[28,2],l1:[-33,14],l2:[-30,23],lean:.9},
 glide:{a1:[34,-14],a2:[-34,-14],l1:[-18,29],l2:[12,31],lean:.1},
 tuck:{a1:[15,8],a2:[7,13],l1:[13,17],l2:[3,19],lean:.25},
 idle:{a1:[22,13],a2:[-22,13],l1:[11,32],l2:[-11,32],lean:0},
 webswing:{a1:[2,-38],a2:[-27,-13],l1:[19,17],l2:[-20,22],lean:.3},
 heroswing:{a1:[2,-38],a2:[27,-6],l1:[-5,35],l2:[1,36],lean:.5},
 robotswing:{a1:[4,-38],a2:[-3,-37],l1:[7,34],l2:[-7,34],lean:0},
 waveswing:{a1:[2,-38],a2:[-24,-25],l1:[14,28],l2:[-15,27],lean:.15},
 stompswing:{a1:[2,-38],a2:[-14,-2],l1:[18,24],l2:[8,30],lean:.25},
 ribbonswing:{a1:[2,-38],a2:[-30,2],l1:[-22,22],l2:[13,31],lean:.4}};
const mixPose=(p,q,k)=>{for(const n in q)p[n]=n==='lean'?p[n]+(q[n]-p[n])*k:[p[n][0]+(q[n][0]-p[n][0])*k,p[n][1]+(q[n][1]-p[n][1])*k]};
const clonePose=n=>JSON.parse(JSON.stringify(POSES[n]));

function sleeve(c,it,x0,y0,kx,ky,x1,y1){
 const q=it.long?.74:.42,L=(a,b)=>a+(b-a)*q,ax=L(x0,kx),ay=L(y0,ky),bx=L(kx,x1),by=L(ky,y1);
 limb(c,x0,y0,ax,ay,L(ax,bx),L(ay,by),8.6,it.sleeve);
}
// whatever is on his head: a hat, or the headgear that comes with a costume
function headGear(c,k,t,hat){
 const sway=Math.sin(t*5)*3,wind=.1,hi=shade(k.fur,35),scared=false,joy=false;
 c.fillStyle=k.acc;c.strokeStyle=OUT;c.lineWidth=1.4;
 const line0=()=>{c.fill();c.stroke()};
 if(!hat){
 if(k.gear==='band'||k.gear==='bandana'){c.beginPath();c.moveTo(-14,-13);c.quadraticCurveTo(0,-21,14,-12);c.lineTo(13,-8);c.quadraticCurveTo(0,-16,-14,-8);c.closePath();c.fill();c.stroke();
  if(k.gear==='bandana'){c.beginPath();c.moveTo(-13,-11);c.lineTo(-25,-14+sway*.6);c.lineTo(-22,-5+sway*.6);c.closePath();c.fill();c.stroke()}}
 if(k.gear==='goggles'){c.fillStyle='#35465a';c.fillRect(-15,-15,30,3.5);for(const gx of [-5,7]){blob(c,gx,-14,5.5,4.5,'#d6f6ff',k.acc)}}
 if(k.gear==='flame'){for(const [col,h] of [['#ff5400',25],['#ffb703',18],['#fff3a0',10]]){c.fillStyle=col;c.beginPath();c.moveTo(-9,-14);
   c.quadraticCurveTo(-10-wind*8,-14-h,-2-wind*12,-16-h-Math.sin(t*14)*3);c.quadraticCurveTo(0,-20-h*.4,6-wind*8,-15-h*.8+Math.sin(t*17)*3);c.quadraticCurveTo(10,-18,9,-14);c.fill()}}
 if(k.gear==='crown'){c.fillStyle='#b98a4a';c.beginPath();c.ellipse(0,-15,19,4.5,-.08,0,7);c.fill();c.stroke();blob(c,0,-21,11,8,'#e0b676','#96682f');c.fillStyle=k.acc;c.fillRect(-10,-19,20,3.5)}
 const line=()=>{c.fill();c.stroke()};
 if(k.gear==='spring'){c.strokeStyle='#dfe6ee';c.lineWidth=2.5;c.beginPath();for(let i=0;i<=10;i++)c.lineTo((i%2?5:-5),-16-i*1.6);c.stroke();c.strokeStyle=OUT;c.lineWidth=1.4;blob(c,Math.sin(t*9)*2,-35,5,5,'#ffd1df',k.acc)}
 if(k.gear==='magnet'){for(const [w,cl] of [[10,OUT],[7,k.acc]]){c.strokeStyle=cl;c.lineWidth=w;c.beginPath();c.arc(0,-22,8,Math.PI,0,false);c.stroke()}c.fillStyle='#fff';c.fillRect(-11.500,-22,7,6);c.fillRect(4.5,-22,7,6)}
 if(k.gear==='helmet'){c.fillStyle='rgba(190,235,255,.28)';c.strokeStyle='#f2fbff';c.lineWidth=2.5;c.beginPath();c.arc(1,-3,22,0,7);line();c.strokeStyle='#fff';c.beginPath();c.arc(1,-3,17,3.6,4.5);c.stroke();blob(c,-8,-25,3,3,'#fff8c0',k.acc)}
 if(k.gear==='sweat'){c.fillStyle=k.acc;c.beginPath();c.roundRect(-15,-16,30,6,3);line();c.fillStyle='#fff';c.fillRect(-14,-14,28,2)}
 if(k.gear==='helmet2'){c.fillStyle=k.acc;c.beginPath();c.arc(0,-8,17,Math.PI*1.02,Math.PI*1.98);c.closePath();line();c.fillStyle='#fff';c.fillRect(-3,-25,6,9);c.fillStyle='#25324a';c.beginPath();c.roundRect(-3,-15,20,5,2);line()}
 if(k.gear==='snorkel'){for(const [w,cl] of [[7,OUT],[4,'#ffcf33']]){c.strokeStyle=cl;c.lineWidth=w;c.beginPath();c.moveTo(-12,5);c.lineTo(-18,-4);c.lineTo(-17,-26);c.stroke()}c.strokeStyle=OUT;c.lineWidth=1.6;for(const gx of [-3,8])blob(c,gx,-14,5.5,4.5,'#eaffff',k.acc)}
 if(k.gear==='pilot'){c.fillStyle='#7a4a24';c.beginPath();c.arc(0,-6,16.5,Math.PI,Math.PI*2);c.lineTo(11,-12);c.lineTo(-11,-12);c.closePath();line();c.fillStyle=k.acc;c.fillRect(-14,-16,28,3);for(const gx of [-5,7])blob(c,gx,-15,4.8,4,'#fff3c4','#e0a100')}
 if(k.gear==='clock'){c.fillStyle='#3b2a14';c.beginPath();c.roundRect(-11,-31,22,15,3);line();c.fillRect(-16,-17,32,3.5);blob(c,0,-23,6,6,'#fffbe8','#f1ddb0');c.strokeStyle=OUT;c.beginPath();c.moveTo(0,-23);c.lineTo(Math.sin(t*3)*4,-23-Math.cos(t*3)*4);c.moveTo(0,-23);c.lineTo(3,-22);c.stroke();c.strokeStyle=k.acc;c.beginPath();c.arc(7.5,-4,6,0,7);c.stroke()}
 if(k.gear==='wizard'){c.fillStyle=k.acc;c.beginPath();c.moveTo(-15,-13);c.quadraticCurveTo(-2,-22,-12+Math.sin(t*3)*2,-40);c.quadraticCurveTo(6,-30,15,-13);c.quadraticCurveTo(0,-19,-15,-13);line();c.fillStyle='#ffe66d';for(const [x,y] of [[-3,-22],[4,-18],[-6,-30]]){c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}}
 if(k.gear==='phones'){for(const [w,cl] of [[7,OUT],[4,k.acc]]){c.strokeStyle=cl;c.lineWidth=w;c.beginPath();c.arc(0,-4,18,Math.PI*1.08,Math.PI*1.92);c.stroke()}c.strokeStyle=OUT;c.lineWidth=1.6;for(const gx of [-17,17])blob(c,gx,-2,5.5,8,'#ff9db0',k.acc)}
 if(k.gear==='hero'){c.save();c.translate(0,-15);c.scale(.72,.72);c.translate(0,15);c.fillStyle='#ffe23d';c.beginPath();c.moveTo(-13,-15);c.quadraticCurveTo(-10,-35,15,-31);c.lineTo(17,-27);c.quadraticCurveTo(-1,-29,2,-14);c.quadraticCurveTo(-5,-17,-13,-15);c.closePath();line();c.fillStyle='#6b4a1c';c.fillRect(14,-32,4,3.4);c.restore()}
 if(k.gear==='spider'){c.strokeStyle='#0b0810';c.lineWidth=1.8;for(const s of [-1,1])for(let i=0;i<4;i++){c.beginPath();c.moveTo(s*3,-19);c.quadraticCurveTo(s*(10+i*2.5),-30+i*3+Math.sin(t*9+i)*1.5,s*(12+i*2),-14+i*2.5);c.stroke()}c.lineWidth=1.4;c.strokeStyle=OUT;blob(c,0,-20,6.5,5.5,'#6a4a8f','#241634');for(const x of [-2,2.5]){c.fillStyle=k.acc;c.beginPath();c.arc(x,-19.5,1.4,0,7);c.fill()}}
 if(k.gear==='dino'){c.fillStyle='#3f7a2a';c.beginPath();c.moveTo(-16,-8);c.quadraticCurveTo(-14,-27,2,-25);c.quadraticCurveTo(20,-24,19,-11);c.quadraticCurveTo(4,-19,-16,-8);c.closePath();line();c.fillStyle=k.acc;for(const [x,y] of [[-13,-18],[-5,-24],[4,-25]]){c.beginPath();c.moveTo(x-4,y+2);c.lineTo(x-2,y-9);c.lineTo(x+4,y);c.closePath();line()}c.fillStyle='#fff';for(const x of [4,9,14]){c.beginPath();c.moveTo(x,-16.5);c.lineTo(x+2,-11.5);c.lineTo(x+4,-15.5);c.fill()}}
 if(k.gear==='fin'){c.fillStyle=k.acc;c.beginPath();c.moveTo(-9,-15);c.quadraticCurveTo(-6,-36,8,-31);c.quadraticCurveTo(2,-24,10,-15);c.closePath();line();for(const s of [-1,1]){c.beginPath();c.moveTo(s*15,-3);c.lineTo(s*27,-12);c.lineTo(s*25,-3);c.lineTo(s*28,5);c.closePath();line()}}
 if(k.gear==='samurai'){c.fillStyle='#2b2230';c.beginPath();c.arc(0,-10,16,Math.PI*1.02,Math.PI*1.98);c.closePath();line();c.fillStyle=k.acc;c.fillRect(-15,-15,30,3.5);c.fillStyle='#ffd23f';c.beginPath();c.moveTo(0,-19);c.quadraticCurveTo(-14,-24,-15,-38);c.quadraticCurveTo(-6,-26,0,-26);c.quadraticCurveTo(6,-26,15,-38);c.quadraticCurveTo(14,-24,0,-19);line()}
 if(k.gear==='sheriff'){c.fillStyle='#efe3c8';c.beginPath();c.ellipse(0,-15,22,4.5,-.05,0,7);line();c.beginPath();c.moveTo(-10,-17);c.quadraticCurveTo(-11,-33,0,-27);c.quadraticCurveTo(11,-33,10,-17);c.closePath();line();c.fillStyle=k.acc;c.fillRect(-10,-21,20,3.5);c.fillStyle='#ffd23f';starPath(c,0,-24,4);line()}
 if(k.gear==='volt'){c.fillStyle='#ffe45c';c.beginPath();c.moveTo(-8,-14);c.lineTo(-15,-31);c.lineTo(-6,-24);c.lineTo(-5,-39);c.lineTo(2,-25);c.lineTo(10,-37);c.lineTo(8,-23);c.lineTo(17,-27);c.lineTo(9,-13);c.closePath();line();if(Math.sin(t*14)>.55){c.strokeStyle=k.acc;c.lineWidth=2;c.beginPath();c.moveTo(-18,-22);c.lineTo(-24,-26);c.lineTo(-21,-29);c.lineTo(-28,-33);c.stroke()}c.strokeStyle=OUT;c.lineWidth=1.4}
 if(k.gear==='robot'){c.fillStyle='#c4cfdb';c.beginPath();c.arc(0,-10,15.5,Math.PI*1.03,Math.PI*1.97);c.closePath();line();c.fillStyle='#8b98a8';c.fillRect(-1.5,-33,3,9);blob(c,0,-34,3.8,3.8,'#ffd0d8',Math.sin(t*6)>0?k.acc:'#7a1a2a');for(const x of [-9,0,9]){c.fillStyle='#5b687a';c.beginPath();c.arc(x,-16,1.5,0,7);c.fill()}for(const x of [-17,17]){c.fillStyle='#aab6c4';c.beginPath();c.roundRect(x-3.5,-6,7,10,2);line()}c.strokeStyle=k.acc;c.beginPath();c.arc(7.5,-4,5.6,0,7);c.stroke();c.strokeStyle=OUT}
 if(k.gear==='pixel'){c.fillStyle='#111018';c.fillRect(-14,-10,31,4);for(const x of [-9,3]){c.fillRect(x,-6,12,4);c.fillRect(x+2,-2,8,3)}c.fillStyle=k.acc;for(let i=0;i<4;i++)c.fillRect(-7+i*2.5,-6+i*2,2.5,2.5);c.fillRect(5,-6,2.5,2.5);c.fillRect(7.5,-4,2.5,2.5);for(let i=0;i<5;i++){c.fillStyle=i%2?k.acc:'#ff3df0';c.fillRect(-9+i*4,-22-(i%2)*4-Math.round(Math.sin(t*6+i))*2,4,7)}}
 if(k.gear==='pharaoh'){c.fillStyle='#ffcf33';c.beginPath();c.moveTo(-19,5);c.lineTo(-17,-14);c.quadraticCurveTo(0,-30,17,-14);c.lineTo(20,4);c.lineTo(12,-10);c.quadraticCurveTo(0,-18,-12,-10);c.closePath();line();c.strokeStyle=k.acc;c.lineWidth=2.4;c.beginPath();for(const y of [-6,-1]){c.moveTo(-18,y);c.lineTo(-13,y-3);c.moveTo(18,y);c.lineTo(13,y-3)}c.moveTo(-11,-19);c.quadraticCurveTo(0,-26,11,-19);c.stroke();c.strokeStyle=OUT;c.lineWidth=1.4;blob(c,0,-21,3.5,4.5,'#9be7ff',k.acc)}
 crewGear(c,k,t,line0);
 }else{c.save();hat.draw(c,t);c.restore()}
}
// ---------- the monkey, with depth ----------
// Every part has a place in front of or behind the middle of the body as well as across and up. o.yaw turns him about
// that middle, so a twirl brings his side and then his back round instead of squashing a flat picture.
// x runs across, z towards you. At yaw 0 he is drawn exactly as posed.
// the same monkey drawn a few different ways. head, body, limb and eye are sizes; line is how bold the outlines are
const STYLES={
 classic:{name:'Classic',head:1,body:[13,15],limb:1,eye:1,line:1},
 big:{name:'Big Head',head:1.24,body:[11.4,13.6],limb:.94,eye:1.06,line:1.05},
 chubby:{name:'Chubby',head:1.05,body:[16.4,15.8],limb:1.2,eye:.9,line:1.1},
 skinny:{name:'Skinny',head:.94,body:[10.2,15.4],limb:.76,eye:.94,line:.95},
};
const styleOf=wear=>STYLES[wear&&wear.style||save.wear.style]||STYLES.classic;
function drawMonkey(c,k,p,t,wind=0,o={}){
 const st=o.body||styleOf(o.wear);
 const yaw=0,cy=Math.cos(yaw),sy=Math.sin(yaw),flatOn=Math.abs(Math.sin(yaw/2))<.004;
 const X=(x,z)=>x*cy+z*sy,Z=(x,z)=>z*cy-x*sy;
 // something painted on a round surface of radius r, centred at x0: it slides round and out of sight
 const wrapOn=(x0,r,f)=>{if(flatOn){c.save();f();c.restore();return}const q0=Math.asin(x0/r),a=yaw+q0,q=Math.cos(a);if(q<.17)return;c.save();c.translate(r*Math.sin(a),0);c.scale(q/Math.cos(q0),1);c.translate(-x0,0);f();c.restore()};
 // something that goes all the way round, like a hat: narrows a touch side on
 const round=f=>{c.save();if(!flatOn)c.scale((.84+.16*Math.abs(cy))*(cy<0?-1:1),1);f();c.restore()};
 const drag=o.drag||0,joy=o.joy>.5,wear=o.wear,hat=worn(wear,'hat'),face=worn(wear,'face'),shirt=worn(wear,'shirt'),back=worn(wear,'back'),scared=o.panic>.35,coat=worn(wear,'look');
 if(coat)k=coat.k;
 const sway=Math.sin(t*5)*3, hi=shade(k.fur,35),L=LOOK[k.id];
 LIMBLINE=st.line;
 c.save();c.rotate(p.lean*.5);
 const near=[],far=[],put=(d,f)=>(d<0?far:near).push(f),tone=d=>{const u=Math.max(0,Math.min(1,(d+4)/8));return u<=0?k.dark:u>=1?k.fur:mix(k.dark,k.fur,u)},pinned=n=>o.pin===n||o.pin==='both';
 let behind=null;
 if(!o.head){ // everything below the neck
 // a cosmetic back item replaces the built-in cape
 const backItem=()=>{const w=flatOn?1:(.4+.6*Math.abs(cy))*(cy<0?-1:1);c.save();c.translate(flatOn?0:X(-8,-9)+8*w,0);c.scale(w,1);
  if(back){c.translate(-11,-2);c.scale(1.14,1.14);c.translate(5,-1);back.draw(c,t,wind)} // out where it can be seen past the tail
  else if(k.gear==='crown'||k.gear==='ninja'||k.gear==='goggles'||k.gear==='hero'){
   const len=k.gear==='hero'?40:30,w=k.gear==='hero'?20:5;
   c.fillStyle=k.gear==='hero'?'#4b2a8f':k.acc;c.strokeStyle=OUT;c.lineWidth=1.5;c.beginPath();c.moveTo(-3,-6);
   c.quadraticCurveTo(-len*.7,-8+sway,-len-wind*10,sway*2);
   c.lineTo(-len+6-wind*8,9-wind*18+sway);c.quadraticCurveTo(-len*.5,w+sway*.5,0,2);c.closePath();c.fill();c.stroke();
  }c.restore()};
 const backFront=!flatOn&&Z(-8,-9)>0,tailFront=!flatOn&&Z(-30,-20)>0;
 // tail with curl: it sticks out behind, so it swings round to the front when he turns away
 const tail=()=>{const T=[X(-6,-9),X(-26,-20),X(-42,-24),X(-33,-20),X(-27,-15),X(-21,-14),X(-27,-18)];
  const path=(dx,dy)=>{c.beginPath();c.moveTo(T[0]+dx,16+dy);c.bezierCurveTo(T[1]+dx,30+dy+sway+drag*.5,T[2]+dx,12+dy-sway+drag,T[3]+dx,dy+sway+drag*1.3)};
  c.lineCap='round';
  for(const [wd,cl] of [[5.6*st.limb+3*st.line,OUT],[5.6*st.limb,k.fur]]){c.strokeStyle=cl;c.lineWidth=wd;path(0,0);c.bezierCurveTo(T[4],-6+sway+drag*1.3,T[5],2+sway+drag*1.2,T[6],6+sway+drag*1.2);c.stroke()}
  {c.strokeStyle=shade(k.fur,-28);c.lineWidth=1.9*st.limb;path(-.6,1.3);c.stroke();
  c.strokeStyle=shade(k.fur,40);c.lineWidth=1.3;path(.8,-1.2);c.stroke()}
  dressTail(c,L,k,t,sway,drag,T)};
 if(!backFront)backItem();if(!tailFront)tail();
 // arms and legs: worked out in depth, then drawn in front of or behind the body
 {const up=Math.max(0,Math.min(1,(-p.a1[1]-24)/12))*Math.max(0,1-Math.abs(p.a1[0]-2)/22),up2=Math.max(0,Math.min(1,(-p.a2[1]-24)/12))*Math.max(0,1-Math.abs(p.a2[0]+1)/22);
  const arm=(n,sx,sz,y0,kx,ky,z,w)=>{const [hx,hy]=p[n],d=flatOn?z:Z((sx+hx)/2,z),x0=X(sx,sz),x1=pinned(n)?hx:X(hx,z*.8),mx=X(kx,z);
   put(d,()=>{limb(c,x0,y0,mx,ky,x1,hy,w,tone(d),k.skin);dressLimb(c,L,x0,y0,mx,ky,x1,hy,false,d<0);if(shirt)sleeve(c,shirt,x0,y0,mx,ky,x1,hy)})};
  const leg=(n,sx,sz,y0,kx,ky,z)=>{const [hx,hy]=p[n],d=flatOn?z:Z((sx+hx)/2,z),x0=X(sx,sz),x1=X(hx,z),mx=X(kx,z*1.3);
   const f=()=>{limb(c,x0,y0,mx,ky,x1,hy,9*st.limb,tone(d),k.skin,true);dressLimb(c,L,x0,y0,mx,ky,x1,hy,true,d<0)};d<0?far.push(f):legs.push(f)},legs=[];
  arm('a2',-6-up2,-3,up2*1.5,(-6+p.a2[0])/2-5-up2*(21+(st.head-1)*22),p.a2[1]/2+6-up2*1.5,-5+17*up2,(8.6-up2*.6)*st.limb);
  leg('l2',-5,-4,17,(-5+p.l2[0])/2-8,(17+p.l2[1])/2,-5);leg('l1',4,4,18,(4+p.l1[0])/2+8,(18+p.l1[1])/2,5);
  arm('a1',5+up*2,3,up*1.5,(5+p.a1[0])/2+7+up*(21+(st.head-1)*22),p.a1[1]/2+3+up*3,6,8*st.limb);
  for(const f of far)f();behind=legs}
 const [bw,bh]=st.body;
 {const shape=()=>{c.beginPath();c.ellipse(0,8,bw,bh,0,0,7)};
  c.fillStyle=k.fur;shape();c.fill();c.save();shape();c.clip();
  c.fillStyle=shade(k.fur,-26);c.beginPath();c.ellipse(-8,16,bw,bh*.98,0,0,7);c.rect(30,-20,-90,60);c.fill('evenodd');
  wrapOn(3.2,13,()=>{c.fillStyle=k.skin;c.beginPath();c.ellipse(3.2,12.5,8,9.6,0,0,7);c.fill()});
  c.fillStyle='rgba(30,12,4,.3)';c.beginPath();c.ellipse(X(2,0),-5.5,15,8.4,0,0,7);c.fill();c.restore();
  c.strokeStyle=OUT;c.lineWidth=2.1*st.line;shape();c.stroke()}
 if(L&&L.suit&&!shirt){c.save();c.beginPath();c.ellipse(0,8,bw,bh,0,0,7);c.clip();L.suit(c,k,t);c.restore();c.strokeStyle=OUT;c.lineWidth=1.6;c.beginPath();c.ellipse(0,8,bw,bh,0,0,7);c.stroke()}
 if(L&&L.chest&&!shirt)wrapOn(3,13,()=>L.chest(c,k,t));
 if(shirt){c.save();c.beginPath();c.ellipse(0,8,bw,bh,0,0,7);c.clip();c.beginPath();c.rect(-20,-12,40,31);c.clip();shirt.draw(c,t);c.restore();
  c.strokeStyle=OUT;c.lineWidth=1.6;c.beginPath();c.ellipse(0,8,bw,bh,0,0,7);c.stroke()}
 for(const f of behind)f();if(tailFront)tail();if(backFront)backItem();
 }
 // head
 c.save();c.translate(2*(flatOn?1:cy),-13-(st.head-1)*10-(st.up||0));c.rotate(Math.sin(t*3)*.04-p.lean*.25+(o.look||0));c.scale(st.head,st.head);
 const ear=(ex,r)=>{const x=X(ex,0),q=ex<0?-1:1;c.fillStyle=k.fur;c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.ellipse(x,-.6,r,r*1.06,0,0,7);c.fill();c.stroke();if(cy<-.35)return; // from behind you see the backs of them
  c.fillStyle=k.skin;c.beginPath();c.ellipse(x+q*.6*cy,0,r*.56,r*.62,0,0,7);c.fill();c.fillStyle=shade(k.skin,-38);c.beginPath();c.ellipse(x-q*.9*cy,.5,r*.3,r*.42,0,0,7);c.fill()};
 const EARS=[[-16.4,8.2],[17,6.8]],nearEar=e=>!flatOn&&Z(e[0],0)>1.5;
 if(L&&L.ears)round(()=>L.ears(c,k,hi));else for(const e of EARS)if(!nearEar(e))ear(...e);
 // the muzzle is a ball on the front of the face, so side on it sticks out as a snout
 const MA=yaw+.265,MQ=Math.cos(MA),MX=flatOn?3.4:13*Math.sin(MA),muzzle=()=>{const rx=flatOn?9.6:6.9+2.8*Math.max(0,MQ);
  c.fillStyle=shade(k.skin,20);c.beginPath();c.ellipse(MX,6.2,rx,6.6,0,0,7);c.fill();c.save();c.clip();c.fillStyle=shade(k.skin,-12);c.beginPath();c.moveTo(MX-13.4,7);c.quadraticCurveTo(MX-5.4,12.6,MX+9.6,11.4);c.lineTo(MX+4.6,18);c.lineTo(MX-15.4,16);c.fill();c.restore();
  const out=flatOn?0:Math.max(0,Math.min(1,(Math.abs(MX)-7)/4));c.strokeStyle=out>.5?OUT:shade(k.skin,-30);c.lineWidth=1+out*.9;c.beginPath();c.ellipse(MX,6.2,rx,6.6,0,0,7);c.stroke()};
 if(!flatOn&&MQ<=.12&&MQ>-.6)muzzle();
 let skullPath=null;
 {const skull=skullPath=()=>{c.beginPath();c.moveTo(-15.6,2);c.bezierCurveTo(-17,-10,-10,-17.4,1,-17.2);c.bezierCurveTo(12,-17,17.4,-9,16,2);c.bezierCurveTo(15.4,9,10,13.4,1,13.4);c.bezierCurveTo(-9,13.4,-14.8,9,-15.6,2)};
  c.fillStyle=k.fur;skull();c.fill();c.save();skull();c.clip();c.fillStyle=shade(k.fur,-26);c.beginPath();c.moveTo(-20,-6);c.quadraticCurveTo(-13,10,8,14);c.lineTo(-20,20);c.fill();
  c.fillStyle=shade(k.fur,24);c.beginPath();c.ellipse(5,-15.4,8,2.6,.12,0,7);c.fill();c.restore();c.strokeStyle=OUT;c.lineWidth=2.1*st.line;skull();c.stroke()}
 if(L&&L.head){L.head(c,k,t);c.strokeStyle=OUT;c.lineWidth=1.6;c.beginPath();c.ellipse(0,-2,16,15,0,0,7);c.stroke()}
 c.fillStyle=k.fur;c.strokeStyle=OUT;c.lineWidth=1.4;
 c.lineWidth=1.9;c.lineJoin='round';c.lineCap='round';round(()=>{const tuft=()=>{c.moveTo(-6,-15.6);c.quadraticCurveTo(-7,-19.6,-9.4,-20.6);c.quadraticCurveTo(-4.6,-22.4,-2,-19.4);c.quadraticCurveTo(-1.4,-24,2.6,-25.4);c.quadraticCurveTo(3,-21.4,4.6,-19.6);c.quadraticCurveTo(7,-22,10.4,-21);c.quadraticCurveTo(7.6,-18.8,7.8,-15.4)};c.beginPath();tuft();c.lineTo(7,-12.5);c.lineTo(-5,-12.5);c.fill();c.beginPath();tuft();c.stroke()});
 {c.save();if(!flatOn){skullPath();c.clip()}wrapOn(2.4,16.5,()=>{c.fillStyle=k.skin;c.beginPath();c.moveTo(2.4,-9);c.bezierCurveTo(-2,-11.6,-11,-10.6,-10.8,-2.6);c.bezierCurveTo(-10.6,5,-4,8,3,8);c.bezierCurveTo(10,8,15,4.6,14.8,-2.6);c.bezierCurveTo(14.6,-10.6,7,-11.6,2.4,-9);c.fill()});c.restore();
  if(!flatOn){c.strokeStyle=OUT;c.lineWidth=2.1*st.line;skullPath();c.stroke()}
  if(MQ>.12)muzzle()}
 if(L&&L.marks)wrapOn(2.4,16.5,()=>L.marks(c,k,t));
 c.strokeStyle=OUT;c.lineWidth=1.4;
 if(k.gear==='ninja'){c.save();if(!flatOn){skullPath();c.clip()}c.fillStyle=k.acc;c.beginPath();c.roundRect(-14,-10,29,12,5);c.fill();c.stroke();c.restore()}
 if(k.gear==='hero')wrapOn(1,18,()=>{c.fillStyle='#16b8b0';c.beginPath();c.moveTo(-17,-9);c.quadraticCurveTo(-2,-13,19,-10);c.quadraticCurveTo(18,2,9,1.5);c.quadraticCurveTo(2.5,-3,-3,1.5);c.quadraticCurveTo(-14,2,-17,-9);c.closePath();c.fill();c.stroke()});
 const blink=!scared&&(t%3.4)<.11;
 for(const ex of [-2.5,7.5])wrapOn(ex<0?-3.2:8.2,16.8,()=>{
  if(blink){c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.moveTo(ex-3,-4);c.lineTo(ex+3,-4);c.stroke();return}
  if(scared){ // huge eyes, tiny shaking pupils, raised brows
   blob(c,ex,-4.5,5,6,'#fff','#eef4f7');const jx=Math.sin(t*47+ex)*.8,jy=Math.cos(t*53+ex)*.8;
   c.fillStyle='#2a160c';c.beginPath();c.arc(ex+.8+jx,-3.8+jy,1.5,0,7);c.fill();
   c.strokeStyle=OUT;c.lineWidth=1.8;c.beginPath();c.moveTo(ex-4,ex<0?-11:-14);c.lineTo(ex+4,ex<0?-14:-11);c.stroke();return}
  const d=ex<0?-1:1,cx=ex+d*.7;if(st.eye!==1){c.translate(cx,-4.4);c.scale(st.eye,st.eye);c.translate(-cx,4.4)}c.fillStyle='#fff';c.strokeStyle=OUT;c.lineWidth=1.5;c.beginPath();c.ellipse(cx,-4.6,4.3,4.8,0,0,7);c.fill();c.stroke();
  c.fillStyle='#22130a';c.beginPath();c.ellipse(cx+.6,-4.2,2.9,3.4,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();
  {c.arc(cx+1.6,-5.6,1.15,0,7);c.fill()}
  // little brows, a touch raised, so he looks curious
  if(!(L&&L.brow)){const up=joy?-1.2:0;c.strokeStyle=shade(k.fur,-48);c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(cx-1.9,-12+up+(d>0?-.5:.4));c.quadraticCurveTo(cx,-13.1+up,cx+1.9,-12+up+(d>0?.4:-.5));c.stroke()}
 });
 {const a=yaw+.19,q=Math.cos(a);if(flatOn||q>-.2){c.fillStyle=OUT;c.beginPath();c.ellipse(flatOn?3.8:19.6*Math.sin(a),2.9,flatOn?2.5:2.5*Math.max(.5,q),1.6,0,0,7);c.fill()}} // the nose sits right on the tip
 wrapOn(3.8,18.5,()=>{c.strokeStyle=OUT;c.lineWidth=1.6;c.beginPath();
 if(scared){const open=4+Math.abs(Math.sin(t*19))*1.6;c.fillStyle='#4a1410';c.ellipse(4,8.8,4.6,open,0,0,7);c.fill();c.stroke();c.fillStyle='#ff7b8a';c.beginPath();c.ellipse(4,8.8+open*.5,2.8,open*.34,0,0,7);c.fill()}
 else if(joy){c.fillStyle='#4a1410';c.ellipse(3.8,8.6,2,2.3,0,0,7);c.fill();c.lineWidth=1.3;c.stroke();c.lineWidth=1.6} // a small "ooh"
 else{c.lineCap='round';c.moveTo(1.9,8.5);c.lineTo(5.7,8.5);c.stroke()}}); // a plain little mouth, no smile
 if(L&&L.mouth)wrapOn(3.8,18.5,()=>L.mouth(c,k,t,{scared,joy}));
 if(L&&L.brow&&!scared)wrapOn(2.5,16.8,()=>L.brow(c,k,t));
 if(face)wrapOn(2.5,18.5,()=>face.draw(c,t));
 if(!(L&&L.ears))for(const e of EARS)if(nearEar(e))ear(...e);
 c.save();if(!flatOn)c.scale((.84+.16*Math.abs(cy))*(cy<0?-1:1),1);
 if(cy<.15&&['pirate','clock','robot'].includes(k.gear)&&!hat){c.beginPath();c.rect(-60,-80,120,70);c.clip()} // patches and monocles stay on the face
 headGear(c,k,t,hat);
 c.restore();
 c.restore();
 if(o.head){c.restore();return}
 for(const f of near)f(); // the near arm last, so it reads clearly
 c.restore();
}

// ---------- colour helpers ----------
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
// the same few colours are asked for thousands of times a second, so the answers are kept
const kept=fn=>{let m=new Map();return(a,b)=>{let r=m.get(a);if(!r){if(m.size>1500)m=new Map();m.set(a,r=new Map())}let v=r.get(b);if(v===undefined){if(r.size>300)r.clear();r.set(b,v=fn(a,b))}return v}};
const mix=(a,b,k)=>{if(k<=0||a===b)return a;if(k>=1)return b;const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*k))};
const shade=kept((a,n)=>hex(rgb(a).map(v=>v+n)));
const rgbText=kept(h=>rgb(h).join(','));
const alpha=(h,a)=>`rgba(${rgbText(h,0)},${a})`;

// ---------- levels ----------
const Z=(name,top,low,haze,far,mid,leaf,floor,vine,type,fx)=>({name,top,low,haze,far,mid,leaf,floor,vine,type,fx});
const ZONES=[
 Z('Sunny Jungle','#4bb8e8','#e2f6c9','#d4f0c8','#7fbf8a','#2f7d46','#4fae45','#1d5530','#3f7a22','jungle','leaf'),
 Z('Bamboo Grove','#79cdbb','#f1f7bd','#e2efb5','#9cc274','#5d8f33','#8fc23c','#2f5a1e','#5d7f1f','bamboo','leaf'),
 Z('Misty Falls','#78b9d6','#e6f6f4','#d3ecea','#79a9ac','#2e6f6a','#479985','#1b6f8f','#2e6b4a','falls','mist'),
 Z('Rooftop City','#1b2350','#f08a6a','#9a6a92','#5a4e86','#26224a','#3a5a6a','#14122a','#c9c3d8','city','dust'),
 Z('Mushroom Hollow','#6a62b8','#e9b9d8','#c9a4d4','#8c76ae','#4a3a73','#a9558f','#2b2048','#5a8f6a','shroom','spore'),
 Z('Spider Cave','#0c0a14','#45325a','#382a46','#302440','#150f22','#4a3a5a','#08060e','#d8d4e8','webcave','spore'),
 Z('Lost Temple','#ee8f55','#fce6ae','#f4cd93','#bd8d62','#6f5238','#7d8a35','#43301f','#667522','temple','dust'),
 Z('Dino Valley','#6fc0c8','#ffe2a0','#e8d6a0','#8fa870','#41663a','#5f9a3a','#34441a','#4f7a26','dino','leaf'),
 Z('Sunset Cliffs','#6b3f87','#ffa766','#e88a73','#a25670','#5f2c4d','#8a4a3c','#331a30','#7a5a2a','cliff','dust'),
 Z('Coral Reef','#0a4f86','#3fd0c8','#3ab0b8','#1f7a90','#0f4a62','#2fb88a','#0a3248','#4fe0a8','reef','bubble'),
 Z('Moonlit Canopy','#070d2c','#2c4379','#2a3f70','#1d3158','#0f213b','#1d4a52','#06111f','#4fb092','jungle','firefly'),
 Z('Dojo Gardens','#e87a5a','#ffe6c4','#f4cdb0','#b57a7a','#5a2f3a','#c8453a','#3a1c1c','#7a5a2a','dojo','petal'),
 Z('Crystal Caverns','#100c2e','#37306e','#332f6a','#2a2760','#17163c','#3f78a8','#0b0a22','#6fd0e8','crystal','spore'),
 Z('Wild West','#4a90c8','#ffd59a','#efbd8a','#c58058','#6f3a22','#a8813a','#8a5428','#8a6a30','west','dust'),
 Z('Frozen Peaks','#5f86c4','#dcecfa','#cfe2f4','#94b3d4','#51749c','#cfe8f5','#2f527a','#7a9aa8','ice','snow'),
 Z('Storm Ridge','#141a2c','#5e708a','#4a586e','#3a465e','#1a2234','#2f5a52','#0c121e','#8aa8b8','storm','rain'),
 Z('Volcano Wilds','#2a0813','#e2602c','#a83a24','#68241f','#2c0f13','#4a1a14','#ff5a00','#b5782e','volcano','ember'),
 Z('Robot Factory','#2a2f38','#c88a5a','#8a7266','#5a5660','#2c2a32','#7a8a90','#1a181e','#b8c0c8','factory','ember'),
 Z('Autumn Woods','#8ab6d6','#ffe3ad','#f6cf9c','#d89a63','#8a4a22','#d9641e','#4a2410','#8a5a1c','jungle','autumn'),
 Z('Neon Arcade','#0a0024','#4a0a6a','#3a1062','#2c1262','#12062e','#00b8d8','#080018','#ff5df2','neon','sparkle'),
 Z('Cherry Blossom','#9cc8f0','#ffe4ee','#fbd3e2','#d9a0bd','#8c4f70','#f48fb5','#5c2d48','#6f8a3a','jungle','petal'),
 Z('Pyramid Sands','#3f9ad8','#ffe9a8','#f8d890','#d8a85a','#9a6a2a','#6f9a3a','#c8923a','#8a6a24','pyramid','dust'),
 Z('Murky Swamp','#2f4a3e','#9db07a','#7f9a70','#58755a','#26402f','#5f7a2c','#243318','#6b7f2a','swamp','firefly'),
 Z('Cactus Canyon','#46a3df','#ffe8b8','#f7d29c','#cf8d5c','#8e4a2a','#4f8f45','#a8622c','#7c6a24','desert','dust'),
 Z('Pirate Cove','#2fb4e6','#cdf6ee','#c0ece4','#6fc0bd','#1f7a72','#3fa84a','#0e7fa8','#4a7a22','palm','mist'),
 Z('Candy Land','#a7a2f4','#ffd9ec','#fbcbe6','#d5a0dc','#9a5fb0','#ff77ac','#7a3b8c','#e0568c','candy','petal'),
 Z('Haunted Woods','#15101f','#59406a','#4a355a','#392a4a','#17101f','#35294a','#0d0914','#74967a','dead','spore'),
 Z('Cloud Kingdom','#4f8fe8','#fff1d6','#ffffff','#cddcfa','#9db7ea','#eef4ff','#8fb0ea','#d9a53a','cloud','sparkle'),
 Z('Aurora Pines','#041326','#1f6a62','#2a6a6a','#17454f','#0a2530','#1f6a55','#0a1c2c','#7fd8b0','pine','snow'),
 Z('Starlight Galaxy','#030014','#34155e','#2c1858','#2a1a5c','#150c34','#6a3fb0','#070320','#c77dff','space','sparkle'),
 Z('Moon Base','#05060f','#2f3858','#3c4566','#596180','#3a4058','#9aa4c4','#151a2a','#b8c4e0','moon','sparkle'),
 Z('Alien Garden','#154454','#e8a0e0','#c088cc','#8a5aa8','#4a2a78','#3fe0a0','#2a1450','#6af0b0','alien','spore'),
 Z('Toy Town','#6ac8f4','#fff0c8','#fde2c0','#f0b098','#c8786a','#58b86a','#7a3a4a','#c88a30','toy','sparkle'),
 Z('Carnival Night','#1a1040','#d8588a','#8c4478','#5a3474','#301a4a','#e84a5a','#1a0c2c','#ffd070','fair','sparkle'),
 Z('Clockwork Tower','#3a2a3a','#e8a860','#c08a58','#8a6248','#4a3028','#c88a3a','#241410','#d8a850','clock','dust'),
 Z('Grand Library','#2a1a1a','#c08444','#865838','#6a4028','#3a2016','#3f7a5a','#1c0e08','#d8b070','library','dust'),
 Z('Paper Skies','#8ad0f0','#fff8ec','#f6ecdc','#d8c8e8','#a898d0','#f0a8b8','#7a6aa0','#c87a90','paper','petal'),
 Z('Windmill Fields','#5ab0ec','#fdf4c8','#e8f0c0','#a8c878','#5a9040','#f0c030','#3a5a20','#6a8a2a','windmill','leaf'),
 Z('Honey Hive','#b86a14','#ffe48a','#f8c850','#e0a030','#a86414','#ffc83a','#6a3a08','#8a5210','hive','sparkle'),
 Z('Rice Terraces','#78b8c8','#f8f0c0','#dce8b8','#90b880','#3f7a58','#8ad04a','#24503a','#6a9a30','terrace','mist'),
 Z('Geyser Springs','#5aa0c8','#fbe8d0','#f0d0b0','#d09870','#8a5a48','#30b8b0','#5a3828','#a07838','geyser','mist'),
 Z('Sunken City','#083a6a','#40b0c0','#2f98b0','#1c6a88','#0c3a58','#40c0a0','#082840','#60e0c0','sunken','bubble'),
 Z('Iceberg Bay','#3a70b0','#f8d8e0','#d8d8ec','#9ab8dc','#5a84b8','#e0f0fa','#1a4a80','#5a90b0','berg','snow'),
 Z('Viking Fjord','#486890','#f0c8a0','#c8b0a8','#7a8498','#3a4a5a','#4f7a4a','#1a2c3c','#7a6a3a','fjord','mist'),
 Z('Dragon Castle','#3a1a4a','#f08a5a','#c0645c','#7a4460','#3a2040','#b03040','#200e24','#c8a0a8','castle','ember'),
 Z('Old Goldmine','#120c0a','#54402a','#463424','#38291c','#20160e','#c8943a','#0c0705','#c8a060','mine','dust'),
 Z('Glass Desert','#5a3a8a','#ffd0b0','#f0b8b8','#c890b0','#6a4a80','#70e0e0','#3a2050','#90d8e0','glass','sparkle'),
 Z('Skyship Harbor','#3a80c8','#ffe8c8','#f0e0d8','#b8bcd8','#8088b0','#c87848','#5a6898','#8a5a34','skyship','mist'),
 Z('Rainbow Road','#7a6af0','#ffe0f8','#f0d0f8','#c8a8f0','#8a70d0','#ffb0e0','#5a48a8','#d0488a','rainbow','sparkle'),
 Z('Banana Planet','#2a1048','#ffb830','#c88040','#8a4a4a','#4a2448','#ffd62e','#3a1a28','#ffe45c','banana','sparkle')];
// the journey, in order: each place leads naturally into the next
const ROUTE=['Sunny Jungle','Bamboo Grove','Sunset Cliffs','Rooftop City','Haunted Woods','Spider Cave','Crystal Caverns','Dino Valley','Misty Falls','Coral Reef','Cherry Blossom','Dojo Gardens','Cactus Canyon','Wild West','Frozen Peaks','Storm Ridge','Volcano Wilds','Robot Factory','Moonlit Canopy','Neon Arcade','Lost Temple','Pyramid Sands','Pirate Cove','Murky Swamp','Mushroom Hollow','Candy Land','Autumn Woods','Cloud Kingdom','Aurora Pines','Starlight Galaxy',
 'Moon Base','Alien Garden','Toy Town','Carnival Night','Clockwork Tower','Grand Library','Paper Skies','Windmill Fields','Honey Hive','Rice Terraces','Geyser Springs','Sunken City','Iceberg Bay','Viking Fjord','Dragon Castle','Old Goldmine','Glass Desert','Skyship Harbor','Rainbow Road','Banana Planet'];
ZONES.sort((a,b)=>ROUTE.indexOf(a.name)-ROUTE.indexOf(b.name));
const PALKEYS=['top','low','haze','floor','vine'];

// ---------- pre-rendered scenery layers (seamless tiles) ----------
const TILE=1600;
function seeded(s){return()=>(s=(s*16807)%2147483647)/2147483647}
// a generator, so a coming world can be painted a few strokes per frame instead of in one long stall
const makeLayer=(zi,depth,res)=>{const job=layerJob(zi,depth,res);let q;while(!(q=job.next()).done);return q.value};
function* layerJob(zi,depth,res){
 const z=ZONES[zi],cn=document.createElement('canvas');cn.width=Math.ceil(TILE*res);cn.height=Math.ceil(600*res);
 const c=cn.getContext('2d');c.scale(res,res);
 let seed=1000+zi*97+depth*13;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a);
 const base=depth===0?z.far:z.mid;
 // whatever hangs over one end is painted again, identically, at the other, so the tiles meet without a seam
 const wrap=(fn,x=0,reach=1e9)=>{const s0=seed;for(const o of [-TILE,TILE,0]){if(o<0&&x<TILE-reach||o>0&&x>reach)continue;seed=s0;c.save();c.translate(o,0);fn();c.restore()}};
 const slowWrap=function*(fn,x,reach){const s0=seed;for(const o of [-TILE,TILE,0]){if(o<0&&x<TILE-reach||o>0&&x>reach)continue;seed=s0;c.save();c.translate(o,0);yield* fn();c.restore()}};
 const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 const ridge=(y,a1,a2,col)=>{c.fillStyle=grad(y-a1-a2,600,col,mix(col,z.haze,depth===0?.6:.12));c.beginPath();c.moveTo(0,600);
  for(let x=0;x<=TILE;x+=8){const u=x/TILE*Math.PI*2;c.lineTo(x,y+Math.sin(u*3+zi)*a1+Math.sin(u*7+depth*2)*a2)}c.lineTo(TILE,600);c.fill();
  c.strokeStyle=alpha(shade(col,40),.35);c.lineWidth=3;c.beginPath();for(let x=0;x<=TILE;x+=8){const u=x/TILE*Math.PI*2;c.lineTo(x,y+Math.sin(u*3+zi)*a1+Math.sin(u*7+depth*2)*a2)}c.stroke()};
 const con=depth?1:.5; // far things have softer light and shade
 const leaves=(x,y,r,col,n)=>leafMass(c,R,x,y,r,col,Math.round(n*1.05),depth?1.25:.9,.65,con*.5);
 const trunk=(x,y,w,col)=>{const g=c.createLinearGradient(x-w*.5,0,x+w*.5,0);g.addColorStop(0,shade(col,34*con));g.addColorStop(.3,shade(col,14*con));g.addColorStop(.68,shade(col,-18*con));g.addColorStop(1,shade(col,-42*con));
  const lean=rr(-.25,.25)*w,shape=()=>{c.beginPath();c.moveTo(x-w*1.25,604);c.quadraticCurveTo(x-w*.55,560,x-w*.48,470);c.quadraticCurveTo(x-w*.42+lean,(y+470)/2,x-w*.36,y);c.lineTo(x+w*.36,y);c.quadraticCurveTo(x+w*.42+lean,(y+470)/2,x+w*.48,470);c.quadraticCurveTo(x+w*.6,560,x+w*1.3,604);c.quadraticCurveTo(x+w*.5,588,x,604);c.closePath()};
  c.fillStyle=g;shape();c.fill();c.save();shape();c.clip();c.lineCap='round';
  const n=depth?9:4;for(let i=0;i<n;i++){const bx=x+rr(-.46,.46)*w,by=rr(y,570),L=rr(24,80),k=i%3?-30:26;c.strokeStyle=alpha(shade(col,k),i%3?.6:.5);c.lineWidth=rr(1.2,depth?3.4:2);c.beginPath();c.moveTo(bx,by);c.bezierCurveTo(bx+rr(-5,5),by+L*.3,bx+rr(-5,5),by+L*.7,bx+rr(-4,4),by+L);c.stroke()}
  if(depth&&w>26){const ky=rr(y+60,500);c.fillStyle=shade(col,-52);c.beginPath();c.ellipse(x+w*.08,ky,w*.15,w*.24,0,0,7);c.fill();c.strokeStyle=shade(col,24);c.lineWidth=2.4;c.beginPath();c.ellipse(x+w*.08,ky,w*.2,w*.31,0,2.2,5.4);c.stroke()}
  c.restore()};
 const limbOf=(x0,y0,x1,y1,w,col)=>{c.lineCap='round';for(const [k,q,o] of [[-34,1,0],[4,.68,-.12],[30,.2,-.26]]){c.strokeStyle=shade(col,k*con);c.lineWidth=w*q;c.beginPath();c.moveTo(x0,y0+o*w);c.quadraticCurveTo((x0+x1)/2,y0+o*w-4,x1,y1+o*w);c.stroke()}};
 // rock with a sunlit side, a shaded side, layered bands and a few cracks. pts run left to right along the top
 const rock=(pts,col,o={})=>{const xs=pts.map(p=>p[0]),l=Math.min(...xs),r=Math.max(...xs),top=Math.min(...pts.map(p=>p[1])),w=r-l,shape=()=>{c.beginPath();c.moveTo(pts[0][0],604);for(const p of pts)c.lineTo(p[0],p[1]);c.lineTo(pts[pts.length-1][0],604);c.closePath()};
  const g=c.createLinearGradient(l,0,r,0);g.addColorStop(0,shade(col,36*con));g.addColorStop(.42,shade(col,10*con));g.addColorStop(.6,shade(col,-14*con));g.addColorStop(1,shade(col,-40*con));c.fillStyle=g;shape();c.fill();c.save();shape();c.clip();
  if(o.bands)for(let y=top+rr(8,20);y<600;){const h=rr(9,26),k=rr(-1,1);c.fillStyle=alpha(k>0?shade(o.bandCol||col,54):shade(col,-60),.12+Math.abs(k)*.16*(depth?1:.6));c.beginPath();c.moveTo(l-4,y);for(let q=0;q<=6;q++)c.lineTo(l+w*q/6,y+Math.sin(q*1.7+y)*3.4);for(let q=6;q>=0;q--)c.lineTo(l+w*q/6,y+h+Math.sin(q*1.3+y)*3.4);c.closePath();c.fill();y+=h+rr(6,18)}
  const n=o.cracks??(depth?7:4);for(let q=0;q<n;q++){let px=rr(l+w*.12,r-w*.1),py=rr(top+20,480);c.strokeStyle=alpha(shade(col,-74),.5);c.lineWidth=rr(1.4,depth?3:2);c.beginPath();c.moveTo(px,py);const pt=[[px,py]];for(let k=0;k<4;k++){px+=rr(-9,9);py+=rr(14,34);c.lineTo(px,py);pt.push([px,py])}c.stroke();c.strokeStyle=alpha(shade(col,60),.34);c.lineWidth=1.3;c.beginPath();for(const p of pt)c.lineTo(p[0]-2.4,p[1]);c.stroke()}
  c.restore();c.strokeStyle=alpha(shade(col,82),depth?.75:.4);c.lineWidth=depth?3:2;c.lineJoin='round';c.beginPath();for(const p of pts)c.lineTo(p[0],p[1]);c.stroke()};
 // a mountain with a broken ridge: light on the left face, shade on the right, and snow that follows both
 const peak=(x,top,w,col,snow)=>{const h=600-top,L=[],Rr=[],M=[];for(let q=0;q<=7;q++){const u=q/7,j=q&&q<7?1:0;L.push([x-w*u+j*rr(-.05,.05)*w,top+h*Math.pow(u,1.12)+j*rr(-10,10)]);Rr.push([x+w*u+j*rr(-.05,.05)*w,top+h*Math.pow(u,1.12)+j*rr(-10,10)]);M.push([x+w*(.1*u+(j?(q%2?.075:-.035):0)),top+h*u])}
  const fillP=(a,b,f)=>{c.fillStyle=f;c.beginPath();for(const p of a)c.lineTo(p[0],p[1]);for(const p of [...b].reverse())c.lineTo(p[0],p[1]);c.closePath();c.fill()};
  fillP(L,M,grad(top,600,shade(col,34*con),mix(shade(col,8*con),z.haze,.3)));fillP(M,Rr,grad(top,600,shade(col,-26*con),mix(shade(col,-22*con),z.haze,.26)));
  for(const [E,k,d] of [[L,-24,1],[Rr,-52,-1]])for(let q=1;q<6;q++){const a=E[q],b=M[Math.min(7,q+1)];c.fillStyle=alpha(shade(col,k),.34*(depth?1:.55));c.beginPath();c.moveTo((a[0]*.45+b[0]*.55),(a[1]*.45+b[1]*.55)-h*.06);c.lineTo(a[0]*.62+b[0]*.38,b[1]+h*.05);c.lineTo(a[0]*.38+b[0]*.62,b[1]+h*.02);c.closePath();c.fill()}
  if(snow){const at=(P,y)=>{for(let q=1;q<P.length;q++)if(P[q][1]>=y){const a=P[q-1],b=P[q],u=(y-a[1])/((b[1]-a[1])||1);return a[0]+(b[0]-a[0])*u}return P[P.length-1][0]};
   for(const [E,f,s0] of [[L,mix('#ffffff',z.haze,depth?.03:.35),1],[Rr,mix('#b9d2ec',z.haze,depth?.08:.4),-1]]){const line=h*rr(.36,.46);c.fillStyle=f;c.beginPath();c.moveTo(x,top-1);const edge=[];for(const q of [.12,.25,.4,.6,.8,1])edge.push([at(E,top+line*q),top+line*q]);for(const p of edge)c.lineTo(p[0]-s0*0,p[1]);
     const e=edge[5],mx=at(M,top+line*.92);for(let k=1;k<=6;k++){const u=k/6;c.lineTo(e[0]+(mx-e[0])*u,top+line*(1-.08*u)+(k%2?-rr(14,32):rr(4,30)))}for(let q=6;q>=0;q--){const y=top+line*.92*q/6;c.lineTo(at(M,y),y)}c.closePath();c.fill()}}
 };
 const bark=mix(base,'#4a2d1a',depth?.45:.15),leafCol=mix(z.leaf,base,depth?.3:.75);
 const count=depth===0?8:5,step=TILE/count;
 if(!depth){const back=mix(base,z.haze,.5);c.fillStyle=grad(300,600,back,mix(back,z.haze,.6));c.beginPath();c.moveTo(0,600);for(let x=0;x<=TILE;x+=8){const u=x/TILE*Math.PI*2;c.lineTo(x,350+Math.sin(u*2+zi*1.7)*34+Math.sin(u*5+zi)*17+Math.sin(u*13+zi)*4)}c.lineTo(TILE,600);c.fill()} // one more range, almost lost in the haze
 ridge(depth===0?400:520,depth===0?38:18,depth===0?18:9,base);
 if(!depth&&['jungle','bamboo','falls','swamp','pine','dino','dojo','temple'].includes(z.type))for(let i=0;i<120;i++){const x=i*TILE/120+rr(-6,6),u=x/TILE*Math.PI*2,y=400+Math.sin(u*3+zi)*38+Math.sin(u*7)*18,q=rr(6,13);c.fillStyle=mix(base,z.haze,rr(.02,.2));c.beginPath();if(z.type==='pine'){c.moveTo(x-q*.6,y+6);c.lineTo(x,y-q*1.9);c.lineTo(x+q*.6,y+6)}else c.ellipse(x,y-q*.35,q,q*.95,0,0,7);c.fill()}
 yield;
 for(let i=0;i<count;i++){
  const x=i*step+rr(20,step-20),h=depth===0?rr(220,340):rr(150,290);
  yield* slowWrap(function*(){
  const T=z.type;
  if(ART[T])drawArt(c,z,x,h,depth?1:.68,R,i+(depth?1:0),!!depth);
  else if(T==='jungle'){const s=depth?1:.68;yield trunk(x,h+6,depth?46:25,bark);yield limbOf(x,h+118*s,x-66*s,h+48*s,depth?17:9,bark);yield limbOf(x+4*s,h+92*s,x+72*s,h+42*s,depth?15:8,bark);for(const [dx,dy,r] of [[-74,38,60],[78,32,64],[0,14,84],[8,-34,62]])yield leaves(x+dx*s,h+dy*s,r*s,leafCol,depth?78:44);
     if(depth)for(let q=0;q<1;q++){const vx=x+rr(-105,105),vy=h+rr(48,72),L=rr(50,130);c.strokeStyle=shade(leafCol,-26);c.lineWidth=2.6;c.beginPath();c.moveTo(vx,vy);c.quadraticCurveTo(vx+rr(-14,14),vy+L*.6,vx+rr(-8,8),vy+L);c.stroke();for(let k=1;k<5;k++){c.fillStyle=shade(leafCol,k*7-10);c.beginPath();c.ellipse(vx+(k%2?6:-6),vy+L*k/5,7,3.2,k%2?.6:-.6,0,7);c.fill()}}}
  else if(T==='bamboo'){for(let s=0;s<4;s++){const bx=x+s*(depth?30:19)-45,top=rr(60,230),w=depth?15:9;const g=c.createLinearGradient(bx,0,bx+w,0);g.addColorStop(0,shade(leafCol,-35));g.addColorStop(.45,shade(leafCol,30));g.addColorStop(1,shade(leafCol,-45));
     c.fillStyle=g;c.fillRect(bx,top,w,600-top);c.fillStyle=alpha('#10240a',.35);for(let y=top+30;y<600;y+=rr(45,70))c.fillRect(bx-1.5,y,w+3,4);yield leaves(bx+w/2,top+15,40,leafCol,18)}}
  else if(T==='falls'){const w=rr(130,210),top=h+30;c.fillStyle=grad(top,600,base,mix(base,z.haze,.25));c.beginPath();c.moveTo(x-w*.65,600);c.lineTo(x-w*.45,top+20);c.quadraticCurveTo(x,top-30,x+w*.45,top+12);c.lineTo(x+w*.65,600);c.fill();
     c.fillStyle=grad(top,600,'rgba(240,255,255,.95)','rgba(170,225,235,.5)');c.beginPath();c.moveTo(x-18,top-4);c.quadraticCurveTo(x-24,350,x-34,600);c.lineTo(x+34,600);c.quadraticCurveTo(x+24,350,x+18,top-4);c.fill();
     c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;for(let s=0;s<14;s++){const sx=x+rr(-20,20),sy=rr(top,520);c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+rr(-3,3),sy+rr(25,70));c.stroke()}
     yield leaves(x-w*.4,top+22,55,leafCol,45);yield leaves(x+w*.42,top+18,55,leafCol,45)}
  else if(T==='shroom'){const w=rr(80,140)*(depth?1:.7),top=h+20;yield trunk(x,top,w*.28,mix('#d9c4d8',base,depth?.45:.75));
     const cap=mix(z.leaf,base,depth?.15:.65);c.fillStyle=grad(top-w*.7,top+10,shade(cap,45),shade(cap,-25));c.beginPath();c.moveTo(x-w,top+8);c.bezierCurveTo(x-w*.85,top-w*.9,x+w*.85,top-w*.9,x+w,top+8);c.quadraticCurveTo(x,top+30,x-w,top+8);c.fill();
     c.fillStyle='rgba(255,240,250,.55)';for(let s=0;s<9;s++){c.beginPath();c.ellipse(x+rr(-.6,.6)*w,top-rr(8,.45*w),rr(4,11),rr(3,7),0,0,7);c.fill()}}
  else if(T==='temple'){const s=depth?1:.7;for(let l=0;l<5;l++){const w=(230-l*38)*s,y=600-(l+1)*52*s-40;c.fillStyle=grad(y,y+52*s,shade(base,22),shade(base,-14));c.fillRect(x-w/2,y,w,52*s+(l?0:90));
       c.fillStyle='rgba(255,230,170,.22)';c.fillRect(x-w/2-4,y,w+8,5);c.fillStyle='rgba(40,20,5,.35)';for(let d=-w/2+14;d<w/2-14;d+=26)c.fillRect(x+d,y+16*s,10,18*s)}
     yield leaves(x-70*s,600-190*s,38,leafCol,35);yield leaves(x+40*s,600-296*s,30,leafCol,25)}
  else if(T==='cliff'){const w=rr(110,200),top=h+40;yield rock([[x-w*.72,600],[x-w*.56,top+150],[x-w*.47,top+62],[x-w*.4,top+6],[x-w*.18,top-6],[x+w*.12,top+4],[x+w*.36,top+2],[x+w*.45,top+80],[x+w*.55,top+96],[x+w*.74,600]],base,{bands:true,bandCol:'#ffb27a'});
     if(depth){const sx=x+w*.62,st=top+rr(90,170);yield rock([[sx-34,600],[sx-24,st+40],[sx-17,st],[sx+15,st+5],[sx+27,st+60],[sx+38,600]],shade(base,-8),{bands:true,bandCol:'#ffb27a',cracks:2})}yield leaves(x-w*.05,top-6,depth?34:22,leafCol,28);if(depth)yield leaves(x+w*.42,top+78,20,leafCol,16)}
  else if(T==='crystal'){for(let q=0;q<7;q++){const big=q===6,bx=x+rr(-85,85),hh=(big?rr(230,300):rr(70,210))*(depth?1:.72),w=big?rr(34,44):rr(15,30),lean=rr(-44,44),col=['#4ec9e8','#9d7bf0','#e06fd0'][(R()*3)|0],cc=mix(col,base,depth?.1:.6);
       for(const up of big?[true]:[true,false]){const d=up?1:-1,y0=up?604:-4,tall=up?hh:hh*.6,y1=y0-d*tall,ys=y1+d*w*1.15,g1=grad(y1,y0,shade(cc,44*con),mix(cc,base,.75)),g2=grad(y1,y0,cc,mix(cc,base,.85)),g3=grad(y1,y0,shade(cc,-48*con),mix(shade(cc,-40),base,.8));
        const face=(f,...p)=>{c.fillStyle=f;c.beginPath();for(let k=0;k<p.length;k+=2)c.lineTo(p[k],p[k+1]);c.closePath();c.fill()},A=lean-w*.82,B=lean-w*.18,C=lean+w*.8;
        face(g1,bx-w,y0,bx+A,ys+d*w*.2,bx+B,ys,bx-w*.25,y0);face(g2,bx-w*.25,y0,bx+B,ys,bx+C,ys+d*w*.3,bx+w,y0);face(shade(cc,70*con),bx+A,ys+d*w*.2,bx+lean,y1,bx+B,ys);face(g3,bx+B,ys,bx+lean,y1,bx+C,ys+d*w*.3);
        c.save();c.globalAlpha=.5;face(g3,bx+w*.45,y0,bx+C-w*.35,ys+d*w*.25,bx+C,ys+d*w*.3,bx+w,y0);c.restore();
        c.strokeStyle='rgba(240,252,255,'+(depth?.62:.25)+')';c.lineWidth=1.6;c.lineJoin='round';c.beginPath();c.moveTo(bx-w*.25,y0);c.lineTo(bx+B,ys);c.lineTo(bx+lean,y1);c.moveTo(bx+A,ys+d*w*.2);c.lineTo(bx+B,ys);c.lineTo(bx+C,ys+d*w*.3);c.stroke()}}
      if(depth){const g=c.createRadialGradient(x,560,4,x,560,150);g.addColorStop(0,'rgba(150,120,255,.38)');g.addColorStop(1,'rgba(120,90,255,0)');c.fillStyle=g;c.fillRect(x-150,410,300,200)}}
  else if(T==='ice'){const w=rr(180,280),top=h-20;if(depth){yield peak(x+w*.62,top+rr(110,160),w*.62,mix(base,z.haze,.16),true)}yield peak(x,top,w,base,true)}
  else if(T==='swamp'){yield trunk(x,h,depth?52:30,bark);yield leaves(x,h,depth?90:60,leafCol,70);c.strokeStyle=shade(leafCol,22);c.lineWidth=depth?3:2;for(let s=0;s<26;s++){const bx=x+rr(-85,85),by=h+rr(-15,35);c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+rr(-12,12),by+40,bx+rr(-6,6),by+rr(45,120));c.stroke()}}
  else if(T==='desert'){const w=rr(100,180),top=rr(330,420);yield rock([[x-w*.86,600],[x-w*.66,top+110],[x-w*.52,top+16],[x-w*.46,top],[x+w*.38,top+4],[x+w*.46,top+30],[x+w*.58,top+104],[x+w*.8,600]],base,{bands:true,bandCol:'#ffd9a0'});
     const cx=x+rr(-90,90),ch=rr(110,200)*(depth?1:.65),cc=mix(z.leaf,base,depth?.15:.65);c.lineCap='round';for(const [col,wd] of [[shade(cc,-30),26],[cc,20],[shade(cc,35),5]]){c.strokeStyle=col;c.lineWidth=wd*(depth?1:.65);c.beginPath();c.moveTo(cx,600);c.lineTo(cx,600-ch);c.moveTo(cx,600-ch*.5);c.quadraticCurveTo(cx-40,600-ch*.5,cx-40,600-ch*.78);c.moveTo(cx,600-ch*.65);c.quadraticCurveTo(cx+36,600-ch*.65,cx+36,600-ch*.92);c.stroke()}}
  else if(T==='palm'){const lean=rr(-60,60),top=h+30,w=depth?18:11;c.lineCap='round';for(const [col,wd] of [[shade(bark,-25),w],[shade(bark,18),w*.45]]){c.strokeStyle=col;c.lineWidth=wd;c.beginPath();c.moveTo(x,600);c.quadraticCurveTo(x,450,x+lean,top);c.stroke()}
     for(let s=0;s<7;s++){const an=-Math.PI+s*Math.PI/6,L=rr(80,125)*(depth?1:.7),ex=x+lean+Math.cos(an)*L,ey=top+Math.sin(an)*L*.45+38;c.fillStyle=shade(leafCol,(s%3)*13-10);c.beginPath();c.moveTo(x+lean,top);c.quadraticCurveTo((x+lean+ex)/2,Math.min(top,ey)-48,ex,ey);c.quadraticCurveTo((x+lean+ex)/2,Math.min(top,ey)-8,x+lean,top+9);c.fill()}}
  else if(T==='candy'){const r=rr(46,78)*(depth?1:.7),top=h+30,col=['#ff6fa8','#6fd6ff','#ffd35c','#9be56a'][(R()*4)|0],cc=mix(col,base,depth?.18:.65);
     c.fillStyle=mix('#ffffff',base,depth?.2:.65);c.fillRect(x-6,top,12,600-top);c.fillStyle=grad(top-r,top+r,shade(cc,35),shade(cc,-20));c.beginPath();c.arc(x,top,r,0,7);c.fill();
     c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=r*.14;c.beginPath();for(let q=0;q<60;q++){const an=q*.28,d=q/60*r*.85;c.lineTo(x+Math.cos(an)*d,top+Math.sin(an)*d)}c.stroke()}
  else if(T==='dead'){yield trunk(x,h+40,depth?36:20,bark);c.strokeStyle=shade(bark,-8);c.lineCap='round';const br=(bx,by,an,L,w,n)=>{const ex=bx+Math.cos(an)*L,ey=by+Math.sin(an)*L;c.lineWidth=w;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo((bx+ex)/2+rr(-12,12),(by+ey)/2,ex,ey);c.stroke();if(n>0){br(ex,ey,an-rr(.3,.8),L*.72,w*.65,n-1);br(ex,ey,an+rr(.3,.8),L*.72,w*.65,n-1)}};
     br(x,h+55,-2.2,depth?70:45,depth?13:8,3);br(x,h+90,-.8,depth?65:42,depth?11:7,3);
     if(R()<.6){const g=c.createRadialGradient(x,h+130,1,x,h+130,18);g.addColorStop(0,'rgba(255,214,90,.9)');g.addColorStop(1,'rgba(255,160,0,0)');c.fillStyle=g;c.fillRect(x-18,h+112,36,36)}}
  else if(T==='cloud'){const puff=(px,py,s)=>{c.fillStyle=grad(py-50*s,py+30*s,'#ffffff',mix(base,'#ffffff',depth?.25:.1));c.beginPath();for(const [dx,dy,r] of [[-55,8,32],[-18,-16,46],[30,-6,40],[66,12,27],[0,14,40]]){c.moveTo(px+dx*s+r*s,py+dy*s);c.arc(px+dx*s,py+dy*s,r*s,0,7)}c.fill()};
     const top=h+90;c.fillStyle=grad(top,600,mix('#ffe9a8',base,depth?.35:.7),base);c.fillRect(x-24,top,48,600-top);c.beginPath();c.moveTo(x-34,top);c.lineTo(x,top-60);c.lineTo(x+34,top);c.fill();puff(x,top+75,depth?1:.7);puff(x+rr(-90,90),rr(470,530),depth?1.2:.8)}
  else if(T==='pine'){for(let q=0;q<3;q++){const px=x+(q-1)*rr(45,75),top=h+rr(0,110)+(q!==1?60:0),w=rr(48,72)*(depth?1:.7);for(let l=0;l<6;l++){const y=top+l*(600-top)/7,ww=w*(.35+l*.16),yb=y+(600-top)/4;c.fillStyle=grad(y,yb,shade(leafCol,16),shade(leafCol,-22));c.beginPath();c.moveTo(px,y);c.lineTo(px+ww,yb);c.quadraticCurveTo(px,yb-16,px-ww,yb);c.fill();c.strokeStyle='rgba(220,250,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(px,y);c.lineTo(px+ww*.6,y+(yb-y)*.6);c.stroke()}c.fillStyle=bark;c.fillRect(px-6,560,12,40)}}
  else if(T==='space'){for(let q=0;q<45;q++){c.fillStyle=alpha('#ffffff',rr(.25,.9));c.beginPath();c.arc(x+rr(-110,110),rr(40,520),rr(.6,2),0,7);c.fill()}
     const r=rr(26,70)*(depth?1:.6),py=rr(190,440),col=['#ff8fab','#5ec8ff','#ffbf69','#9d7bf0'][(R()*4)|0],cc=mix(col,base,depth?.2:.6);const g=c.createRadialGradient(x-r*.4,py-r*.4,2,x,py,r);g.addColorStop(0,shade(cc,60));g.addColorStop(1,shade(cc,-55));c.fillStyle=g;c.beginPath();c.arc(x,py,r,0,7);c.fill();
     if(R()<.55){c.strokeStyle=alpha(col,.75);c.lineWidth=r*.12;c.beginPath();c.ellipse(x,py,r*1.7,r*.4,-.3,-.25,Math.PI+.25);c.stroke()}}
  else if(T==='city'){const lit=depth?'#ffd76a':'#ffb98a';for(let b=0;b<3;b++){const w=rr(60,105),bx=x+(b-1)*rr(62,92)-w/2,top=rr(depth?250:180,depth?470:380);c.fillStyle=grad(top,600,shade(base,16-b*9),shade(base,-12));c.fillRect(bx,top,w,600-top);
       for(let wy=top+14;wy<590;wy+=22)for(let wx=bx+9;wx<bx+w-12;wx+=19)if(R()<.45){c.fillStyle=alpha(lit,rr(.35,depth?.95:.55));c.fillRect(wx,wy,9,11)}
       if(R()<.5){c.fillStyle=shade(base,-10);c.fillRect(bx+w*.3,top-18,w*.34,18);c.fillRect(bx+w*.62,top-40,3,40);c.fillStyle='#ff4d5e';c.beginPath();c.arc(bx+w*.62+1.5,top-42,3,0,7);c.fill()}}}
  else if(T==='webcave'){for(const up of [true,false]){const w=rr(40,85),len=rr(100,260)*(depth?1:.7),y0=up?0:600,y1=up?len:600-len;c.fillStyle=grad(y0,y1,base,shade(base,24));c.beginPath();c.moveTo(x-w,y0);c.quadraticCurveTo(x-w*.2,(y0+y1)/2,x+rr(-12,12),y1);c.quadraticCurveTo(x+w*.25,(y0+y1)/2,x+w,y0);c.fill()}
     const cx=x+rr(-70,70),cy=rr(120,330),r=rr(55,110)*(depth?1:.65);c.strokeStyle=alpha('#e8e4ff',depth?.5:.22);c.lineWidth=1.4;c.beginPath();for(let i=0;i<9;i++){const q=i*.698;c.moveTo(cx,cy);c.lineTo(cx+Math.cos(q)*r,cy+Math.sin(q)*r)}for(let ring=.25;ring<1;ring+=.18)for(let i=0;i<=9;i++){const q=i*.698,px=cx+Math.cos(q)*r*ring,py=cy+Math.sin(q)*r*ring;if(!i)c.moveTo(px,py);else c.quadraticCurveTo(cx+Math.cos(q-.35)*r*ring*.82,cy+Math.sin(q-.35)*r*ring*.82,px,py)}c.stroke();
     if(R()<.6){const ex=x+rr(-100,100),ey=rr(330,500);c.fillStyle=alpha('#9dffbf',depth?.9:.4);for(const d of [0,11]){c.beginPath();c.arc(ex+d,ey,2.6,0,7);c.fill()}}}
  else if(T==='dino'){const w=rr(170,260),top=h+70;if(!depth){c.fillStyle=grad(top,600,shade(base,6),mix(base,z.haze,.3));c.beginPath();c.moveTo(x-w,600);c.lineTo(x-34,top);c.lineTo(x+34,top);c.lineTo(x+w,600);c.fill();c.fillStyle=alpha('#ffffff',.35);for(let i=0;i<4;i++){c.beginPath();c.arc(x+i*17-8,top-20-i*24,17+i*5,0,7);c.fill()}}
     else{yield trunk(x,h+20,22,bark);for(let f=0;f<9;f++){const an=-Math.PI*1.1+f*Math.PI*.15,ex=x+Math.cos(an)*120,ey=h+20+Math.sin(an)*55+44;c.strokeStyle=shade(leafCol,(f%3)*15-12);c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x,h+20);c.quadraticCurveTo((x+ex)/2,h-45,ex,ey);c.stroke();yield leaves(ex,ey-8,24,leafCol,9)}
      if(R()<.4){const nx=x+rr(80,130);c.fillStyle=mix('#4f7a5a',base,.45);c.beginPath();c.ellipse(nx,560,62,34,0,0,7);c.fill();c.strokeStyle=c.fillStyle;c.lineWidth=20;c.beginPath();c.moveTo(nx+30,550);c.quadraticCurveTo(nx+80,500,nx+68,430);c.stroke();c.beginPath();c.ellipse(nx+76,428,21,12,.15,0,7);c.fill()}}}
  else if(T==='reef'){for(let q=0;q<3;q++){const bx=x+rr(-80,80),col=['#ff6f91','#ffa24c','#c77dff','#ffd35c'][(R()*4)|0],cc=mix(col,base,depth?.22:.68);c.strokeStyle=cc;c.lineCap='round';const br=(px,py,an,L,wd,n)=>{const ex=px+Math.cos(an)*L,ey=py+Math.sin(an)*L;c.lineWidth=wd;c.beginPath();c.moveTo(px,py);c.lineTo(ex,ey);c.stroke();if(n){br(ex,ey,an-.55,L*.75,wd*.72,n-1);br(ex,ey,an+.5,L*.75,wd*.72,n-1)}};br(bx,600,-1.57+rr(-.25,.25),rr(40,75)*(depth?1:.7),depth?13:9,3)}
     c.strokeStyle=leafCol;c.lineWidth=depth?9:6;for(let q=0;q<5;q++){let sx=x+rr(-110,110),sy=600;c.beginPath();c.moveTo(sx,sy);const top=rr(260,500);while(sy>top){c.quadraticCurveTo(sx+(sy%80<40?24:-24),sy-22,sx,sy-44);sy-=44}c.stroke()}
     for(let q=0;q<7;q++){c.strokeStyle=alpha('#e8ffff',rr(.2,.55));c.lineWidth=1.4;c.beginPath();c.arc(x+rr(-120,120),rr(80,460),rr(3,9),0,7);c.stroke()}}
  else if(T==='dojo'){const s=depth?1:.68;if(i%2){const wood=mix('#8a2f2a',base,depth?.2:.65);for(let l=0;l<3;l++){const y=600-110*s-l*92*s,w=(150-l*32)*s;c.fillStyle=mix('#f3e3c8',base,depth?.28:.7);c.fillRect(x-w*.38,y-50*s,w*.76,70*s+(l?0:110));c.fillStyle=wood;c.fillRect(x-w*.38,y-50*s,5,70*s);c.fillRect(x+w*.38-5,y-50*s,5,70*s);c.beginPath();c.moveTo(x-w*.78,y-42*s);c.quadraticCurveTo(x-w*.4,y-52*s,x-w*.3,y-72*s);c.lineTo(x+w*.3,y-72*s);c.quadraticCurveTo(x+w*.4,y-52*s,x+w*.78,y-42*s);c.closePath();c.fill()}}
     else{yield trunk(x,h+20,depth?30:18,bark);for(const [dx,dy,r] of [[0,0,70],[-55,35,48],[58,25,50]])yield leaves(x+dx*s,h+20+dy,r*s,leafCol,depth?60:40)}}
  else if(T==='west'){const s=depth?1:.68;if(!depth){const w=rr(100,170),top=rr(300,420);yield rock([[x-w*.8,600],[x-w*.55,top+20],[x-w*.45,top],[x+w*.4,top],[x+w*.55,top+35],[x+w*.8,600]],base,{bands:true,bandCol:'#ffd9a0'})}
     else{const wood=shade(base,rr(-8,34)),w=rr(120,170),top=rr(360,440);c.fillStyle=wood;c.fillRect(x-w/2,top,w,600-top);c.fillRect(x-w*.38,top-34,w*.76,36);c.strokeStyle='rgba(30,10,0,.28)';c.lineWidth=2;for(let y=top+12;y<600;y+=15){c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x+w/2,y);c.stroke()}c.fillStyle=shade(wood,-30);c.fillRect(x-w*.62,top+52,w*1.24,10);c.fillRect(x-w*.58,top+62,7,100);c.fillRect(x+w*.55,top+62,7,100);c.fillStyle=alpha('#ffd98a',.85);for(const d of [-.28,.14])c.fillRect(x+w*d,top+82,24,30);c.fillStyle='#f3e3c0';c.fillRect(x-30,top-24,60,17)}}
  else if(T==='storm'){const w=rr(170,270),top=h-10;if(depth)yield peak(x-w*.6,top+rr(90,150),w*.6,shade(base,-6),false);yield peak(x,top,w,shade(base,6),false);
     for(let q=0;q<9;q++){c.fillStyle=alpha(depth?'#2a3248':'#48546c',.55);c.beginPath();c.ellipse(x+rr(-120,120),rr(50,150),rr(50,90),rr(18,34),0,0,7);c.fill()}
     if(i%3===0){let lx=x+rr(-60,60),ly=140;c.lineJoin='round';const pts=[[lx,ly]];for(let q=0;q<6;q++){lx+=rr(-28,28);ly+=rr(28,48);pts.push([lx,ly])}for(const [wd,col] of [[9,'rgba(170,210,255,.22)'],[2.5,'rgba(240,250,255,.9)']]){c.lineWidth=wd;c.strokeStyle=col;c.beginPath();pts.forEach((p,j)=>j?c.lineTo(...p):c.moveTo(...p));c.stroke()}}}
  else if(T==='factory'){const s=depth?1:.7,w=rr(100,170),top=rr(300,430);c.fillStyle=grad(top,600,shade(base,16),shade(base,-14));c.fillRect(x-w/2,top,w,600-top);for(const d of [-.3,.12]){const cw=22*s,ch=rr(60,150)*s;c.fillRect(x+w*d,top-ch,cw,ch);c.fillStyle='#ffb347';c.fillRect(x+w*d-2,top-ch,cw+4,6);c.fillStyle=alpha('#d8d0d0',.2);for(let q=0;q<4;q++){c.beginPath();c.arc(x+w*d+11+q*13,top-ch-16-q*20,11+q*5,0,7);c.fill()}c.fillStyle=shade(base,6)}
     const gx=x+rr(-110,110),gy=rr(150,320),gr=rr(28,60)*s;c.fillStyle=shade(base,depth?28:6);c.beginPath();for(let q=0;q<24;q++){const an=q*Math.PI/12,rad=(q%4<2)?gr:gr*.78;c.lineTo(gx+Math.cos(an)*rad,gy+Math.sin(an)*rad)}c.closePath();c.arc(gx,gy,gr*.32,0,7,true);c.fill('evenodd');
     c.fillStyle=alpha('#ffcf5a',.75);for(let wx=x-w/2+12;wx<x+w/2-14;wx+=28)c.fillRect(wx,top+26,14,18);c.strokeStyle=shade(base,-9);c.lineWidth=9*s;const p0=rr(205,265),p1=p0+rr(-26,26);c.beginPath();c.moveTo(x-190,p0);c.lineTo(x+190,p1);c.stroke();c.lineWidth=5*s;c.beginPath();for(let k=0;k<=3;k++){const px=x-150+k*100,py=p0+(p1-p0)*(40+k*100)/380;c.moveTo(px,py);c.lineTo(px,600);c.moveTo(px-12,py+14);c.lineTo(px+12,py+14)}c.stroke()}
  else if(T==='neon'){const cols=['#ff3df0','#00e5ff','#ffe45c','#6bff7a'],col=cols[(R()*4)|0];for(let b=0;b<2;b++){const w=rr(70,130),bx=x+(b-.5)*100-w/2,top=rr(depth?270:200,470);c.fillStyle=grad(top,600,shade(base,14),shade(base,-6));c.fillRect(bx,top,w,600-top);c.strokeStyle=alpha(cols[(R()*4)|0],depth?.85:.4);c.lineWidth=3;c.strokeRect(bx+6,top+6,w-12,600);for(let wy=top+24;wy<590;wy+=34){c.beginPath();c.moveTo(bx+16,wy);c.lineTo(bx+16+rr(18,w-32),wy);c.stroke()}}
     const sx=x+rr(-60,60),sy=rr(110,220),r=rr(18,34);for(const [wd,a] of [[12,.18],[3,depth?.95:.45]]){c.strokeStyle=alpha(col,a);c.lineWidth=wd;c.beginPath();if(R()<.5)c.arc(sx,sy,r,0,7);else{for(let q=0;q<=5;q++){const an=q*Math.PI*.8-1.57;c.lineTo(sx+Math.cos(an)*r,sy+Math.sin(an)*r)}}c.stroke()}}
  else if(T==='pyramid'){const w=rr(160,290)*(depth?.9:1),top=rr(depth?380:270,depth?460:390);c.fillStyle=grad(top,600,shade(base,34),mix(base,z.haze,.15));c.beginPath();c.moveTo(x-w,600);c.lineTo(x,top);c.lineTo(x+w,600);c.fill();c.fillStyle='rgba(90,45,0,.24)';c.beginPath();c.moveTo(x,top);c.lineTo(x+w,600);c.lineTo(x+w*.2,600);c.fill();
     c.strokeStyle='rgba(100,60,10,.22)';c.lineWidth=2;for(let y=top+22;y<590;y+=22){const q=(y-top)/(600-top)*w;c.beginPath();c.moveTo(x-q,y);c.lineTo(x+q,y);c.stroke()}c.fillStyle='#ffe27a';c.beginPath();c.moveTo(x-13,top+13*(600-top)/w);c.lineTo(x,top);c.lineTo(x+13,top+13*(600-top)/w);c.fill();
     if(depth&&R()<.5){const ox=x+rr(120,170);c.fillStyle=shade(base,8);c.beginPath();c.moveTo(ox-14,600);c.lineTo(ox-9,370);c.lineTo(ox,348);c.lineTo(ox+9,370);c.lineTo(ox+14,600);c.fill()}}
  else{const w=rr(190,280),top=h+20;yield rock([[x-w,600],[x-w*.72,560],[x-w*.46,480],[x-w*.27,top+90],[x-44,top+8],[x-30,top-5],[x-10,top+7],[x+12,top+5],[x+32,top-3],[x+46,top+12],[x+w*.28,top+94],[x+w*.45,484],[x+w*.74,562],[x+w,600]],base,{cracks:depth?9:4});c.fillStyle='#ffb13a';c.beginPath();c.ellipse(x,top+7,30,6,0,0,7);c.fill();
     const g=c.createRadialGradient(x,top,3,x,top,90);g.addColorStop(0,'rgba(255,190,60,.9)');g.addColorStop(1,'rgba(255,80,0,0)');c.fillStyle=g;c.fillRect(x-90,top-90,180,180);
     c.strokeStyle=depth?'#ff6a10':'#b8431c';c.lineCap='round';for(let s=0;s<3;s++){c.lineWidth=rr(2,6);let lx=x+rr(-30,30),ly=top;c.beginPath();c.moveTo(lx,ly);for(let q=0;q<5;q++){lx+=rr(-25,25)+(s-1)*14;ly+=rr(30,55);c.lineTo(lx,ly)}c.stroke()}}
  },x,390);yield;
 }
 // undergrowth
 if(!['space','cloud','city','factory','neon','pyramid','west','reef','webcave'].includes(z.type)&&!ART[z.type]) for(let i=0;i<(depth?34:44);i++){const x=R()*TILE,y=(depth?540:455)+rr(-14,35),r=rr(24,52);wrap(()=>leaves(x,y,r,depth?mix(z.leaf,z.floor,.45):mix(base,z.leaf,.18),depth?20:11),x,90);yield}
 // the foot of every layer dissolves into one solid mist colour, so the world below it never has to repeat
 const foot=layerFoot(zi,depth);c.globalCompositeOperation='source-atop';c.fillStyle=grad(depth?486:430,596,alpha(foot,0),foot);c.fillRect(0,depth?486:430,TILE,200);
 c.globalCompositeOperation='source-over';c.fillStyle=foot;c.fillRect(0,596,TILE,4);
 const roof=layerRoof(zi,depth);
 if(roof){c.globalCompositeOperation='source-atop';c.fillStyle=grad(0,84,roof,alpha(roof,0));c.fillRect(0,0,TILE,84);c.globalCompositeOperation='source-over';
  c.fillStyle=roof;c.beginPath();c.moveTo(0,0);for(let x=0;x<=TILE;x+=40)c.lineTo(x,15+Math.sin(x/TILE*Math.PI*2*11+depth*2)*9+Math.sin(x/TILE*Math.PI*2*5)*5);c.lineTo(TILE,0);c.fill()}
// the haze lying over this layer is part of the picture, not another full-screen wash on every frame
 c.globalCompositeOperation='source-atop';if(!depth){const q=c.createLinearGradient(0,300/1.3,0,600);q.addColorStop(0,alpha(z.haze,0));q.addColorStop(1,alpha(z.haze,.55));c.fillStyle=q;c.fillRect(0,0,TILE,600)}c.fillStyle=alpha(z.haze,depth?NEARHAZE:.16);c.fillRect(0,0,TILE,600);c.globalCompositeOperation='source-over';
 return cn;
}
const NEARHAZE=.3,HAZED=[1-.45*.84,NEARHAZE]; // how much haze the foot of each layer ends up with
const layerFoot=(zi,depth)=>{const z=ZONES[zi],base=depth===0?z.far:z.mid;return mix(base,z.haze,depth===0?.55:.14)};
const layerRoof=(zi,depth)=>{const z=ZONES[zi];return underground(z)?(depth===0?z.far:z.mid):null};
// hanging canopy drawn across the top, in front of the sky
function makeCanopy(zi,res){
 const z=ZONES[zi],cn=document.createElement('canvas');cn.width=Math.ceil(TILE*res);cn.height=Math.ceil(120*res);
 if(['space','cloud','desert','city','factory','neon','pyramid','west','reef','storm','volcano','ice','dead','candy'].includes(z.type)||ART[z.type]&&!underground(z))return cn;
 const c=cn.getContext('2d');c.scale(res,res);const R=seeded(55+zi);
 if(underground(z)){ // caves get a rock ceiling instead of leaves
  const rock=z.type==='crystal'?'#1c1840':z.type==='mine'?'#22170f':'#171022';c.fillStyle=rock;c.beginPath();c.moveTo(0,0);for(let x=0;x<=TILE;x+=40)c.lineTo(x,22+Math.sin(x/TILE*Math.PI*14)*9+(x%160?R()*8:0));c.lineTo(TILE,0);c.fill();
  for(let i=0;i<46;i++){const x=30+R()*(TILE-60),w=7+R()*17,h=36+R()*70;c.fillStyle=shade(rock,R()*22-4);c.beginPath();c.moveTo(x-w,12);c.lineTo(x+(R()-.5)*8,h);c.lineTo(x+w,12);c.fill()}
  return cn}
 const col=mix(z.leaf,z.floor,.5);
 const leaf=(x,y,l,a,k)=>{for(const o of x<40?[0,TILE]:x>TILE-40?[0,-TILE]:[0]){const px=x+o,ca=Math.cos(a),sa=Math.sin(a),nx=-sa*l*.46,ny=ca*l*.46;c.fillStyle=shade(col,k);c.beginPath();c.moveTo(px,y);c.quadraticCurveTo(px+ca*l*.4+nx,y+sa*l*.4+ny,px+ca*l,y+sa*l);c.quadraticCurveTo(px+ca*l*.4-nx,y+sa*l*.4-ny,px,y);c.fill();if(l>23){c.strokeStyle=shade(col,k+30);c.lineWidth=1.1;c.beginPath();c.moveTo(px+ca*3,y+sa*3);c.lineTo(px+ca*l*.8,y+sa*l*.8);c.stroke()}}};
 const deep=x=>26+22*Math.sin(x/TILE*Math.PI*10)+9*Math.sin(x/TILE*Math.PI*26);
 c.fillStyle=shade(col,-40);c.beginPath();c.moveTo(0,0);for(let x=0;x<=TILE;x+=10)c.lineTo(x,Math.max(6,deep(x)*.8));c.lineTo(TILE,0);c.fill();
 for(const [n,lo,hi,k] of [[210,.7,1.2,-24],[170,.4,1,-12],[90,.05,.7,2]])for(let i=0;i<n;i++){const x=R()*TILE,y=Math.max(0,deep(x))*(lo+R()*(hi-lo))-3;leaf(x,y,17+R()*17,1.57+(R()-.5)*2.3,k+R()*16)}
 return cn;
}
// ---------- painted once, then stamped ----------
// Anything small that shows up a lot is drawn a single time in full detail and reused after that,
// which is both prettier and much lighter than building it out of shapes on every frame.
const SPR=new Map(),SPRES=2;
function spriteOf(key,hw,hh,art,opt={}){
 let s=SPR.get(key);if(s)return s;
 const pad=opt.rim?8:2,res=opt.res||SPRES,w=(hw+pad)*2,h=(hh+pad)*2,make=()=>{const c=document.createElement('canvas');c.width=Math.ceil(w*res);c.height=Math.ceil(h*res);const g=c.getContext('2d');g.setTransform(res,0,0,res,(hw+pad)*res,(hh+pad)*res);g.lineJoin='round';g.lineCap='round';return[c,g]};
 const [c,g]=make();
 if(opt.rim){ // a crisp two-tone edge, like a sticker, reads on any background
  const [a,ag]=make();ag.strokeStyle=OUT;ag.lineWidth=2;art(ag);
  if(opt.under)opt.under(g);
  const tint=(col,r)=>{const [b,bg]=make();bg.setTransform(1,0,0,1,0,0);bg.drawImage(a,0,0);bg.globalCompositeOperation='source-in';bg.fillStyle=col;bg.fillRect(0,0,b.width,b.height);
   g.save();g.setTransform(1,0,0,1,0,0);for(let i=0;i<20;i++)g.drawImage(b,Math.cos(i*.3142)*r*res,Math.sin(i*.3142)*r*res);g.restore()};
  tint('#e8263a',4.8);tint('#ffffff',2.9);
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(a,0,0);g.restore();
 }else{g.strokeStyle=OUT;g.lineWidth=2;art(g)}
 s={c,w,h};SPR.set(key,s);if(SPR.size>420)SPR.delete(SPR.keys().next().value);return s;
}
const stamp=(g,s,x=0,y=0,k=1)=>g.drawImage(s.c,x-s.w/2*k,y-s.h/2*k,s.w*k,s.h*k);
// a soft round light in one colour
function lightOf(col){return spriteOf('light'+col,32,32,g=>{const q=g.createRadialGradient(0,0,0,0,0,32);q.addColorStop(0,alpha(col,1));q.addColorStop(.35,alpha(col,.62));q.addColorStop(.7,alpha(col,.2));q.addColorStop(1,alpha(col,0));g.fillStyle=q;g.fillRect(-34,-34,68,68)},{res:1})}

// ---------- little painting kit ----------
const lin=(g,x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
const rad=(g,x,y,r,...c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
function form(g,fill,fn,line=2,inside){ // outline, fill, and any shading kept inside the shape
 g.beginPath();fn(g);g.fillStyle=fill;g.fill();
 if(inside){g.save();g.clip();inside(g);g.restore();g.beginPath();fn(g)}
 if(line){g.strokeStyle=OUT;g.lineWidth=line;g.stroke()}
}
const ovalAt=(x,y,rx,ry,rot=0)=>g=>g.ellipse(x,y,rx,ry,rot,0,7);
const polyAt=(...p)=>g=>{for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()};
const line=(g,col,w,fn)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();fn(g);g.stroke()};
const spot=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const shine=(g,x,y,rx,ry,rot=-.5,a=.6)=>{g.fillStyle=`rgba(255,255,255,${a})`;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);g.fill()};
// an eye that means business: s is its size, brow tilts it
function glare(g,x,y,s,brow=0,iris='#2a160c'){
 form(g,'#fff',ovalAt(x,y,s,s*1.1),1.5);spot(g,x-s*.28,y+s*.1,s*.56,iris);spot(g,x-s*.5,y-s*.18,s*.2,'#fff');
 if(brow)line(g,OUT,s*.62,g=>{g.moveTo(x-s*1.25,y-s*(brow>0?.35:1.35));g.lineTo(x+s*1.15,y-s*(brow>0?1.35:.35))});
}

// ---------- the obstacles ----------
// n: how many frames. rate: frames a second. turn: how fast it spins. Everything faces left, toward the monkey.
const wave1=(q,o=0)=>Math.sin((q+o)*Math.PI*2);
function beeArt(g,q){
 const f=wave1(q);
 for(const [x,r] of [[9,.55],[0,.05]])form(g,lin(g,x,-30,x,-8,'rgba(255,255,255,.95)','rgba(176,226,250,.9)'),ovalAt(x+3,-17-f*2,6.5,11+f*2.5,r+f*.12),1.6,g=>line(g,'rgba(90,150,190,.55)',1,g=>{g.moveTo(x+2,-8);g.lineTo(x+4,-26)}));
 form(g,OUT,polyAt(20,-3,31,2,20,6),1);
 form(g,rad(g,-2,-7,30,'#fff29a','#ffc928','#e08a00'),ovalAt(4,2,19,14),2.2,g=>{g.fillStyle='#2c190a';for(const x of [3,13]){g.beginPath();g.ellipse(x,2,3.4,16,.06,0,7);g.fill()}g.fillStyle='rgba(120,60,0,.28)';g.beginPath();g.ellipse(6,15,20,7,0,0,7);g.fill();shine(g,-4,-6,8,2.6,-.25,.75)});
 for(const d of [0,6])line(g,OUT,1.8,g=>{g.moveTo(-11+d,-9);g.quadraticCurveTo(-15+d,-17,-20+d,-18)});for(const d of [0,6])spot(g,-20+d,-18,2.1,OUT);
 glare(g,-9,-1,4.6,-1);line(g,OUT,1.7,g=>{g.moveTo(-13,8);g.quadraticCurveTo(-9,5.5,-5,8)});
}
function featherWing(g,cols,x,y,f,span,k=1){ // a wing of layered feathers; f is up (1) to down (-1)
 for(let i=0;i<5;i++){const a=-1.35*f*(.62+i*.1)+(i-2)*.1+.12,L=span*(1-i*.1),ex=x+Math.cos(a)*L*(.82+i*.05),ey=y+Math.sin(a)*L+i*3.2,px=-Math.sin(a)*6*k,py=Math.cos(a)*6*k;
  form(g,cols[i%cols.length],g=>{g.moveTo(x-3,y-2+i);g.quadraticCurveTo((x+ex)/2-px,(y+ey)/2-py*1.4,ex,ey);g.quadraticCurveTo((x+ex)/2+px,(y+ey)/2+py*1.4,x+5,y+7)},1.7)}
}
const spikes=(g,n,r0,r1,w,cols)=>{for(let i=0;i<n;i++){g.save();g.rotate(i*Math.PI*2/n);form(g,cols[0],polyAt(-w,-r0,0,-r1,w,-r0),1.8,g=>{g.fillStyle=cols[1];g.beginPath();g.moveTo(0,-r1);g.lineTo(w,-r0);g.lineTo(0,-r0);g.fill()});g.restore()}};
function grump(g,s=1){glare(g,-6*s,-2*s,4.6*s,-1);glare(g,6*s,-2*s,4.6*s,1);line(g,OUT,2,g=>{g.moveTo(-5*s,8*s);g.quadraticCurveTo(0,4.4*s,5*s,8*s)})}
const HAZART={
 bee:{hw:34,hh:34,n:4,rate:24,art:beeArt},
 toucan:{hw:50,hh:44,n:8,rate:15,art(g,q){const f=wave1(q);
  featherWing(g,['#1d1d2b','#2b2b40'],8,-2,f,34);
  form(g,'#15151f',g=>{g.moveTo(16,0);g.lineTo(43,-3);g.lineTo(40,4);g.lineTo(45,9);g.lineTo(15,12);g.closePath()},2,g=>line(g,'#e5383b',4,g=>{g.moveTo(34,-4);g.lineTo(37,12)}));
  form(g,rad(g,-3,-9,32,'#5a5a7c','#262636','#101018'),ovalAt(3,3,21,15.5,.05),2.2,g=>{g.fillStyle='rgba(90,130,255,.25)';g.beginPath();g.ellipse(6,-9,17,6,.1,0,7);g.fill()});
  form(g,rad(g,-9,4,15,'#fffef2','#ffe58c','#ffbf3d'),ovalAt(-7,6,11.5,10.5),0);
  form(g,lin(g,0,-14,0,8,'#ffc23d','#ff8412','#e5520c'),g=>{g.moveTo(-11,-11);g.quadraticCurveTo(-34,-19,-46,1);g.quadraticCurveTo(-46,7,-42,8);g.quadraticCurveTo(-30,3,-10,6);g.closePath()},2.2,g=>{g.fillStyle='#2a160c';g.beginPath();g.ellipse(-46,5,9,7,-.5,0,7);g.fill();g.fillStyle='#e5383b';g.beginPath();g.ellipse(-37,0,4,9,-.3,0,7);g.fill();shine(g,-25,-9,11,2.2,.08,.6)});
  line(g,OUT,1.4,g=>{g.moveTo(-12,-1);g.quadraticCurveTo(-28,-5,-42,4)});
  form(g,'#63d2ff',ovalAt(-7,-6,7,6.6),1.5);glare(g,-7.5,-6,4.4,-1);
  featherWing(g,['#33334d','#45456a','#2a2a40'],3,1,f,31)}},
 bat:{hw:52,hh:42,n:8,rate:14,art(g,q){const f=wave1(q);
  for(const d of [1,-1]){g.save();g.scale(d,1);const y=-20*f-6,tip=-24*f-4;
   form(g,lin(g,8,0,46,y,'#7a4fd0','#4a2790','#2f1766'),g=>{g.moveTo(7,-6);g.quadraticCurveTo(16,y-10,28,y-6);g.quadraticCurveTo(40,tip-4,48,tip+8);g.quadraticCurveTo(39,tip+8,36,y+20);g.quadraticCurveTo(29,y+12,24,y*.4+16);g.quadraticCurveTo(17,y*.3+9,8,10);g.closePath()},2.2);
   for(const [ex,ey] of [[28,y-6],[36,y+20],[24,y*.4+16]])line(g,'rgba(20,6,50,.55)',1.8,g=>{g.moveTo(8,-2);g.quadraticCurveTo(20,(ey-4)*.6,ex,ey)});g.restore()}
  for(const d of [-1,1])form(g,'#5b35a8',polyAt(d*2,-10,d*13,-25,d*14,-4),2,g=>{g.fillStyle='#ff9ac8';g.beginPath();g.moveTo(d*6,-9);g.lineTo(d*12,-20);g.lineTo(d*12,-5);g.fill()});
  form(g,rad(g,-4,-6,24,'#a982f0','#6a3fbd','#3c1d80'),ovalAt(0,1,15,14.5),2.2,g=>{shine(g,-5,-8,6,2.4,-.4,.35);g.fillStyle='rgba(225,200,255,.4)';g.beginPath();g.ellipse(0,11,9,7,0,0,7);g.fill()});
  for(const [x,b] of [[-6,-1],[6,1]]){form(g,'#ffe45c',ovalAt(x,-2,4.6,4.8),1.5);g.fillStyle='#1a0a30';g.beginPath();g.ellipse(x-.8,-1.6,1.5,3.4,0,0,7);g.fill();line(g,OUT,2.4,g=>{g.moveTo(x-5.5,b<0?-9:-4.5);g.lineTo(x+5.5,b<0?-4.5:-9)})}
  form(g,'#3a0f2c',g=>{g.moveTo(-6,5);g.quadraticCurveTo(0,8,6,5);g.quadraticCurveTo(0,14,-6,5)},1.4);for(const x of [-3.4,2])form(g,'#fff',polyAt(x,6,x+1.2,10,x+2.4,6),.6)}},
 hawk:{hw:54,hh:50,n:8,rate:11,art(g,q){const f=wave1(q);
  featherWing(g,['#5a3215','#70421f'],8,-2,f,40);
  for(const i of [-1,0,1])form(g,i?'#8a5226':'#a8672f',g=>{g.moveTo(16,2);g.lineTo(43,i*8-2);g.lineTo(45,i*8+6);g.lineTo(16,9)},1.7);
  form(g,rad(g,-4,-6,34,'#d8924a','#a8622a','#5e3412'),ovalAt(2,4,22,14),2.2,g=>{g.strokeStyle='rgba(70,32,8,.55)';g.lineWidth=1.8;for(let i=0;i<9;i++){const x=-10+(i%5)*7,y=6+Math.floor(i/5)*6;g.beginPath();g.arc(x+(i>4?3:0),y,3.4,.3,2.8);g.stroke()}});
  form(g,rad(g,-19,-10,20,'#ffffff','#f6e7c8','#cda766'),g=>{g.ellipse(-16,-4,12.5,11.5,0,0,7)},2.2);
  form(g,'#e7cfa0',polyAt(-10,-14,0,-19,-3,-10,4,-10,-5,-3),1.4);
  form(g,lin(g,0,-9,0,8,'#ffd75a','#ff9d14'),g=>{g.moveTo(-25,-8);g.quadraticCurveTo(-38,-8,-39,6);g.quadraticCurveTo(-33,1,-24,3);g.closePath()},2);
  glare(g,-19,-5,4.6,-1,'#c46a00');
  featherWing(g,['#7c4820','#9a5e2c','#6a3c18'],2,2,f,37)
  for(const x of [-2,8])line(g,'#ffb52e',3,g=>{g.moveTo(x,16);g.lineTo(x-3,22)})}},
 dragonfly:{hw:44,hh:32,n:4,rate:26,art(g,q){const f=wave1(q);
  for(const d of [-1,1])for(const [x,r] of [[8,.42],[-3,-.12]])form(g,lin(g,x,0,x+10,d*26,'rgba(255,255,255,.9)','rgba(140,228,255,.8)'),ovalAt(x+5+r*6,d*(14+f*2.5),5.4,15+f*1.5,d*(-r-.15)+f*.08),1.5,g=>line(g,'rgba(30,120,150,.5)',1,g=>{g.moveTo(x,0);g.lineTo(x+6+r*10,d*28)}));
  form(g,lin(g,0,-5,0,5,'#6ff0d8','#17a593','#0a5f58'),g=>g.roundRect(-8,-4.6,46,9.2,4.6),2,g=>{g.fillStyle='rgba(6,50,60,.6)';for(let x=6;x<38;x+=7)g.fillRect(x,-6,2.4,12)});
  form(g,rad(g,-6,-4,14,'#8ff7e2','#1c9f90','#0a5a55'),ovalAt(-5,0,10,8.4),2);
  form(g,rad(g,-19,-5,12,'#ffb1b9','#f0354f','#9b0f2c'),ovalAt(-17,0,8.6,9),2);shine(g,-20,-4,3,2,-.5,.8);spot(g,-20,2,2.6,'#3a0410')}},
 boulder:{hw:32,hh:32,n:1,turn:-3,art(g){facet(g,'#8d8f98',[[-27,-8],[-14,-25],[8,-28],[26,-13],[28,9],[13,27],[-12,26],[-28,11]],5);facet(g,'#b3b5bd',[[-14,-25],[8,-28],[4,-12],[-13,-9]],0);facet(g,'#6b6d78',[[13,27],[28,9],[10,8],[-2,18]],0)}},
 coconut:{hw:26,hh:26,n:1,turn:-4,art(g){
  form(g,rad(g,-7,-9,32,'#c98d50','#8a5426','#4a270d'),ovalAt(0,0,20,19.5),2.2,g=>{for(let i=0;i<46;i++){const a=hash(i)*7,r=5+hash(i*3+1)*15;line(g,i%3?'rgba(60,28,8,.55)':'rgba(236,184,120,.6)',1.3,g=>{g.moveTo(Math.cos(a)*r,Math.sin(a)*r);g.lineTo(Math.cos(a+.16)*(r+5),Math.sin(a+.16)*(r+5))})}});
  for(const [x,y,r] of [[-6,-3,3.4],[5,-4,3.4],[0,5,3]]){spot(g,x,y,r+1.2,'rgba(230,180,120,.55)');spot(g,x,y,r,'#221005')}}},
 log:{hw:42,hh:26,n:1,turn:-3,art(g){
  form(g,lin(g,0,-17,0,17,'#c08648','#8a5628','#4e2b10'),g=>g.roundRect(-26,-16,60,32,9),2.2,g=>{for(let i=0;i<9;i++)line(g,i%2?'rgba(50,24,6,.5)':'rgba(240,190,120,.3)',1.8,g=>{const y=-13+i*3.4,x=-14+hash(i)*20;g.moveTo(x,y);g.quadraticCurveTo(x+12,y+2,x+18+hash(i+4)*14,y)});g.fillStyle='#5d9c33';g.beginPath();g.ellipse(14,-16,16,6,0,0,7);g.fill();g.fillStyle='#86c44a';g.beginPath();g.ellipse(11,-17,9,4,0,0,7);g.fill()});
  form(g,'#7a4a20',ovalAt(18,10,4.6,3.6),1.4);
  form(g,rad(g,-29,-3,17,'#ffe3b0','#e2ac68','#b87b3c'),ovalAt(-26,0,11.5,16),2.2);for(const r of [.72,.46,.2])line(g,'rgba(120,68,24,.75)',1.6,ovalAt(-26,0,11.5*r,16*r));line(g,'rgba(100,54,16,.8)',1.5,g=>{g.moveTo(-26,-2);g.lineTo(-20,-12)})}},
 pod:{hw:32,hh:32,n:1,turn:1.6,art(g){spikes(g,11,14,30,5.5,['#e6f57a','#9cc234']);form(g,rad(g,-5,-6,26,'#b6ee6a','#5fae2c','#2a6114'),ovalAt(0,0,18,18),2.2)},face:g=>{shine(g,-6,-11,6,2.6,-.5,.5);grump(g)}},
 chomper:{hw:40,hh:44,n:6,rate:9,art(g,q){const o=.34+.3*Math.abs(wave1(q));
  for(const s of [-1,1]){g.save();g.translate(0,16);g.rotate(s*o);form(g,rad(g,s*8,-26,34,'#ff8a7a','#e0304a','#8f1030'),g=>{g.moveTo(0,4);g.bezierCurveTo(s*30,0,s*31,-34,s*5,-46);g.quadraticCurveTo(s*2,-22,0,4)},2.4,g=>{for(const [x,y,r] of [[17,-14,3.6],[19,-26,2.8],[10,-6,2.4]])spot(g,s*x,y,r,'#ffe9d0')});
   for(let i=0;i<4;i++)form(g,'#fff',polyAt(s*(1+i*.7),-10-i*9,s*(-7+i*.6),-14-i*9,s*(2+i*.8),-18-i*9),1.2);g.restore()}
  for(const s of [-1,1])form(g,lin(g,0,10,0,34,'#8fdc4a','#2f7a2a'),g=>{g.moveTo(0,20);g.quadraticCurveTo(s*18,8,s*32,24);g.quadraticCurveTo(s*16,34,0,26)},2);
  form(g,'#4fa83a',ovalAt(0,22,9,8),2)}},
 thorn:{hw:32,hh:32,n:1,turn:.5,art(g){spikes(g,12,12,30,5,['#a8713a','#6d431b']);form(g,rad(g,-5,-6,24,'#a5d75a','#588f2a','#28500f'),ovalAt(0,0,16.5,16.5),2.2)},face:g=>grump(g,.9)},
 spore:{hw:32,hh:32,n:2,rate:2.6,turn:.8,art(g){spikes(g,9,14,31,5,['#ffe27a','#e0a012']);form(g,rad(g,-6,-7,28,'#a98af8','#6238c4','#2c1570'),ovalAt(0,0,18.5,18.5),2.2,g=>{for(let i=0;i<7;i++)spot(g,Math.cos(i*.9)*13,Math.sin(i*.9)*13,1.8,'rgba(20,6,60,.55)')})},
  face:(g,i)=>{form(g,i?'#ff4d4d':'#6b1420',ovalAt(0,0,8,8),2);if(i)spot(g,-2,-2,3.4,'#ffd0c8');shine(g,-7,-10,6,2.4,-.5,.5)}},
 swarm:{hw:0,hh:0,n:0},
 boomerang:{hw:30,hh:30,n:1,turn:-13,art(g){
  form(g,lin(g,-22,-16,20,16,'#f4b45e','#d07a2a','#8f4a12'),g=>{g.moveTo(-24,12);g.quadraticCurveTo(-13,-24,0,-24);g.quadraticCurveTo(13,-24,24,12);g.quadraticCurveTo(19,18,13,13);g.quadraticCurveTo(8,-7,0,-8);g.quadraticCurveTo(-8,-7,-13,13);g.quadraticCurveTo(-19,18,-24,12)},2.4,g=>{for(const s of [-1,1]){line(g,'#fff2d2',4,g=>{g.moveTo(s*10,2);g.lineTo(s*26,-1)});line(g,'#d8323c',4,g=>{g.moveTo(s*12,8);g.lineTo(s*28,5)})}spot(g,0,-16,4,'#1fa7a0');spot(g,0,-16,1.7,'#fff2d2');shine(g,-8,-19,7,1.8,-.6,.5)})}},
 puffer:{hw:46,hh:46,n:8,rate:0,art(g,q){const puffed=q,r=15+17*puffed;
  for(let i=0;i<16;i++){g.save();g.rotate(i*.3927);form(g,'#fff0c4',polyAt(-3.2,-r+3,0,-r-3-puffed*7,3.2,-r+3),1.4);g.restore()}
  form(g,'#ff8a2a',g=>{g.moveTo(r-3,-4);g.quadraticCurveTo(r+13,-14,r+11,0);g.quadraticCurveTo(r+13,14,r-3,5)},2,g=>{for(const y of [-6,0,6])line(g,'rgba(150,50,0,.5)',1.4,g=>{g.moveTo(r,y*.4);g.lineTo(r+12,y)})});
  form(g,rad(g,-r*.3,-r*.5,r*1.7,'#ffe27a','#ffa42e','#d95a12'),ovalAt(0,0,r,r),2.2,g=>{g.fillStyle='#fff6df';g.beginPath();g.ellipse(-r*.1,r*.75,r*1.05,r*.62,0,0,7);g.fill();for(let i=0;i<7;i++)spot(g,r*(-.2+hash(i)*.95),-r*(.25+hash(i+5)*.6),r*.09,'rgba(170,66,8,.55)');shine(g,-r*.35,-r*.68,r*.34,r*.12,-.4,.65)});
  glare(g,-r*.48,-r*.14,r*.24,-1);glare(g,r*.16,-r*.14,r*.24,1);form(g,'#7a1f12',ovalAt(-r*.17,r*.32,r*.15,r*.13),1.6);
  form(g,'#ffbe4a',g=>{g.moveTo(r*.45,r*.25);g.quadraticCurveTo(r*.95,r*.1,r*.85,r*.6);g.closePath()},1.6)}},
 fireball:{hw:56,hh:40,n:6,rate:13,under(g){const l=rad(g,0,0,38,'rgba(255,140,30,.75)','rgba(255,80,0,0)');g.fillStyle=l;g.fillRect(-40,-40,80,80)},art(g,q){const f=wave1(q)*4,f2=wave1(q,.35)*4;
  for(const [a,b,k] of [['#ff9a1f','#e8320c',1],['#ffd84a','#ff8a14',.72],['#fffbe0','#ffdf5c',.44]])form(g,lin(g,-14,8,42*k,-30*k,a,b),g=>{g.moveTo(-17*k,4);g.quadraticCurveTo(-17*k,-18*k,4*k,-19*k);g.quadraticCurveTo(20*k,-20*k+f*k,30*k,-34*k);g.quadraticCurveTo(30*k,-22*k,48*k,-25*k+f*k);g.quadraticCurveTo(33*k,-12*k,42*k,-5*k+f2*k);g.quadraticCurveTo(22*k,-3*k,17*k,9*k);g.quadraticCurveTo(8*k,19*k,-4*k,18*k);g.quadraticCurveTo(-16*k,16*k,-17*k,4)},k===1?2.2:0);
  form(g,rad(g,-6,-2,16,'#9a5230','#54220f','#2c0f06'),ovalAt(-3,3,12.5,12),2);for(const [x,b] of [[-8,-1],[1.5,1]]){spot(g,x,2,3.1,'#ffee7a');line(g,OUT,2.2,g=>{g.moveTo(x-4,b<0?-4:-1);g.lineTo(x+4,b<0?-1:-4)})}line(g,'#ffb52e',2.2,g=>{g.moveTo(-8,10);g.lineTo(-5,8);g.lineTo(-2,10);g.lineTo(1,8);g.lineTo(3,10)})}},
 saw:{hw:32,hh:32,n:1,turn:-11,art(g){
  form(g,rad(g,-8,-10,40,'#ffffff','#c3cfdf','#71809a'),g=>{for(let i=0;i<14;i++){const a=i*.4488;g.lineTo(Math.cos(a)*19,Math.sin(a)*19);g.lineTo(Math.cos(a+.33)*30,Math.sin(a+.33)*30)}g.closePath()},2.2);
  for(const r of [16.5,12])line(g,'rgba(60,76,104,.5)',1.4,ovalAt(0,0,r,r));for(let i=0;i<4;i++)form(g,'#54627a',ovalAt(Math.cos(i*1.571+.5)*13,Math.sin(i*1.571+.5)*13,2.6,2.6),1.2);
  form(g,rad(g,-2,-3,10,'#ff8a80','#e5263a','#8f0f22'),ovalAt(0,0,7.5,7.5),2);spot(g,0,0,2.3,OUT)}},
 ufo:{hw:44,hh:58,n:5,rate:7,under(g){g.fillStyle=lin(g,0,8,0,54,'rgba(140,255,205,.75)','rgba(140,255,205,0)');g.beginPath();g.moveTo(-12,10);g.lineTo(-27,54);g.lineTo(27,54);g.lineTo(12,10);g.fill()},art(g,q){
  form(g,lin(g,0,-24,0,0,'rgba(235,255,255,.96)','rgba(120,216,240,.9)'),g=>{g.arc(0,-4,17,Math.PI,0);g.closePath()},2);
  form(g,rad(g,-3,-14,13,'#c6ff8a','#6fce42','#2f7a1c'),ovalAt(0,-8,8,9),1.7);for(const x of [-3.4,3.4]){g.fillStyle='#0d1a08';g.beginPath();g.ellipse(x,-9,2.2,3.4,x*.08,0,7);g.fill();spot(g,x-.7,-10.4,.8,'#fff')}
  shine(g,-9,-13,2.4,6,.5,.7);
  form(g,lin(g,0,-7,0,14,'#dcd6ff','#8f84cf','#463b86'),ovalAt(0,3,37,11.5),2.2,g=>{g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(0,-3,30,4,0,0,7);g.fill()});
  const on=Math.round(q*5);for(let i=0;i<5;i++){const hot=(i+on)%5<2;form(g,hot?'#fff27a':'#ff4d8d',ovalAt(-26+i*13,5-Math.abs(i-2)*1.1,3.7,3.7),1.4)}}},
 rocket:{hw:50,hh:28,n:4,rate:18,art(g,q){const f=wave1(q)*5;
  for(const [a,L,w] of [['#ff5a14',44,8],['#ffb01f',36,5.6],['#fff4b0',28,3]])form(g,a,g=>{g.moveTo(19,-w);g.quadraticCurveTo(L-6,-w*.7,L+f,0);g.quadraticCurveTo(L-6,w*.7,19,w)},w===8?2:0);
  for(const s of [-1,1])form(g,lin(g,0,0,0,s*22,'#ff6a5c','#c81e34'),g=>{g.moveTo(3,s*8);g.quadraticCurveTo(12,s*22,24,s*22);g.lineTo(20,s*7);g.closePath()},2);
  form(g,lin(g,0,-13,0,13,'#ffffff','#e2e9f4','#9aa9c2'),g=>{g.moveTo(-32,0);g.quadraticCurveTo(-14,-17,21,-10);g.lineTo(21,10);g.quadraticCurveTo(-14,17,-32,0)},2.2,g=>{g.fillStyle='#e5263a';g.beginPath();g.ellipse(-34,0,16,16,0,0,7);g.fill();g.fillStyle='#3a4a68';g.fillRect(15,-14,4,28);shine(g,-6,-7,12,2,-.03,.9)});
  form(g,rad(g,-2,-3,9,'#d8f8ff','#3fb8ea','#125c96'),ovalAt(0,0,6.6,6.6),2.2)}},
 jelly:{hw:32,hh:44,n:10,rate:5,art(g,q){const p=wave1(q);
  for(let i=0;i<6;i++){const x=-15+i*6;line(g,OUT,5,g=>{g.moveTo(x,4);g.bezierCurveTo(x+wave1(q,i*.13)*7,15,x-wave1(q,i*.13)*8,25,x+wave1(q,i*.13+.2)*5,34-Math.abs(i-2.5)*3)});line(g,i%2?'#ffc4e4':'#ff8cc4',2.6,g=>{g.moveTo(x,4);g.bezierCurveTo(x+wave1(q,i*.13)*7,15,x-wave1(q,i*.13)*8,25,x+wave1(q,i*.13+.2)*5,34-Math.abs(i-2.5)*3)})}
  const w=24+p*2.5,h=30-p*3;form(g,rad(g,-7,-18,42,'#ffe0f2','#ff7fbe','#c22f86'),g=>{g.moveTo(-w,5);g.bezierCurveTo(-w-1,-h,w+1,-h,w,5);for(let i=0;i<4;i++){const a=w-i*w/2;g.quadraticCurveTo(a-w/4,12,a-w/2,5)}},2.2,g=>{for(const [x,y,r] of [[10,-12,4],[16,-4,2.6],[2,-19,2.4]])spot(g,x,y,r,'rgba(255,240,250,.55)');shine(g,-11,-14,6,2.6,-.7,.8)});
  glare(g,-9,-4,4.4,-1);glare(g,4,-4,4.4,1);form(g,'#7a1448',ovalAt(-2.5,3.5,2.6,2),1.3)}},
 comet:{hw:84,hh:54,n:4,rate:9,art(g,q){const f=wave1(q)*3;
  for(const [a,b,k] of [['#6fbaff','rgba(90,150,255,.25)',1],['#d2f2ff','rgba(170,225,255,.35)',.62]])form(g,lin(g,0,0,76*k,-44*k,a,b),g=>{g.moveTo(-4,-15*k);g.quadraticCurveTo(30*k,-24*k,78*k,-46*k+f);g.quadraticCurveTo(48*k,-20*k,62*k,-16*k+f);g.quadraticCurveTo(34*k,-6*k,8,15*k)},0);
  form(g,rad(g,-6,-7,26,'#ffffff','#a8e0ff','#3f84d8'),polyAt(-15,-5,-7,-16,7,-15,16,-4,13,10,1,16,-12,11),2.2,g=>{g.fillStyle='rgba(255,255,255,.65)';g.beginPath();g.moveTo(-15,-5);g.lineTo(-7,-16);g.lineTo(-1,-3);g.fill();g.fillStyle='rgba(30,80,170,.35)';g.beginPath();g.moveTo(-1,-3);g.lineTo(16,-4);g.lineTo(13,10);g.lineTo(1,16);g.fill()})}},
 wisp:{hw:58,hh:34,n:8,rate:11,under(g){g.fillStyle=rad(g,0,0,33,'rgba(200,130,255,.95)','rgba(150,60,255,.45)','rgba(130,40,255,0)');g.fillRect(-34,-34,68,68)},art(g,q){const f=wave1(q)*5;
  form(g,lin(g,-14,0,52,0,'#c78bff','#7a35e8','rgba(120,50,230,.5)'),g=>{g.moveTo(0,-15);g.quadraticCurveTo(24,-17,36,-8+f);g.quadraticCurveTo(44,-6+f,54,-12+f*1.5);g.quadraticCurveTo(46,3+f,32,6-f*.6);g.quadraticCurveTo(38,10,44,9-f);g.quadraticCurveTo(24,17,0,15);g.arc(0,0,15,1.57,4.71)},2);
  form(g,rad(g,-3,-3,15,'#ffffff','#f0d8ff','#b16bff'),ovalAt(-1,0,11.5,11.5),0);g.fillStyle='#3a0a78';for(const x of [-6,2.5]){g.beginPath();g.ellipse(x,-1,2.4,4,x<0?.25:-.25,0,7);g.fill()}form(g,'#3a0a78',ovalAt(-2,6.5,2.8,2),0)}},
 leafblade:{hw:38,hh:38,n:1,turn:9,art(g){for(let i=0;i<3;i++){g.save();g.rotate(i*2.094);form(g,lin(g,-10,-10,14,-20,'#c4f06a','#58b42c','#24701a'),g=>{g.moveTo(-3,0);g.quadraticCurveTo(-15,-20,3,-36);g.quadraticCurveTo(20,-20,4,0)},2.2,g=>{line(g,'rgba(240,255,190,.85)',1.8,g=>{g.moveTo(0,0);g.quadraticCurveTo(-1,-18,3,-34)});for(let k=0;k<4;k++)line(g,'rgba(20,80,20,.45)',1.2,g=>{g.moveTo(0,-7-k*6);g.lineTo(9,-13-k*6);g.moveTo(0,-7-k*6);g.lineTo(-8,-12-k*6)})});g.restore()}form(g,rad(g,-2,-2,8,'#ffd98a','#a8692a','#5a3210'),ovalAt(0,0,6,6),2)}},
 // ---- newcomers, so that every world has trouble of its own ----
 ghost:{hw:32,hh:38,n:8,rate:7,under(g){g.fillStyle=rad(g,0,0,36,'rgba(190,220,255,.6)','rgba(150,190,255,0)');g.fillRect(-36,-36,72,72)},art(g,q){
  form(g,lin(g,-20,-26,20,30,'#ffffff','#dfe6ff','#9aa6e6'),g=>{g.moveTo(-20,24+wave1(q)*3);g.bezierCurveTo(-24,-4,-20,-29,0,-29);g.bezierCurveTo(20,-29,22,-6,24,18);for(let i=0;i<4;i++){const x=24-i*11;g.quadraticCurveTo(x-2,31+wave1(q,i*.2)*4,x-5.5,22+wave1(q,i*.2)*3);g.quadraticCurveTo(x-8,16,x-11,24+wave1(q,i*.2+.2)*3)}},2.2,g=>shine(g,-9,-18,4,8,.5,.9));
  for(const s of [-1,1])form(g,'#eef1ff',g=>{g.moveTo(s*17,-4);g.quadraticCurveTo(s*30,-10+wave1(q)*3,s*28,2+wave1(q)*3);g.quadraticCurveTo(s*24,7,s*17,6)},2);
  for(const [x,r] of [[-9,.18],[4,-.18]]){g.fillStyle='#1d1640';g.beginPath();g.ellipse(x,-9,4,6,r,0,7);g.fill();spot(g,x-1,-11.5,1.4,'#fff')}form(g,'#3a1c58',ovalAt(-2.5,5,5.4,6.6+wave1(q)),1.5,g=>{g.fillStyle='#ff7ba8';g.beginPath();g.ellipse(-2.5,11,4,3,0,0,7);g.fill()})}},
 spider:{hw:34,hh:30,n:6,rate:8,art(g,q){
  for(const s of [-1,1])for(let i=0;i<4;i++){const y=-6+i*5,b=wave1(q,i*.22)*2.5;line(g,OUT,4.6,g=>{g.moveTo(s*8,y);g.quadraticCurveTo(s*(22+i),y-14+i*3+b,s*(27-Math.abs(i-1.5)*2),y+4+i*3+b)});line(g,'#6d4a9e',2,g=>{g.moveTo(s*8,y);g.quadraticCurveTo(s*(22+i),y-14+i*3+b,s*(27-Math.abs(i-1.5)*2),y+4+i*3+b)})}
  form(g,rad(g,-5,-14,24,'#8a62c4','#452a70','#1d0e38'),ovalAt(0,-7,15,14.5),2.2,g=>{form(g,'#ff4d5e',polyAt(-5,-16,5,-16,0,-9,5,-2,-5,-2,0,-9),0);shine(g,-7,-15,4,2,-.6,.5)});
  form(g,rad(g,-3,6,15,'#7a54b4','#3a2262','#1a0c32'),ovalAt(0,9,11.5,10),2.2);for(const [x,y,r] of [[-5,7,3.6],[5,7,3.6],[-2,1.8,1.9],[3,1.8,1.9]]){form(g,'#d8ff6a',ovalAt(x,y,r,r),1.2);spot(g,x-.4,y+.4,r*.45,'#1a0c32')}for(const x of [-3,3])form(g,'#fff',polyAt(x-1.6,14,x+1.6,14,x,19),1.2)}},
 cannonball:{hw:32,hh:34,n:4,rate:12,art(g,q){
  line(g,OUT,5.5,g=>{g.moveTo(8,-14);g.quadraticCurveTo(13,-26,20,-22)});line(g,'#e8cf9a',2.8,g=>{g.moveTo(8,-14);g.quadraticCurveTo(13,-26,20,-22)});
  const s=7+wave1(q)*2;form(g,'#ff8a14',g=>{for(let i=0;i<14;i++){const a=i*.4488+q,r=i%2?s*.5:s;g.lineTo(21+Math.cos(a)*r,-22+Math.sin(a)*r)}g.closePath()},1.5);spot(g,21,-22,3,'#fff6b0');
  form(g,'#59637a',g=>g.roundRect(1,-20,13,9,2),2);form(g,rad(g,-8,-7,34,'#8a96b0','#39435a','#0f1420'),ovalAt(0,2,20,20),2.2,g=>shine(g,-9,-7,6,3.4,-.7,.75));
  form(g,'#fff6e4',g=>{g.arc(-2,1,8,2.6,6.8);g.lineTo(3,10);g.lineTo(-7,10);g.closePath()},1.6);for(const x of [-5,1.4])spot(g,x,1,2.3,OUT);line(g,OUT,1.3,g=>{g.moveTo(-3.6,7);g.lineTo(-3.6,10);g.moveTo(-.4,7);g.lineTo(-.4,10)})}},
 mint:{hw:38,hh:26,n:1,turn:-5,art(g){
  for(const s of [-1,1])form(g,lin(g,s*18,-12,s*36,12,'#ffffff','#ffb9cf'),polyAt(s*15,-3,s*35,-14,s*31,0,s*35,14,s*15,4),2,g=>{for(const y of [-6,0,6])line(g,'#ff5d8f',1.8,g=>{g.moveTo(s*17,y*.3);g.lineTo(s*35,y*1.5)})});
  form(g,'#fff',ovalAt(0,0,20,20),2.2,g=>{g.fillStyle='#ef2f55';for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,0);for(let r=0;r<=24;r+=3)g.lineTo(Math.cos(i*1.047+r*.045)*r,Math.sin(i*1.047+r*.045)*r);for(let r=24;r>=0;r-=3)g.lineTo(Math.cos(i*1.047+.52+r*.045)*r,Math.sin(i*1.047+.52+r*.045)*r);g.fill()}g.fillStyle=rad(g,-6,-8,30,'rgba(255,255,255,.55)','rgba(255,255,255,0)','rgba(120,0,40,.3)');g.fillRect(-24,-24,48,48);shine(g,-8,-11,6,2.6,-.6,.95)})}},
 thunder:{hw:42,hh:46,n:6,rate:7,art(g,q){
  if(q<.5)form(g,lin(g,0,10,0,42,'#fffbd0','#ffd21f','#ff9a00'),polyAt(-2,10,10,10,4,22,13,22,-6,43,-1,27,-10,27),2);
  form(g,lin(g,0,-26,0,18,'#aab6d8','#66739c','#333c60'),g=>{g.moveTo(-26,16);g.arc(-24,3,13,2,4.6);g.arc(-10,-10,14,3.4,5.6);g.arc(9,-12,15,3.9,6);g.arc(25,3,13,5,8.1);g.closePath()},2.4,g=>{for(const [x,y,r] of [[-12,-14,9],[8,-17,10],[-27,-1,7]])spot(g,x,y,r,'rgba(255,255,255,.28)')});
  glare(g,-9,-1,5,-1,'#2a4ad0');glare(g,6,-1,5,1,'#2a4ad0');line(g,OUT,2.2,g=>{g.moveTo(-8,10);g.lineTo(-4,8);g.lineTo(0,10);g.lineTo(4,8)})}},
 snowball:{hw:30,hh:30,n:1,turn:-5,art(g){
  form(g,rad(g,-7,-9,36,'#ffffff','#d6ecff','#7fb2e6'),g=>{for(let i=0;i<18;i++){const a=i*.349,r=20+hash(i)*3.4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()},2.2,g=>{for(let i=0;i<8;i++)line(g,'rgba(90,140,200,.45)',1.7,g=>{const a=hash(i)*7,r=6+hash(i+9)*9;g.arc(Math.cos(a)*r*.5,Math.sin(a)*r*.5,r,a,a+.7)})});
  form(g,'#bfe6ff',polyAt(8,-19,16,-29,17,-14),1.7);form(g,'#bfe6ff',polyAt(-17,10,-28,15,-15,18),1.7);for(const [x,y] of [[4,8],[-8,-3],[9,-4]]){form(g,'#7a92b0',ovalAt(x,y,3.4,2.6,x),1.2)}}},
 asteroid:{hw:52,hh:36,n:4,rate:11,under(g){g.fillStyle=rad(g,0,0,36,'rgba(255,130,40,.7)','rgba(255,90,20,0)');g.fillRect(-36,-36,72,72)},art(g,q){const f=wave1(q)*4;
  form(g,lin(g,0,0,46,-20,'#ff9a2a','#ff4a1a','rgba(255,60,20,.4)'),g=>{g.moveTo(-6,-18);g.quadraticCurveTo(22,-26,48,-26+f);g.quadraticCurveTo(32,-14,44,-6-f);g.quadraticCurveTo(28,2,10,17)},2);
  form(g,lin(g,0,0,30,-14,'#fff0a0','#ffb52e'),g=>{g.moveTo(-2,-14);g.quadraticCurveTo(18,-19,32,-17+f);g.quadraticCurveTo(22,-6,8,12)},0);
  form(g,rad(g,-9,-9,36,'#c9a58c','#7c5847','#38221c'),polyAt(-19,-3,-13,-15,0,-19,13,-13,18,-1,14,12,2,18,-12,14),2.2,g=>{for(const [x,y,r] of [[-6,-5,5],[7,3,6],[-7,9,3.4],[5,-11,3]]){spot(g,x,y,r,'rgba(40,18,12,.6)');line(g,'rgba(255,215,180,.5)',1.3,g=>g.arc(x,y,r,.4,2.4))}})}},
 marlin:{hw:56,hh:30,n:6,rate:13,art(g,q){const f=wave1(q)*5;
  form(g,lin(g,30,-16,44,16,'#3f7fe0','#173a86'),g=>{g.moveTo(26,-1);g.quadraticCurveTo(38,-8,46,-21+f);g.quadraticCurveTo(41,-2,47,17+f);g.quadraticCurveTo(37,8,26,5)},2);
  form(g,'#2a5cc0',g=>{g.moveTo(-10,-9);g.quadraticCurveTo(-4,-28,10,-26);g.quadraticCurveTo(10,-14,24,-7)},2,g=>{for(let i=0;i<4;i++)line(g,'rgba(180,220,255,.6)',1.3,g=>{g.moveTo(-5+i*6,-8);g.lineTo(1+i*5,-26)})});
  form(g,lin(g,-24,0,-54,0,'#5f86c0','#e6f0ff'),polyAt(-22,-4,-54,1,-22,4),1.8);
  form(g,lin(g,0,-13,0,13,'#4f94f2','#2f66cf','#eaf6ff','#c0dcf2'),g=>{g.moveTo(-28,0);g.quadraticCurveTo(-14,-15,8,-12);g.quadraticCurveTo(22,-9,32,1+f*.2);g.quadraticCurveTo(18,13,0,12);g.quadraticCurveTo(-18,11,-28,0)},2.2,g=>{for(let i=0;i<4;i++)line(g,'rgba(15,40,110,.35)',2.4,g=>{g.moveTo(-6+i*8,-14);g.lineTo(-3+i*8,-1)});shine(g,-8,-8,9,1.8,-.1,.6)});
  form(g,'#2a5cc0',g=>{g.moveTo(-4,5);g.quadraticCurveTo(4,16,13,17);g.quadraticCurveTo(9,8,6,4)},1.8);glare(g,-16,-2,4,-1)}},
};
function hazFrame(type,i){const A=HAZART[type],q=i/A.n;return spriteOf('hz'+type+i,A.hw,A.hh,g=>A.art(g,q),{rim:true,under:A.under&&(g=>A.under(g,q))})}
function hazFace(type,i){const A=HAZART[type];return spriteOf('hf'+type+i,22,22,g=>A.face(g,i))}
function drawHazard(h){
 const g=ctx,a=h.age,A=HAZART[h.type];g.save();g.translate(h.x,h.y);const big=1.12*(h.k||1);g.scale(big,big);
 if(h.trap==='leap'&&h.type==='marlin')g.rotate(Math.max(-1.45,Math.min(1.45,-h.vy/420)));
 if(h.type==='swarm'){for(const [x,y,i] of [[-15,-15,0],[19,-3,1],[-7,19,2]])stamp(g,hazFrame('bee',Math.floor(a*24+i)%4),x+Math.sin(a*9+i*2)*4,y+Math.cos(a*7+i*3)*4,.72);g.restore();return}
 if(h.type==='spider'){g.strokeStyle='rgba(245,248,255,.85)';g.lineWidth=1.8;g.beginPath();g.moveTo(0,-18);g.lineTo(0,-900);g.stroke()}
 const i=h.type==='puffer'?Math.min(7,Math.round(puffUp(h)*7)):A.n>1?Math.floor(a*A.rate)%A.n:0;
 if(A.turn){g.save();g.rotate(a*A.turn);stamp(g,h.type==='puffer'?null:hazFrame(h.type,i));g.restore();if(A.face)stamp(g,hazFace(h.type,i))}
 else stamp(g,h.type==='puffer'?spriteOf('hzpuffer'+i,A.hw,A.hh,g=>A.art(g,i/7),{rim:true}):hazFrame(h.type,i));
 g.restore();
}
// ---------- greenery ----------
// One leafy mass: a dark heart, a body of overlapping leaves, and sunlit tips toward the upper left.
function leafMass(c,R,x,y,r,col,n,size=1,flat=.68,con=1){
 const one=(px,py,l,a,k)=>{c.fillStyle=shade(col,k*con);c.beginPath();c.moveTo(px-Math.cos(a)*l,py-Math.sin(a)*l);const nx=-Math.sin(a)*l*.52,ny=Math.cos(a)*l*.52;c.quadraticCurveTo(px+nx,py+ny,px+Math.cos(a)*l,py+Math.sin(a)*l);c.quadraticCurveTo(px-nx,py-ny,px-Math.cos(a)*l,py-Math.sin(a)*l);c.fill()};
 c.fillStyle=shade(col,-34*con);c.beginPath();for(let i=0;i<9;i++){const a=i*.698+R()*.3,d=r*(.42+R()*.14),q=r*(.4+R()*.12);const px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*flat+r*.07;c.moveTo(px+q,py);c.arc(px,py,q,0,7)}c.fill();
 const under=Math.round(n*.36),body=Math.round(n*.42),top=n-under-body;
 for(let i=0;i<under;i++){const a=R()*6.283,d=r*(.72+R()*.34);one(x+Math.cos(a)*d,y+Math.sin(a)*d*flat+r*.08,(9+R()*7)*size,a+(R()-.5)*1.1,-30+R()*14)}
 for(let i=0;i<body;i++){const a=R()*6.283,d=Math.sqrt(R())*r*.9,py=Math.sin(a)*d*flat;one(x+Math.cos(a)*d,y+py-r*.05,(8+R()*7)*size,a+(R()-.5)*1.4,-10-py/r*24+R()*14)}
 for(let i=0;i<top;i++){const a=Math.PI*(1+R()*.95),d=Math.sqrt(R())*r*.78;one(x-r*.1+Math.cos(a)*d,y-r*.08+Math.sin(a)*d*flat,(6+R()*6)*size,-.6+(R()-.5)*1.5,24+R()*26)}
}
const near8=col=>hex(rgb(col).map(v=>Math.round(v/12)*12)); // during a crossing colours drift; close ones share a picture
function bush(x,y,r,col,s,squash=.72){
 const k=near8(col),v=Math.floor(hash(s)*3),img=spriteOf('bush'+k+v,64,50,g=>leafMass(g,seeded(77+v*31),0,2,46,k,85,1.2,squash,.55),{res:1.5});
 const g=ctx;g.save();g.translate(x,y);g.rotate(Math.sin(t*1.2+s)*.025);const q=r/46*(1+Math.sin(t*1.5+s*2)*.012);stamp(g,img,0,0,q);g.restore();
}
// ---------- bananas and leaves on the vines ----------
const bananaArt=g=>{
 form(g,lin(g,-6,-14,6,16,'#fff7a8','#ffd92e','#f0a400'),g=>{g.moveTo(-15,-13);g.quadraticCurveTo(-19,2,-8,11);g.quadraticCurveTo(4,20,20,8);g.quadraticCurveTo(21,4,17,3);g.quadraticCurveTo(4,7,-3,-1);g.quadraticCurveTo(-8,-6,-9,-14);g.closePath()},2.2,g=>{line(g,'rgba(190,110,0,.55)',2.2,g=>{g.moveTo(-13,-8);g.quadraticCurveTo(-10,8,4,11);g.quadraticCurveTo(12,11,19,6)});line(g,'rgba(255,255,235,.9)',2.4,g=>{g.moveTo(-14,-4);g.quadraticCurveTo(-13,5,-6,10)})});
 form(g,'#7a5420',g=>{g.moveTo(-16,-13);g.lineTo(-15,-20);g.lineTo(-9,-20);g.lineTo(-8,-13);g.closePath()},1.8);form(g,'#5b3a10',ovalAt(19.5,5.6,2.8,3.2,.3),1.4)};
function vineLeaf(x,y,l,a,col){
 const c=Math.cos(a),s=Math.sin(a),nx=-s*l*.42,ny=c*l*.42,ex=x+c*l,ey=y+s*l;
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+c*l*.35+nx,y+s*l*.35+ny,ex,ey);ctx.quadraticCurveTo(x+c*l*.35-nx,y+s*l*.35-ny,x,y);ctx.fill();
 ctx.strokeStyle=shade(col,-52);ctx.lineWidth=1.3;ctx.stroke();ctx.strokeStyle=shade(col,48);ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+c*l*.12,y+s*l*.12);ctx.lineTo(x+c*l*.8,y+s*l*.8);ctx.stroke();
}
// ---------- what makes each monkey look like itself: outfits, markings, ears, hands, feet and tails ----------
const lkDot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const lkPoly=(c,col,pts,line=true)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill();if(line){c.strokeStyle=OUT;c.lineWidth=1.3;c.stroke()}};
const lkStroke=(c,col,w,pts)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()};
const lkFill=(c,col)=>{c.fillStyle=col;c.fillRect(-18,-12,36,40)};
const lkBand=(c,col,y,h)=>{c.fillStyle=col;c.fillRect(-18,y,36,h)};
const lkSpark=(c,x,y,r,col)=>{c.fillStyle=col;starPath(c,x,y,r,4,.32);c.fill()};
const freckles=(c,col)=>{for(const [x,y] of [[-8,2],[-6,5],[-10,5],[13,2],[11,5]])lkDot(c,x,y,.9,col)};
const rosy=(c,col)=>{for(const x of [-7,13]){c.fillStyle=col;c.beginPath();c.ellipse(x,3,3.4,2.2,0,0,7);c.fill()}};
// long soft ears, tufted ears and the like: fn draws one ear on side s (-1 or 1)
const earPair=fn=>(c,k,hi)=>{for(const s of [-1,1])fn(c,k,hi,s)};
const roundEars=(r,outer,inner)=>earPair((c,k,hi,s)=>{blob(c,s*(14+r*.25),-2,r,r,outer||hi,outer||k.fur);blob(c,s*(14+r*.25),-2,r*.58,r*.58,inner||k.skin,shade(inner||k.skin,-35),0,false)});
const tuftEars=tip=>earPair((c,k,hi,s)=>{lkPoly(c,k.fur,[s*10,-6,s*27,-19,s*21,-4,s*25,4,s*11,6]);lkPoly(c,k.skin,[s*13,-4,s*22,-12,s*18,0],false);lkStroke(c,tip,2,[s*25,-17,s*29,-23])});
// each monkey keeps one or two quiet touches; the headgear does most of the talking
const LOOK={
 lucky:{iris:'#13783c',
  marks(c){freckles(c,'#a4602f')},
  chest(c){for(let i=0;i<4;i++){const a=i*1.571+.78;lkDot(c,3+Math.cos(a)*2.6,7+Math.sin(a)*2.6,2.5,'#2fae60')}}},
 bounce:{boot:'#ffffff',bootTrim:'#6ac400',marks(c){rosy(c,'rgba(255,100,80,.3)')}},
 pogo:{boot:'#ff5d8f',marks(c){rosy(c,'rgba(255,93,143,.3)')}},
 magnet:{glove:'#d83a34'},
 dash:{suit(c){lkFill(c,'#32344c');lkBand(c,'#e0314b',13,4.5)}},
 moon:{suit(c){lkFill(c,'#e6ebf7');lkBand(c,'#9dacd8',16,3)}},
 stretch:{arm:[[.68,.8,'#25c2c2']]},
 tick:{mouth(c){for(const s of [-1,1]){c.fillStyle='#f5f1e8';c.strokeStyle=OUT;c.lineWidth=1;c.beginPath();c.moveTo(4,5.4);c.quadraticCurveTo(4+s*7,4,4+s*10,8);c.quadraticCurveTo(4+s*6,10,4,7.4);c.closePath();c.fill();c.stroke()}}},
 rewind:{ears(c,k,hi){c.strokeStyle=OUT;c.lineWidth=1.8;for(const [r,col] of [[1,k.dark],[.86,'#e0783a']]){c.fillStyle=col;c.beginPath();for(let i=0;i<=28;i++){const a=i/28*6.283,q=(i%2?20:26)*r;c.lineTo(Math.cos(a)*q*1.02,-1+Math.sin(a)*q)}c.closePath();c.fill();if(r===1)c.stroke()}for(const s of [-1,1]){blob(c,s*15,-3,6.5,6.5,hi,k.fur);blob(c,s*15,-3,3.6,3.6,k.skin,shade(k.skin,-35),0,false)}},chest(c,k){lkPoly(c,'#e0783a',[-7,1,-4,8,-1,4,2,10,5,4,8,7,10,1])}},
 monkeyman:{suit(c){lkFill(c,'#553096');lkBand(c,'#ffc62e',16,3.6)}},
 spider:{chest(c){c.strokeStyle='rgba(120,240,170,.65)';c.lineWidth=1;c.beginPath();for(let i=0;i<6;i++){const a=i*1.047;c.moveTo(3,9);c.lineTo(3+Math.cos(a)*6,9+Math.sin(a)*7)}for(let i=0;i<=6;i++){const a=i*1.047,x=3+Math.cos(a)*3.8,y=9+Math.sin(a)*4.4;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
 blade:{brow(c){lkStroke(c,'#b8432f',1.5,[10,-12,6.5,2])}},
 pixel:{chest(c){lkStroke(c,'#5a3a1c',2,[-8,0,2,12,11,2]);lkDot(c,2.4,12.6,3.8,'#22130b');lkDot(c,2.4,12.6,2.7,'#f2c14e');lkStroke(c,'#c8321f',1.1,[1.4,13.8,2.4,12.6,3.4,11.4])}},
 midas:{chest(c){c.lineCap='butt';for(const [r,col,w] of [[10.4,OUT,4.6],[10.4,'#ffcf33',3],[8,'#1f4fbf',1.8]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(2,-5,r,.25,Math.PI-.25);c.stroke()}c.lineCap='round'}},
 reel:{suit(c){lkStroke(c,'#4a3520',2.6,[-9,-7,8,17]);lkStroke(c,'#4a3520',2.6,[12,-7,-8,17]);lkBand(c,'#4a3520',16,3.6)}},
 dare:{suit(c){lkFill(c,'#f2f3f8')},chest(c){c.fillStyle='#2456d6';starPath(c,3,8,5);c.fill()}},
 shroom:{marks(c){rosy(c,'rgba(229,56,109,.3)')},suit(c){for(const [x,y,r] of [[-6,3,2.4],[-3,18,2],[9,0,1.8]])lkDot(c,x,y,r,'#fff6e8')}},
 comet:{iris:'#1686e8',chest(c){lkSpark(c,3,9,6,'#fff7b0')}},
 slam:{glove:'#d8333a',fist:1.18,brow(c){c.save();c.translate(4,.6);c.rotate(-.15);c.fillStyle='#f2dcb8';c.strokeStyle=OUT;c.lineWidth=1;c.beginPath();c.roundRect(-5,-1.8,10,3.6,1.7);c.fill();c.stroke();c.restore()}},
 cannon:{suit(c){lkFill(c,'#f4ecdc');for(let y=-4;y<26;y+=8)lkBand(c,'#b52a32',y,3.4)}},
 flip:{ears:earPair((c,k,hi,s)=>{const col=s<0?'#22b8cf':k.fur;blob(c,s*15,-1,8,8,shade(col,35),col);blob(c,s*15,-1,4.4,4.4,k.skin,shade(k.skin,-35),0,false)})},
};
const quadAt=(a,b,c,u)=>(1-u)*(1-u)*a+2*(1-u)*u*b+u*u*c;
// sleeves, wraps, stripes, gloves and shoes painted along one limb
function dressLimb(c,L,x0,y0,kx,ky,x1,y1,leg,back){
 if(!L)return;const dim=back?-34:0,list=leg?L.leg:L.arm;
 if(list){c.lineCap='butt';for(const [a,b,col] of list){c.strokeStyle=shade(col,dim);c.lineWidth=(leg?8:back?7.5:8)+.4;c.beginPath();for(let i=0;i<=6;i++){const u=a+(b-a)*i/6;c.lineTo(quadAt(x0,kx,x1,u),quadAt(y0,ky,y1,u))}c.stroke()}c.lineCap='round'}
 const col=leg?(back&&L.boot2)||L.boot:(back&&L.glove2)||L.glove,ang=Math.atan2(y1-ky,x1-kx),size=!leg&&L.fist||1;
 if(L.hook&&back&&!leg){lkDot(c,x1,y1,4.6,'#3a2a1c');for(const [w,q] of [[5,OUT],[2.8,'#dfe6ee']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1+Math.cos(ang)*6,y1+Math.sin(ang)*6);c.arc(x1+Math.cos(ang)*6+Math.cos(ang+1.57)*4,y1+Math.sin(ang)*6+Math.sin(ang+1.57)*4,4,ang-1.57,ang+2.2);c.stroke()}return}
 if(!col)return;
 c.save();c.translate(x1,y1);c.rotate(ang);c.fillStyle=shade(col,dim);c.strokeStyle=OUT;c.lineWidth=1.5;c.beginPath();c.ellipse(leg?1:0,0,(leg?6.2:5.2)*size,(leg?5:4.6)*size,0,0,7);c.fill();c.stroke();
 if(leg&&L.bootTrim)lkStroke(c,L.bootTrim,1.8,[-2,-3.4,2,3.4]);else if(size>1.3){blob(c,0,-4.6,2.8,2.6,shade(col,25),shade(col,dim));lkStroke(c,'rgba(255,255,255,.5)',1.6,[-1,-1,4,1])}
 c.restore();
}
// rings round the tail and whatever hangs on the end of it
function dressTail(c,L,k,t,sway,drag,T){
 if(!L||!(L.rings||L.tip))return;
 const seg=[[T[0],16,T[1],30+sway+drag*.5,T[2],12-sway+drag,T[3],sway+drag*1.3],[T[3],sway+drag*1.3,T[4],-6+sway+drag*1.3,T[5],2+sway+drag*1.2,T[6],6+sway+drag*1.2]];
 const at=u=>{const s=u<.68?seg[0]:seg[1],v=u<.68?u/.68:(u-.68)/.32,w=1-v;return[0,1].map(i=>w*w*w*s[i]+3*w*w*v*s[2+i]+3*w*v*v*s[4+i]+v*v*v*s[6+i])};
 if(L.rings){const [col,m]=L.rings;c.lineCap='butt';c.strokeStyle=col;c.lineWidth=5.2;for(let i=0;i<m.length;i+=2){c.beginPath();for(let j=0;j<=5;j++)c.lineTo(...at(m[i]+(m[i+1]-m[i])*j/5));c.stroke()}c.lineCap='round'}
 if(L.tip){const [x,y]=at(.74);c.save();c.translate(x,y-1);L.tip(c,t);c.restore()}
}
// ---------- cosmetics ----------
// Head items use head space (head centre 0,-2, top y=-17, eyes -2.5/-4 and 7.5/-4).
// Neck, shirt and back items use body space (torso centre 0,8).
const SLOTS=[['hat','Hats'],['face','Face'],['shirt','Shirts'],['back','Wings'],['trail','Trails']];
const ITEMS=[];
const item=(slot,id,name,price,draw,extra)=>ITEMS.push(Object.assign({slot,id,name,price,draw},extra));
const pen=(c,col,w=1.5)=>{c.fillStyle=col;c.strokeStyle=OUT;c.lineWidth=w;c.lineJoin='round'};
function poly(c,pts,col,line=true){pen(c,col);c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();if(line)c.stroke()}
function dot(c,x,y,r,col,line=false){pen(c,col);c.beginPath();c.arc(x,y,r,0,7);c.fill();if(line)c.stroke()}
function box(c,x,y,w,h,r,col,line=true){pen(c,col);c.beginPath();c.roundRect(x,y,w,h,r);c.fill();if(line)c.stroke()}
function oval(c,x,y,rx,ry,col,rot=0,line=true){pen(c,col);c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fill();if(line)c.stroke()}
function strokes(c,col,w,fn){c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();fn();c.stroke()}
function starPath(c,x,y,r,n=5,inner=.45){c.beginPath();for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r*inner:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}
function star(c,x,y,r,col,line=true,n=5,inner=.45){pen(c,col,1.3);starPath(c,x,y,r,n,inner);c.fill();if(line)c.stroke()}
function heartPath(c,x,y,r){c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.35);c.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.7,y-r*.2,x,y+r);c.closePath()}
function heart(c,x,y,r,col,line=true){pen(c,col,1.3);heartPath(c,x,y,r);c.fill();if(line)c.stroke()}

// hats
item('hat','cap','Ball Cap',10,c=>{pen(c,'#e5383b');c.beginPath();c.arc(0,-12,13,Math.PI,0);c.closePath();c.fill();c.stroke();box(c,6,-15,18,4,2,'#b3202a');dot(c,0,-25,2,'#fff',true)});
item('hat','beanie','Beanie',10,c=>{pen(c,'#2a9d8f');c.beginPath();c.ellipse(0,-13,14,13,0,Math.PI,0);c.closePath();c.fill();c.stroke();box(c,-15,-15,30,6,3,'#1d6f66');dot(c,0,-28,4.5,'#f4f4f4',true)});
item('hat','party','Party Hat',12,(c,t)=>{poly(c,[[-10,-13],[0,-37],[10,-13]],'#ff5d8f');strokes(c,'#ffe45c',3,()=>{c.moveTo(-6,-20);c.lineTo(5,-23);c.moveTo(-3,-27);c.lineTo(3,-30)});dot(c,0,-38,3.8,'#4cc9f0',true)});
item('hat','flowers','Flower Crown',18,c=>{strokes(c,'#3f8f3a',4,()=>{c.moveTo(-15,-9);c.quadraticCurveTo(0,-23,15,-9)});[['#ff8fbb',-13,-11],['#fff',-7,-15],['#ffd23f',0,-17],['#c77dff',7,-15],['#ff7b54',13,-11]].forEach(([col,x,y])=>{for(let i=0;i<5;i++)dot(c,x+Math.cos(i*1.257)*3,y+Math.sin(i*1.257)*3,2.6,col);dot(c,x,y,2,'#ffe45c',true)})});
item('hat','chef','Chef Hat',18,c=>{for(const [x,y,r] of [[-8,-27,7],[8,-27,7],[0,-31,9]])dot(c,x,y,r,'#fff',true);box(c,-10,-26,20,13,2,'#fff');strokes(c,'#cfd6dc',1.5,()=>{for(const x of [-4,2])c.moveTo(x,-22),c.lineTo(x,-16)})});
item('hat','catears','Cat Ears',20,c=>{strokes(c,'#2b2b33',3,()=>c.arc(0,-3,16,3.55,5.87));for(const s of [-1,1]){poly(c,[[s*5,-16],[s*14,-28],[s*16,-10]],'#2b2b33');poly(c,[[s*8,-16],[s*13,-23],[s*13.500,-14]],'#ff9db0',false)}});
item('hat','santa','Santa Hat',22,(c,t)=>{const s=Math.sin(t*5)*2;pen(c,'#d62828');c.beginPath();c.moveTo(-13,-13);c.quadraticCurveTo(-4,-36,-22,-24+s);c.quadraticCurveTo(6,-34,13,-13);c.closePath();c.fill();c.stroke();box(c,-15,-16,30,6,3,'#fff');dot(c,-22,-23+s,4.5,'#fff',true)});
item('hat','froghat','Frog Hat',24,c=>{pen(c,'#6fbf3f');c.beginPath();c.ellipse(0,-12,16,12,0,Math.PI,0);c.closePath();c.fill();c.stroke();for(const x of [-8,8]){dot(c,x,-23,5.5,'#6fbf3f',true);dot(c,x,-23,3.2,'#fff');dot(c,x+1,-23,1.7,'#111')}dot(c,-9,-15,2.2,'#ff9db0');dot(c,9,-15,2.2,'#ff9db0')});
item('hat','mushroom','Mushroom Cap',24,c=>{pen(c,'#e5383b');c.beginPath();c.ellipse(0,-14,20,16,0,Math.PI,0);c.quadraticCurveTo(0,-8,-20,-14);c.fill();c.stroke();for(const [x,y,r] of [[-10,-21,3.5],[4,-26,4],[13,-18,2.5]])dot(c,x,y,r,'#fff')});
item('hat','cowboy','Cowboy Hat',25,c=>{pen(c,'#a8692f');c.beginPath();c.moveTo(-25,-19);c.quadraticCurveTo(-20,-9,0,-12);c.quadraticCurveTo(20,-9,25,-19);c.quadraticCurveTo(0,-14,-25,-19);c.fill();c.stroke();pen(c,'#bd7c3c');c.beginPath();c.moveTo(-11,-15);c.quadraticCurveTo(-13,-34,-4,-29);c.quadraticCurveTo(0,-26,4,-29);c.quadraticCurveTo(13,-34,11,-15);c.quadraticCurveTo(0,-18,-11,-15);c.fill();c.stroke();box(c,-11,-20,22,3.5,1,'#5a3219',false)});
item('hat','grad','Grad Cap',28,(c,t)=>{box(c,-10,-20,20,8,3,'#1c1c28');poly(c,[[-21,-22],[0,-30],[21,-22],[0,-15]],'#262636');const s=Math.sin(t*4)*2;strokes(c,'#ffd23f',2,()=>{c.moveTo(0,-22);c.lineTo(15,-20);c.lineTo(17+s,-9)});box(c,15+s,-11,4,6,1,'#ffd23f')});
item('hat','headset','Headphones',28,c=>{strokes(c,OUT,7,()=>c.arc(0,-4,18,3.4,6.02));strokes(c,'#3a86ff',4,()=>c.arc(0,-4,18,3.4,6.02));for(const x of [-17,17])box(c,x-4.500,-9,9,15,4,'#1f4fbf')});
item('hat','sombrero','Sombrero',30,c=>{oval(c,0,-14,28,6,'#e9b44c');pen(c,'#f2c96b');c.beginPath();c.moveTo(-11,-15);c.quadraticCurveTo(-5,-40,0,-35);c.quadraticCurveTo(5,-40,11,-15);c.closePath();c.fill();c.stroke();strokes(c,'#d62828',3,()=>{c.moveTo(-9,-20);c.quadraticCurveTo(0,-17,9,-20)});for(let i=-2;i<=2;i++)dot(c,i*10,-11+Math.abs(i)*-1,1.8,i%2?'#2a9d8f':'#d62828')});
item('hat','tophat','Top Hat',35,c=>{oval(c,0,-15,19,4.500,'#1c1c24');box(c,-11,-37,22,22,3,'#25252f');box(c,-11,-22,22,5,0,'#c1121f')});
item('hat','pirate','Pirate Hat',38,c=>{pen(c,'#1f1a17');c.beginPath();c.moveTo(-23,-14);c.quadraticCurveTo(-20,-24,-11,-25);c.quadraticCurveTo(0,-39,11,-25);c.quadraticCurveTo(20,-24,23,-14);c.quadraticCurveTo(0,-20,-23,-14);c.fill();c.stroke();dot(c,0,-26,4,'#f4f1e8');strokes(c,'#f4f1e8',2,()=>{c.moveTo(-6,-22);c.lineTo(6,-18);c.moveTo(6,-22);c.lineTo(-6,-18)});dot(c,-1.500,-26.500,1,'#111');dot(c,1.500,-26.500,1,'#111')});
item('hat','propeller','Propeller Cap',40,(c,t)=>{const cols=['#e5383b','#ffd23f','#3a86ff','#8ac926'];for(let i=0;i<4;i++){pen(c,cols[i]);c.beginPath();c.moveTo(0,-13);c.arc(0,-13,13,Math.PI+i*Math.PI/4,Math.PI+(i+1)*Math.PI/4);c.closePath();c.fill();c.stroke()}box(c,-1.500,-32,3,7,1,'#888');const w=Math.abs(Math.cos(t*14))*13+2;oval(c,-w/2,-32,w/2+1,2.600,'#e5383b');oval(c,w/2,-32,w/2+1,2.600,'#3a86ff')});
item('hat','viking','Viking Helmet',45,c=>{for(const s of [-1,1]){pen(c,'#f3e9d2');c.beginPath();c.moveTo(s*11,-20);c.quadraticCurveTo(s*27,-19,s*24,-36);c.quadraticCurveTo(s*20,-26,s*8,-26);c.closePath();c.fill();c.stroke()}pen(c,'#9aa5b1');c.beginPath();c.arc(0,-12,14,Math.PI,0);c.closePath();c.fill();c.stroke();box(c,-15,-15,30,5,2,'#c9962e');for(const x of [-9,0,9])dot(c,x,-12.500,1.3,'#fff2c0')});
item('hat','halo','Halo',60,(c,t)=>{const y=-30+Math.sin(t*3)*2;strokes(c,'rgba(255,240,140,.4)',9,()=>c.ellipse(0,y,13,4.500,0,0,7));strokes(c,'#a87b00',5,()=>c.ellipse(0,y,13,4.500,0,0,7));strokes(c,'#ffe45c',3,()=>c.ellipse(0,y,13,4.500,0,0,7))});
item('hat','crown','Royal Crown',120,(c,t)=>{poly(c,[[-13,-13],[-15,-31],[-7,-22],[0,-34],[7,-22],[15,-31],[13,-13]],'#ffc300');box(c,-13.500,-17,27,5,2,'#e09f00');dot(c,0,-22,2.800,'#e5383b',true);dot(c,-8,-18,1.800,'#4cc9f0');dot(c,8,-18,1.800,'#4cc9f0');for(const x of [-15,0,15])dot(c,x,x?-32:-35,2,'#fff3a0',true);if((t%1.6)<.35)star(c,9,-30,4,'#fff',false,4,.25)});

// face
item('face','mustache','Mustache',8,c=>{pen(c,'#3b2314');c.beginPath();c.moveTo(4,5);c.quadraticCurveTo(10,1,13,7);c.quadraticCurveTo(15,9,18,5);c.quadraticCurveTo(16,13,9,10);c.quadraticCurveTo(6,9,4,8);c.quadraticCurveTo(2,9,-1,10);c.quadraticCurveTo(-8,13,-10,5);c.quadraticCurveTo(-7,9,-5,7);c.quadraticCurveTo(-2,1,4,5);c.fill();c.stroke()});
item('face','clown','Clown Nose',10,c=>{dot(c,4,2,4.800,'#e5383b',true);dot(c,2.500,.5,1.400,'#fff')});
item('face','nerd','Nerd Glasses',14,c=>{strokes(c,'#161616',2.200,()=>{c.roundRect(-8.500,-9.500,11,10,3);c.roundRect(4,-9.500,11,10,3);c.moveTo(2.500,-6);c.lineTo(4,-6);c.moveTo(-8.500,-6);c.lineTo(-15,-5)});box(c,1.500,-7.500,3.500,3,0,'#fff',false)});
item('face','shades','Cool Shades',20,c=>{strokes(c,'#111',2,()=>{c.moveTo(-15,-7);c.lineTo(15,-7)});for(const x of [-8,4]){pen(c,'#15151c');c.beginPath();c.roundRect(x,-8.500,11,8.500,[1,1,6,6]);c.fill();c.stroke();strokes(c,'#8fd3ff',1.3,()=>{c.moveTo(x+2,-5);c.lineTo(x+5,-7)})}});
item('face','eyepatch','Eye Patch',20,c=>{strokes(c,'#161616',1.800,()=>{c.moveTo(-15,-12);c.lineTo(15,0)});oval(c,7.500,-4,5.800,5.500,'#161616')});
item('face','3d','3D Glasses',22,c=>{box(c,-10,-10,28,10.500,2,'#f1f1f1');box(c,-7,-8,10,6.500,1,'rgba(235,40,60,.82)',false);box(c,5,-8,10,6.500,1,'rgba(40,130,255,.82)',false)});
item('face','bandit','Bandit Mask',24,c=>{pen(c,'#222230');c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(2,-14,16,-8);c.quadraticCurveTo(15,2,7.500,0);c.quadraticCurveTo(2.500,-5,-2.500,0);c.quadraticCurveTo(-13,2,-15,-9);c.fill();c.stroke();for(const x of [-2.500,7.500]){oval(c,x,-4,3.600,3.300,'#fff',0,false);dot(c,x+1,-4,1.800,'#2a160c')}});
item('face','hearts','Heart Glasses',28,c=>{strokes(c,'#c2185b',2,()=>{c.moveTo(-15,-6);c.lineTo(15,-6)});for(const x of [-3.500,9]){heart(c,x,-4,5.800,'#ff4d8d');dot(c,x-2.500,-6,1.200,'#fff')}});
item('face','stars','Star Shades',32,c=>{strokes(c,'#b57f00',2,()=>{c.moveTo(-15,-6);c.lineTo(15,-6)});for(const x of [-3.500,9]){star(c,x,-4,7.500,'#ffd23f',true,5,.52);dot(c,x,-4,2.600,'#3a2a00')}});
item('face','monocle','Monocle',35,c=>{strokes(c,'#c9962e',2,()=>c.arc(7.500,-4,6.500,0,7));strokes(c,'#c9962e',1,()=>{c.moveTo(13,-1);c.quadraticCurveTo(18,9,9,17)});strokes(c,'#fff',1.300,()=>c.arc(7.500,-4,4,3.500,4.600))});
item('face','visor','Laser Visor',55,(c,t)=>{box(c,-13,-9.500,30,9,4,'#20242e');box(c,-10,-7.500,25,5,2,'#ff1e56',false);box(c,-10+((Math.sin(t*5)+1)/2)*19,-7.500,6,5,2,'#ffd0dc',false)});

// shirts: painted inside the torso, with matching sleeves
const fill=(c,col)=>{c.fillStyle=col;c.fillRect(-14,0,28,21)};
item('shirt','red','Red Tee',10,c=>{fill(c,'#e5383b');strokes(c,'#9d1c20',2,()=>c.arc(4,0,6,.2,2.900))},{sleeve:'#e5383b'});
item('shirt','stripes','Sailor Stripes',14,c=>{fill(c,'#f4f6fb');c.fillStyle='#2754a3';for(let y=3;y<21;y+=5)c.fillRect(-14,y,28,2.500)},{sleeve:'#2754a3'});
item('shirt','jersey','Sports Jersey',18,c=>{fill(c,'#3a56d4');c.fillStyle='#ffd23f';c.fillRect(-14,0,6,21);c.font='700 11px Fredoka,system-ui';c.textAlign='center';c.fillStyle='#fff';c.fillText('7',4,15)},{sleeve:'#ffd23f'});
item('shirt','hoodie','Hoodie',22,c=>{fill(c,'#6c757d');box(c,-4,11,16,7,3,'#575f66');strokes(c,'#fff',1.200,()=>{c.moveTo(2,1);c.lineTo(1,9);c.moveTo(7,1);c.lineTo(8,9)})},{sleeve:'#6c757d',long:true});
item('shirt','banana','Banana Tee',22,c=>{fill(c,'#7b4fc9');pen(c,'#ffd23f',1);c.beginPath();c.moveTo(-1,6);c.quadraticCurveTo(2,17,12,10);c.quadraticCurveTo(4,12,1,5);c.closePath();c.fill();c.stroke()},{sleeve:'#7b4fc9'});
item('shirt','camo','Camo Shirt',24,c=>{fill(c,'#6b7f3a');for(const [x,y,col] of [[-6,4,'#3f4d22'],[6,6,'#a39a62'],[0,13,'#3f4d22'],[10,15,'#4b3a20'],[-9,16,'#a39a62'],[8,1,'#4b3a20']])oval(c,x,y,5,3,col,x,false)},{sleeve:'#6b7f3a',long:true});
item('shirt','hawaii','Hawaiian Shirt',28,c=>{fill(c,'#ff7b54');for(const [x,y] of [[-6,5],[9,6],[-2,14],[8,17],[-10,16]]){for(let i=0;i<5;i++)dot(c,x+Math.cos(i*1.257)*2.400,y+Math.sin(i*1.257)*2.400,1.900,'#fff4e0');dot(c,x,y,1.500,'#ffd23f')}poly(c,[[1,0],[4,8],[7,0]],'#ffd7a3',false)},{sleeve:'#ff7b54'});
item('shirt','overalls','Overalls',28,c=>{fill(c,'#e63946');box(c,-14,12,28,10,0,'#2b6cb0',false);box(c,-3,5,13,9,2,'#2b6cb0');strokes(c,'#2b6cb0',2.800,()=>{c.moveTo(-3,6);c.lineTo(-6,0);c.moveTo(10,6);c.lineTo(12,0)});dot(c,-1,7,1.300,'#ffd23f');dot(c,8,7,1.300,'#ffd23f')},{sleeve:'#e63946'});
item('shirt','leather','Leather Jacket',40,c=>{fill(c,'#26211f');poly(c,[[-1,0],[4,13],[9,0]],'#e8e8e8',false);strokes(c,'#8d8580',1.300,()=>{c.moveTo(4,13);c.lineTo(5,21);c.moveTo(-1,0);c.lineTo(-4,7);c.lineTo(2,8);c.moveTo(9,0);c.lineTo(12,7);c.lineTo(6,8)})},{sleeve:'#26211f',long:true});
item('shirt','tux','Tuxedo',45,c=>{fill(c,'#17171f');poly(c,[[-2,0],[4,17],[10,0]],'#fff',false);poly(c,[[1,1],[4,3],[1,5.500]],'#c1121f',false);poly(c,[[7,1],[4,3],[7,5.500]],'#c1121f',false);dot(c,4,9,1,'#222');dot(c,4,13,1,'#222')},{sleeve:'#17171f',long:true});
item('shirt','hero','Super Suit',50,c=>{fill(c,'#6a2fc4');dot(c,4,8,6.2,'#ffffff');poly(c,[[5.5,2.5],[0,9],[3.6,9],[2,14],[8.5,6.8],[4.6,6.8]],'#ff8c1a',false);box(c,-14,16,28,3.500,0,'#2ee6c8',false)},{sleeve:'#6a2fc4',long:true});
item('shirt','rainbow','Rainbow Tee',55,c=>{['#ff4d4d','#ff9f1c','#ffe45c','#5ad66f','#4cc9f0','#9d6bff'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(-14,i*3.500,28,3.600)})},{sleeve:'#4cc9f0'});
item('shirt','space','Space Suit',70,(c,t)=>{fill(c,'#e9eef5');box(c,-1,5,11,8,2,'#9aa8bd');['#e5383b','#5ad66f','#4cc9f0'].forEach((col,i)=>dot(c,1.500+i*3,9,1.300,(Math.floor(t*3)+i)%3?col:'#fff'));box(c,-14,15,28,3,0,'#ff7b00',false)},{sleeve:'#e9eef5',long:true});
item('shirt','gold','Golden Armor',100,(c,t)=>{fill(c,'#f2b705');strokes(c,'#8a5a00',1.400,()=>{c.moveTo(4,1);c.lineTo(4,18);c.moveTo(-8,8);c.quadraticCurveTo(4,13,14,8)});dot(c,4,6,2.500,'#e5383b',true);const x=((t*.6)%2)*30-20;strokes(c,'rgba(255,255,230,.75)',3,()=>{c.moveTo(x,0);c.lineTo(x-8,21)})},{sleeve:'#f2b705'});


// back: drawn behind the monkey
item('back','butterfly','Butterfly Wings',1500,(c,t)=>{const f=1-Math.abs(Math.sin(t*8))*.3;c.save();c.translate(-6,4);c.scale(f,1);oval(c,-17,-13,16,12,'#ff8fbb',-.5);oval(c,-15,10,12,9,'#c77dff',.5);dot(c,-20,-15,4,'#ffe45c');dot(c,-17,11,3,'#4cc9f0');c.restore()},{lv:10});
function wing(c,t,col,bat){const f=Math.sin(t*9)*.28;c.save();c.translate(-6,2);c.rotate(f);pen(c,col);c.beginPath();c.moveTo(0,0);
 if(bat){c.quadraticCurveTo(-14,-30,-39,-22);c.quadraticCurveTo(-29,-15,-34,-4);c.quadraticCurveTo(-24,-9,-23,4);c.quadraticCurveTo(-14,-2,-9,10)}
 else{ // feathers, the long ones first
  for(const [n,far,wide,from,to] of [[6,40,5.2,-2.55,-3.75],[4,24,5,-2.4,-3.5]])for(let i=n-1;i>=0;i--){const a=from+(to-from)*i/(n-1),l=far*(1-i*.075);c.save();c.rotate(a);c.beginPath();c.ellipse(l*.5,0,l*.5,wide,0,0,7);c.fill();c.stroke();c.restore()}
  c.restore();return}
 c.closePath();c.fill();c.stroke();c.restore()}
item('back','batwings','Bat Wings',3200,(c,t)=>wing(c,t,'#4b2e83',true),{lv:25});
item('back','angel','Angel Wings',4000,(c,t)=>wing(c,t,'#fbfdff',false),{lv:30});

// trails: little shapes left behind while you move
function trailItem(id,name,price,icon,cols,shape,extra){item('trail',id,name,price,null,Object.assign({icon,cols,shape},extra))}
trailItem('leaves','Leaf Trail',15,'',['#8fd14f','#4c9a35','#c4e85a'],'leaf');
trailItem('bubbles','Bubble Trail',22,'',['#d8f6ff','#9be7ff'],'bubble');
trailItem('hearts','Heart Trail',28,'',['#ff4d8d','#ff8fbb','#ff2e63'],'heart');
trailItem('snow','Snow Trail',28,'',['#ffffff','#cdefff'],'snow');
trailItem('notes','Music Trail',32,'',['#ffd23f','#4cc9f0','#c77dff'],'note');
trailItem('confetti','Confetti Trail',35,'',['#ffd23f','#ff5d8f','#4cc9f0','#8ee000'],'confetti');
trailItem('stars','Star Trail',40,'',['#ffe45c','#fff3a0','#ffb703'],'star');
trailItem('sparkle','Sparkle Trail',50,'',['#ffffff','#ffe9ff','#c9f6ff'],'sparkle');
trailItem('fire','Fire Trail',65,'',['#ff5400','#ffbe0b','#ff2200'],'fire');
trailItem('rainbow','Rainbow Trail',100,'',['#ff4d4d','#ff9f1c','#ffe45c','#5ad66f','#4cc9f0','#9d6bff'],'rainbow');

// ---- more hats ----
const arcCap=(c,y,r,col)=>{pen(c,col);c.beginPath();c.arc(0,y,r,Math.PI,0);c.closePath();c.fill();c.stroke()};
const lump=(c,col,fn,line=true)=>{pen(c,col);c.beginPath();fn();c.closePath();c.fill();if(line)c.stroke()};
const bloom=(c,x,y,r,petal,mid,n=5,turn=0)=>{for(let i=0;i<n;i++)dot(c,x+Math.cos(turn+i*6.283/n)*r,y+Math.sin(turn+i*6.283/n)*r,r*.8,petal);dot(c,x,y,r*.7,mid)};
item('hat','paperboat','Paper Hat',6,c=>{poly(c,[[-19,-14],[0,-34],[19,-14]],'#f4f1e6');poly(c,[[-21,-17],[21,-17],[15,-11],[-15,-11]],'#e2ddcc');strokes(c,'#9aa0a8',1,()=>{for(const y of [-27,-23]){c.moveTo(-5,y);c.lineTo(5,y)}c.moveTo(-8,-19);c.lineTo(8,-19)})});
item('hat','sprout','Little Sprout',9,(c,t)=>{const s=Math.sin(t*4)*1.6;strokes(c,'#3f7d2a',2.6,()=>{c.moveTo(0,-16);c.quadraticCurveTo(-1,-24,s,-28)});oval(c,s-7,-30,7.5,4,'#7ed348',.35);oval(c,s+7,-31,7.5,4,'#9be35a',-.35)});
item('hat','bucket','Bucket Hat',14,c=>{lump(c,'#c9b37e',()=>{c.moveTo(-11,-28);c.lineTo(11,-28);c.lineTo(14,-16);c.lineTo(-14,-16)});lump(c,'#b39c66',()=>{c.moveTo(-14,-18);c.lineTo(14,-18);c.lineTo(21,-10);c.quadraticCurveTo(0,-15,-21,-10)});box(c,-13,-21,26,4,1,'#4d6b3a',false)});
item('hat','sailor','Sailor Cap',16,c=>{lump(c,'#fdfdff',()=>{c.moveTo(-12,-16);c.quadraticCurveTo(-18,-31,0,-31);c.quadraticCurveTo(18,-31,12,-16)});box(c,-13,-20,26,7,3,'#fdfdff');box(c,-13,-17.5,26,2.4,0,'#2754a3',false);dot(c,5,-25,2.4,'#ffd23f',true)});
item('hat','headwrap','Bandana',17,(c,t)=>{const s=Math.sin(t*7)*2;poly(c,[[-13,-14],[-27,-17+s],[-22,-11],[-28,-7+s],[-13,-10]],'#c1121f');lump(c,'#e5383b',()=>{c.moveTo(-15,-10);c.quadraticCurveTo(-14,-27,2,-26);c.quadraticCurveTo(15,-25,15,-11);c.quadraticCurveTo(0,-18,-15,-10)});for(const [x,y] of [[-7,-18],[1,-22],[8,-17]])dot(c,x,y,1.5,'#fff')});
item('hat','beret','Artist Beret',21,c=>{oval(c,-3,-17,18,8.5,'#7b2cbf',-.18);box(c,-12,-15,24,4,2,'#4c1a78');strokes(c,OUT,3,()=>{c.moveTo(-4,-25);c.lineTo(-5,-30)})});
item('hat','hardhat','Hard Hat',26,c=>{arcCap(c,-13,15,'#ffc300');box(c,-18,-15,36,5,2.5,'#e09f00');box(c,-3,-29,6,15,2,'#ffd83d');dot(c,9,-19,3,'#fff6c2',true)});
item('hat','fez','Tassel Hat',27,(c,t)=>{const s=Math.sin(t*5)*3;lump(c,'#b3202a',()=>{c.moveTo(-9,-31);c.lineTo(9,-31);c.lineTo(12,-14);c.lineTo(-12,-14)});strokes(c,'#1c1c24',1.8,()=>{c.moveTo(0,-31);c.quadraticCurveTo(-13,-33,-15+s,-20)});box(c,-17.5+s,-21,5,7,2,'#1c1c24')});
item('hat','bunny','Bunny Ears',30,(c,t)=>{const s=Math.sin(t*5)*.07;for(const [x,a] of [[-8,-.26+s],[8,.3+s*2]]){c.save();c.translate(x,-15);c.rotate(a);oval(c,0,-13,5.5,15,'#f7f3f4');oval(c,0,-13,2.4,10,'#ffadc2',0,false);c.restore()}strokes(c,'#f7f3f4',3,()=>c.arc(0,-3,15,3.75,5.67))});
item('hat','bananahat','Banana Topper',32,c=>{c.save();c.translate(0,-24);lump(c,'#ffd827',()=>{c.moveTo(-13,-4);c.quadraticCurveTo(-3,14,15,3);c.quadraticCurveTo(0,4,-7,-8)});box(c,-15,-9,6,5,1,'#6b4a12');strokes(c,'#fff6a8',2,()=>{c.moveTo(-8,0);c.quadraticCurveTo(-1,7,8,4)});c.restore()});
item('hat','cupcake','Cupcake Hat',34,c=>{lump(c,'#d98e4a',()=>{c.moveTo(-9,-13);c.lineTo(-11,-23);c.lineTo(11,-23);c.lineTo(9,-13)});strokes(c,'#9a5a24',1.2,()=>{for(const x of [-5,0,5]){c.moveTo(x,-22);c.lineTo(x*.9,-14)}});for(const [x,y,r] of [[-7,-25,6],[7,-25,6],[0,-29,7.5]])dot(c,x,y,r,'#ff9ecb',true);for(const [x,y,col] of [[-7,-26,'#4cc9f0'],[5,-27,'#ffe45c'],[-1,-31,'#fff']])box(c,x,y,3.6,1.6,.8,col,false);dot(c,1,-37,3.4,'#e0314b',true)});
item('hat','deerstalker','Detective Cap',36,c=>{arcCap(c,-14,14,'#8a6a45');lump(c,'#75583a',()=>{c.moveTo(7,-16);c.quadraticCurveTo(22,-18,24,-10);c.lineTo(8,-12)});lump(c,'#75583a',()=>{c.moveTo(-7,-16);c.quadraticCurveTo(-22,-18,-24,-10);c.lineTo(-8,-12)});strokes(c,'rgba(40,24,10,.55)',1.2,()=>{for(const x of [-6,3]){c.moveTo(x,-26);c.lineTo(x+2,-15)}c.moveTo(-13,-21);c.lineTo(13,-21)});dot(c,0,-29,2.8,'#5a4128',true)});
item('hat','antennae','Alien Bobbers',38,(c,t)=>{strokes(c,'#3a3a46',3,()=>c.arc(0,-3,15.5,3.6,5.82));for(const s of [-1,1]){const w=Math.sin(t*7+s)*4;strokes(c,'#3a3a46',1.8,()=>{c.moveTo(s*7,-17);c.quadraticCurveTo(s*14,-26,s*11+w,-33)});dot(c,s*11+w,-35,5,s<0?'#8cff5a':'#ff6fd8',true);dot(c,s*11+w-1.5,-37,1.4,'#fff')}});
item('hat','mohawk','Punk Mohawk',42,(c,t)=>{const cols=['#ff2e88','#ff5ab0','#c42eff','#5a6bff','#2ec5ff'];for(let i=0;i<5;i++){const a=3.95+i*.38,w=Math.sin(t*9+i)*1,x=Math.cos(a)*15,y=-2+Math.sin(a)*15;poly(c,[[x-5,y+2],[Math.cos(a)*29+w,-2+Math.sin(a)*29],[x+5,y+2]],cols[i])}});
item('hat','laurel','Leaf Laurel',44,c=>{for(const s of [-1,1])for(let i=0;i<5;i++){const a=-1.5708+s*(.25+i*.25);oval(c,Math.cos(a)*16.5,-3+Math.sin(a)*16.5,5,2.4,i%2?'#d8a820':'#f5cf45',a+1.5708+s*.7)}dot(c,0,-20,2.6,'#e5383b',true)});
item('hat','jester','Jester Hat',48,(c,t)=>{const s=Math.sin(t*6)*2.5;const tail=(dx,col,tipx,tipy)=>{lump(c,col,()=>{c.moveTo(dx-7,-14);c.quadraticCurveTo(tipx*.6,tipy-10,tipx,tipy);c.quadraticCurveTo(tipx*.4,tipy,dx+7,-14)});dot(c,tipx,tipy+1,3.2,'#ffd23f',true)};tail(-6,'#7b2cbf',-26,-19+s);tail(6,'#2a9d8f',26,-19-s);tail(0,'#e5383b',s,-37);box(c,-15,-17,30,5,2,'#ffd23f')});
item('hat','wizard','Wizard Hat',55,(c,t)=>{lump(c,'#3d3a9e',()=>{c.moveTo(-14,-14);c.quadraticCurveTo(-5,-28,-3,-37);c.quadraticCurveTo(2,-44,13,-39);c.quadraticCurveTo(5,-37,6,-31);c.lineTo(14,-14)});oval(c,0,-14,21,5,'#322f86');star(c,-3,-23,3.8,'#ffe45c',false);star(c,5,-30,2.4,'#fff',false);if((t%1.4)<.4)star(c,14,-39,4.5,'#fff7c2',false,4,.22);else star(c,12,-39,2,'#fff7c2',false,4,.25)});
item('hat','plumehelm','Knight Helm',65,(c,t)=>{const s=Math.sin(t*6)*2;lump(c,'#e5383b',()=>{c.moveTo(0,-26);c.quadraticCurveTo(-4,-44,-24,-31+s);c.quadraticCurveTo(-12,-33,-10,-23)});arcCap(c,-12,15,'#b9c3d0');box(c,-16,-15,32,5,2,'#8b97a8');box(c,-2,-27,4,13,1,'#8b97a8');for(const x of [-11,11])dot(c,x,-12.5,1.3,'#f4f8ff');strokes(c,'#fff',1.5,()=>c.arc(0,-12,11,3.7,4.4))});
item('hat','icecrown','Ice Crown',140,(c,t)=>{poly(c,[[-14,-13],[-16,-27],[-9,-20],[-6,-33],[-1,-21],[2,-38],[6,-21],[10,-32],[11,-20],[16,-26],[14,-13]],'#bff0ff');box(c,-14.5,-16,29,4.5,2,'#6fc4ee');strokes(c,'rgba(255,255,255,.9)',1.4,()=>{c.moveTo(-6,-29);c.lineTo(-5,-20);c.moveTo(2,-33);c.lineTo(3,-22)});dot(c,0,-14,2.4,'#fff',true);if((t%1.3)<.35)star(c,-12,-29,4,'#fff',false,4,.22)});
item('hat','fishbowl','Bubble Helmet',150,(c,t)=>{pen(c,'rgba(190,232,255,.16)');c.beginPath();c.arc(1,-3,24,0,7);c.fill();strokes(c,'#a8d4ee',2,()=>c.arc(1,-3,24,0,7));strokes(c,'rgba(255,255,255,.85)',3,()=>c.arc(1,-3,19,3.5,4.35));dot(c,15,-14,1.8,'#fff');box(c,-14,18,30,5,2.5,'#c9d3e0');dot(c,16,20.5,2,Math.sin(t*5)>0?'#ff4d4d':'#7a2a2a')});

// ---- more for the face ----
item('face','freckpaint','Face Paint',9,c=>{for(const [x,col] of [[-9,'#4cc9f0'],[14,'#ff5d8f']]){strokes(c,col,2.4,()=>{c.moveTo(x-2,1);c.lineTo(x+3,0);c.moveTo(x-2,4.5);c.lineTo(x+3,3.5)})}});
item('face','bandage','Bandage',11,c=>{c.save();c.translate(-8,1);c.rotate(-.55);box(c,-6.5,-3,13,6,3,'#f0c490');box(c,-2.5,-3,5,6,0,'#d9a468',false);for(const x of [-4.5,4.5])dot(c,x,0,.7,'#9a6a3a');c.restore()});
item('face','whiskers','Whiskers',13,c=>{for(const s of [-1,1])strokes(c,'#2a1a10',1.2,()=>{for(const dy of [-3,0,3]){c.moveTo(4+s*7,6+dy*.5);c.lineTo(4+s*19,5+dy*1.7)}});poly(c,[[1,2],[7,2],[4,5]],'#ff7aa0')});
item('face','gum','Bubble Gum',16,(c,t)=>{const q=(t*.55)%1,r=q<.86?2+q*8:Math.max(.1,(1-q)*20);if(q<.86){dot(c,8,9,r,'#ff8fc4',true);dot(c,8-r*.35,9-r*.4,r*.22,'#fff')}else strokes(c,'#ff8fc4',1.6,()=>{for(let i=0;i<6;i++){c.moveTo(8+Math.cos(i*1.05)*9,9+Math.sin(i*1.05)*9);c.lineTo(8+Math.cos(i*1.05)*13,9+Math.sin(i*1.05)*13)}})});
item('face','lollipop','Lollipop',17,c=>{strokes(c,'#f4f4f4',2,()=>{c.moveTo(6,8);c.lineTo(17,12)});dot(c,19.5,13,5.2,'#ff4d6d',true);strokes(c,'#fff',1.4,()=>{for(let a=0;a<10;a+=.4)c.lineTo(19.5+Math.cos(a)*a*.4,13+Math.sin(a)*a*.4)})});
item('face','aviators','Aviators',26,c=>{strokes(c,'#c9a02e',1.6,()=>{c.moveTo(-15,-8);c.lineTo(14,-8);c.moveTo(0,-5);c.quadraticCurveTo(2.5,-7,5,-5)});for(const x of [-8.5,4])lump(c,'#3f5a4a',()=>{c.moveTo(x,-8);c.lineTo(x+11,-8);c.quadraticCurveTo(x+12,3,x+5,2);c.quadraticCurveTo(x-1,0,x,-8)});for(const x of [-6,6.5])strokes(c,'rgba(255,255,255,.8)',1.3,()=>{c.moveTo(x,-5);c.lineTo(x+3.5,-6.5)})});
item('face','beard','Big Beard',30,c=>{lump(c,'#e9e4da',()=>{c.moveTo(-12,3);c.quadraticCurveTo(-13,17,-3,19);c.quadraticCurveTo(1,27,6,20);c.quadraticCurveTo(17,19,17,3);c.quadraticCurveTo(11,11,4,6);c.quadraticCurveTo(-3,11,-12,3)});strokes(c,'#b8b2a4',1.2,()=>{for(const x of [-6,2,10]){c.moveTo(x,12);c.quadraticCurveTo(x+2,15,x,18)}})});
item('face','snorkel','Snorkel',33,c=>{strokes(c,OUT,5.5,()=>{c.moveTo(7,8);c.quadraticCurveTo(21,13,21,-4);c.lineTo(21,-22)});strokes(c,'#ff9f1c',3,()=>{c.moveTo(7,8);c.quadraticCurveTo(21,13,21,-4);c.lineTo(21,-22)});box(c,18,-27,6,6,2,'#e5383b');box(c,-10,-11,28,13,6,'rgba(150,225,255,.38)');strokes(c,'#ffd23f',2.4,()=>c.roundRect(-10,-11,28,13,6));strokes(c,'#fff',1.4,()=>{c.moveTo(-6,-5);c.lineTo(-1,-8)})});
item('face','skigoggles','Snow Goggles',40,c=>{strokes(c,'#1c1c24',3.5,()=>{c.moveTo(-16,-5);c.lineTo(17,-5)});const q=c.createLinearGradient(-10,-11,17,3);q.addColorStop(0,'#ffe45c');q.addColorStop(.5,'#ff5d8f');q.addColorStop(1,'#6a4cff');box(c,-11,-11,29,13,6,'#fff');pen(c,q);c.beginPath();c.roundRect(-8.5,-9,24,9,4.5);c.fill();strokes(c,'rgba(255,255,255,.85)',1.6,()=>{c.moveTo(-4,-3);c.lineTo(1,-7.5)})});
item('face','fangs','Silly Fangs',24,c=>{for(const x of [-.5,6])poly(c,[[x,7],[x+3.4,7],[x+1.7,13.5]],'#fff')});
item('face','shutter','Party Shades',45,(c,t)=>{const col=['#ff2e88','#4cc9f0','#8ee000','#ffd23f'][(t*2|0)%4];for(const x of [-8.5,4]){strokes(c,OUT,4,()=>c.roundRect(x,-9.5,11.5,10,2.5));strokes(c,col,2.2,()=>{c.roundRect(x,-9.5,11.5,10,2.5);for(const y of [-6.5,-3.8,-1.2]){c.moveTo(x,y);c.lineTo(x+11.5,y)}})}strokes(c,col,2.2,()=>{c.moveTo(-15,-7);c.lineTo(-8.5,-7);c.moveTo(3,-7);c.lineTo(4,-7)})});
item('face','scouter','Gadget Lens',75,(c,t)=>{box(c,-17,-8,6,9,2,'#3a4050');strokes(c,'#3a4050',2.2,()=>{c.moveTo(-12,-3);c.quadraticCurveTo(-2,10,2,6)});box(c,2,-10.5,13,12,3,'rgba(80,255,170,.42)');strokes(c,'#2a6a50',1.8,()=>c.roundRect(2,-10.5,13,12,3));strokes(c,'#eafff4',1,()=>{const y=-8+((t*1.3)%1)*7;c.moveTo(4,y);c.lineTo(13,y)});dot(c,-14,-5,1.4,Math.sin(t*6)>0?'#5dffb0':'#1f6a48')});

// ---- more shirts ----
const bands=(c,cols,h,slant=0)=>{for(let i=-3;i*h<27;i++){pen(c,cols[((i%cols.length)+cols.length)%cols.length]);c.beginPath();const y=i*h;c.moveTo(-14,y);c.lineTo(14,y+slant);c.lineTo(14,y+h+slant+.3);c.lineTo(-14,y+h+.3);c.fill()}};
item('shirt','dots','Polka Dots',16,c=>{fill(c,'#ff6fa5');for(let j=0;j<4;j++)for(let i=0;i<5;i++)dot(c,-11+i*7+(j%2)*3.5,3+j*5.5,1.8,'#fff')},{sleeve:'#ff6fa5'});
item('shirt','heartee','Heart Tee',17,c=>{fill(c,'#fdf3f5');heart(c,4,9,5.5,'#ff3d6e')},{sleeve:'#ff8fab'});
item('shirt','bee','Bumble Stripes',20,c=>bands(c,['#ffd23f','#23201c'],4.5),{sleeve:'#ffd23f',long:true});
item('shirt','plaid','Plaid Flannel',24,c=>{fill(c,'#b3262e');c.fillStyle='rgba(20,10,20,.4)';for(let x=-12;x<14;x+=8)c.fillRect(x,0,3.4,21);for(let y=3;y<21;y+=7)c.fillRect(-14,y,28,3.4);c.fillStyle='rgba(255,220,150,.7)';for(let x=-9;x<14;x+=8)c.fillRect(x,0,.9,21);for(let y=8;y<21;y+=7)c.fillRect(-14,y,28,.9);dot(c,4,5,1,'#fff');dot(c,4,11,1,'#fff');dot(c,4,17,1,'#fff')},{sleeve:'#b3262e',long:true});
item('shirt','lifeguard','Lifeguard Tank',26,c=>{fill(c,'#e5383b');strokes(c,'#fff',3.6,()=>c.arc(4,10,5.5,0,7));strokes(c,'#ffd23f',3.6,()=>{for(let i=0;i<4;i++){c.moveTo(4+Math.cos(i*1.571+.5)*5.5,10+Math.sin(i*1.571+.5)*5.5);c.arc(4,10,5.5,i*1.571+.5,i*1.571+1.05)}})},{sleeve:'#e5383b'});
item('shirt','tiger','Tiger Stripes',30,c=>{fill(c,'#ff9a1f');for(const [x,y,s] of [[-14,3,1],[-14,10,1],[-14,17,1],[14,4,-1],[14,11,-1],[14,18,-1]])poly(c,[[x,y-2.2],[x+s*13,y+1],[x,y+2.6]],'#23180f',false)},{sleeve:'#ff9a1f',long:true});
item('shirt','tiedye','Tie-Dye',32,c=>{['#ff4d6d','#ffa31a','#ffe45c','#5ad66f','#33b8e8','#9d6bff'].reverse().forEach((col,i)=>dot(c,4,10,19-i*3.1,col))},{sleeve:'#9d6bff'});
item('shirt','pj','Moon Pajamas',34,c=>{fill(c,'#2b3f7a');for(const [x,y] of [[-6,5],[8,14],[-3,16]]){dot(c,x,y,3.2,'#ffe98a');dot(c,x+1.6,y-1.2,2.7,'#2b3f7a')}for(const [x,y] of [[6,4],[0,10],[11,8],[-9,12]])star(c,x,y,1.7,'#fff',false)},{sleeve:'#2b3f7a',long:true});
item('shirt','denim','Denim Jacket',38,c=>{fill(c,'#4a76b8');poly(c,[[-1,0],[4,21],[9,0]],'#f1efe8',false);strokes(c,'#ffc66b',.9,()=>{c.moveTo(-1,0);c.lineTo(3,21);c.moveTo(9,0);c.lineTo(5,21)});box(c,-9,7,7,6,1,'#3a609c');box(c,10,7,6,6,1,'#3a609c');dot(c,1.5,10,1,'#e8c15a');dot(c,2.5,16,1,'#e8c15a')},{sleeve:'#4a76b8',long:true});
item('shirt','skeleton','Bone Tee',40,c=>{fill(c,'#15151c');strokes(c,'#f4f1e8',2.2,()=>{c.moveTo(4,2);c.lineTo(4,18);for(const [y,w] of [[5,7],[10,6],[15,4.5]]){c.moveTo(4-w,y+1.5);c.quadraticCurveTo(4,y-2,4+w,y+1.5)}})},{sleeve:'#15151c',long:true});
item('shirt','labcoat','Lab Coat',42,c=>{fill(c,'#f5f7fa');poly(c,[[-1,0],[4,13],[9,0]],'#7ac8c0',false);strokes(c,'#aab4c2',1.3,()=>{c.moveTo(4,13);c.lineTo(4,21);c.moveTo(-1,0);c.lineTo(-3,9);c.moveTo(9,0);c.lineTo(11,9)});box(c,8,11,6,6,1,'#e3e8ee');box(c,9,8,1.6,5,0,'#3a86ff',false);box(c,11.5,8.5,1.6,5,0,'#e5383b',false)},{sleeve:'#f5f7fa',long:true});
item('shirt','sunset','Sunset Tee',46,c=>{const q=c.createLinearGradient(0,0,0,21);q.addColorStop(0,'#5b2a86');q.addColorStop(.45,'#ff4d6d');q.addColorStop(1,'#ffb703');c.fillStyle=q;c.fillRect(-14,0,28,21);dot(c,4,13,5.5,'#ffe98a');c.fillStyle='#2b1038';c.fillRect(-14,15,28,6);poly(c,[[8,16],[10,7],[11,16]],'#2b1038',false);strokes(c,'#2b1038',1.6,()=>{for(const [x,y] of [[5,7],[7,4],[14,5],[14,9]]){c.moveTo(10,8);c.quadraticCurveTo((10+x)/2,y-1,x,y+1)}})},{sleeve:'#5b2a86'});
item('shirt','gi','Training Gi',48,c=>{fill(c,'#f4f0e4');poly(c,[[-4,0],[7,13],[4,15],[-8,0]],'#d8d2c0',false);poly(c,[[12,0],[1,13],[4,15],[16,0]],'#d8d2c0',false);box(c,-14,13,28,4,0,'#23201c',false);poly(c,[[2,16],[0,21],[4,21],[5,16]],'#23201c',false);poly(c,[[6,16],[8,21],[11,21],[8,16]],'#23201c',false)},{sleeve:'#f4f0e4',long:true});
item('shirt','neonsuit','Neon Racer',80,(c,t)=>{fill(c,'#141226');const g=.65+.35*Math.sin(t*5);c.globalAlpha=g;strokes(c,'#2ee6ff',1.8,()=>{c.moveTo(-8,1);c.lineTo(0,10);c.lineTo(0,21);c.moveTo(16,1);c.lineTo(8,10);c.lineTo(8,21)});strokes(c,'#ff3df0',1.8,()=>{c.moveTo(-12,6);c.lineTo(-5,13);c.lineTo(-5,21);c.moveTo(18,7);c.lineTo(13,13);c.lineTo(13,21)});c.globalAlpha=1;dot(c,4,7,2.4,'#eaffff')},{sleeve:'#141226',long:true});
item('shirt','knight','Knight Tabard',90,c=>{fill(c,'#9aa6b6');for(let y=2;y<21;y+=3.4)strokes(c,'rgba(60,70,90,.5)',.9,()=>{for(let x=-12;x<16;x+=4)c.arc(x+((y/3.4|0)%2)*2,y,2,.15,2.99),c.moveTo(x+4,y)});poly(c,[[-3,0],[11,0],[11,21],[-3,21]],'#2754a3',false);box(c,2.4,3,3.2,13,0,'#ffd23f',false);box(c,-.5,6,9,3.2,0,'#ffd23f',false)},{sleeve:'#9aa6b6',long:true});
item('shirt','galaxy','Galaxy Suit',120,(c,t)=>{const q=c.createLinearGradient(-14,0,14,21);q.addColorStop(0,'#16104a');q.addColorStop(.55,'#5a1f8a');q.addColorStop(1,'#12406e');c.fillStyle=q;c.fillRect(-14,0,28,21);for(let i=0;i<13;i++){const x=-11+(i*7.3)%25,y=1.5+(i*5.7)%18,tw=.5+.5*Math.sin(t*3+i*2.1);dot(c,x,y,.5+tw*.9,'#fff')}oval(c,4,10,7,2.2,'rgba(255,190,255,.5)',-.5,false);dot(c,4,10,3,'#ffd6f5')},{sleeve:'#2a1766',long:true});


// ---- more to wear on the back ----
item('back','dragonfly','Dragonfly Wings',2000,(c,t)=>{const f=Math.sin(t*24)*.12;c.save();c.translate(-6,3);for(const [a,len] of [[-.62+f,30],[-.12-f,27],[.38+f,22]]){c.save();c.rotate(a);oval(c,-len*.6,0,len*.62,5,'rgba(170,240,255,.62)');strokes(c,'rgba(40,120,160,.65)',1,()=>{c.moveTo(0,0);c.lineTo(-len*1.12,0)});c.restore()}c.restore()},{lv:15});
item('back','fairy','Fairy Wings',2600,(c,t)=>{const f=1-Math.abs(Math.sin(t*10))*.26;c.save();c.translate(-6,3);c.scale(f,1);oval(c,-16,-12,17,10,'rgba(255,175,235,.7)',-.7);oval(c,-15,11,12,7,'rgba(175,215,255,.72)',.6);strokes(c,'rgba(255,255,255,.85)',1,()=>{c.moveTo(0,0);c.quadraticCurveTo(-12,-10,-26,-21);c.moveTo(0,0);c.quadraticCurveTo(-10,6,-22,16)});c.restore();for(let i=0;i<3;i++){const q=(t*.8+i/3)%1;star(c,-30+i*7,4+q*24,2.6*(1-q)+.4,'#fff6c8',false,4,.25)}},{lv:20});
item('back','dragon','Dragon Wings',5000,(c,t)=>{wing(c,t,'#2f8f4a',true);c.save();c.translate(-6,2);c.rotate(Math.sin(t*9)*.28);strokes(c,'#c8f06a',1.6,()=>{c.moveTo(0,0);c.quadraticCurveTo(-18,-24,-38,-22);c.moveTo(-8,-10);c.lineTo(-32,-6);c.moveTo(-6,-6);c.lineTo(-23,3)});c.restore()},{lv:35});
item('back','crystalwings','Crystal Wings',6200,(c,t)=>{const f=Math.sin(t*7)*.18;c.save();c.translate(-6,2);c.rotate(f);[[-2.72,34,'#9ff0ff'],[-2.38,29,'#b9a2ff'],[-3.06,28,'#ff9ee8'],[2.9,20,'#9ff0ff']].forEach(([a,len,col])=>{c.save();c.rotate(a);poly(c,[[3,0],[len*.45,-5],[len,0],[len*.45,5]],col);strokes(c,'rgba(255,255,255,.8)',1,()=>{c.moveTo(6,0);c.lineTo(len-3,0)});c.restore()});c.restore()},{lv:40});
item('back','phoenix','Phoenix Wings',8000,(c,t)=>{glow(c,-24,-6,30,'#ff7a1c',.4+.2*Math.sin(t*6));wing(c,t,'#ff5400',false);c.save();c.translate(-6,2);c.rotate(Math.sin(t*9)*.28);c.scale(.72,.72);pen(c,'#ffbe0b');c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-12,-32,-40,-27);c.quadraticCurveTo(-30,-20,-37,-14);c.quadraticCurveTo(-26,-11,-30,-4);c.quadraticCurveTo(-18,-2,-19,5);c.quadraticCurveTo(-9,3,-3,9);c.closePath();c.fill();c.restore();for(let i=0;i<4;i++){const q=(t*1.2+i/4)%1;dot(c,-22-q*22+i*3,2+q*18-i*3,2.4*(1-q),'#ffd166')}},{lv:45});

// ---- more trails ----
trailItem('flowers','Petal Trail',18,'',['#ffb3d1','#ffffff','#ff7aa8'],'flower');
trailItem('paws','Paw Print Trail',24,'',['#c98a54','#ffd9b5','#8a5530'],'paw');
trailItem('clovers','Clover Trail',30,'',['#5ad66f','#2fa04a','#a8f07a'],'clover');
trailItem('bananas','Banana Trail',38,'',['#ffd827','#ffe977','#f5b800'],'banana');
trailItem('pixels','Pixel Trail',45,'',['#2ee6ff','#ff3df0','#ffe45c','#5dffb0'],'pixel');
trailItem('moons','Moon Trail',48,'',['#ffe98a','#cfd6ff','#fff6c2'],'moon');
trailItem('rings','Ripple Trail',55,'',['#7df0ff','#ffffff','#a8c8ff'],'ring');
trailItem('butterflies','Butterfly Trail',70,'',['#ff8fbb','#ffd23f','#4cc9f0','#c77dff'],'butterfly');
trailItem('bolts','Lightning Trail',80,'',['#ffe45c','#fff7b0','#7de8ff'],'bolt');
trailItem('gems','Gem Trail',120,'',['#ff4d6d','#4cc9f0','#5ad66f','#c77dff'],'gem');

const ITEM={};for(const it of ITEMS)ITEM[it.slot+':'+it.id]=it;
const worn=(wear,slot)=>wear&&wear[slot]?ITEM[slot+':'+wear[slot]]:null;
function trailShape(g,shape,x,y,r,col,a){
 g.save();g.translate(x,y);g.rotate(['note','heart','butterfly','gem','bolt','paw','fire','drop'].includes(shape)?Math.sin(a)*.3:a);g.fillStyle=col;g.strokeStyle=col;
 if(shape==='heart'){heartPath(g,0,0,r);g.fill()}
 else if(shape==='star'){starPath(g,0,0,r*1.25);g.fill()}
 else if(shape==='sparkle'){starPath(g,0,0,r*1.5,4,.2);g.fill()}
 else if(shape==='bubble'){g.lineWidth=2;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.beginPath();g.arc(-r*.3,-r*.3,r*.22,0,7);g.fill()}
 else if(shape==='snow'){g.lineWidth=1.8;g.beginPath();for(let i=0;i<3;i++){const q=i*1.047;g.moveTo(-Math.cos(q)*r,-Math.sin(q)*r);g.lineTo(Math.cos(q)*r,Math.sin(q)*r)}g.stroke()}
 else if(shape==='note'){g.beginPath();g.ellipse(-r*.35,r*.7,r*.7,r*.52,-.4,0,7);g.fill();g.fillRect(r*.12,-r*1.35,r*.28,r*2.05);g.beginPath();g.moveTo(r*.4,-r*1.35);g.quadraticCurveTo(r*1.35,-r*.75,r*.95,r*.05);g.quadraticCurveTo(r*1.05,-r*.65,r*.4,-r*.7);g.fill()}
 else if(shape==='confetti')g.fillRect(-r*.8,-r*.45,r*1.6,r*.9);
 else if(shape==='leaf'){g.beginPath();g.ellipse(0,0,r*1.2,r*.5,0,0,7);g.fill()}
 else if(shape==='flower'){for(let i=0;i<5;i++){g.beginPath();g.ellipse(Math.cos(i*1.257)*r*.7,Math.sin(i*1.257)*r*.7,r*.62,r*.45,i*1.257,0,7);g.fill()}g.fillStyle='#ffd23f';g.beginPath();g.arc(0,0,r*.42,0,7);g.fill()}
 else if(shape==='paw'){g.beginPath();g.ellipse(0,r*.4,r*.68,r*.56,0,0,7);g.fill();for(const [px,py] of [[-.85,-.3],[-.3,-.85],[.35,-.85],[.9,-.3]]){g.beginPath();g.arc(px*r,py*r,r*.3,0,7);g.fill()}}
 else if(shape==='clover'){for(let i=0;i<4;i++){g.save();g.rotate(i*1.5708);heartPath(g,0,-r*.68,r*.6);g.fill();g.restore()}}
 else if(shape==='banana'){g.beginPath();g.moveTo(-r*1.2,-r*.7);g.quadraticCurveTo(-r*.5,r*1.3,r*1.3,r*.3);g.quadraticCurveTo(-r*.1,r*.35,-r*.7,-r*.8);g.closePath();g.fill()}
 else if(shape==='fire'){for(const [k,c] of [[1,col],[.5,'rgba(255,255,255,.55)']]){g.fillStyle=c;g.beginPath();g.moveTo(0,r*1.05);g.bezierCurveTo(-r*1.15*k,r*1.05,-r*1.05*k,-r*.1*k,-r*.35*k,r*(.9-1.6*k));g.quadraticCurveTo(-r*.2*k,r*(.9-1.2*k),0,r*(1.05-2.6*k));g.bezierCurveTo(r*.35*k,r*(.9-1.7*k),r*1.15*k,r*.1,r*.9*k,r*.5);g.quadraticCurveTo(r*.65*k,r*1.05,0,r*1.05);g.fill()}}
 else if(shape==='drop'){g.beginPath();g.moveTo(0,-r*1.4);g.bezierCurveTo(r*.3,-r*.5,r*.95,0,r*.85,r*.45);g.arc(0,r*.4,r*.85,0,Math.PI);g.bezierCurveTo(-r*.95,0,-r*.3,-r*.5,0,-r*1.4);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(-r*.3,r*.45,r*.2,0,7);g.fill()}
 else if(shape==='pixel')g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);
 else if(shape==='moon'){g.beginPath();g.arc(0,0,r*1.1,.7,Math.PI*2-.7);g.bezierCurveTo(-r*.25,-r*.8,-r*.25,r*.8,Math.cos(.7)*r*1.1,Math.sin(.7)*r*1.1);g.fill()}
 else if(shape==='ring'){g.lineWidth=r*.34;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
 else if(shape==='butterfly'){const f=.55+.45*Math.abs(Math.sin(a*2.5));for(const s of [-1,1]){g.beginPath();g.ellipse(s*r*.75*f,-r*.35,r*.8*f,r*.65,s*-.5,0,7);g.fill();g.beginPath();g.ellipse(s*r*.55*f,r*.5,r*.55*f,r*.45,s*.5,0,7);g.fill()}g.fillStyle='#2a1a2a';g.fillRect(-r*.12,-r*.8,r*.24,r*1.6)}
 else if(shape==='bolt'){g.beginPath();[[.25,-1.4],[-.8,.15],[-.05,.15],[-.3,1.4],[.8,-.25],[.05,-.25]].forEach(([px,py],i)=>i?g.lineTo(px*r,py*r):g.moveTo(px*r,py*r));g.closePath();g.fill()}
 else if(shape==='gem'){g.beginPath();[[-1.1,-.2],[-.55,-.85],[.55,-.85],[1.1,-.2],[0,1.15]].forEach(([px,py],i)=>i?g.lineTo(px*r,py*r):g.moveTo(px*r,py*r));g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.65)';g.beginPath();g.moveTo(-r*.55,-r*.85);g.lineTo(-r*.1,-r*.2);g.lineTo(-r*1.1,-r*.2);g.closePath();g.fill()}
 else{g.beginPath();g.arc(0,0,r*.85,0,7);g.fill()}
 g.restore();
}
// ---------- living backgrounds: small moving things for every level ----------
// Drawn each frame in screen space. "far" sits behind the middle scenery, "near" in front of it.
const hash=n=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)};
// a spot that scrolls with parallax, drifts on its own and wraps around
const roam=(i,par,speed,span=W+360)=>mod(hash(i)*span+t*speed-cam*par,span)-180;
const disc=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()};
const egg=(g,x,y,rx,ry,col,rot=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,7);g.fill()};
const tri=(g,a,b,c,d,e,f,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineTo(e,f);g.fill()};
const path=(g,col,w,fn)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
function glow(g,x,y,r,col,a){if(col[0]==='#'&&col.length===7){const was=g.globalAlpha;g.globalAlpha=was*Math.max(0,Math.min(1,a));g.drawImage(lightOf(near8(col)).c,x-r,y-r,r*2,r*2);g.globalAlpha=was;return}const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,alpha(col,a));q.addColorStop(1,alpha(col,0));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
function clouds(g,n,col,a,y0=70){for(let i=0;i<n;i++){const x=roam(i+3,.05,9+hash(i)*10),y=y0+hash(i+9)*150,s=.6+hash(i+5)*.8,was=g.globalAlpha;g.globalAlpha=was*Math.min(1,a*1.25);stamp(g,cloudArt(col,Math.floor(hash(i+13)*3)),x,y,s);g.globalAlpha=was}}
// a heaped cloud: flat underneath, bright on top, soft blue-grey in its folds
function cloudArt(col,v){return spriteOf('cloud'+col+v,92,50,g=>{const R=seeded(9+v*57),lobes=[];for(let i=0;i<11;i++){const u=i/10,x=-66+u*132,h=Math.sin(u*Math.PI);lobes.push([x,16-h*(18+R()*14),13+h*(12+R()*9)])}
 for(const [dy,k] of [[4,-34],[0,-12],[-4,8]]){g.fillStyle=shade(col,k);g.beginPath();for(const [x,y,r] of lobes){const q=r*(k>0?.74:k<-20?1:.92);g.moveTo(x+q,y+dy);g.arc(x-(k>0?2:0),y+dy,q,0,7)}g.fill()}
 g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fillRect(-100,27,200,40);g.globalCompositeOperation='source-over'},{res:1.6})}
function birds(g,n,col,y0=150,size=1,speed=46){for(let i=0;i<n;i++){const x=roam(i+11,.12,speed+hash(i)*24),y=y0+hash(i+2)*150+Math.sin(t*1.3+i*2)*18,f=Math.sin(t*9+i*3)*9*size,s=size*(.7+hash(i+7)*.6);
 path(g,col,3*s,()=>{g.moveTo(x-15*s,y-f);g.quadraticCurveTo(x-7*s,y-7*s-f*.3,x,y);g.quadraticCurveTo(x+7*s,y-7*s-f*.3,x+15*s,y-f)})}}
function butterflies(g,n,cols){for(let i=0;i<n;i++){const x=roam(i+21,.5,14)+Math.sin(t*1.7+i*5)*45,y=300+hash(i+4)*230+Math.sin(t*2.4+i)*38,f=Math.abs(Math.sin(t*13+i*2));
 for(const d of [-1,1]){egg(g,x+d*5*f,y-3,5.5*f+.8,6.5,cols[i%cols.length],d*.5);egg(g,x+d*3.5*f,y+4,3.6*f+.6,4,cols[i%cols.length],-d*.4)}egg(g,x,y,1.4,6,'#2a1a10')}}
function fireflies(g,n,col){for(let i=0;i<n;i++){const x=roam(i+31,.3,6)+Math.sin(t*.9+i)*60,y=220+hash(i+1)*380+Math.cos(t*1.1+i*2)*40,b=.35+.65*Math.max(0,Math.sin(t*2.2+i*1.7));glow(g,x,y,16,col,b*.55);disc(g,x,y,2.4*b+.6,col)}}
function shooting(g,col){for(let i=0;i<2;i++){const q=(t*.28+i*.5)%1;if(q>.28)continue;const n=Math.floor(t*.28+i*.5),k=q/.28,x=W*(.2+hash(n*3+i)*.8)-k*260,y=40+hash(n*7+i)*180+k*120;
 path(g,alpha(col,1-k),2.5,()=>{g.moveTo(x,y);g.lineTo(x+70,y-32)});disc(g,x,y,2.6,col)}}
function twinkle(g,n,cols){for(let i=0;i<n;i++){const x=roam(i+41,.14,0),y=40+hash(i+8)*500,s=Math.max(0,Math.sin(t*(1.6+hash(i)*2)+i*3))**3*(5+hash(i+2)*6);if(s<.6)continue;
 g.fillStyle=cols[i%cols.length];starPath(g,x,y,s,4,.2);g.fill()}}
function smoke(g,x,y,col,i,rise=150){for(let p=0;p<7;p++){const q=(t*.17+p/7+hash(i))%1;disc(g,x+Math.sin(q*5+i)*18+q*36,y-q*rise,7+q*24,alpha(col,.3*(1-q)))}}
function balloons(g,n,hot){for(let i=0;i<n;i++){const x=roam(i+51,.1,13),y=170+hash(i+6)*190+Math.sin(t*.8+i*2)*22,col=['#ff5d8f','#4cc9f0','#ffd23f','#8ee000','#c77dff'][i%5],s=hot?1:.55;
 egg(g,x,y,23*s,29*s,col);egg(g,x-6*s,y-6*s,5*s,13*s,'rgba(255,255,255,.4)');if(hot){egg(g,x,y,8,29,'rgba(255,255,255,.35)');path(g,'#7a5a3a',1.4,()=>{g.moveTo(x-14,y+22);g.lineTo(x-6,y+40);g.moveTo(x+14,y+22);g.lineTo(x+6,y+40)});g.fillStyle='#8a5a2a';g.fillRect(x-8,y+38,16,11)}
 else path(g,'rgba(255,255,255,.7)',1.2,()=>{g.moveTo(x,y+16);g.quadraticCurveTo(x+Math.sin(t*3+i)*9,y+32,x,y+48)})}}
function tumbleweeds(g,n){for(let i=0;i<n;i++){const x=roam(i+61,.5,-70-i*25),hop=Math.abs(Math.sin(t*3.2+i*2)),y=585-hop*46,r=17+hash(i)*9;g.save();g.translate(x,y);g.rotate(-t*5-i);
 for(let k=0;k<6;k++)path(g,'rgba(110,70,28,.75)',2,()=>g.ellipse(0,0,r,r*(.3+.12*k),k*.55,0,5.2));g.restore()}}
function fish(g,schools){for(let s=0;s<schools;s++){const dir=s%2?-1:1,x=roam(s+71,.22+s*.06,dir*(34+s*9)),y=190+hash(s+3)*270+Math.sin(t+s)*20,col=['#ffb347','#ff6f91','#fff36b','#7df9ff'][s%4];
 for(let i=0;i<6;i++){const fx=x-dir*(i%3)*34-dir*Math.floor(i/3)*18,fy=y+Math.floor(i/3)*26+(i%3)*9+Math.sin(t*3+i)*5,w=Math.sin(t*12+i*2)*4;
  egg(g,fx,fy,12,6.5,col);tri(g,fx-dir*9,fy,fx-dir*21,fy-7+w,fx-dir*21,fy+7+w,col);disc(g,fx+dir*6,fy-2,1.7,'#102030')}}}
function jellyfish(g,n){for(let i=0;i<n;i++){const x=roam(i+81,.18,5),pulse=Math.sin(t*2.6+i*2),y=mod(hash(i)*600-t*18,640)-20,w=20+pulse*4;g.fillStyle='rgba(255,180,235,.5)';g.beginPath();g.ellipse(x,y,w,17-pulse*3,0,Math.PI,0);g.fill();
 for(let k=-2;k<=2;k++)path(g,'rgba(255,200,240,.45)',2,()=>{g.moveTo(x+k*w*.36,y);g.quadraticCurveTo(x+k*8+Math.sin(t*3+k+i)*9,y+22,x+k*9+Math.sin(t*3+k+i+1.4)*11,y+44)})}}
function spooks(g,n){for(let i=0;i<n;i++){const x=roam(i+91,.2,-15),y=250+hash(i+1)*240+Math.sin(t*1.5+i*2)*26,a=.22+.16*Math.sin(t*1.1+i);g.fillStyle=`rgba(225,235,255,${a})`;g.beginPath();g.arc(x,y,18,Math.PI,0);g.lineTo(x+18,y+26);for(let k=0;k<4;k++)g.quadraticCurveTo(x+13.5-k*9,y+26+(k%2?-8:10)+Math.sin(t*5+k)*3,x+9-k*9,y+26);g.closePath();g.fill();
 for(const d of [-6,6])egg(g,x+d,y-2,3,4.5,`rgba(20,10,40,${a+.3})`)}}
function spiders(g,n){for(let i=0;i<n;i++){const x=roam(i+101,.3,0),y=90+hash(i+2)*190+Math.sin(t*1.2+i*3)*42,s=.7+hash(i+4)*.6;path(g,'rgba(230,230,255,.4)',1.2,()=>{g.moveTo(x,-140);g.lineTo(x,y)});
 path(g,'#0b0812',2.4*s,()=>{for(const d of [-1,1])for(let k=0;k<4;k++){const w=Math.sin(t*7+k*1.7+i)*3;g.moveTo(x,y+6*s);g.quadraticCurveTo(x+d*(13+k*2)*s,y+(-6+k*6)*s+w,x+d*(17+k*2)*s,y+(4+k*7)*s+w)}});
 egg(g,x,y+8*s,10*s,12*s,'#20142e');for(const d of [-3,3])disc(g,x+d*s,y+12*s,1.8*s,'#9dffbf')}
 for(let i=0;i<7;i++){if(Math.sin(t*.9+i*2.3)<-.2)continue;const x=roam(i+111,.2,0),y=300+hash(i+5)*240,b=(t*.7+i)%3<.12?.2:1;for(const d of [0,12])egg(g,x+d,y,3,3*b,'#c8ff7a')}}
function pterodactyls(g,n){for(let i=0;i<n;i++){const x=roam(i+121,.1,52+i*12),y=120+hash(i+3)*150+Math.sin(t*1.4+i)*24,f=Math.sin(t*5+i*2)*24,s=.65+hash(i)*.5,col='rgba(70,75,55,.8)';g.save();g.translate(x,y);g.scale(s,s);
 tri(g,-6,0,-52,-f,6,6,col);tri(g,6,0,34,-f*.85-4,16,6,col);egg(g,2,3,24,7,col);tri(g,20,0,52,3,20,7,col);tri(g,24,0,8,-14,28,2,col);g.restore()}}
function searchlights(g){for(let i=0;i<3;i++){const x=roam(i+131,.15,0),a=Math.sin(t*.55+i*2.1)*.55,len=760;const q=g.createLinearGradient(x,640,x+Math.sin(a)*len,640-Math.cos(a)*len);q.addColorStop(0,'rgba(255,245,200,.3)');q.addColorStop(1,'rgba(255,245,200,0)');
 g.fillStyle=q;g.beginPath();g.moveTo(x-5,640);g.lineTo(x+Math.sin(a-.07)*len,640-Math.cos(a-.07)*len);g.lineTo(x+Math.sin(a+.07)*len,640-Math.cos(a+.07)*len);g.lineTo(x+5,640);g.fill()}}
function aircraft(g){const x=roam(141,.06,40,W+700),y=130+Math.sin(t*.7)*12;egg(g,x,y,24,8,'#1a1830');tri(g,x-20,y,x-42,y-13,x-36,y+2,'#1a1830');path(g,'#2a2844',3,()=>{const w=Math.cos(t*30)*34;g.moveTo(x-w,y-12);g.lineTo(x+w,y-12)});disc(g,x+14,y,3,Math.sin(t*7)>0?'#ff4d5e':'#7a1a2a');disc(g,x-38,y-10,2.5,Math.sin(t*7)>0?'#2a6a3a':'#6bff7a')}
function lanterns(g,n){for(let i=0;i<n;i++){const x=roam(i+151,.2,11),y=mod(hash(i+2)*700-t*16,760)-60,s=.6+hash(i)*.5,sw=Math.sin(t*1.6+i)*5;glow(g,x+sw,y,36*s,'#ffb347',.45);egg(g,x+sw,y,11*s,14*s,'#ff7b45');g.fillStyle='#7a2a1a';g.fillRect(x+sw-7*s,y-15*s,14*s,3*s);g.fillRect(x+sw-7*s,y+12*s,14*s,3*s);egg(g,x+sw,y+2,4*s,7*s,'#ffe9a0')}}
function gears(g,n){for(let i=0;i<n;i++){const x=roam(i+161,.22,0),y=170+hash(i+3)*300,r=22+hash(i)*30,a=t*(i%2?.8:-.6);g.fillStyle='rgba(205,175,140,.3)';g.beginPath();for(let k=0;k<24;k++){const q=a+k*Math.PI/12,rad=(k%4<2)?r:r*.77;g.lineTo(x+Math.cos(q)*rad,y+Math.sin(q)*rad)}g.closePath();g.arc(x,y,r*.34,0,7,true);g.fill('evenodd')}}
function pixels(g,n){const art=['01010','11111','10101','11111','10001'];for(let i=0;i<n;i++){const x=roam(i+171,.2,(i%2?-1:1)*24),y=Math.round((110+hash(i+1)*340+Math.sin(t*2+i)*24)/6)*6,col=['#ff3df0','#00e5ff','#ffe45c','#6bff7a'][i%4],flip=Math.floor(t*3+i)%2;g.fillStyle=alpha(col,.65);
 art.forEach((row,r)=>[...row].forEach((v,c)=>{if(v==='1'&&!(flip&&r===4))g.fillRect(x+c*5,y+r*5,5,5)}));if(flip){g.fillRect(x+5,y+20,5,5);g.fillRect(x+15,y+20,5,5)}}}
function neonBeams(g){for(let i=0;i<5;i++){const x=roam(i+181,.16,0),a=Math.sin(t*.9+i*1.9)*.5,col=['#ff3df0','#00e5ff','#ffe45c'][i%3];path(g,alpha(col,.1+.09*Math.sin(t*4+i)),12,()=>{g.moveTo(x,650);g.lineTo(x+Math.sin(a)*700,650-Math.cos(a)*700)})}}
function camels(g){for(let i=0;i<4;i++){const x=roam(i<3?191:193,.2,17)-(i%3)*86,y=548+Math.sin(t*5+i*2)*2,col='rgba(110,70,30,.7)';if(i>2)continue;
 for(const [lx,ph] of [[-18,0],[-9,2],[11,1],[20,3]])path(g,col,4,()=>{g.moveTo(x+lx,y+6);g.lineTo(x+lx+Math.sin(t*5+ph+i)*6,y+34)});egg(g,x,y,26,12,col);egg(g,x-3,y-10,12,11,col);path(g,col,7,()=>{g.moveTo(x+21,y-2);g.quadraticCurveTo(x+36,y,x+37,y-24)});egg(g,x+43,y-26,10,5.5,col,.2)}}
function ship(g){const x=roam(201,.12,12,W+600),y=508+Math.sin(t*1.5)*5,col='rgba(50,40,35,.72)';g.save();g.translate(x,y);g.rotate(Math.sin(t*1.5+1)*.05);g.fillStyle=col;g.beginPath();g.moveTo(-62,0);g.lineTo(66,0);g.lineTo(44,25);g.lineTo(-46,25);g.fill();
 for(const [mx,h] of [[-20,78],[22,96]]){path(g,col,4,()=>{g.moveTo(mx,0);g.lineTo(mx,-h)});g.fillStyle='rgba(245,240,225,.8)';g.beginPath();g.moveTo(mx,-h+8);g.quadraticCurveTo(mx+34+Math.sin(t*2+mx)*6,-h*.6,mx,-18);g.fill()}tri(g,22,-96,22,-82,46+Math.sin(t*7)*4,-90,'#c1121f');g.restore();
 for(let i=0;i<3;i++)path(g,'rgba(235,255,255,.5)',2.5,()=>{for(let k=0;k<=12;k++){const wx=x-90+k*15;g.lineTo(wx,y+26+i*8+Math.sin(k*1.3+t*4+i)*3)}})}
function aurora(g){for(let b=0;b<3;b++){const col=['#5affc0','#58c8ff','#b46bff'][b],y=90+b*52;const q=g.createLinearGradient(0,y-60,0,y+110);q.addColorStop(0,alpha(col,0));q.addColorStop(.4,alpha(col,.27));q.addColorStop(1,alpha(col,0));g.fillStyle=q;g.beginPath();
 for(let x=0;x<=W+40;x+=40)g.lineTo(x,y-45+Math.sin((x+cam*.04)/190+t*.7+b*2)*38);for(let x=W+40;x>=0;x-=40)g.lineTo(x,y+78+Math.sin((x+cam*.04)/150+t*.9+b)*30);g.fill()}}
function ufo(g){const x=roam(211,.07,34,W+900),y=170+Math.sin(t*1.7)*36;glow(g,x,y+12,44,'#8affd0',.35);egg(g,x,y-7,15,12,'rgba(170,240,255,.85)');egg(g,x,y,34,10,'#8a86b8');for(let i=0;i<5;i++)disc(g,x-22+i*11,y+2,2.6,(Math.floor(t*6)+i)%2?'#ffe45c':'#ff5df2')}
function waterfalls(g){for(let i=0;i<6;i++){const x=roam(i+221,.2,0),w=15+hash(i)*20;const q=g.createLinearGradient(x-w,0,x+w,0);q.addColorStop(0,'rgba(235,255,255,0)');q.addColorStop(.5,'rgba(235,255,255,.2)');q.addColorStop(1,'rgba(235,255,255,0)');g.fillStyle=q;g.fillRect(x-w,260,w*2,380);
 for(let k=0;k<9;k++){const sx=x+(hash(k+i*13)-.5)*w*1.4,sy=260+mod(hash(k*3+i)*380+t*(250+hash(k)*120),380);path(g,'rgba(255,255,255,.55)',2,()=>{g.moveTo(sx,sy);g.lineTo(sx,sy+24)})}
 for(let k=0;k<4;k++){const qq=(t*.6+k/4+hash(i))%1;disc(g,x+(k-1.5)*14,625-qq*34,8+qq*17,`rgba(240,255,255,${.28*(1-qq)})`)}}}
function lavaBombs(g){for(let i=0;i<5;i++){const x=roam(i+231,.2,0),q=(t*(.32+hash(i)*.2)+hash(i+3))%1,bx=x+q*(i%2?120:-120),by=560-Math.sin(q*Math.PI)*(200+hash(i)*140);glow(g,bx,by,20,'#ff7b00',.6);disc(g,bx,by,4.5,'#ffd23f');
 for(let k=1;k<5;k++){const p=q-k*.025;if(p>0)disc(g,x+p*(i%2?120:-120),560-Math.sin(p*Math.PI)*(200+hash(i)*140),4-k*.7,`rgba(255,110,0,${.6-k*.12})`)}smoke(g,x,420,'#2a1418',i)}}
function storm(g){clouds(g,9,'#1c2438',.55,30);const cycle=Math.floor(t/3.6),q=t%3.6;if(q<.34){const a=(q<.09||q>.17&&q<.25)?1:.35;let x=W*(.15+hash(cycle)*.75),y=60;g.fillStyle=`rgba(200,220,255,${a*.14})`;g.fillRect(0,-OY,W,H+OY*2);
 const pts=[[x,y]];for(let i=0;i<8;i++){x+=(hash(cycle*9+i)-.5)*70;y+=48;pts.push([x,y])}for(const [w,col] of [[12,`rgba(150,200,255,${a*.3})`],[3,`rgba(245,250,255,${a})`]])path(g,col,w,()=>pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p)))}}
function orbs(g,cols){for(let i=0;i<14;i++){const x=roam(i+241,.24,5)+Math.sin(t+i)*26,y=mod(hash(i+2)*640-t*(10+hash(i)*14),660),p=.7+.3*Math.sin(t*2.4+i);glow(g,x,y,26*p,cols[i%cols.length],.5);disc(g,x,y,3.5*p,'rgba(255,255,255,.8)')}}
function torches(g){for(let i=0;i<6;i++){const x=roam(i+251,.35,0),y=470+hash(i)*60,f=Math.sin(t*14+i*3)*3+Math.sin(t*23+i)*2;path(g,'#3a2412',6,()=>{g.moveTo(x,y+6);g.lineTo(x,y+48)});glow(g,x,y-6,46+f*3,'#ffa02e',.45);egg(g,x,y-7,8,15+f,'#ff7b00');egg(g,x+f*.4,y-3,4.5,9+f*.5,'#ffe45c')}}
function popBubbles(g){for(let i=0;i<10;i++){const x=roam(i+261,.5,0),q=(t*.35+hash(i))%1;if(q<.85)path(g,'rgba(190,230,130,.7)',2,()=>g.arc(x,625-q*36,3+q*11,0,7));else path(g,`rgba(190,230,130,${(1-q)*5})`,2,()=>{for(let k=0;k<6;k++){const a=k*1.047,r=14+(q-.85)*110;g.moveTo(x+Math.cos(a)*r,594+Math.sin(a)*r);g.lineTo(x+Math.cos(a)*(r+5),594+Math.sin(a)*(r+5))}})}}

const LIFE={
 jungle:{far:g=>{clouds(g,4,'#ffffff',.3);birds(g,3,'rgba(30,70,50,.7)')},near:g=>butterflies(g,2,['#ffd23f','#ff6fa8','#6fd6ff'])},
 night:{far:g=>{twinkle(g,40,['#ffffff','#cfe0ff']);shooting(g,'#ffffff')},near:g=>fireflies(g,16,'#eaff6a')},
 autumn:{far:g=>{clouds(g,5,'#fff2dc',.38);birds(g,9,'rgba(100,45,15,.7)')},near:g=>butterflies(g,2,['#ff9a2e','#ffd23f'])},
 cherry:{far:g=>{clouds(g,6,'#ffffff',.45);birds(g,5,'rgba(120,60,95,.65)')},near:g=>butterflies(g,3,['#ffffff','#ff8fbb','#ffd1e3'])},
 bamboo:{far:g=>{clouds(g,4,'#ffffff',.28);birds(g,4,'rgba(45,80,30,.65)')},near:g=>butterflies(g,2,['#ffffff','#ffe45c'])},
 falls:{far:g=>{waterfalls(g);birds(g,4,'rgba(255,255,255,.85)',120)},near:g=>butterflies(g,2,['#6fd6ff','#ffffff'])},
 shroom:{far:g=>orbs(g,['#ff8fe0','#8ff0ff','#c9a4ff']),near:g=>fireflies(g,9,'#bff4ff')},
 temple:{far:g=>{clouds(g,4,'#fff0d0',.35);birds(g,5,'rgba(80,45,20,.65)')},near:torches},
 cliff:{far:g=>{clouds(g,7,'#ffc0a0',.32);birds(g,10,'rgba(60,20,45,.75)',130,1.1)}},
 crystal:{far:g=>orbs(g,['#4ec9e8','#9d7bf0','#e06fd0']),near:g=>twinkle(g,34,['#d8fbff','#e6d4ff'])},
 ice:{far:g=>{clouds(g,8,'#ffffff',.5);birds(g,4,'rgba(60,90,130,.6)')},near:g=>twinkle(g,16,['#ffffff'])},
 volcano:{far:lavaBombs},
 swamp:{far:g=>{birds(g,3,'rgba(25,40,20,.75)');fireflies(g,10,'#d8ff6a')},near:popBubbles},
 desert:{far:g=>{clouds(g,3,'#ffffff',.35);birds(g,4,'rgba(70,35,15,.75)',90,1.5,24)},near:g=>tumbleweeds(g,3)},
 palm:{far:g=>{clouds(g,6,'#ffffff',.55);birds(g,7,'rgba(255,255,255,.95)',110);ship(g)}},
 candy:{far:g=>{clouds(g,6,'#fff0fa',.65);balloons(g,8,false)},near:g=>twinkle(g,14,['#ffffff','#fff3a0'])},
 dead:{far:g=>{twinkle(g,16,['#d8c8ff']);birds(g,8,'rgba(8,4,16,.85)',140,.9,70)},near:g=>spooks(g,5)},
 cloud:{far:g=>{clouds(g,10,'#ffffff',.55,110);balloons(g,4,true);birds(g,5,'rgba(80,110,180,.6)')},near:g=>twinkle(g,18,['#ffe9a8','#ffffff'])},
 pine:{far:g=>{aurora(g);twinkle(g,30,['#ffffff'])},near:g=>fireflies(g,6,'#9dffe0')},
 space:{far:g=>{twinkle(g,50,['#ffffff','#ffd6f2','#c8f0ff']);shooting(g,'#ffe9ff');ufo(g)}},
 city:{far:g=>{twinkle(g,18,['#ffffff']);searchlights(g);aircraft(g)},near:g=>birds(g,4,'rgba(15,12,35,.8)',330)},
 webcave:{far:g=>fireflies(g,9,'#9dffbf'),near:g=>spiders(g,6)},
 dino:{far:g=>{clouds(g,4,'#fff6da',.4);pterodactyls(g,4);for(let i=0;i<2;i++)smoke(g,roam(i+271,.12,0),330,'#8a7a68',i,200)},near:g=>butterflies(g,2,['#ffb347','#8fd14f'])},
 reef:{far:g=>{jellyfish(g,4);fish(g,3)},near:g=>{fish(g,1);for(let i=0;i<18;i++){const x=roam(i+281,.5,0)+Math.sin(t*2+i)*8,y=mod(hash(i)*660-t*(46+hash(i+3)*46),660);path(g,'rgba(230,255,255,.65)',1.5,()=>g.arc(x,y,2.5+hash(i+1)*4,0,7))}}},
 dojo:{far:g=>{clouds(g,5,'#fff0e0',.4);birds(g,5,'rgba(110,35,35,.65)');lanterns(g,8)}},
 west:{far:g=>{clouds(g,4,'#fff2d8',.38);birds(g,3,'rgba(60,30,12,.75)',80,1.6,22)},near:g=>tumbleweeds(g,4)},
 storm:{far:storm},
 factory:{far:g=>{gears(g,7);for(let i=0;i<5;i++)smoke(g,roam(i+291,.3,0),520,'#e0d8d4',i,230)},near:g=>twinkle(g,10,['#ffcf5a'])},
 neon:{far:g=>{neonBeams(g);twinkle(g,24,['#ff5df2','#00e5ff','#ffe45c'])},near:g=>pixels(g,6)},
 pyramid:{far:g=>{clouds(g,3,'#ffffff',.35);birds(g,4,'rgba(95,60,20,.7)',120);camels(g)},near:g=>twinkle(g,9,['#fff6c8'])}
};
// jungle-style levels get their own mood
const MOOD={'Moonlit Canopy':'night','Autumn Woods':'autumn','Cherry Blossom':'cherry'};
function living(zi,layerName){
 const zone=ZONES[zi],fn=(LIFE[MOOD[zone.name]||zone.type]||{})[layerName];if(!fn)return;
 ctx.save();ctx.translate(0,Math.max(-70,Math.min(70,(bgY-focus)*.22)));ctx.globalAlpha=layerName==='near'?.5:.7;fn(ctx);ctx.restore();
}
// ---------- skies: only places that would really have a sun or moon get one ----------
const SKY={'Sunny Jungle':'sun','Bamboo Grove':'sun','Sunset Cliffs':'set','Rooftop City':'moon','Haunted Woods':'moon','Spider Cave':'none','Crystal Caverns':'none',
 'Dino Valley':'sun','Misty Falls':'pale','Coral Reef':'shafts','Cherry Blossom':'sun','Dojo Gardens':'set','Cactus Canyon':'sun','Wild West':'sun','Frozen Peaks':'pale',
 'Storm Ridge':'none','Volcano Wilds':'none','Robot Factory':'none','Moonlit Canopy':'moon','Neon Arcade':'none','Lost Temple':'set','Pyramid Sands':'sun','Pirate Cove':'sun',
 'Murky Swamp':'none','Mushroom Hollow':'none','Candy Land':'sun','Autumn Woods':'pale','Cloud Kingdom':'sun','Aurora Pines':'crescent','Starlight Galaxy':'none'};
function skyObject(zone){
 const kind=SKY[zone.name]||'none';if(kind==='none')return;
 const sx=W*.74,low=kind==='set',sy=low?285:122;
 const halo=(r,col,a)=>{const q=ctx.createRadialGradient(sx,sy,8,sx,sy,r);q.addColorStop(0,alpha(col,a));q.addColorStop(.2,alpha(col,a*.45));q.addColorStop(1,alpha(col,0));ctx.fillStyle=q;ctx.fillRect(sx-r,sy-r,r*2,r*2)};
 const rays=(col)=>{ctx.fillStyle=col;for(let r=0;r<5;r++){const a=-.5+r*.3+Math.sin(t*.25+r)*.04;ctx.beginPath();ctx.moveTo(sx,low?sy:100);ctx.lineTo(sx+Math.sin(a)*700-35,700);ctx.lineTo(sx+Math.sin(a)*700+35,700);ctx.fill()}};
 if(kind==='sun'){halo(230,'#fff0b9',.8);rays('rgba(255,250,215,.05)');disc(ctx,sx,sy,33,'#fffbe0')}
 else if(kind==='set'){halo(300,'#ffc064',.75);rays('rgba(255,214,150,.055)');const q=ctx.createLinearGradient(0,sy-64,0,sy+64);q.addColorStop(0,'#fff0a8');q.addColorStop(1,'#ff7a3c');ctx.fillStyle=q;ctx.beginPath();ctx.arc(sx,sy,62,0,7);ctx.fill()}
 else if(kind==='pale'){halo(190,'#ffffff',.5);disc(ctx,sx,sy,24,'rgba(255,255,255,.55)')}
 else if(kind==='shafts'){for(let r=0;r<7;r++){const x=mod(r*W/6-cam*.05,W+200)-100+Math.sin(t*.6+r*2)*30,q=ctx.createLinearGradient(0,-OY,0,560);q.addColorStop(0,'rgba(210,255,250,.2)');q.addColorStop(1,'rgba(210,255,250,0)');ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(x-16,-OY);ctx.lineTo(x+26,-OY);ctx.lineTo(x-80,600);ctx.lineTo(x-190,600);ctx.fill()}
   for(let k=0;k<2;k++)path(ctx,`rgba(225,255,255,${.4-k*.18})`,3,()=>{for(let x=0;x<=W+30;x+=30)ctx.lineTo(x,14+k*18+Math.sin((x+cam*.2)/60+t*2+k*2)*6)})}
 else if(kind==='moon'){halo(170,'#cfe0ff',.45);disc(ctx,sx,sy,32,'#f1f4ff');for(const [dx,dy,r] of [[-10,-7,7],[11,5,5],[-3,15,4],[8,-16,3]])disc(ctx,sx+dx,sy+dy,r,'rgba(150,165,205,.45)')}
 else if(kind==='earth'){halo(230,'#6ab8ff',.5);ctx.save();ctx.beginPath();ctx.arc(sx,sy+18,66,0,7);ctx.clip();ctx.fillStyle='#2f86d8';ctx.fillRect(sx-70,sy-60,140,160);const turn=t*2.2;for(const [dx,dy,rx,ry] of [[0,-20,34,17],[44,20,24,30],[110,-6,38,21],[150,44,30,16],[-46,34,26,15]])egg(ctx,sx-90+mod(dx+turn+90,230),sy+18+dy,rx,ry,'#4fae5a');for(const [dx,dy] of [[10,2],[90,-34],[140,20]])egg(ctx,sx-90+mod(dx+turn*1.5,230),sy+18+dy,32,6,'rgba(255,255,255,.75)');ctx.fillStyle='rgba(4,8,26,.45)';ctx.beginPath();ctx.arc(sx,sy+18,68,0,7);ctx.arc(sx-26,sy+2,72,0,7,true);ctx.fill('evenodd');ctx.restore()}
 else if(kind==='crescent'){halo(130,'#cfe8ff',.35);ctx.fillStyle='#f4f8ff';ctx.beginPath();ctx.arc(sx,sy,28,-1.9,1.9);ctx.quadraticCurveTo(sx+2,sy,sx+28*Math.cos(-1.9),sy+28*Math.sin(-1.9));ctx.fill()}
}

const underground=z=>['webcave','crystal','mine'].includes(z.type),underwater=z=>z.type==='reef'||z.type==='sunken';
const SIG={
 coco:['vine','hang','leaf',['#8fd14f','#4c9a35']],
 lucky:['clover','luckyswing','heart',['#4ade80','#16a34a','#ffd60a']],
 bounce:['bungee','tuckswing','dot',['#c8ff4a','#8ee000','#ffffff']],
 pogo:['coil','pogoswing','star',['#ff5d8f','#ffd1df']],
 magnet:['field','reachswing','confetti',['#ff3b3b','#e8eef5']],
 dash:['speed','dashswing','sparkle',['#ffffff','#ff4d5e']],
 moon:['magic','floatswing','star',['#fff4a8','#cfd6ff']],
 stretch:['gum','longswing','bubble',['#ff8ac2','#ffd1e8']],
 tick:['chain','neatswing','dot',['#ffd35c','#fff1b8']],
 rewind:['rope','fistswing','note',['#ffb347','#ffe0a8']],
 monkeyman:['cable','heroswing','confetti',['#ffc62e','#4b2a8f']],
 spider:['web','webswing','snow',['#ffffff','#d6e2ff']],
 blade:['ribbon','ribbonswing','leaf',['#d62839','#ffb3bd']],
 pixel:['rope','coolswing','leaf',['#8fc24a','#5f8a2c','#d9c48a']],
 midas:['gold','stompswing','star',['#ffd700','#fff3a0']],
 reel:['rope','gripswing','dot',['#ead9bd','#ffffff']],
 flip:['helix','splitswing','sparkle',['#b78bff','#6ee7ff']],
 cannon:['fire','loadswing','dot',['#9aa0aa','#ff9f1c','#5b616e']],
 shroom:['weed','sitswing','bubble',['#ff9ec4','#fff0a8']],
 slam:['bolt','fistswing','confetti',['#ffd60a','#2b2b33']],
 dare:['bunting','starswing','confetti',['#ff5d8f','#4cc9f0','#8ee000','#ffd23f']],
 comet:['comet','flyswing','sparkle',['#7de8ff','#ffffff','#5a8bff']],
 dice:['vine','waveswing','star',['#ffe45c','#ffc21f']]};
const sig=()=>SIG[save.wear.swing]||SIG.coco;
function crewStrand(style,line,bead,at,nx,ny,len){
 const stroke=(col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()};
 if(style==='clover'){line(6,'#14532d');line(3,'#22c55e');bead(6,(x,y,i)=>{ctx.fillStyle=i%2?'#4ade80':'#86efac';for(let k=0;k<4;k++){const a=k*1.571+t*1.5+i;ctx.beginPath();ctx.arc(x+Math.cos(a)*5,y+Math.sin(a)*5,4.2,0,7);ctx.fill()}disc(ctx,x,y,2,'#ffd60a')})}
 else if(style==='bungee'){const w=p=>Math.sin(p*26-t*20)*2.4*Math.sin(p*Math.PI);line(10,'#3f6212',0,w);line(6.5,'#a3e635',0,w);bead(12,(x,y,i)=>{if(i%2){path(ctx,'#ffffff',3,()=>{ctx.moveTo(x-nx*4,y-ny*4);ctx.lineTo(x+nx*4,y+ny*4)})}})}
 else if(style==='coil'){const n=Math.max(8,(len/16)|0);for(const [w,col] of [[7,'#7a1f3d'],[3.5,'#ff9ebd']]){ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=n*2;i++){const p=i/(n*2),[x,y]=at(p),o=i%2?9:-9,end=i===0||i===n*2?0:o;i?ctx.lineTo(x+nx*end,y+ny*end):ctx.moveTo(x,y)}stroke(col,w)}}
 else if(style==='field'){line(8,'rgba(255,70,70,.25)');for(const s of [-1,1]){ctx.setLineDash([9,9]);ctx.lineDashOffset=-t*70*s;line(4,s>0?'#ff3b3b':'#4aa8ff',0,p=>s*Math.sin(p*Math.PI)*11);ctx.setLineDash([])}line(3,'#e8eef5')}
 else if(style==='speed'){line(5,'#1b1c2c');line(2.5,'#e0314b');for(const o of [-9,9]){ctx.setLineDash([16,22]);ctx.lineDashOffset=-t*220+o;line(2.5,'rgba(255,255,255,.8)',o);ctx.setLineDash([])}}
 else if(style==='gum'){for(const [w,col] of [[13,'#a8326e'],[9,'#ff77b7']]){let prev=at(0);for(let i=1;i<=18;i++){const p=i/18,q=at(p);ctx.beginPath();ctx.moveTo(...prev);ctx.lineTo(...q);ctx.lineCap='round';stroke(col,w*(1-.55*Math.sin(p*Math.PI)));prev=q}}line(1.6,'#ffd1e8',-1.5)}
 else if(style==='tape'){line(9,'#2a1710',0,p=>Math.sin(p*7+t*6)*3);line(5,'#8a4b2a',0,p=>Math.sin(p*7+t*6)*3);bead(4,(x,y)=>{disc(ctx,x,y,8,'#1f2430');disc(ctx,x,y,3,'#ff4d6d');for(let k=0;k<3;k++){const a=-t*5+k*2.09;disc(ctx,x+Math.cos(a)*5,y+Math.sin(a)*5,1.4,'#ffffff')}})}
 else if(style==='helix'){const w=s=>p=>Math.sin(p*17-t*8+s)*8*Math.sin(Math.min(1,p*1.2)*Math.PI);line(4,'#b78bff',0,w(0));line(4,'#6ee7ff',0,w(Math.PI));bead(10,(x,y,i)=>disc(ctx,x,y,2.6,'#ffffff'))}
 else if(style==='bunting'){line(3,'#fdf6e3');bead(Math.max(5,(len/30)|0),(x,y,i)=>{const col=['#ff5d8f','#4cc9f0','#8ee000','#ffd23f'][i%4],f=11+Math.sin(t*9+i)*4;tri(ctx,x,y-7,x,y+7,x+nx*f,y+ny*f,col)})}
 else if(style==='comet'){const hot=1+(m.streak||0)*.22;line(14*hot,'rgba(90,139,255,.25)');line(6*hot,'rgba(125,232,255,.6)');line(2.5,'#ffffff');bead(9,(x,y,i)=>{const q=(t*1.8+i*.13)%1;ctx.fillStyle=alpha('#ffffff',1-q);starPath(ctx,x+nx*Math.sin(i*5)*q*22,y+ny*Math.sin(i*5)*q*22+q*10,3+(1-q)*3,4,.25);ctx.fill()})}
 else return false;
 return true;
}
// headgear for the eight newest monkeys
function crewGear(c,k,t,done){
 const g=k.gear,dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
 if(g==='climber'){c.fillStyle=k.acc;c.beginPath();c.arc(0,-10,16,Math.PI*1.02,Math.PI*1.98);c.closePath();done();c.fillStyle='#4a3520';c.fillRect(-15,-13,30,3.5);c.fillStyle='#d8dee6';c.beginPath();c.roundRect(-5,-26,10,8,3);done();dot(0,-22,3,Math.sin(t*3)>-.8?'#fff7b0':'#c9b86a')}
 else if(g==='propeller'){c.fillStyle=k.acc;c.beginPath();c.arc(0,-11,14,Math.PI*1.03,Math.PI*1.97);c.closePath();done();c.fillStyle='#ffd23f';c.fillRect(-2,-31,4,8);const w=Math.cos(t*16)*15;c.fillStyle='#ff5d8f';c.beginPath();c.ellipse(w/2,-31,Math.abs(w/2)+2,3.4,0,0,7);done();c.fillStyle='#6ee7ff';c.beginPath();c.ellipse(-w/2,-31,Math.abs(w/2)+2,3.4,0,0,7);done()}
 else if(g==='pirate'){c.strokeStyle=OUT;c.lineWidth=2;c.beginPath();c.moveTo(-14,-11);c.lineTo(13,0);c.stroke();dot(7.5,-4,5,'#16131a');c.lineWidth=1.4;c.fillStyle='#221c26';c.beginPath();c.moveTo(-24,-15);c.quadraticCurveTo(-14,-17,-12,-28);c.quadraticCurveTo(0,-37,12,-28);c.quadraticCurveTo(14,-17,24,-15);c.quadraticCurveTo(0,-8,-24,-15);done();dot(0,-24,4,'#f4f0e6');c.fillStyle=k.acc;c.fillRect(-12,-18,24,3)}
 else if(g==='mushcap'){c.fillStyle=k.acc;c.beginPath();c.moveTo(-23,-12);c.quadraticCurveTo(-22,-39,0,-39);c.quadraticCurveTo(22,-39,23,-12);c.quadraticCurveTo(0,-21,-23,-12);c.closePath();done();for(const [x,y,r] of [[-12,-23,4.5],[2,-31,5],[13,-21,3.5],[-2,-19,2.5]])dot(x,y,r,'#fff6e8')}
 else if(g==='crash'){c.fillStyle='#2b2b33';c.beginPath();c.arc(0,-9,17,Math.PI*1.0,Math.PI*2);c.closePath();done();c.fillStyle=k.acc;for(const x of [-10,0,10]){c.beginPath();c.moveTo(x-5,-23+Math.abs(x)*.3);c.lineTo(x,-37+Math.abs(x)*.5);c.lineTo(x+5,-23+Math.abs(x)*.3);c.closePath();done()}for(let x=-14;x<12;x+=9){c.beginPath();c.moveTo(x,-10);c.lineTo(x+5,-15);c.lineTo(x+9,-15);c.lineTo(x+4,-10);c.fill()}}
 else if(g==='stunt'){c.fillStyle='#f6f7fb';c.beginPath();c.arc(0,-8,18,Math.PI*1.02,Math.PI*1.98);c.closePath();done();c.fillStyle=k.acc;c.beginPath();c.moveTo(-5,-25);c.lineTo(5,-25);c.lineTo(7,-10);c.lineTo(-7,-10);c.closePath();c.fill();c.fillStyle='#2456d6';starPath(c,0,-18,5);c.fill();c.fillStyle='#2456d6';for(const x of [-13,13])dot(x,-14,2.4,'#2456d6')}
 else if(g==='cometstar'){const w=Math.sin(t*12)*3;for(const [col,s] of [['#5a8bff',1],['#7de8ff',.68],['#ffffff',.38]]){c.fillStyle=col;c.beginPath();c.moveTo(8,-17);c.quadraticCurveTo(-6,-17-16*s,-30*s-6,-27*s-9+w);c.quadraticCurveTo(-12*s,-18,-22*s-6,-13*s-6-w);c.quadraticCurveTo(-5,-13,8,-17);c.fill()}c.fillStyle='#fff7b0';starPath(c,8,-21,8);done()}
 else if(g==='bananahat'){const s=spriteOf('banana',26,26,bananaArt);for(const [x,y,a] of [[-7,-20,.5],[8,-21,-.7],[0,-25,-.1]]){c.save();c.translate(x,y);c.rotate(a+Math.sin(t*3+x)*.05);stamp(c,s,0,0,.62);c.restore()}for(const s of [-1,1])egg(c,s*11,-14,7,3.2,'#4f9a34',s*.5)}
}

const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
const arc=v=>v>0&&v<1?Math.sin(v*Math.PI)**2:0;
const span=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a)));
// glides smoothly from 0 to 1 and back, changing sides once a beat
const swapper=b=>.5+.5*Math.sin(b*Math.PI)/(.35+.65*Math.abs(Math.sin(b*Math.PI)));
const mixPt=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
const LIMBS=['a1','a2','l1','l2'];
const four=(a1,a2,l1,l2)=>({a1,a2,l1,l2});
const mixFour=(p,q,u)=>four(mixPt(p.a1,q.a1,u),mixPt(p.a2,q.a2,u),mixPt(p.l1,q.l1,u),mixPt(p.l2,q.l2,u));
const SHAPE={
 vee:four([24,-30],[-26,-30],[19,22],[-19,22]),star:four([33,-28],[-34,-28],[30,25],[-30,25]),
 tuck:four([15,8],[7,13],[13,17],[3,19]),layout:four([34,-8],[-34,-8],[5,35],[-5,35]),
 overhead:four([9,-36],[-9,-36],[3,34],[-19,18]),flyer:four([37,-14],[27,-3],[-30,15],[-27,24]),
 lounge:four([13,-23],[-15,-23],[28,17],[24,27]),splits:four([34,-12],[-35,-12],[38,13],[-37,13])};
// every dance says where the limbs go at each moment. d.b counts beats, d.f runs 0..1 through the big finish.
// "rock", "dx", "dy", "squash", "tilt" fade in and out by themselves; "turn" and "yaw" must finish where they began.
const full=v=>ease(v/.3)*ease((1-v)/.3);
const DANCES=[
 {name:'swap',go(d){const s=swapper(d.b),w=Math.sin(d.b*Math.PI),F=full(d.f);return{
   pose:mixFour(mixFour(four([31,-4],[-23,-33],[9,32],[-24,17]),four([21,-33],[-31,-4],[24,17],[-9,32]),s),SHAPE.vee,F),
   rock:w*.13*(1-F),lean:w*.28*(1-F),dx:Math.sin(d.b*Math.PI/2)*.035*(1-F),dy:-w*w*.06*(1-F)-arc(d.f)*.12,turn:ease(d.f)*Math.PI*2,tilt:-w*.12}}},
 {name:'disco',go(d){const s=swapper(d.b*.8),w=Math.sin(d.b*.8*Math.PI),F=full(d.f);return{
   pose:mixFour(mixFour(four([28,-38],[-13,11],[22,30],[-12,31]),four([-8,17],[-27,7],[12,31],[-22,30]),s),four([31,-37],[-13,11],[27,27],[-15,32]),F),
   rock:w*.1*(1-F)-.12*F,lean:w*.3*(1-F),dx:w*.04*(1-F),dy:-w*w*.035,squash:(1-w*w)*.05*(1-F),tilt:(s-.5)*.4*(1-F)-.2*F}}},
 {name:'chest',go(d){const s=swapper(d.b*2.3),F=full(d.f),shake=Math.sin(d.q*21)*F;return{
   pose:mixFour(mixFour(four([8,3],[-31,-6],[21,29],[-21,29]),four([29,-6],[-4,4],[21,29],[-21,29]),s),SHAPE.vee,F),
   rock:Math.sin(d.b*Math.PI)*.05+shake*.04,dy:.025*(1-F)-arc(d.f)*.09,squash:.07*(1-F)+(s-.5)*.03,tilt:-.3*F+shake*.05}}},
 {name:'floss',go(d){const s=swapper(d.b*1.3),F=full(d.f);return{
   pose:mixFour(mixFour(four([34,5],[19,15],[13,31],[-11,32]),four([-15,15],[-34,5],[11,32],[-13,31]),s),SHAPE.vee,F),
   rock:(s-.5)*-.34*(1-F),lean:(.5-s)*.5*(1-F),dx:(.5-s)*.08*(1-F),dy:-arc(d.f)*.13,turn:-ease(d.f)*Math.PI*2,tilt:(s-.5)*.3}}},
 {name:'robot',go(d){const steps=[four([32,-2],[-14,-26],[11,32],[-11,32]),four([14,-27],[-32,-2],[20,29],[-8,32]),four([31,-26],[-31,12],[8,32],[-20,29]),four([22,13],[-26,-25],[19,29],[-19,29])];
   const i=Math.floor(d.b*1.25),u=ease(span(d.b*1.25-i,.5,.95)),w=((i%2)?1:-1),v=-w+2*w*u;return{pose:mixFour(steps[i%4],steps[(i+1)%4],u),rock:v*.1,dx:v*.03,tilt:-v*.24,dy:-arc(u)*.025}}},
 {name:'headspin',go(d){const w=Math.sin(d.b*Math.PI),s=swapper(d.b),up=ease(span(d.q,.55,.95)),down=ease(span(d.q,d.len-.85,d.len-.4)),over=up*(1-down),spinT=ease(span(d.q,.85,d.len-.55));return{
   pose:mixFour(mixFour(four([27,8],[-27,8],[22,24],[-6,32]),four([27,8],[-27,8],[6,32],[-22,24]),s),four([13,-36],[-17,-36],[31,13],[-31,13]),over),
   turn:(up+down)*Math.PI+Math.sin(spinT*Math.PI*4)*.3*over,zoom:over*18,rock:w*.1*(1-over),dy:-w*w*.04*(1-over)-over*.045,squash:(1-w*w)*.06*(1-over)}}},
 {name:'moonwalk',go(d){const s=swapper(d.b),glide=Math.sin(d.b*Math.PI/2),F=full(d.f);return{
   pose:mixFour(mixFour(four([31,1],[-9,13],[22,31],[-3,23]),four([25,9],[-18,5],[1,23],[-23,31]),s),four([30,-35],[-12,10],[24,28],[-9,33]),F),
   dx:glide*.11*(1-F),lean:.22*(1-F),rock:-.07*(1-F),turn:ease(d.f)*Math.PI*2,dy:-arc(d.f)*.14,tilt:.18*(1-F)-.22*F}}},
 {name:'flips',go(d){const a=span(d.q,.35,1.05),z=span(d.q,d.len-1.15,d.len-.45),A=full(a),Z=full(z),w=Math.sin(d.b*Math.PI),land=ease(span(d.q,1.05,1.3))*(1-ease(span(d.q,d.len-1.2,d.len-1)));return{
   pose:mixFour(mixFour(mixFour(four([27,-5],[-27,-5],[14,31],[-14,31]),SHAPE.vee,land),SHAPE.tuck,A),SHAPE.layout,Z),
   turn:(ease(z)-ease(a))*Math.PI*2,dy:-arc(a)*.15-arc(z)*.16,squash:arc(span(d.q,.15,.4))*.1+arc(span(d.q,1,1.25))*.1,rock:w*.04}}},
 {name:'pirouette',go(d){const u=ease(span(d.q,.45,d.len-.75)),bow=arc(span(d.q,d.len-.8,d.len-.1));return{
   pose:mixFour(SHAPE.overhead,four([29,12],[-33,-7],[17,31],[-17,31]),bow),turn:u*Math.PI*2,dy:-full(span(d.q,.45,d.len-.75))*.07,rock:bow*.42,lean:bow*.5,tilt:bow*.3}}},
 {name:'kicks',go(d){const s=swapper(d.b*1.15),w=Math.sin(d.b*1.15*Math.PI),F=full(d.f);return{
   pose:mixFour(mixFour(four([30,-15],[-32,-15],[33,3],[-9,32]),four([30,-15],[-32,-15],[9,32],[-33,3]),s),SHAPE.splits,F),
   rock:(.5-s)*.24*(1-F),dy:-w*w*.07*(1-F)-arc(d.f)*.16,dx:(.5-s)*.04,tilt:(s-.5)*.2}}},
 {name:'starjump',go(d){const w=Math.sin(d.b*Math.PI),open=w*w,F=full(d.f);return{
   pose:mixFour(mixFour(four([6,-38],[-4,-38],[7,33],[-7,33]),SHAPE.star,open),SHAPE.star,F),
   dy:-open*.085*(1-F)-arc(d.f)*.1,squash:(1-open)*.08*(1-F),turn:ease(d.f)*Math.PI*2,zoom:7,tilt:-open*.14}}},
 {name:'shimmy',go(d){const j=Math.sin(d.q*15),slow=Math.sin(d.b*Math.PI*.6),F=full(d.f);return{
   pose:mixFour(four([29,1+j*7],[-29,1-j*7],[18+j*3,30],[-18+j*3,30]),four([13,-23],[-33,3],[25,27],[-12,32]),F),
   rock:j*.075*(1-F)+slow*.11,dx:slow*.065,dy:.035*Math.abs(slow)*(1-F),lean:j*.2*(1-F),tilt:-slow*.3}}},
];
// dances are dealt like cards, so you see every one before any comes back
const INK='#2a1608';
function inked(g,fill,make,w=6){g.beginPath();make();g.lineJoin='round';g.lineCap='round';if(w){g.strokeStyle=INK;g.lineWidth=w*2;g.stroke()}g.fillStyle=fill;g.fill()}
function stripe(g,col,w,make,edge=5){g.lineJoin='round';g.lineCap='round';for(const [c,lw] of edge?[[INK,w+edge*2],[col,w]]:[[col,w]]){g.beginPath();make();g.strokeStyle=c;g.lineWidth=lw;g.stroke()}}
function orb(g,x,y,r,col,w=6){inked(g,col,()=>g.arc(x,y,r,0,7),w)}
function facet(g,col,pts,w=6){inked(g,col,()=>{pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()},w)}
function starAt(g,x,y,r,col,n=5,inner=.45,w=5){facet(g,col,Array.from({length:n*2},(_,i)=>{const a=-Math.PI/2+i*Math.PI/n,q=i%2?r*inner:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]}),w)}
function treeArt(g,k,n){g.save();g.translate(0,40);g.scale(k,k);g.translate(0,-40);
 facet(g,'#8a5222',[[-8,40],[-6,4],[6,4],[9,40]]);for(const [x,y,q] of [[-20,-4,17],[20,-4,17],[0,-20,21]])orb(g,x,y,q,'#3fa344');for(const [x,y,q] of [[-20,-4,14],[20,-4,14],[0,-18,18]])orb(g,x,y,q,'#58c455',0);
 for(const [x,y] of [[-20,4],[19,2],[0,-20],[-9,-6],[11,-13],[-13,-20],[4,4]].slice(0,n)){g.save();g.translate(x,y);g.scale(.3,.3);ICONS.banana(g);g.restore()}g.restore()}
const ICONS={
 banana(g){inked(g,'#ffd827',()=>{g.moveTo(-34,-24);g.quadraticCurveTo(-18,38,40,10);g.quadraticCurveTo(4,16,-18,-28);g.closePath()});stripe(g,'#fff6a8',6,()=>{g.moveTo(-24,-10);g.quadraticCurveTo(-10,20,20,17)},0);facet(g,'#6b4a12',[[-36,-24],[-30,-37],[-19,-35],[-18,-28]],4)},
 roll(g){g.save();g.rotate(-.2);inked(g,'#fff6e0',()=>g.roundRect(-32,-32,64,64,15));for(const [x,y] of [[-15,-15],[15,-15],[0,0],[-15,15],[15,15]])orb(g,x,y,6.5,'#e5383b',0);g.restore()},
 monkey(g){for(const x of [-31,31]){orb(g,x,-2,15,'#a8693d');orb(g,x,-2,7,'#ffd6b0',0)}orb(g,0,0,32,'#a8693d');inked(g,'#ffd9b5',()=>{g.arc(-11,-5,13,0,7);g.arc(11,-5,13,0,7);g.ellipse(0,13,23,17,0,0,7)},0);for(const x of [-11,11]){orb(g,x,-5,7,INK,0);orb(g,x+2.4,-7.6,2.7,'#fff',0)}inked(g,INK,()=>{g.ellipse(0,8,4.6,3,0,0,7)},0);stripe(g,INK,3.4,()=>{g.moveTo(-4,18);g.lineTo(4,18)},0)},
 crown(g){facet(g,'#ffc928',[[-38,22],[-40,-22],[-18,-4],[0,-34],[18,-4],[40,-22],[38,22]]);facet(g,'#f29f05',[[-38,22],[38,22],[37,35],[-37,35]]);for(const [x,y,c] of [[-40,-26,'#ff5d8f'],[0,-37,'#4cc9f0'],[40,-26,'#ff5d8f']])orb(g,x,y,7,c,4);orb(g,0,12,8,'#b15cff',3)},
 map(g){facet(g,'#f5e6b8',[[-40,-28],[-14,-36],[14,-24],[40,-33],[40,28],[14,36],[-14,24],[-40,33]]);facet(g,'#e2cd93',[[-14,-36],[14,-24],[14,36],[-14,24]],0);inked(g,'#5cc14a',()=>g.ellipse(-20,-8,13,10,.5,0,7),0);inked(g,'#4cb6e8',()=>g.ellipse(24,14,11,13,-.3,0,7),0);g.setLineDash([7,7]);stripe(g,'#d4452a',5,()=>{g.moveTo(-26,18);g.quadraticCurveTo(0,0,18,-12)},0);g.setLineDash([])},
 lock(g){stripe(g,'#cfd6e2',11,()=>{g.moveTo(-18,0);g.lineTo(-18,-14);g.arc(0,-14,18,Math.PI,0);g.lineTo(18,0)});inked(g,'#ffc928',()=>g.roundRect(-30,-6,60,44,10));orb(g,0,11,7,INK,0);facet(g,INK,[[-3,13],[3,13],[5,27],[-5,27]],0)},
 pin(g){inked(g,'#ff4d5e',()=>{g.moveTo(0,40);g.bezierCurveTo(-14,14,-30,4,-30,-12);g.arc(0,-12,30,Math.PI,0);g.bezierCurveTo(30,4,14,14,0,40);g.closePath()});orb(g,0,-12,11,'#fff',4)},
 run(g){facet(g,'#cfd6e2',[[-28,-40],[-19,-40],[-19,40],[-28,40]],4);facet(g,'#6ee74a',[[-19,-36],[36,-22],[-19,-6]],5)},
 check(g){stripe(g,'#6ee74a',15,()=>{g.moveTo(-28,2);g.lineTo(-8,22);g.lineTo(30,-22)},6)},
 save(g){stripe(g,'#2f8f3a',8,()=>{g.moveTo(2,6);g.quadraticCurveTo(4,28,20,38)});for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2+.78);g.translate(0,-6);inked(g,'#4fd45a',()=>{g.moveTo(0,4);g.bezierCurveTo(-30,-10,-20,-40,0,-26);g.bezierCurveTo(20,-40,30,-10,0,4)},5);g.restore()}},
 pogo(g){stripe(g,'#ff77a8',9,()=>{g.moveTo(-22,28);for(let i=0;i<4;i++){g.lineTo(22,20-i*14);g.lineTo(-22,13-i*14)}g.lineTo(0,-30)});facet(g,'#cfd6e2',[[-30,30],[30,30],[30,40],[-30,40]],4);orb(g,0,-32,9,'#ffd23f',4)},
 jump(g){for(const y of [-20,14])facet(g,y<0?'#8dff5a':'#4fd43a',[[0,y-18],[34,y+12],[18,y+22],[0,y+6],[-18,y+22],[-34,y+12]])},
 magnet(g){stripe(g,'#ff3b46',22,()=>{g.moveTo(-23,22);g.lineTo(-23,-6);g.arc(0,-6,23,Math.PI,0);g.lineTo(23,22)},6);for(const x of [-34,12])facet(g,'#e8eef5',[[x,20],[x+22,20],[x+22,37],[x,37]],4)},
 dash(g){for(const [y,l] of [[-22,26],[2,36],[26,22]])stripe(g,'#d9f4ff',9,()=>{g.moveTo(-40,y);g.lineTo(-40+l,y)},4);facet(g,'#4cc9f0',[[-2,-30],[40,2],[-2,34],[8,2]])},
 moon(g){inked(g,'#ffe98a',()=>{g.arc(0,0,36,.75,Math.PI*2-.75,false);g.bezierCurveTo(-8,-26,-8,26,Math.cos(.75)*36,Math.sin(.75)*36);g.closePath()});orb(g,-18,10,5,'#e8c850',0);orb(g,-16,-14,3.5,'#e8c850',0);starAt(g,28,-6,10,'#fff',4,.35,3)},
 stretch(g){stripe(g,'#ff77b7',12,()=>{g.moveTo(-22,0);g.quadraticCurveTo(0,10,22,0)});for(const s of [-1,1])facet(g,'#ff77b7',[[s*42,0],[s*18,-24],[s*18,24]])},
 reel(g){stripe(g,'#d9a85a',10,()=>{g.moveTo(0,-40);g.lineTo(0,40)});for(const [y,d] of [[-18,-1],[18,1]])facet(g,'#fff36b',[[16,y-d*10],[40,y-d*10],[28,y+d*18]],5);orb(g,0,2,13,'#a8693d',5)},
 web(g){stripe(g,'#fff',4,()=>{for(let i=0;i<8;i++){g.moveTo(0,0);g.lineTo(Math.cos(i*.785)*40,Math.sin(i*.785)*40)}for(const r of [14,27]){g.moveTo(r,0);for(let i=1;i<=8;i++)g.lineTo(Math.cos(i*.785)*r,Math.sin(i*.785)*r)}},3);orb(g,0,0,7,'#ff4d5e',3)},
 slice(g){g.save();g.rotate(.78);facet(g,'#eef4ff',[[-8,14],[-8,-32],[0,-46],[8,-32],[8,14]]);facet(g,'#ffc928',[[-22,12],[22,12],[22,22],[-22,22]],4);facet(g,'#c0303c',[[-6,22],[6,22],[6,42],[-6,42]],4);g.restore()},
 howl(g){facet(g,'#ff9d3c',[[-38,-12],[-20,-12],[2,-32],[2,32],[-20,12],[-38,12]]);for(const r of [16,30])stripe(g,'#ffe6b0',7,()=>{g.arc(4,0,r,-.9,.9)})},
 sight(g){stripe(g,'#2ee6ff',8,()=>g.arc(0,0,27,0,7));stripe(g,'#2ee6ff',7,()=>{for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(x*17,y*17);g.lineTo(x*40,y*40)}},4);orb(g,0,0,8,'#ff3df0',4)},
 gold(g){for(const [x,y] of [[-14,16],[16,10],[0,-16]]){orb(g,x,y,22,'#ffc928',5);orb(g,x,y,13,'#ffe27a',0);starAt(g,x,y,9,'#e59b00',5,.45,0)}},
 cape(g){inked(g,'#e5383b',()=>{g.moveTo(-18,-30);g.lineTo(18,-30);g.bezierCurveTo(24,0,34,18,42,36);g.quadraticCurveTo(26,24,14,34);g.quadraticCurveTo(0,22,-14,34);g.quadraticCurveTo(-26,24,-42,36);g.bezierCurveTo(-34,18,-24,0,-18,-30);g.closePath()});stripe(g,'#ffd23f',9,()=>{g.moveTo(-18,-30);g.quadraticCurveTo(0,-20,18,-30)},4)},
 slow(g){orb(g,0,4,34,'#ffd23f');orb(g,0,4,25,'#fff8e0',0);facet(g,'#ffd23f',[[-7,-40],[7,-40],[7,-30],[-7,-30]],4);stripe(g,INK,6,()=>{g.moveTo(0,-13);g.lineTo(0,4);g.lineTo(14,12)},0)},
 gravflip(g){stripe(g,INK,3.5,()=>{g.moveTo(-17,10);g.quadraticCurveTo(-8,24,0,38);g.moveTo(17,10);g.quadraticCurveTo(8,24,0,38);g.moveTo(0,2);g.lineTo(0,38)},0);for(const [x,y,c] of [[-18,-6,'#ff4d6d'],[18,-6,'#4cc9f0'],[0,-18,'#ffd23f']]){inked(g,c,()=>g.ellipse(x,y,15,18,0,0,7),5);orb(g,x-5,y-7,3.4,'#ffffff',0)}},
 cannon(g){g.save();g.translate(-2,0);g.rotate(-.55);inked(g,'#4a5568',()=>g.roundRect(-26,-17,64,34,13));facet(g,'#2d3441',[[28,-21],[42,-21],[42,21],[28,21]],4);stripe(g,'#9aa8bd',5,()=>{g.moveTo(-16,-8);g.lineTo(20,-8)},0);g.restore();orb(g,-8,22,17,'#a8693d',5);orb(g,-8,22,6,'#ffd9b5',0);starAt(g,31,-30,12,'#ffb703',7,.5,3)},
 shroom(g){inked(g,'#fff1d8',()=>g.roundRect(-16,-2,32,40,12));inked(g,'#f0447a',()=>{g.moveTo(-42,6);g.bezierCurveTo(-38,-46,38,-46,42,6);g.quadraticCurveTo(0,18,-42,6)});for(const [x,y,r] of [[-22,-10,7],[3,-23,8],[24,-6,6]])orb(g,x,y,r,'#fff6e8',0)},
 slam(g){g.save();g.rotate(.55);facet(g,'#b5793c',[[-6,-10],[6,-10],[6,42],[-6,42]]);inked(g,'#9aa8bd',()=>g.roundRect(-30,-36,60,30,7));stripe(g,'#e6edf7',5,()=>{g.moveTo(-20,-28);g.lineTo(18,-28)},0);g.restore();starAt(g,-26,26,13,'#ffd23f',6,.45,3)},
 dare(g){stripe(g,'#fff',8,()=>g.arc(0,2,31,-.4,Math.PI*1.45),4);facet(g,'#fff',[[2,-42],[26,-27],[2,-13]],4);starAt(g,0,3,21,'#ffd23f')},
 comet(g){for(const [c,w,y] of [['#5a8bff',13,-8],['#7de8ff',9,10],['#fff',5,24]])stripe(g,c,w,()=>{g.moveTo(-40,y+16);g.lineTo(4,y-12)},3);starAt(g,14,-12,28,'#ffe45c')},
 gear(g){facet(g,'#e8eef5',Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,r=(i%4<2)?40:29;return[Math.cos(a-.09)*r,Math.sin(a-.09)*r]}));orb(g,0,0,13,'#4a5a52',5)},
 crate(g){inked(g,'#c9843f',()=>g.roundRect(-34,-34,68,68,10));for(const y of [-14,10])stripe(g,'#8a5222',5,()=>{g.moveTo(-30,y);g.lineTo(30,y)},0);for(const x of [-24,24])stripe(g,'#e8b878',8,()=>{g.moveTo(x,-31);g.lineTo(x,31)},3);starAt(g,0,0,21,'#ffe45c',5,.46,4)},
 token(g){orb(g,0,0,38,'#ffb703');orb(g,0,0,28,'#ffd84a',3);starAt(g,0,1,19,'#fff6c0',5,.46,3.5);stripe(g,'#fff6c0',5,()=>{g.arc(0,0,31,3.5,4.5)},0)},
 heart(g){inked(g,'#ff4d6a',()=>{g.moveTo(0,38);g.bezierCurveTo(-60,-2,-38,-46,0,-18);g.bezierCurveTo(38,-46,60,-2,0,38);g.closePath()});stripe(g,'#ffd0da',7,()=>{g.arc(-17,-10,11,3.3,4.7)},0)},
 bubble(g){inked(g,'#9be8ff',()=>g.arc(0,0,37,0,7));stripe(g,'#ffffff',7,()=>g.arc(0,0,25,3.3,4.6),0);orb(g,16,16,5,'#ffffff',0)},
 tree1(g){treeArt(g,.72,2)},tree2(g){treeArt(g,.9,4)},tree3(g){treeArt(g,1,7)},
 flex(g){inked(g,'#a8693d',()=>{g.moveTo(-40,28);g.lineTo(-34,-22);g.quadraticCurveTo(-30,-42,-10,-38);g.quadraticCurveTo(4,-34,-4,-20);g.lineTo(-14,-12);g.lineTo(-12,4);g.bezierCurveTo(4,-22,40,-14,40,12);g.quadraticCurveTo(38,38,4,38);g.lineTo(-28,38);g.quadraticCurveTo(-40,38,-40,28);g.closePath()});stripe(g,'#e0a878',6,()=>g.arc(14,14,15,3.9,5.4),0)},
 gust(g){for(const [y,x,r] of [[-14,16,13],[6,28,0],[22,8,11]])stripe(g,'#9be8ff',8,()=>{g.moveTo(-38,y);g.lineTo(x,y);if(r)g.arc(x,y+(y<0?-r:r),r,y<0?1.57:-1.57,y<0?-2.6:2.6,y<0)},4)},
 zap(g){inked(g,'#ffe45c',()=>{for(const [x,y] of [[8,-44],[-28,6],[-4,6],[-12,44],[28,-10],[4,-10],[20,-44]])g.lineTo(x,y);g.closePath()})},
 plume(g){inked(g,'#e6dcff',()=>{g.moveTo(-26,30);g.bezierCurveTo(-36,-8,-4,-42,34,-40);g.bezierCurveTo(38,-4,12,30,-26,30);g.closePath()});stripe(g,'#8a63d8',5,()=>{g.moveTo(-38,42);g.quadraticCurveTo(-10,8,20,-24)},0)},
 chute(g){inked(g,'#6fcf4a',()=>{g.moveTo(-42,-4);g.quadraticCurveTo(-34,-42,0,-42);g.quadraticCurveTo(34,-42,42,-4);g.quadraticCurveTo(20,-16,0,-6);g.quadraticCurveTo(-20,-16,-42,-4);g.closePath()});stripe(g,'#fff0cf',4,()=>{g.moveTo(-36,-4);g.lineTo(0,34);g.lineTo(36,-4);g.moveTo(0,-4);g.lineTo(0,34)},3);orb(g,0,34,9,'#a8693d')},
 updraft(g){for(const [x,y] of [[-20,12],[20,12],[0,-8]])stripe(g,x?'#9be8ff':'#ffffff',9,()=>{g.moveTo(x,y+26);g.lineTo(x,y-22);g.moveTo(x-13,y-8);g.lineTo(x,y-24);g.lineTo(x+13,y-8)},4)},
 cloudy(g){inked(g,'#ffffff',()=>{g.moveTo(-26,26);g.arc(-24,10,17,1.7,4.6);g.arc(-2,-8,23,3.4,5.9);g.arc(24,8,18,4.9,8);g.closePath()});stripe(g,'#c79bff',5,()=>g.arc(-2,-6,13,3.4,5),0)},
 leafy(g){inked(g,'#5cc443',()=>{g.moveTo(-26,34);g.bezierCurveTo(-46,-8,-14,-42,36,-38);g.bezierCurveTo(42,8,14,40,-26,34);g.closePath()});stripe(g,'#2f7a24',5,()=>{g.moveTo(-36,42);g.quadraticCurveTo(-10,8,20,-20)},0);stripe(g,'#ffffff',7,()=>{g.moveTo(6,8);g.lineTo(6,30);g.moveTo(-5,19);g.lineTo(17,19)},4)},
 syrup(g){inked(g,'#f6a21a',()=>{g.moveTo(0,-42);g.bezierCurveTo(12,-18,30,-4,30,14);g.bezierCurveTo(30,50,-30,50,-30,14);g.bezierCurveTo(-30,-4,-12,-18,0,-42);g.closePath()});stripe(g,'#fff0b8',7,()=>g.arc(0,14,17,2.2,3.3),0)},
 leafshield(g){inked(g,'#3f9a34',()=>{g.moveTo(0,-42);g.quadraticCurveTo(18,-30,36,-30);g.bezierCurveTo(38,8,24,28,0,42);g.bezierCurveTo(-24,28,-38,8,-36,-30);g.quadraticCurveTo(-18,-30,0,-42);g.closePath()});stripe(g,'#d8f26a',5,()=>{g.moveTo(0,-26);g.lineTo(0,28);for(const y of [-12,4,18]){g.moveTo(0,y+6);g.lineTo(-17,y-7);g.moveTo(0,y+6);g.lineTo(17,y-7)}},3)},
 fur(g){inked(g,'#4a9be8',()=>{g.moveTo(0,-42);g.quadraticCurveTo(18,-30,36,-30);g.bezierCurveTo(38,8,24,28,0,42);g.bezierCurveTo(-24,28,-38,8,-36,-30);g.quadraticCurveTo(-18,-30,0,-42);g.closePath()});for(const x of [-17,17])orb(g,x,0,7,'#a8693d',4);orb(g,0,2,16,'#a8693d',4);orb(g,0,7,9,'#ffd9b5',0);for(const x of [-6,6])orb(g,x,-2,2.6,INK,0)},
 star(g){starAt(g,0,3,42,'#ffd23f',5,.48,6)},
 fuel(g){facet(g,'#ffd23f',[[-8,-44],[12,-44],[12,-30],[-8,-30]],4);inked(g,'#ef4b3c',()=>g.roundRect(-30,-32,60,70,12));inked(g,'#fff1d6',()=>{g.moveTo(0,-18);g.bezierCurveTo(26,12,14,26,0,26);g.bezierCurveTo(-14,26,-26,12,0,-18);g.closePath()},3)},
 radar(g){orb(g,0,0,38,'#1f6b4a');for(const r of [26,13])stripe(g,'#7dffb0',4,()=>g.arc(0,0,r,0,7),0);facet(g,'#7dffb0',[[0,0],[36,-14],[24,-30]],0);orb(g,-14,12,6,'#ffe45c',3)},
 chalk(g){for(const [x,y,r] of [[-22,8,19],[20,12,18],[0,-6,24],[2,22,17]])orb(g,x,y,r,'#f4f1e8',4);for(const [x,y,r] of [[-30,-24,5],[24,-28,7],[6,-38,4]])orb(g,x,y,r,'#ffffff',3)},
 target(g){orb(g,0,0,38,'#ef4b3c');orb(g,0,0,25,'#fff1d6',3);orb(g,0,0,12,'#ef4b3c',3);stripe(g,'#ffd23f',7,()=>{g.moveTo(2,-2);g.lineTo(34,-34)},4)},
 gift(g){inked(g,'#7b4fe0',()=>g.roundRect(-32,-10,64,48,7));inked(g,'#9a6cff',()=>g.roundRect(-38,-24,76,18,6));facet(g,'#ffd23f',[[-8,-24],[8,-24],[8,38],[-8,38]],3);for(const d of [-1,1])inked(g,'#ffd23f',()=>g.ellipse(d*15,-33,15,9,d*.5,0,7),4)},
 bunch(g){for(const [a,x] of [[-.45,-12],[0,2],[.45,16]]){g.save();g.translate(x,2);g.rotate(a);g.scale(.78,.78);ICONS.banana(g);g.restore()}},
 hut(g){facet(g,'#8a5222',[[-7,20],[7,20],[10,44],[-10,44]],4);inked(g,'#c98a4a',()=>g.roundRect(-27,-12,54,32,3),5);inked(g,'#5a2e10',()=>g.roundRect(-8,0,16,20,4),0);facet(g,'#58b546',[[-40,-10],[0,-42],[40,-10]],5);inked(g,'#b8773a',()=>g.roundRect(-38,18,76,9,3),4)},
 gadget(g){facet(g,'#e8eef5',Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,r=(i%4<2)?40:29;return[Math.cos(a-.12)*r,Math.sin(a-.12)*r]}));orb(g,0,0,17,'#ffb703',4)},
 none(g){orb(g,0,0,18,'#cfd6e2')},
};
function drawIcon(g,name,x,y,size){g.save();g.translate(x,y);g.scale(size/100,size/100);(ICONS[name]||ICONS.none)(g);g.restore()}
// draw something off to one side, find where its paint really landed, and put the middle of that at x, y
function centred(g,x,y,maxW,maxH,draw){
 const S_=256,a=document.createElement('canvas');a.width=a.height=S_;const q=a.getContext('2d',{willReadFrequently:true});q.translate(S_/2,S_/2);draw(q);
 const d=q.getImageData(0,0,S_,S_).data;let l=S_,r=0,u=S_,b=0;
 for(let j=0;j<S_;j++)for(let i=0;i<S_;i++)if(d[(j*S_+i)*4+3]>6){if(i<l)l=i;if(i>r)r=i;if(j<u)u=j;if(j>b)b=j}
 if(r<l)return;const w=r-l+1,h=b-u+1,k=Math.min(1,maxW/w,maxH/h);
 g.drawImage(a,l,u,w,h,x-w*k/2,y-h*k/2,w*k,h*k);
}
const iconCache={};
function iconURL(name){
 if(!iconCache[name]){const c=document.createElement('canvas');c.width=c.height=128;
  centred(c.getContext('2d'),64,64,124,124,g=>drawIcon(g,name,0,0,128));iconCache[name]=c.toDataURL()}
 return iconCache[name];
}
const ico=name=>`<i class="ico" style="background-image:url(${iconURL(name)})"></i>`;
// text with icons in it, written like 'Buy · 30 {banana}'; only touches the page when it changes
const PLAIN_FUR=MONKEYS.find(k=>k.id==='coco');
const box_=(g,x,y,w,h,col,r=0)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const VINES={lucky:'Clover Vine',bounce:'Bungee',monkeyman:'Hero Cable',spider:'Spider Silk',magnet:'Magnet Beam',slam:'Lightning',pogo:'Spring',reel:'Rope',blade:'Red Ribbon',dare:'Party Flags',stretch:'Bubble Gum',dash:'Speed Line',tick:'Clock Chain',moon:'Moon Magic',midas:'Gold',cannon:'Fire',shroom:'Seaweed',flip:'Helix',comet:'Comet Tail'};
const GIANTS=[
 {n:24,name:'Bongo',title:'Big Bongo',fur:'#5d6477',dark:'#3c4152',skin:'#c9a58a',throws:['boulder'],k:2.7,hp:26,pay:300},
 {n:34,name:'Rusty',title:'Bongo is back!',fur:'#b4522a',dark:'#7c3216',skin:'#f0bd8c',hat:'hardhat',throws:['saw','boulder'],k:2.9,hp:37,pay:500},
 {n:49,name:'Royal',title:'King Bongo',fur:'#e2a320',dark:'#a56c08',skin:'#ffe3ae',hat:'crown',throws:['coconut','boulder','coconut'],k:3.1,hp:50,pay:800}];
const addItem=it=>{ITEMS.push(it);ITEM[it.slot+':'+it.id]=it};
for(const [id,name,price,fur,dark,skin] of [['brown','Classic Brown',0,PLAIN_FUR.fur,PLAIN_FUR.dark,PLAIN_FUR.skin],['sand','Sandy Fur',10,'#d9b26f','#a47c3c','#fff0cf'],['coal','Midnight Fur',12,'#3a3d4c','#20222e','#e3c3a4'],['snow','Snowy Fur',15,'#eef2f8','#b4bfd0','#ffdcc6'],['rust','Ginger Fur',15,'#d4632a','#8f3a12','#ffe0b8'],['sky','Sky Fur',22,'#4aa8e8','#23699f','#ffe6cf'],['mint','Mint Fur',22,'#4fc99a','#248262','#fff0d2'],['berry','Berry Fur',25,'#c0408a','#7c1f57','#ffdbe6'],['grape','Grape Fur',25,'#8a5be0','#53309a','#f2dcff'],
 ['choco','Chocolate Fur',10,'#5b3420','#36190c','#e6b88c'],['silver','Silver Fur',18,'#9aa4b2','#5f6978','#f4e3d6'],['peach','Peach Fur',18,'#ffb38a','#cf7550','#fff0e0'],['lime','Lime Fur',28,'#9bd63c','#5c8f1c','#fbf6d2'],['cherry','Cherry Fur',28,'#d8323f','#8a1523','#ffdccb'],['bubblegum','Bubblegum Fur',30,'#ff8fc4','#cc4f8c','#fff0f4'],['ocean','Ocean Fur',30,'#2456c9','#142f7a','#dbe8ff'],['teal','Teal Fur',32,'#1fa3a3','#0f6068','#dcf7ee'],['lemon','Lemon Fur',35,'#ffd93b','#c9930f','#fff8dc'],['lilac','Lilac Fur',35,'#c7a6f5','#8a68c4','#fdeeff'],['gold','Golden Fur',75,'#f0b41e','#a06c00','#fff3c0']])
 addItem({slot:'look',id,name,price,k:{id:'me',fur,dark,skin,acc:'#c9a27a',gear:'none'}});
for(const k of MONKEYS)if(VINES[k.id])addItem({slot:'swing',id:k.id,name:VINES[k.id],price:Math.max(15,Math.round(k.cost*.4/5)*5)});
for(const id in STYLES)addItem({slot:'style',id,name:STYLES[id].name,price:Object.keys(STYLES).indexOf(id)-9,free:true});
for(const it of ITEMS)if(!it.free&&!it.lv)it.price=Math.round(it.price*4/5)*5; // everything to wear costs four times what its table says
for(const [stage,id,name,fur,dark,skin] of [[1,'leafy','Leafy Fur','#4a9a3c','#1f5426','#eef7c4'],[4,'cosmic','Cosmic Fur','#33268a','#150f45','#8ff0ff'],[7,'diamond','Diamond Fur','#c9f4ff','#62b4dd','#ffffff']])
 addItem({slot:'look',id,name,price:9000+stage,tree:stage,k:{id:'me',fur,dark,skin,acc:'#c9a27a',gear:'none'}});
GIANTS.forEach((g,i)=>addItem({slot:'look',id:'giant'+i,name:g.name,price:9200+i,beat:i,k:{id:'me',fur:g.fur,dark:g.dark,skin:g.skin,acc:'#c9a27a',gear:'none'}}));
for(const [id,name,cost,fur,dark,skin] of [['rgold','Rose Gold Fur',2400,'#e8a09a','#a85a5c','#fff0ea'],['lava','Lava Fur',2800,'#3a1712','#1c0906','#ff8a2a'],['toxic','Toxic Fur',2800,'#25302a','#101813','#9dff3d'],['candyfur','Candy Fur',2400,'#ff8fd0','#c04a96','#c8f7ff'],['storm','Storm Fur',3000,'#38507a','#1a2745','#ffe66d'],['jade','Jade Fur',3000,'#1f8f74','#0d4c3f','#ffe9a8'],['ghostfur','Ghost Fur',3400,'#e9eeff','#9ea9d8','#b9a6ff'],['royalfur','Royal Fur',3800,'#5a1f9a','#2e0c55','#ffd23f'],['sunset','Sunset Fur',2800,'#ff7043','#a5306a','#ffe08a'],['void','Void Fur',4200,'#0d0b16','#000004','#ff3df0'],['neonfur','Neon Fur',3400,'#1b1440','#0b0722','#3dffcf'],['ruby','Ruby Fur',3200,'#b3122e','#5f0416','#ffc9b8'],['emerald','Emerald Fur',3200,'#0f9d58','#06522d','#e8ffd0'],['amethyst','Amethyst Fur',3200,'#7d3fd1','#3f1878','#ffd9fb'],['midgold','Midnight Gold Fur',3800,'#17203f','#090e20','#ffc93d'],['coralfur','Coral Fur',2600,'#ff7f6b','#b9402f','#fff1d6'],['arctic','Arctic Fur',2600,'#d6f1ff','#83b7d6','#5b7fa8'],['zombie','Zombie Fur',2800,'#7fa06a','#43583a','#d9b8e6'],['ink','Ink Fur',3000,'#1f2d3a','#0c141b','#f7f3e8']])
 addItem({slot:'look',id,name,price:9300+cost/100,cost,rare:true,k:{id:'me',fur,dark,skin,acc:'#c9a27a',gear:'none'}});
for(const [id,name,cost,cols,shape] of [['rubytrail','Ruby Trail',2400,['#ff2e4d','#ff9db0','#c1002c'],'gem'],['emeraldtrail','Emerald Trail',2400,['#1fd07a','#b8ffd9','#0b8f50'],'gem'],['pinkfire','Pink Fire Trail',3000,['#ff3da5','#ffc2e6','#a81fff'],'fire'],['greenfire','Green Fire Trail',3000,['#6bff3d','#e9ffb0','#12b34a'],'fire'],['snowstar','Frost Star Trail',2800,['#bff2ff','#ffffff','#6ac8ff'],'star'],['rainbowstar','Rainbow Star Trail',4000,['#ff5d5d','#ffd23f','#5dff8a','#5db8ff','#c77dff'],'star'],['goldnotes','Golden Notes Trail',2600,['#ffd23f','#fff3b0','#ffa51f'],'note'],['heartstorm','Heart Storm Trail',2600,['#ff2e63','#ff9ec4','#ffffff'],'heart'],['monarch','Monarch Trail',2800,['#ff8a1c','#ffd23f','#3a1c08'],'butterfly'],['thunderbolt','Thunder Trail',3200,['#ffe94a','#8fd4ff','#ffffff'],'bolt'],['goldpaws','Golden Paws Trail',2600,['#f0b41e','#ffe9a0','#a06c00'],'paw'],['moonbubbles','Moon Bubble Trail',2600,['#cdbdff','#8fe9ff','#ffffff'],'bubble'],['blizzard','Blizzard Trail',2800,['#ffffff','#bfe9ff','#7cc7ff'],'snow'],['stardust','Stardust Trail',3400,['#fff6c0','#ffb8f0','#a8c8ff'],'sparkle'],['lavadrops','Lava Drop Trail',3200,['#ff3d00','#ffb300','#ffef8a'],'drop']])
 addItem({slot:'trail',id,name,price:9300+cost/100,cost,rare:true,icon:'',cols,shape});
for(const [id,name,cost,col,shine,soft] of [['infernowings','Inferno Wings',6000,'#7a0f12','#ff7a1a'],['frostwings','Frost Wings',6000,'#7fd4ff','#d8f6ff'],['venomwings','Venom Wings',5500,'#2c6b1a','#b6ff3d'],['goldwings','Golden Wings',7500,'#ffb81f','#fff0a0'],['shadowwings','Shadow Wings',6500,'#15101f','#a24dff'],['sakurawings','Sakura Wings',5500,'#ffb3d1','#ff6fa8',1],['oceanwings','Ocean Wings',5500,'#1c74c9','#8ff0ff'],['cottonwings','Cotton Candy Wings',5500,'#ffc4ef','#9fe8ff',1],['moonwings','Moonlight Wings',6500,'#dfe6ff','#b9c6ff',1],['emberwings','Ember Wings',6000,'#2a1613','#ff5a1f']])
 addItem({slot:'back',id,name,price:9300+cost/100,cost,rare:true,star:true,draw:(c,t)=>{glow(c,-24,-6,34,shine,.45+.2*Math.sin(t*4));wing(c,t,col,!soft);for(let i=0;i<4;i++)star(c,-17-i*6,-14+Math.sin(t*3+i*2)*5,2.4,shine,false)}});
for(const [id,name,cost,base,shine] of [['blazehalo','Blazing Halo',5000,'halo','#ff7a1a'],['starwizard','Star Wizard Hat',5500,'wizard','#a8c8ff'],['stormhelm','Storm Helm',5500,'viking','#7de8ff'],['frostcrown','Frozen Crown',6500,'icecrown','#8ff0ff'],['ghostpirate','Ghost Pirate Hat',5500,'pirate','#7dffb8'],['luckytop','Lucky Top Hat',5000,'tophat','#ffd23f']])
 addItem({slot:'hat',id,name,price:9300+cost/100,cost,rare:true,star:true,draw:(c,t)=>{glow(c,0,-26,32,shine,.6+.2*Math.sin(t*4));ITEM['hat:'+base].draw(c,t);for(let i=0;i<5;i++){const a=t*1.6+i*1.257;star(c,Math.cos(a)*24,-27+Math.sin(a)*8,2.6+Math.sin(t*5+i)*.7,shine,false)}}});
addItem({slot:'trail',id:'galaxy',name:'Galaxy Trail',price:9100,legend:'trail',icon:'',cols:['#8f6bff','#ff7ae0','#7de8ff','#ffffff'],shape:'gem'});
addItem({slot:'back',id:'galaxywings',name:'Galaxy Wings',price:9100,legend:'wings',draw:(c,t)=>{glow(c,-24,-6,34,'#8f6bff',.5+.2*Math.sin(t*4));wing(c,t,'#34239c',true);for(let i=0;i<5;i++)star(c,-16-i*6,-14+Math.sin(i*2.3+t*2)*9,2.2+Math.sin(t*5+i*2),i%2?'#ffffff':'#ff9df0',false,4,.25)}});
addItem({slot:'hat',id:'jungleking',name:'Jungle King Crown',price:9100,legend:'crown',draw:(c,t)=>{glow(c,0,-28,30,'#ffb21a',.6+.2*Math.sin(t*5));for(let i=0;i<3;i++){const x=(i-1)*9,h=9+Math.sin(t*9+i*2)*3;poly(c,[[x-4,-31],[x,-34-h],[x+4,-31]],i%2?'#ffe45c':'#ff8a1c')}ITEM['hat:crown'].draw(c,t)}});
addItem({slot:'look',id:'templegold',name:'Temple Gold Fur',price:9004,temple:true,k:{id:'me',fur:'#ffc81f',dark:'#c27a00',skin:'#fff3c2',acc:'#c9a27a',gear:'none'}});
addItem({slot:'trail',id:'firefly',name:'Firefly Trail',price:9003,tree:2,icon:'',cols:['#e4ff5a','#a6ff3d','#fff9b0'],shape:'star'});
addItem({slot:'trail',id:'blueflame',name:'Blue Flame Trail',price:9007,tree:5,icon:'',cols:['#2f7bff','#7de8ff','#4b3dff'],shape:'fire'});
addItem({slot:'back',id:'treetopwings',name:'Treetop Wings',price:9008,tree:8,draw:(c,t)=>{glow(c,-24,-6,34,'#8ee04a',.45+.2*Math.sin(t*4));wing(c,t,'#3f8a2e',false);for(let i=0;i<4;i++)star(c,-17-i*6,-14+Math.sin(t*3+i*2)*5,2.4,'#ffe066',false)}});
addItem({slot:'hat',id:'treetopcrown',name:'Treetop Crown',price:9010,tree:10,draw:(c,t)=>{glow(c,0,-28,32,'#ffe066',.6+.2*Math.sin(t*4));ITEM['hat:crown'].draw(c,t);for(let i=0;i<5;i++){c.save();c.translate(-14+i*7,-25+Math.abs(i-2)*1.2);c.rotate((i-2)*.45);c.fillStyle=i%2?'#8ee04a':'#4fae35';c.beginPath();c.ellipse(0,-4,2.6,5.5,0,0,7);c.fill();c.restore()}}});
const solid=(g,col,...p)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()};
const roundLit=(g,x,w,col)=>{const q=g.createLinearGradient(x-w/2,0,x+w/2,0);q.addColorStop(0,shade(col,20));q.addColorStop(.35,shade(col,8));q.addColorStop(1,shade(col,-30));return q};
const dome=(g,x,y,r,col,squash=1)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,r,r*squash,0,Math.PI,Math.PI*2);g.fill()};
const hexagon=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+Math.cos(k*1.0472+.5236)*r,y+Math.sin(k*1.0472+.5236)*r);g.closePath();g.fill()};
const cog=(g,x,y,r,col,turn=0,teeth=10)=>{g.fillStyle=col;g.beginPath();for(let k=0;k<teeth*4;k++){const a=turn+k*Math.PI/(teeth*2),q=k%4<2?r:r*.82;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.arc(x,y,r*.3,0,7,true);g.fill('evenodd')};
const clockFace=(g,x,y,r,K,time)=>{disc(g,x,y,r*1.14,K('#8a5a20'));disc(g,x,y,r,K('#fff0cc'));for(let k=0;k<12;k++)path(g,K('#5a3418'),r*.07,()=>{const a=k*.5236;g.moveTo(x+Math.cos(a)*r*.76,y+Math.sin(a)*r*.76);g.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9)});
 for(const [a,l,w] of [[time,.52,.12],[time*12,.74,.07]])path(g,K('#3a1c10'),r*w,()=>{g.moveTo(x,y);g.lineTo(x+Math.sin(a)*r*l,y-Math.cos(a)*r*l)});disc(g,x,y,r*.1,K('#c8301e'))};
const bananaBig=(g,x,y,L,a,K)=>{g.save();g.translate(x,y);g.rotate(a);const body=(q,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(-L*.5,-L*.16);g.quadraticCurveTo(0,L*(.3+q*.12),L*.5,-L*.2);g.quadraticCurveTo(L*.05,L*(.08-q*.05),-L*.5,-L*.16);g.fill()};
 body(1.6,K('#a8700c'));body(1,K('#ffcf2a'));g.fillStyle=K('#fff09a');g.beginPath();g.moveTo(-L*.36,-L*.06);g.quadraticCurveTo(0,L*.2,L*.36,-L*.09);g.quadraticCurveTo(0,L*.13,-L*.36,-L*.06);g.fill();for(const [ex,ey] of [[-.5,-.17],[.5,-.21]])disc(g,L*ex,L*ey,L*.035,K('#5a3a10'));g.restore()};
const sailsOf=(g,x,y,L,turn,wood,cloth)=>{for(let k=0;k<4;k++){g.save();g.translate(x,y);g.rotate(turn+k*Math.PI/2);box_(g,-L*.02,-L,L*.04,L,wood);box_(g,L*.02,-L*.97,L*.2,L*.72,cloth,2);for(let q=1;q<5;q++)box_(g,L*.02,-L*.97+q*L*.144,L*.2,L*.012,wood);g.restore()}disc(g,x,y,L*.07,wood)};
const RAINBOW=['#ff5d6c','#ff9f3e','#ffe04a','#6ede7a','#4cb8ff','#a87bff'];
const bowOf=(g,x,y,r,w,K)=>{g.lineCap='butt';RAINBOW.forEach((col,k)=>{g.strokeStyle=K(col);g.lineWidth=w+1;g.beginPath();g.arc(x,y,r-k*w,Math.PI,Math.PI*2);g.stroke()})};
const ART={
 moon(g,x,top,b,s,R,K,i){
  if(i%3===0){const r=78*s,y=b-60*s;box_(g,x-r*1.1,y,r*2.2,b-y,K('#8a93ad'));box_(g,x-r*1.1,y,r*2.2,9*s,K('#dfe6f6'));dome(g,x,y,r,roundLit(g,x,r*2,K('#8ec8e8')));path(g,K('#eaf6ff'),3*s,()=>{for(const q of [-.5,0,.5]){g.moveTo(x+q*r*1.6,y);g.quadraticCurveTo(x+q*r*1.2,y-r*.8,x,y-r)}});for(let k=-1;k<2;k++)box_(g,x+k*40*s-10*s,y+22*s,20*s,16*s,K('#ffd76a'),4*s)}
  else if(i%3===1){const w=34*s,y=top+40;solid(g,K('#c8404a'),x-w,b,x-w*.8,b-130*s,x-w*2.1,b);solid(g,K('#a02c3c'),x+w,b,x+w*.8,b-130*s,x+w*2.1,b);g.fillStyle=roundLit(g,x,w*2,K('#e8edf8'));g.beginPath();g.moveTo(x-w,b);g.lineTo(x-w,y+80*s);g.quadraticCurveTo(x-w,y+20*s,x,y-30*s);g.quadraticCurveTo(x+w,y+20*s,x+w,y+80*s);g.lineTo(x+w,b);g.fill();g.fillStyle=K('#c8404a');g.beginPath();g.moveTo(x-w*.72,y+20*s);g.quadraticCurveTo(x-w*.3,y-14*s,x,y-32*s);g.quadraticCurveTo(x+w*.3,y-14*s,x+w*.72,y+20*s);g.fill();disc(g,x,y+72*s,16*s,K('#5a6488'));disc(g,x,y+72*s,11*s,K('#8ee0ff'));box_(g,x-w,b-120*s,w*2,10*s,K('#c8404a'))}
  else{const y=b-(120+R()*90)*s;for(let k=0;k<4;k++)egg(g,x+(k-1.5)*62*s,b-4,(48+R()*30)*s,(28+R()*26)*s,shade(K('#9098b0'),k%2?-8:8));path(g,K('#aab4cc'),8*s,()=>{g.moveTo(x,b);g.lineTo(x,y)});g.save();g.translate(x,y);g.rotate(-.6);g.fillStyle=K('#dfe6f6');g.beginPath();g.ellipse(0,0,52*s,29*s,0,0,Math.PI);g.fill();egg(g,0,0,52*s,10*s,K('#8a93ad'));path(g,K('#dfe6f6'),3*s,()=>{g.moveTo(0,0);g.lineTo(0,-44*s)});disc(g,0,-46*s,6*s,K('#ff5a5a'));g.restore()}},
 alien(g,x,top,b,s,R,K,i){const col=['#4fe0a0','#ff7ad0','#ffb04a','#7ad8ff'][i%4],stem=K('#3a8a90');
  if(i%2){for(let k=0;k<3;k++){const px=x+(k-1)*46*s,y=top+(k===1?0:80*s)+R()*40,l=(R()-.5)*70*s,r=(k===1?34:22)*s;for(const [w,q] of [[20,-30],[13,0],[4,34]])path(g,shade(stem,q),w*s,()=>{g.moveTo(px,b);g.bezierCurveTo(px-l,b-120,px+l*1.6,y+110,px+l,y)});disc(g,px+l,y,r*1.16,shade(K(col),-40));disc(g,px+l,y,r,K('#f6fff0'));disc(g,px+l-r*.15,y+r*.05,r*.55,K(col));disc(g,px+l-r*.15,y+r*.05,r*.28,K('#1c1030'));disc(g,px+l-r*.35,y-r*.25,r*.16,'#ffffffcc')}}
  else{const w=62*s,y=top+70;for(const [q,k] of [[30,-26],[22,4]])path(g,shade(stem,k),q*s,()=>{g.moveTo(x,b);g.quadraticCurveTo(x+16*s,(y+b)/2,x,y)});for(let k=6;k>=0;k--){const a=-Math.PI+k*Math.PI/6,ex=x+Math.cos(a)*w*1.7,ey=y+Math.sin(a)*w*1.1;path(g,shade(K(col),k%2?-24:4),13*s,()=>{g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*w*1.2,y+Math.sin(a)*w*1.6-20*s,ex,ey)});disc(g,ex,ey,11*s,shade(K(col),46))}egg(g,x,y,w*.6,w*.42,K(col));for(let k=0;k<4;k++)egg(g,x+(k-1.5)*17*s,y-6*s,5*s,7*s,shade(K(col),60))}},
 toy(g,x,top,b,s,R,K,i){const C=['#e8483f','#3f8ce8','#ffc52e','#4cb85a','#a45ad8'];
  if(i%3===0){const w=84*s,n=Math.max(2,Math.round((b-top-60)/w));for(let k=0;k<n;k++){const y=b-(k+1)*w,px=x-w/2+(R()-.5)*22*s,col=K(C[(i+k*2)%5]);box_(g,px,y,w,w,shade(col,-34),8*s);box_(g,px+3*s,y+3*s,w-10*s,w-10*s,col,7*s);box_(g,px+15*s,y+15*s,w-34*s,w-34*s,K('#fff4dc'),5*s);g.fillStyle=col;g.font='900 '+46*s+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('MONKEYABC'[(i*5+n-1-k)%9],px+w/2-2*s,y+w/2)}g.textBaseline='alphabetic'}
  else if(i%3===1){path(g,K('#e8c890'),14*s,()=>{g.moveTo(x,b);g.lineTo(x,b-240*s)});for(let k=0;k<5;k++){const w=(92-k*13)*s,y=b-(k+1)*44*s,col=K(C[(k+i)%5]);box_(g,x-w,y,w*2,42*s,shade(col,-26),21*s);box_(g,x-w+3*s,y+2*s,w*2-12*s,30*s,col,15*s);box_(g,x-w*.7,y+7*s,w*.7,6*s,shade(col,60),3*s)}disc(g,x,b-246*s,22*s,K(C[0]))}
  else{const col=K(C[i%5]),y=b-130*s;box_(g,x-88*s,y,176*s,b-y,col,6*s);box_(g,x-88*s,y,176*s,14*s,shade(col,30),6*s);for(const d of [-62,62]){box_(g,x+d*s-28*s,y-90*s,56*s,b,shade(col,d>0?-22:10),5*s);solid(g,K(C[(i+2)%5]),x+d*s-38*s,y-88*s,x+d*s,y-160*s,x+d*s+38*s,y-88*s);box_(g,x+d*s-10*s,y-60*s,20*s,30*s,K('#fff4dc'),10*s)}g.fillStyle=K('#5a2a2a');g.beginPath();g.arc(x,b-56*s,28*s,Math.PI,0);g.lineTo(x+28*s,b);g.lineTo(x-28*s,b);g.fill()}},
 fair(g,x,top,b,s,R,K,i){
  if(i%3===0){const r=128*s,y=b-r-54*s;for(const d of [-1,1])path(g,K('#d8d0f0'),10*s,()=>{g.moveTo(x+d*74*s,b);g.lineTo(x,y)});for(const [q,w] of [[1,7],[.86,3],[.4,3]])path(g,K('#ff7aa8'),w*s,()=>g.arc(x,y,r*q,0,7));for(let k=0;k<12;k++){const a=k*.5236+.2,ex=x+Math.cos(a)*r,ey=y+Math.sin(a)*r;path(g,K('#e8c8f0'),2.5*s,()=>{g.moveTo(x,y);g.lineTo(ex,ey)});const c=K(['#ffd23f','#4cc9f0','#ff5d8f','#8ee000'][k%4]);dome(g,ex,ey+10*s,15*s,c);box_(g,ex-15*s,ey+13*s,30*s,12*s,shade(c,-30),5*s);glow(g,ex,ey,16*s,'#fff0a0',.5)}disc(g,x,y,14*s,K('#ffd23f'))}
  else if(i%3===1){const w=120*s,y=b-120*s,t0=y-120*s,A=K('#e8384a'),B=K('#fff0dc');for(let k=0;k<8;k++){const u=k/8,v=(k+1)/8,col=k%2?B:A;solid(g,shade(col,-k*4),x-w+u*w*2,y,x-w+v*w*2,y,x-w*.88+v*w*1.76,b,x-w*.88+u*w*1.76,b);g.fillStyle=shade(col,14-k*5);g.beginPath();g.moveTo(x,t0);g.quadraticCurveTo(x-w*.35+u*w*.7,y-30*s,x-w*1.1+u*w*2.2,y);g.lineTo(x-w*1.1+v*w*2.2,y);g.quadraticCurveTo(x-w*.35+v*w*.7,y-30*s,x,t0);g.fill();disc(g,x-w*1.1+(u+.0625)*w*2.2,y,w*.138,col)}solid(g,K('#3a1230'),x,y+18*s,x-24*s,b,x+24*s,b);path(g,B,4*s,()=>{g.moveTo(x,t0);g.lineTo(x,t0-40*s)});solid(g,K('#ffd23f'),x,t0-40*s,x+38*s,t0-28*s,x,t0-16*s)}
  else{const Y=q=>b-(120+Math.sin(q*Math.PI*2-1.2)*78)*s,X=q=>x+(q-.5)*330*s;for(let k=0;k<=14;k++)path(g,K('#8a5ab8'),4*s,()=>{g.moveTo(X(k/14),b);g.lineTo(X(k/14),Y(k/14));if(k<14){g.moveTo(X(k/14),b);g.lineTo(X((k+1)/14),(b+Y((k+1)/14))/2)}});for(const [o,w,col] of [[0,8,'#ff5d8f'],[-9,3,'#ffd6e8']])path(g,K(col),w*s,()=>{for(let q=0;q<=1.001;q+=.04)g.lineTo(X(q),Y(q)+o*s)});for(let k=0;k<3;k++){const q=.44+k*.1;box_(g,X(q)-15*s,Y(q)-32*s,30*s,22*s,K(['#ffd23f','#4cc9f0','#8ee000'][k]),7*s)}}},
 clock(g,x,top,b,s,R,K,i){const brass=K('#c8923a');
  if(i%3===0){const w=58*s,y=top+90;g.fillStyle=roundLit(g,x,w*2,K('#7a4a34'));g.fillRect(x-w,y,w*2,b-y);for(let q=y+130*s;q<b;q+=56*s)box_(g,x-w-5*s,q,w*2+10*s,8*s,shade(K('#7a4a34'),-28));solid(g,K('#a8603a'),x-w*1.3,y,x,y-120*s,x+w*1.3,y);solid(g,shade(K('#a8603a'),-28),x+w*.2,y,x,y-120*s,x+w*1.3,y);disc(g,x,y-122*s,8*s,brass);clockFace(g,x,y+58*s,42*s,K,i*1.7);for(let q=y+146*s;q<b-30;q+=56*s)box_(g,x-14*s,q,28*s,34*s,K('#ffd27a'),[14*s,14*s,2,2])}
  else if(i%3===1){const y=top+110;path(g,K('#5a3a30'),24*s,()=>{g.moveTo(x,b);g.lineTo(x,y)});for(const [dx,dy,r,n] of [[0,0,86,12],[-92,74,50,9],[74,102,58,10]]){cog(g,x+dx*s+4*s,y+dy*s+5*s,r*s,shade(brass,-56),i+dx,n);cog(g,x+dx*s,y+dy*s,r*s,shade(brass,n*3-30),i+dx,n);path(g,shade(brass,34),4*s,()=>g.arc(x+dx*s,y+dy*s,r*s*.58,0,7))}}
  else{const w=66*s,y=b-250*s;for(const q of [y,b-20*s])box_(g,x-w*1.15,q,w*2.3,20*s,brass,5*s);for(const d of [-1,1])path(g,shade(brass,-30),8*s,()=>{g.moveTo(x+d*w,y+18*s);g.lineTo(x+d*w,b-16*s)});const mid=(y+b)/2;solid(g,K('#d8ecf0'),x-w*.8,y+20*s,x+w*.8,y+20*s,x+6*s,mid,x+w*.8,b-20*s,x-w*.8,b-20*s,x-6*s,mid);solid(g,K('#f0b04a'),x-w*.46,y+70*s,x+w*.46,y+70*s,x+4*s,mid,x-4*s,mid);solid(g,K('#f0b04a'),x-w*.7,b-20*s,x,b-80*s,x+w*.7,b-20*s)}},
 library(g,x,top,b,s,R,K,i){const C=['#b8402e','#2e6a8a','#d8a03a','#3f7a4a','#7a4a8a','#c86a3a'],wood=K('#6a3c20');
  if(i%3===2){let y=b;for(let k=0;k<7;k++){const h=(24+R()*16)*s,w=(120+R()*50)*s,px=x-w/2+(R()-.5)*30*s,col=K(C[(i+k)%6]);y-=h;box_(g,px,y,w,h,shade(col,-14),5*s);box_(g,px+w*.05,y+4*s,w*.95,h-8*s,K('#f4e6c4'),2);box_(g,px,y,w*.13,h,col,4*s);path(g,shade(col,-14),3*s,()=>{g.moveTo(px,y+1.5*s);g.lineTo(px+w,y+1.5*s)})}glow(g,x,y-34*s,70*s,'#ffd98a',.6);box_(g,x-4*s,y-30*s,8*s,30*s,K('#c8923a'));solid(g,K('#3f8a5a'),x-34*s,y-26*s,x-18*s,y-58*s,x+18*s,y-58*s,x+34*s,y-26*s)}
  else{const w=170*s,y=top+50;box_(g,x-w/2-10*s,y-14*s,w+20*s,20*s,shade(wood,20),4*s);box_(g,x-w/2,y,w,b-y,wood);for(let q=y+14*s;q<b;q+=74*s){box_(g,x-w/2+10*s,q,w-20*s,62*s,shade(wood,-36));for(let px=x-w/2+13*s;px<x+w/2-24*s;){const bw=(9+R()*11)*s,bh=(36+R()*20)*s,col=K(C[(R()*6)|0]);if(R()<.9){box_(g,px,q+62*s-bh,bw,bh,col,2*s);box_(g,px,q+62*s-bh*.8,bw,3*s,shade(col,50))}px+=bw+1.5*s}}if(i%3)for(const d of [-26,26])path(g,K('#c89050'),7*s,()=>{g.moveTo(x+d*s+36*s,y-10*s);g.lineTo(x+d*s-30*s,b)});if(i%3)for(let q=y+20*s,k=0;q<b;q+=34*s,k++){const c=36*s-66*s*(q-y)/(b-y);path(g,K('#c89050'),6*s,()=>{g.moveTo(x+c-26*s,q);g.lineTo(x+c+26*s,q)})}}},
 paper(g,x,top,b,s,R,K,i){const C=['#ff9fb4','#8ad0f4','#ffe08a','#b8e8a0','#cdb4f4'],col=K(C[i%5]);
  if(i%3===0){const w=170*s,y=top+40;solid(g,shade(col,16),x-w,b,x,y,x-w*.1,b);solid(g,shade(col,-14),x-w*.1,b,x,y,x+w*.4,b);solid(g,shade(col,-34),x+w*.4,b,x,y,x+w,b);solid(g,K('#fffdf6'),x-w*.24,y+(b-y)*.24,x,y,x+w*.1,y+(b-y)*.2,x-w*.03,y+(b-y)*.27);solid(g,K('#e4dcec'),x+w*.1,y+(b-y)*.2,x,y,x+w*.24,y+(b-y)*.24);path(g,'rgba(255,255,255,.5)',2*s,()=>{g.moveTo(x-w*.1,b);g.lineTo(x,y);g.lineTo(x+w*.4,b)})}
  else if(i%3===1){box_(g,x-7*s,b-90*s,14*s,90*s,K('#c8a888'));for(let k=0;k<4;k++){const w=(92-k*17)*s,y=b-(70+k*62)*s;solid(g,shade(col,12-k*4),x-w,y,x,y-96*s,x,y+14*s);solid(g,shade(col,-26-k*4),x+w,y,x,y-96*s,x,y+14*s)}}
  else{const y=b-(190+R()*70)*s;path(g,K('#b8a8c8'),2.5*s,()=>{g.moveTo(x,b);g.lineTo(x,y)});g.save();g.translate(x,y);g.scale(s,s);solid(g,shade(col,-20),-10,0,-96,-58,-34,14);solid(g,shade(col,14),-20,10,-46,-96,34,4);solid(g,col,-34,14,34,4,8,34);solid(g,shade(col,-34),24,8,84,-52,34,22);solid(g,shade(col,-10),84,-52,108,-34,80,-40);g.restore()}},
 windmill(g,x,top,b,s,R,K,i){
  if(i%3===0){const y=top+100*s,w=44*s;g.fillStyle=roundLit(g,x,w*2.4,K('#f4e8d4'));g.beginPath();g.moveTo(x-w*1.35,b);g.lineTo(x-w*.8,y);g.lineTo(x+w*.8,y);g.lineTo(x+w*1.35,b);g.fill();dome(g,x,y+2,w*.96,K('#c8503a'),1.05);box_(g,x-12*s,b-54*s,24*s,54*s,K('#8a4a2a'),[12*s,12*s,0,0]);for(let q=y+50*s;q<b-80*s;q+=60*s)box_(g,x-9*s,q,18*s,24*s,K('#6aa8c8'),4*s);sailsOf(g,x,y-4*s,124*s,.5+i,K('#8a5a34'),K('#fffaf0'))}
  else if(i%3===1){for(const d of [-1,0,1]){const px=x+d*70*s,h=(170+R()*90)*s;box_(g,px-5*s,b-60*s,10*s,60*s,K('#6a4a2a'));egg(g,px,b-40*s-h/2,24*s,h/2,K('#4a8a3a'));egg(g,px-7*s,b-46*s-h/2,12*s,h*.42,K('#74b44c'))}}
  else{const y=b-120*s,w=96*s;box_(g,x-w,y,w*2,b-y,K('#c8443a'));solid(g,K('#7a3a2e'),x-w*1.15,y+4*s,x-w*.72,y-68*s,x+w*.72,y-68*s,x+w*1.15,y+4*s);box_(g,x-32*s,b-76*s,64*s,76*s,K('#fff2e0'));path(g,K('#c8443a'),7*s,()=>{g.moveTo(x-30*s,b-74*s);g.lineTo(x+30*s,b);g.moveTo(x+30*s,b-74*s);g.lineTo(x-30*s,b)});box_(g,x-16*s,y-46*s,32*s,30*s,K('#ffe08a'),3*s);for(let k=0;k<3;k++){disc(g,x+w+(20+k*40)*s,b-20*s,24*s,K('#e8b83a'));path(g,K('#a87818'),3*s,()=>g.arc(x+w+(20+k*40)*s,b-20*s,12*s,0,6))}}
  for(let k=0;k<9;k++){const px=x+(k-4)*36*s,h=(20+R()*16)*s;path(g,K('#4f8a30'),4*s,()=>{g.moveTo(px,b);g.lineTo(px,b-h)});egg(g,px,b-h-6*s,8*s,11*s,K(['#ff5a6a','#ffd23f','#ff8fd0','#ffffff'][(k+i)%4]))}},
 hive(g,x,top,b,s,R,K,i){const r=36*s,wax=K('#d88a1c');
  if(i%2){const y=b-210*s;path(g,K('#8a5a1c'),14*s,()=>{g.moveTo(x,b);g.lineTo(x,y+150*s)});for(let k=0;k<7;k++){const q=k/6,w=(40+Math.sin(q*2.5+.35)*78)*s,yy=y+k*28*s;egg(g,x,yy+16*s,w,21*s,shade(wax,k%2?-18:8));egg(g,x-w*.25,yy+10*s,w*.55,7*s,shade(wax,52))}disc(g,x,y+128*s,21*s,K('#4a2606'))}
  else for(let row=0,y=b-10;y>top;row++,y-=r*1.5)for(let k=-2;k<=2;k++){const px=x+k*r*1.74+(row%2?r*.87:0);if(R()<.18+(Math.abs(k)>1?.3:0))continue;hexagon(g,px,y,r*.99,shade(wax,-34));hexagon(g,px,y,r*.82,shade(wax,14));const full=R();hexagon(g,px,y,r*.66,K(full<.55?'#ffc22e':'#8a4a0c'));if(full<.55){egg(g,px-r*.2,y-r*.22,r*.24,r*.14,'#fff6c0aa',-.6);if(full<.16)box_(g,px-5*s,y+r*.3,10*s,(40+R()*50)*s,K('#ffc22e'),5*s)}}},
 terrace(g,x,top,b,s,R,K,i){
  const n=6,h=(b-top-40)/n;for(let k=n-1;k>=0;k--){const y=b-(k+1)*h,w=(215-k*30)*s,dx=Math.sin(k*1.9+i)*20*s;box_(g,x+dx-w,y,w*2,h*1.5+4,K(k%2?'#7a5a3a':'#8a6844'),18*s);egg(g,x+dx,y+4*s,w,13*s,K('#58a83e'));egg(g,x+dx,y+5*s,w*.93,8*s,K('#a8dce0'));for(let q=0;q<9;q++){const px=x+dx+(q-4)*w*.2;path(g,K('#8ad84a'),3*s,()=>{g.moveTo(px,y+6*s);g.lineTo(px-5*s,y-11*s);g.moveTo(px,y+6*s);g.lineTo(px+5*s,y-13*s)})}}
  if(i%2){const y=b-n*h,px=x+Math.sin(5*1.9+i)*20*s;box_(g,px-22*s,y-34*s,44*s,38*s,K('#c89a5a'));solid(g,K('#e0c070'),px-44*s,y-30*s,px,y-76*s,px+44*s,y-30*s);box_(g,px-7*s,y-22*s,14*s,26*s,K('#5a3418'))}},
 geyser(g,x,top,b,s,R,K,i){const C=['#30c8c0','#ffb03a','#58d878'],w=84*s,y=b-(70+R()*40)*s;
  if(i%3!==2){const plume=g.createLinearGradient(0,top,0,y);plume.addColorStop(0,'rgba(255,255,255,0)');plume.addColorStop(.4,'rgba(255,255,255,.55)');plume.addColorStop(1,'rgba(235,252,255,.95)');g.fillStyle=plume;g.beginPath();g.moveTo(x-11*s,y);g.quadraticCurveTo(x-8*s,(y+top)/2,x-58*s,top);g.lineTo(x+58*s,top);g.quadraticCurveTo(x+8*s,(y+top)/2,x+11*s,y);g.fill();for(let k=0;k<8;k++)disc(g,x+(R()-.5)*110*s,top+R()*100*s,(20+R()*26)*s,'rgba(255,255,255,.22)')}
  for(let k=0;k<5;k++){const q=k/5;solid(g,shade(K(['#e8b08a','#c8785a','#f0c898','#a85a48','#d8926a'][k]),4),x-w*(.3+q*1.1),y+(b-y)*q,x+w*(.3+q*1.1),y+(b-y)*q,x+w*(.52+q*1.1),y+(b-y)*(q+.22),x-w*(.52+q*1.1),y+(b-y)*(q+.22))}egg(g,x,y,w*.32,7*s,K('#f4fcff'));
  const px=x+(i%2?-1:1)*150*s;for(const [q,col] of [[1,'#e0803a'],[.84,'#ffd23f'],[.68,C[i%3]],[.46,'#2f7ac8']])egg(g,px,b-12*s,86*s*q,21*s*q,K(col))},
 sunken(g,x,top,b,s,R,K,i){const stone=K('#a8c4b8');
  const pillar=(px,y,w,broken)=>{g.fillStyle=roundLit(g,px,w,stone);g.fillRect(px-w/2,y,w,b-y);for(let k=1;k<4;k++)box_(g,px-w/2+k*w/4-1.5*s,y,3*s,b-y,shade(stone,-26));if(broken)solid(g,stone,px-w/2,y+1,px-w*.2,y-16*s,px+w*.1,y-4*s,px+w/2,y-24*s,px+w/2,y+1);else{box_(g,px-w*.75,y-14*s,w*1.5,16*s,shade(stone,18),3*s);for(const d of [-1,1])disc(g,px+d*w*.6,y-3*s,8*s,shade(stone,4))}};
  if(i%2===0){const y=b-210*s;for(let k=0;k<4;k++)pillar(x+(k-1.5)*62*s,y,28*s,false);box_(g,x-136*s,y-34*s,272*s,22*s,stone,2);solid(g,shade(stone,10),x-146*s,y-34*s,x,y-100*s,x+146*s,y-34*s);solid(g,shade(stone,-24),x-104*s,y-42*s,x,y-86*s,x+104*s,y-42*s);disc(g,x,y-56*s,12*s,K('#ffd76a'));box_(g,x-150*s,b-22*s,300*s,30*s,shade(stone,-10))}
  else{pillar(x-54*s,top+130*s,36*s,true);pillar(x+38*s,b-120*s,36*s,true);g.save();g.translate(x+110*s,b-16*s);g.rotate(1.5);g.fillStyle=shade(stone,-14);g.fillRect(-14*s,-60*s,28*s,130*s);g.restore()}
  g.lineCap='round';for(let k=0;k<4;k++){const px=x+(R()-.5)*250*s,h=(90+R()*130)*s;path(g,K('#2fb88a'),7*s,()=>{for(let q=0;q<=8;q++)g.lineTo(px+Math.sin(q*.9+k)*11*s,b-h*q/8)})}},
 berg(g,x,top,b,s,R,K,i){const A=K('#e8f6ff'),B=K('#a8d0ee'),D=K('#6fa4d4'),w=(i%2?120:185)*s,y=i%2?b-170*s:top+50;
  solid(g,B,x-w,b,x-w*.72,y+(b-y)*.42,x-w*.3,y+18*s,x+w*.05,y,x+w*.42,y+(b-y)*.3,x+w*.7,y+(b-y)*.36,x+w,b);solid(g,A,x-w,b,x-w*.72,y+(b-y)*.42,x-w*.3,y+18*s,x-w*.34,y+(b-y)*.6,x-w*.5,b);solid(g,A,x-w*.3,y+18*s,x+w*.05,y,x+w*.08,y+(b-y)*.34,x-w*.34,y+(b-y)*.6);solid(g,D,x+w*.42,y+(b-y)*.3,x+w*.7,y+(b-y)*.36,x+w,b,x+w*.3,b,x+w*.2,y+(b-y)*.62);solid(g,shade(B,-14),x+w*.05,y,x+w*.42,y+(b-y)*.3,x+w*.2,y+(b-y)*.62,x+w*.08,y+(b-y)*.34);
  path(g,'rgba(255,255,255,.7)',2.5*s,()=>{g.moveTo(x-w*.72,y+(b-y)*.42);g.lineTo(x-w*.3,y+18*s);g.lineTo(x+w*.05,y);g.lineTo(x+w*.42,y+(b-y)*.3);g.lineTo(x+w*.7,y+(b-y)*.36)});if(i%3===0){const px=x-w*.9,q=b-30*s;for(let k=0;k<3;k++){const xx=px+k*30*s;egg(g,xx,q,11*s,17*s,K('#20304a'));egg(g,xx+2*s,q+3*s,6.500*s,12*s,K('#ffffff'));tri(g,xx+6*s,q-9*s,xx+15*s,q-6*s,xx+6*s,q-3*s,K('#ffa52e'))}}},
 fjord(g,x,top,b,s,R,K,i){
  if(i%3===0){const w=150*s,y=top+30,col=K('#5a6a78');solid(g,col,x-w,b,x-w*.8,y+120*s,x-w*.42,y+26*s,x-w*.05,y,x+w*.4,y+30*s,x+w*.66,y+140*s,x+w,b);solid(g,shade(col,-26),x+w*.1,b,x-w*.05,y,x+w*.4,y+30*s,x+w*.66,y+140*s,x+w,b);solid(g,K('#f4faff'),x-w*.42,y+26*s,x-w*.05,y,x+w*.4,y+30*s,x+w*.24,y+56*s,x+w*.06,y+34*s,x-w*.12,y+70*s,x-w*.26,y+40*s);const q=g.createLinearGradient(0,y+60*s,0,b);q.addColorStop(0,'rgba(240,252,255,.95)');q.addColorStop(1,'rgba(220,240,250,.3)');solid(g,q,x-w*.16,y+66*s,x-w*.06,y+62*s,x+w*.02,b,x-w*.28,b)}
  else if(i%3===1){const w=112*s,y=b-76*s;box_(g,x-w*.86,y,w*1.72,b-y,K('#7a5230'));for(let k=0;k<9;k++)box_(g,x-w*.86+k*w*.2,y,3*s,b-y,K('#54361e'));g.fillStyle=K('#4f7a3e');g.beginPath();g.moveTo(x-w*1.08,y+10*s);g.quadraticCurveTo(x-w*.7,y-86*s,x,y-92*s);g.quadraticCurveTo(x+w*.7,y-86*s,x+w*1.08,y+10*s);g.fill();for(const d of [-1,1])path(g,K('#a8743e'),9*s,()=>{g.moveTo(x-d*20*s,y-76*s);g.lineTo(x+d*26*s,y-128*s)});box_(g,x-18*s,y+18*s,36*s,60*s,K('#ffc25a'),[18*s,18*s,0,0])}
  else{const y=b-44*s,w=120*s;path(g,K('#6a4426'),8*s,()=>{g.moveTo(x,y);g.lineTo(x,y-190*s)});for(let k=0;k<6;k++)box_(g,x-72*s+k*24*s,y-176*s,24.5*s,112*s,K(k%2?'#fff0dc':'#c83a32'));path(g,K('#6a4426'),7*s,()=>{g.moveTo(x-84*s,y-178*s);g.lineTo(x+84*s,y-178*s)});g.fillStyle=K('#7a4a26');g.beginPath();g.moveTo(x-w,y-58*s);g.quadraticCurveTo(x-w*.86,y+44*s,x,y+44*s);g.quadraticCurveTo(x+w*.86,y+44*s,x+w,y-72*s);g.quadraticCurveTo(x+w*.7,y,x,y);g.quadraticCurveTo(x-w*.7,y,x-w,y-58*s);g.fill();for(let k=-3;k<=3;k++){disc(g,x+k*27*s,y+8*s,13*s,K(k%2?'#ffd23f':'#3f7ab8'));disc(g,x+k*27*s,y+8*s,4*s,K('#e8e8f0'))}disc(g,x+w,y-76*s,11*s,K('#7a4a26'))}},
 castle(g,x,top,b,s,R,K,i){const st=K('#7a6274'),roof=K(i%2?'#b03040':'#4a3a8a');
  const tower=(px,y,w)=>{g.fillStyle=roundLit(g,px,w,st);g.fillRect(px-w/2,y,w,b-y);box_(g,px-w*.62,y-6*s,w*1.24,18*s,shade(st,16));for(let k=0;k<4;k++)box_(g,px-w*.62+k*w*.34,y-18*s,w*.2,14*s,shade(st,16));solid(g,roof,px-w*.66,y-16*s,px,y-w*1.7,px+w*.66,y-16*s);solid(g,shade(roof,-30),px+w*.1,y-16*s,px,y-w*1.7,px+w*.66,y-16*s);path(g,K('#3a2030'),3*s,()=>{g.moveTo(px,y-w*1.7);g.lineTo(px,y-w*1.7-34*s)});solid(g,K('#ffb03a'),px,y-w*1.7-34*s,px+30*s,y-w*1.7-24*s,px,y-w*1.7-14*s);for(let q=y+34*s;q<b-40*s;q+=74*s)box_(g,px-7*s,q,14*s,34*s,K('#ffc46a'),[7*s,7*s,1,1])};
  const y=b-150*s;box_(g,x-130*s,y,260*s,b-y,shade(st,-14));for(let k=0;k<9;k++)box_(g,x-130*s+k*30*s,y-15*s,19*s,18*s,shade(st,-14));for(let r=0;r<5;r++)for(let k=0;k<6;k++)if(R()<.5)box_(g,x-124*s+k*42*s+(r%2)*18*s,y+16*s+r*26*s,28*s,10*s,shade(st,-30),2);tower(x-86*s,top+150*s,62*s);if(i%2)tower(x+80*s,top+210*s,54*s);else{g.fillStyle=K('#241020');g.beginPath();g.arc(x+40*s,b-52*s,34*s,Math.PI,0);g.lineTo(x+74*s,b);g.lineTo(x+6*s,b);g.fill()}},
 mine(g,x,top,b,s,R,K,i){const wood=K('#8a5a30'),rock=K('#5a4030');
  if(i%2===0){const w=100*s,y=b-300*s;for(const d of [-1,1]){path(g,shade(wood,-34),24*s,()=>{g.moveTo(x+d*w,b);g.lineTo(x+d*w*.86,y)});path(g,wood,16*s,()=>{g.moveTo(x+d*w,b);g.lineTo(x+d*w*.86,y)});path(g,shade(wood,-14),12*s,()=>{g.moveTo(x+d*w*.86,y+62*s);g.lineTo(x+d*w*.4,y+6*s)})}box_(g,x-w*1.2,y-14*s,w*2.4,26*s,wood,5*s);box_(g,x-w*1.2,y-14*s,w*2.4,7*s,shade(wood,34),4*s);path(g,K('#2a1a10'),3*s,()=>{g.moveTo(x,y+10*s);g.lineTo(x,y+48*s)});glow(g,x,y+66*s,110*s,'#ffb84a',.6);box_(g,x-12*s,y+48*s,24*s,34*s,K('#ffdc7a'),6*s);box_(g,x-15*s,y+44*s,30*s,7*s,K('#4a3020'),3*s);
   box_(g,x-150*s,b-16*s,300*s,6*s,K('#9aa0a8'));box_(g,x-44*s,b-78*s,88*s,50*s,K('#6a7078'),[4*s,4*s,18*s,18*s]);for(let k=0;k<5;k++)disc(g,x+(k-2)*17*s,b-82*s-(k%2)*8*s,13*s,K(k%2?'#ffd23f':'#e8a82a'));for(const d of [-1,1])disc(g,x+d*24*s,b-24*s,12*s,K('#33302e'))}
  else{solid(g,rock,x-110*s,b,x-92*s,b-90*s,x-50*s,b-190*s,x-6*s,b-226*s,x+46*s,b-160*s,x+86*s,b-96*s,x+120*s,b);solid(g,shade(rock,-22),x+10*s,b,x-6*s,b-226*s,x+46*s,b-160*s,x+86*s,b-96*s,x+120*s,b);for(let k=0;k<8;k++){const px=x+(R()-.5)*120*s,y=b-(20+R()*130)*s,r=(7+R()*9)*s;glow(g,px,y,r*2.6,'#ffd23f',.4);solid(g,K('#ffc62e'),px-r,y,px-r*.3,y-r,px+r,y-r*.4,px+r*.7,y+r*.7,px-r*.5,y+r*.8);solid(g,K('#fff0a0'),px-r,y,px-r*.3,y-r,px,y-r*.1)}
   const w=(30+R()*40)*s,l=(110+R()*110)*s;solid(g,rock,x+90*s-w,-4,x+90*s,l,x+90*s+w,-4)}},
 glass(g,x,top,b,s,R,K,i){const C=['#8af0f0','#ffb0d8','#c8b0ff','#ffe0a0'];
  for(let k=0;k<4;k++){const px=x+(k-1.5)*62*s+(R()-.5)*30*s,h=(k===1?b-top-40:(110+R()*150)*s),w=(k===1?50:30)*s,l=(R()-.5)*70*s,y=b-h,col=K(C[(i+k)%4]);g.globalAlpha=.86;solid(g,shade(col,24),px-w,b,px-w*.5+l,y+h*.2,px+l,y,px-w*.1,b);solid(g,shade(col,-18),px-w*.1,b,px+l,y,px+w*.5+l,y+h*.26,px+w,b);g.globalAlpha=1;path(g,'rgba(255,255,255,.75)',2*s,()=>{g.moveTo(px-w*.5+l,y+h*.2);g.lineTo(px+l,y);g.lineTo(px-w*.1,b)});solid(g,'rgba(255,255,255,.3)',px-w*.6,b-h*.2,px-w*.42+l*.7,y+h*.32,px-w*.3+l*.7,y+h*.32,px-w*.34,b-h*.2)}
  if(i%2){g.globalAlpha=.4;RAINBOW.forEach((col,k)=>solid(g,col,x,b-150*s,x+190*s,b-(110-k*22)*s,x+190*s,b-(88-k*22)*s));g.globalAlpha=1}},
 skyship(g,x,top,b,s,R,K,i){
  if(i%2===0){const y=top+80*s,col=K(['#c8503a','#3f7ab0','#d8a03a'][i%3]);egg(g,x,y,128*s,48*s,col);egg(g,x-6*s,y-14*s,108*s,24*s,shade(col,32));for(const q of [-.5,0,.5])path(g,shade(col,-34),3*s,()=>g.ellipse(x,y,128*s*Math.abs(q)||2,48*s,0,q<0?1.57:-1.57,q<0?4.71:1.57));for(const d of [-1,1])solid(g,shade(col,-20),x-104*s,y,x-150*s,y+d*46*s,x-126*s,y);for(const d of [-46,46])path(g,K('#5a3a24'),2.5*s,()=>{g.moveTo(x+d*s,y+44*s);g.lineTo(x+d*.8*s,y+86*s)});g.fillStyle=K('#8a5a34');g.beginPath();g.moveTo(x-66*s,y+80*s);g.lineTo(x+74*s,y+76*s);g.quadraticCurveTo(x+54*s,y+122*s,x,y+122*s);g.quadraticCurveTo(x-54*s,y+122*s,x-66*s,y+80*s);g.fill();for(let k=-2;k<3;k++)disc(g,x+k*22*s,y+98*s,6*s,K('#ffe08a'))}
  else{const y=b-(210+R()*60)*s;path(g,K('#7a5030'),20*s,()=>{g.moveTo(x,b);g.lineTo(x,y)});box_(g,x-104*s,y,208*s,18*s,K('#a8743e'),3*s);box_(g,x-104*s,y,208*s,6*s,K('#d8a868'),3*s);for(const d of [-1,1])path(g,K('#7a5030'),9*s,()=>{g.moveTo(x,y+90*s);g.lineTo(x+d*82*s,y+16*s)});box_(g,x+36*s,y-36*s,36*s,36*s,K('#b8864a'),3*s);box_(g,x+58*s,y-62*s,26*s,26*s,K('#8a5a34'),3*s);path(g,K('#5a3a24'),6*s,()=>{g.moveTo(x-60*s,y);g.lineTo(x-60*s,y-90*s)});solid(g,K('#ff7a4a'),x-58*s,y-90*s,x-6*s,y-76*s,x-58*s,y-60*s)}
  for(let k=0;k<4;k++)egg(g,x+(k-1.5)*84*s,b-6*s,(66+R()*30)*s,(28+R()*18)*s,K('#ffffff'))},
 rainbow(g,x,top,b,s,R,K,i){const puffy=(px,py,q)=>{for(const [dx,dy,r] of [[-42,6,28],[0,-10,38],[42,4,30]])disc(g,px+dx*q,py+dy*q,r*q,K('#ffffff'));for(const [dx,dy,r] of [[-30,14,22],[14,14,28]])disc(g,px+dx*q,py+dy*q,r*q,K('#f4e0ff'))};
  if(i%2===0){const r=(140+R()*40)*s;bowOf(g,x,b-20*s,r,13*s,K);puffy(x-r+30*s,b-20*s,s);puffy(x+r-30*s,b-20*s,s)}
  else{const y=top+110*s;g.save();g.translate(x,y);g.scale(s,s);RAINBOW.forEach((col,k)=>solid(g,K(col),-120+k*6,-28+k*9,0,-12+k*6,0,-4+k*6,-120+k*6,-18+k*9));g.fillStyle=K('#ffe04a');starPath(g,16,4,46);g.fill();g.fillStyle=K('#fff6b8');starPath(g,12,0,22);g.fill();g.restore();puffy(x,b-60*s,1.3*s);puffy(x+70*s,b-10*s,s);puffy(x-80*s,b-6*s,s)}},
 banana(g,x,top,b,s,R,K,i){
  if(i%3===0){for(const [d,l] of [[-1,.8],[1,1]])for(const [w,q] of [[46,-40],[36,0],[9,54]])path(g,shade(K('#ffc926'),q),w*s*l,()=>{g.moveTo(x+d*30*s,b);g.quadraticCurveTo(x+d*110*s*l,b-170*s*l,x+d*26*s,b-300*s*l)});for(const [d,l] of [[-1,.8],[1,1]])disc(g,x+d*26*s,b-300*s*l,15*s*l,K('#5a3a10'))}
  else if(i%3===1){const y=top+90;for(const [w,q] of [[26,-26],[15,10]])path(g,shade(K('#a8683a'),q),w*s,()=>{g.moveTo(x,b);g.quadraticCurveTo(x+26*s,(b+y)/2,x,y)});for(let k=0;k<7;k++){const a=-Math.PI+k*Math.PI/6;path(g,shade(K('#e8a020'),(k%3)*14-12),15*s,()=>{g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*76*s,y+Math.sin(a)*64*s-26*s,x+Math.cos(a)*124*s,y+Math.sin(a)*34*s+40*s)})}for(let k=0;k<4;k++)bananaBig(g,x+(k-1.5)*24*s,y+36*s,58*s,.9+k*.35,K)}
  else{const st=K('#c88a2a');for(let k=0;k<5;k++){const w=(150-k*27)*s,y=b-(k+1)*44*s;box_(g,x-w,y,w*2,46*s,shade(st,-k*3));box_(g,x-w-3*s,y,w*2+6*s,7*s,K('#ffe27a'));for(let q=-w+14*s;q<w-16*s;q+=32*s)box_(g,x+q,y+16*s,16*s,20*s,shade(st,-44),3*s)}bananaBig(g,x,b-262*s,110*s,-.1,K)}},
};
// caves from here on get a roof like the first ones, and things that stand on open ground get no hedge in front
const drawArt=(g,z,x,top,s,R,i,near,b=602)=>{const base=near?z.mid:z.far;ART[z.type](g,x,top,b,s,R,c=>mix(c,base,near?.24:.66),i)};
Object.assign(LIFE,{
 moon:{far:g=>{twinkle(g,60,['#ffffff','#cfe0ff']);shooting(g,'#ffffff');ufo(g)}},
 alien:{far:g=>{twinkle(g,20,['#ffffff']);orbs(g,['#4fe0a0','#ff7ad0','#7ad8ff'])},near:g=>fireflies(g,12,'#b8ffd8')},
 toy:{far:g=>{clouds(g,5,'#ffffff',.6);balloons(g,7,false)},near:g=>butterflies(g,3,['#ff6fa8','#ffd23f','#4cc9f0'])},
 fair:{far:g=>{twinkle(g,30,['#ffffff','#ffe0a0']);searchlights(g);balloons(g,6,false)},near:g=>twinkle(g,20,['#ffd23f','#ff7ab0','#7ad8ff'])},
 clock:{far:g=>{clouds(g,5,'#ffe0b0',.3);gears(g,8);birds(g,4,'rgba(50,25,15,.7)')},near:g=>twinkle(g,8,['#ffd98a'])},
 library:{far:g=>{orbs(g,['#ffd98a','#ffb86a']);lanterns(g,6)},near:g=>{for(let i=0;i<5;i++){const x=roam(i+611,.5,0),y=150+hash(i+3)*260+Math.sin(t*1.4+i*2)*22,f=Math.sin(t*7+i*2)*11;for(const d of [-1,1])solid(g,d>0?'#fff6dc':'#e8d8b0',x,y,x+d*20,y-9-f,x+d*22,y+5-f,x,y+13)}}},
 paper:{far:g=>{clouds(g,7,'#ffffff',.75)},near:g=>{for(let i=0;i<5;i++){const x=roam(i+621,.55,-50),y=110+hash(i+7)*280+Math.sin(t*1.1+i*2)*30,q=Math.cos(t*1.1+i*2)*.25;g.save();g.translate(x,y);g.rotate(q);solid(g,'#ffffff',26,0,-24,-13,-12,1);solid(g,'#c8c0dc',26,0,-12,1,-20,14);g.restore()}}},
 windmill:{far:g=>{clouds(g,7,'#ffffff',.6);birds(g,6,'rgba(60,80,60,.65)')},near:g=>butterflies(g,4,['#ffffff','#ffd23f','#ff8fd0'])},
 hive:{far:g=>orbs(g,['#ffe27a','#ffc23a']),near:g=>{for(let i=0;i<7;i++)stamp(g,hazFrame('bee',Math.floor(t*24+i)%4),roam(i+631,.5,40),120+hash(i+2)*330+Math.sin(t*3+i)*16,.42)}},
 terrace:{far:g=>{clouds(g,7,'#ffffff',.5);birds(g,7,'rgba(255,255,255,.9)',110)},near:g=>butterflies(g,2,['#ffffff','#b8f06a'])},
 geyser:{far:g=>{clouds(g,4,'#ffffff',.45);for(let i=0;i<4;i++)smoke(g,roam(i+641,.12,0),450,'#ffffff',i,260)},near:popBubbles},
 sunken:{far:g=>{jellyfish(g,3);fish(g,4)},near:LIFE.reef.near},
 berg:{far:g=>{clouds(g,6,'#ffffff',.5);birds(g,5,'rgba(255,255,255,.95)',120);ship(g)},near:g=>twinkle(g,16,['#ffffff'])},
 fjord:{far:g=>{clouds(g,7,'#ffe8d8',.4);birds(g,7,'rgba(30,40,55,.75)',110)}},
 castle:{far:g=>{clouds(g,5,'#ffb08a',.3);birds(g,7,'rgba(30,8,30,.8)',120,.9,60);for(let i=0;i<2;i++)smoke(g,roam(i+651,.12,0),400,'#5a3a50',i,210)},near:torches},
 mine:{far:g=>fireflies(g,12,'#ffd76a'),near:g=>twinkle(g,30,['#ffd23f','#fff0a0'])},
 glass:{far:g=>{clouds(g,4,'#ffe0f0',.35);orbs(g,['#8af0f0','#ffb0d8'])},near:g=>twinkle(g,34,['#ffffff','#c8ffff'])},
 skyship:{far:g=>{clouds(g,11,'#ffffff',.6,110);balloons(g,5,true);birds(g,6,'rgba(70,90,140,.6)')},near:g=>twinkle(g,8,['#ffe9a8'])},
 rainbow:{far:g=>{clouds(g,9,'#ffffff',.65);shooting(g,'#fff0a0')},near:g=>twinkle(g,34,['#ffffff','#ffe04a','#ff9fd8'])},
 banana:{far:g=>{twinkle(g,44,['#ffffff','#ffe27a']);shooting(g,'#ffe45c');for(let i=0;i<6;i++)bananaBig(g,roam(i+661,.2,-14),90+hash(i+4)*210,44+hash(i)*30,t*.5+i,c=>c)},near:g=>twinkle(g,20,['#ffe45c','#fff6c0'])},
});
Object.assign(SKY,{'Moon Base':'earth','Alien Garden':'crescent','Toy Town':'sun','Carnival Night':'moon','Clockwork Tower':'set','Grand Library':'none','Paper Skies':'sun','Windmill Fields':'sun','Honey Hive':'none','Rice Terraces':'pale','Geyser Springs':'sun','Sunken City':'shafts','Iceberg Bay':'pale','Viking Fjord':'set','Dragon Castle':'set','Old Goldmine':'none','Glass Desert':'set','Skyship Harbor':'sun','Rainbow Road':'sun','Banana Planet':'moon'});
const SWING={spider:'web',monkeyman:'cable',volt:'bolt',robo:'chain',lasso:'rope',midas:'gold',blaze:'fire',blink:'magic',bubble:'bubble',finn:'weed',blade:'ribbon'};
const SWINGPOSE={spider:'webswing',monkeyman:'heroswing',robo:'robotswing',lasso:'waveswing',rex:'stompswing',blade:'ribbonswing'};
const bendTop=v=>Math.max(camY-20,v.y-110),GRIPWRAP=300; // GRIPWRAP: how much of a vine caught part way up takes on your own vine's look
function strand(v,z){
 const q=m.reach===undefined?1:m.reach,e=1-Math.pow(1-q,3),sag=(1-e)*45,ex=v.x+(m.x-v.x)*e,ey=v.y+(m.y-v.y)*e;
 const held=v.end!==undefined,sx=v.x,sy=held?bendTop(v):v.y,cx=held?v.x:(v.x+m.x)/2,cy=(held?v.y:(v.y+m.y)/2+sag),shake=strain()*Math.sin(t*78)*6;
 const whole=p=>[(1-p)*(1-p)*sx+2*p*(1-p)*(cx+shake)+p*p*ex,(1-p)*(1-p)*sy+2*p*(1-p)*cy+p*p*ey];
 const style=sig()[0]==='vine'?null:sig()[0];
 // Caught part way up, you are holding the real vine: it stays a vine right down to your hands,
 // and only a short wrap by your grip takes on this monkey's own style.
 let from=0;
 if(held){
  if(v.web||v.pole)path(ctx,z.vine,5,()=>{ctx.moveTo(sx,sy);ctx.quadraticCurveTo(cx,cy,ex,ey)});else worldVine(v,whole,Math.hypot(ex-sx,ey-sy),{tip:false});
  if(!style)return;
  let walked=0,prev=whole(1);for(let i=29;i>=0;i--){const q=whole(i/30);walked+=Math.hypot(q[0]-prev[0],q[1]-prev[1]);prev=q;from=i/30;if(walked>=GRIPWRAP)break}
 }
 const at=p=>whole(from+(1-from)*p),[ax,ay]=at(0);
 const dx=ex-ax,dy=ey-ay,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
 const line=(w,col,off=0,wave)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=18;i++){const p=i/18,[x,y]=at(p),o=off+(wave?wave(p,i):0);i?ctx.lineTo(x+nx*o,y+ny*o):ctx.moveTo(x+nx*o,y+ny*o)}ctx.stroke()};
 const bead=(count,fn)=>{for(let i=1;i<count;i++){const [x,y]=at(i/count);fn(x,y,i)}};
 if(!style){if(v.web||v.pole){line(8,shade(z.vine,-45));line(5,z.vine);line(1.8,shade(z.vine,55),-1.2)}else worldVine(v,whole,len,{tip:false});return}
 if(crewStrand(style,line,bead,at,nx,ny,len))return;
 if(style==='web'){line(7,'rgba(230,240,255,.28)');line(3,'#f4f8ff');line(1.3,'#cfd8f0',0,p=>Math.sin(p*22)*5);line(1.3,'#cfd8f0',0,p=>-Math.sin(p*22)*5);
  ctx.strokeStyle='#f4f8ff';ctx.lineWidth=2;ctx.beginPath();if(!held)for(let i=0;i<7;i++){const a=i*.9+.2;ctx.moveTo(v.x,v.y);ctx.lineTo(v.x+Math.cos(a)*21,v.y+Math.sin(a)*21)}ctx.stroke()}
 else if(style==='cable'){line(6.5,'#0c0a14');line(3,'#565070');line(1,'#cfc8ee',-1);ctx.strokeStyle='#ffc62e';ctx.lineWidth=4;ctx.beginPath();for(const d of [-1,0,1]){ctx.moveTo(ax,ay+4);ctx.quadraticCurveTo(ax+d*13,ay-2,ax+d*15,ay-14)}ctx.stroke()}
 else if(style==='bolt'){const jag=(p,i)=>i%18?Math.sin(i*91.7+Math.floor(t*24)*37)*8*Math.sin(p*Math.PI):0;line(13,'rgba(60,210,255,.28)',0,jag);line(5,'#ffe45c',0,jag);line(2,'#ffffff',0,jag)}
 else if(style==='chain'){line(3,'#6b4a10');bead(Math.max(6,(len/13)|0),(x,y,i)=>{
  if(i%5===3){disc(ctx,x,y,9.5,'#6b4a10');disc(ctx,x,y,8,'#ffd35c');disc(ctx,x,y,6,'#fffbe8');ctx.strokeStyle='#4a2208';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.beginPath();for(const [q,l] of [[t*2,4.6],[t*.3+1,3]]){ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(q)*l,y-Math.cos(q)*l)}ctx.stroke();return} // a little clock
  ctx.strokeStyle=i%2?'#ffd35c':'#c98f1c';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,8,i%2?4.5:2,Math.atan2(dy,dx),0,7);ctx.stroke()})}
 else if(style==='rope'){line(8,'#5a3a14');line(5,'#d9a85a');for(let i=1;i<16;i++){const [x,y]=at(i/16);ctx.strokeStyle='#8a5c22';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-nx*3-2,y-ny*3);ctx.lineTo(x+nx*3+2,y+ny*3);ctx.stroke()}}
 else if(style==='gold'){line(9,'rgba(255,215,60,.3)');line(3,'#8a5a00');bead(Math.max(6,(len/14)|0),(x,y,i)=>{ctx.fillStyle=i%2?'#ffe066':'#f2b705';ctx.strokeStyle='#7a5000';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,i%2?5:3.8,0,7);ctx.fill();ctx.stroke()})}
 else if(style==='pixel'){bead(Math.max(8,(len/10)|0),(x,y,i)=>{ctx.fillStyle=(i+Math.floor(t*14))%3?'#00e5ff':'#ff3df0';ctx.fillRect(Math.round(x/5)*5-4,Math.round(y/5)*5-4,8,8)})}
 else if(style==='fire'){line(8,'rgba(255,90,0,.4)');line(4,'#ff7b00');line(1.6,'#ffe45c');bead(11,(x,y,i)=>{const h=8+Math.sin(t*17+i*2.3)*5;ctx.fillStyle=i%2?'#ffbe0b':'#ff5400';ctx.beginPath();ctx.moveTo(x-5,y+2);ctx.quadraticCurveTo(x-2,y-4,x,y-h);ctx.quadraticCurveTo(x+6,y-1,x+5,y+2);ctx.quadraticCurveTo(x,y+7,x-5,y+2);ctx.fill()})}
 else if(style==='magic'){line(9,'rgba(160,90,255,.3)');line(2.5,'#e8d0ff',0,p=>Math.sin(p*18-t*12)*5*Math.sin(p*Math.PI));bead(8,(x,y,i)=>{ctx.fillStyle=i%2?'#ffe66d':'#ffffff';starPath(ctx,x+nx*Math.sin(t*6+i)*9,y+ny*Math.sin(t*6+i)*9,4+Math.sin(t*9+i)*2,4,.25);ctx.fill()})}
 else if(style==='bubble'){line(2,'rgba(220,250,255,.7)');bead(11,(x,y,i)=>{ctx.fillStyle='rgba(180,240,255,.35)';ctx.strokeStyle='#eaffff';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(x,y,5+(i%3)*2+Math.sin(t*7+i),0,7);ctx.fill();ctx.stroke()})}
 else if(style==='weed'){const w=p=>Math.sin(p*13+t*7)*4*Math.sin(p*Math.PI);line(8,'#0f4a34',0,w);line(5,'#2fb87a',0,w);bead(8,(x,y,i)=>{ctx.fillStyle='#5fe0a0';ctx.beginPath();ctx.ellipse(x+nx*(i%2?7:-7),y+ny*(i%2?7:-7),8,3.2,i%2?.7:-.7,0,7);ctx.fill()})}
 else{const w=p=>Math.sin(p*9-t*11)*5*Math.sin(p*Math.PI);line(9,'#5a0f18',0,w);line(6,'#d62839',0,w);line(1.6,'#ffd23f',0,w)}
}
// a vine style drawn somewhere else than in the game, exactly as the game draws it: from (x0,y0) to a hand at (x1,y1), k times its size
function strandOn(g,id,x0,y0,x1,y1,k){
 const was=[ctx,m,save.wear.swing];ctx=g;m={x:x1/k,y:y1/k,streak:0};save.wear.swing=id;g.save();g.scale(k,k);
 try{strand({x:x0/k,y:y0/k},{vine:'#4c9a35'})}finally{g.restore();[ctx,m]=was;if(was[2]===undefined)delete save.wear.swing;else save.wear.swing=was[2]}
}
const WORLDVINES=[
 ['vine','leaf','leaves'],['bamboo','blade','blades'],['root','leaf','roots'],['wire','bulb','bulb','#ffd76a'],['vine','moss','moss','#a9c4a0'],
 ['silk','dew','drop','#ffffff'],['glass','shard','gem','#d8f7ff'],['vine','frond','fronds'],['vine','moss','leaves','#5fae7a'],['kelp','kelp','kelp','#2f9e78'],
 ['root','flower','flower','#ffb3d1'],['rope','knot','tassel','#d8323f'],['vine','spine','flower','#ff7aa8'],['rope','none','loop'],['ice','icicle','icicle','#ffffff'],
 ['wire','cup','hook','#7de8ff'],['char','glow','drop','#ff8a2a'],['chain','none','hook'],['vine','glow','leaves','#c8ff8a'],['neon','none','bulb','#7df6ff'],
 ['vine','bead','leaves','#d8c48a'],['cloth','none','rag','#f0dcae'],['rope','knot','hook','#e8d8b0'],['vine','moss','moss','#93a83c'],['vine','shroom','shroom','#ff8ab0'],
 ['candy','none','gumdrop','#ffffff'],['root','leaf','leaves','#f08a2a'],['braid','none','cloud','#fff3c4'],['vine','needle','needles','#4fa888'],['braid','star','star','#fff0a8'],
 ['hose','none','hook','#5fb0ff'],['tentacle','sucker','curl','#d9ffe8'],['wire','ball','ball','#ff5d6e'],['wire','bulb','bulb','#ff6a7a'],['chain','none','gear','#ffd98a'],
 ['ribbon','none','tassel','#c8453a'],['paper','none','rag','#ffe3ea'],['vine','flower','flower','#ffd23f'],['honey','none','drop','#ffc83a'],['bamboo','blade','blades'],
 ['root','moss','roots','#30b8a8'],['kelp','bead','kelp','#ffe9b8'],['ice','icicle','icicle','#ffffff'],['rope','knot','loop','#c84a3a'],['chain','none','hook','#ff7a6a'],
 ['rope','none','lantern','#ffd23f'],['glass','bead','gem','#ffffff'],['rope','knot','hook','#e8b070'],['rainbow','none','star','#ffffff'],['vine','frond','fronds']];
// one vine of the world it hangs in, along at(p) from p=0 at the top to p=1 at its end. Everything on it is placed by its
// distance from the end, so nothing slides along when the view moves
function worldVine(v,at,len,{tip=true}={}){
 const i=zoneAt(Math.max(0,v.x/PX)).i,[body,grow,end,two]=WORLDVINES[i],ghost=v.decoy,c=ghost?'#a99bff':ZONES[i].vine,c2=ghost?'#e6e0ff':two||shade(c,40),dark=shade(c,-45),lite=shade(c,55),seed=v.seed||0;
 const spot=d=>{const p=Math.max(0,1-d/len),[x,y]=at(p),[a,b]=at(Math.max(0,p-.04)),[e,f]=at(Math.min(1,p+.04)),q=Math.hypot(e-a,f-b)||1;return[x,y,(e-a)/q,(f-b)/q]}; // place and direction
 const slim=v.kind==='thin'?.45:1,line=(w,col,wave)=>{ctx.strokeStyle=col;ctx.lineWidth=w*slim;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
  if(wave){const n=Math.min(300,Math.ceil(len/9));for(let k=0;k<=n;k++){const d=len*(1-k/n),[x,y,dx,dy]=spot(d),o=wave(d);k?ctx.lineTo(x-dy*o,y+dx*o):ctx.moveTo(x-dy*o,y+dx*o)}}
  else for(let k=0;k<=10;k++){const [x,y]=at(k/10);k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()};
 const each=(gap,fn,from=gap)=>{for(let d=from,k=0;d<len-4&&k<420;d+=gap,k++)fn(...spot(d),k)};
 const marks=(gap,w,col,lean)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();each(gap,(x,y,dx,dy)=>{ctx.moveTo(x-dy*3.2-dx*lean,y+dx*3.2-dy*lean);ctx.lineTo(x+dy*3.2+dx*lean,y-dx*3.2+dy*lean)},gap*.5);ctx.stroke()};
 if(body==='vine'||body==='root'){const w=body==='root'?d=>Math.sin(d*.045+seed)*3.2:null;line(8,dark,w);line(5,c,w);line(1.6,lite,w);if(body==='root')line(2.2,shade(c,-22),d=>Math.sin(d*.045+seed+2.4)*4)}
 else if(body==='bamboo'){line(10,dark);line(7,c);line(2,lite);marks(38,3,dark,0);marks(38,1.2,lite,1)}
 else if(body==='rope'){line(8.5,dark);line(5.5,c);marks(9,1.7,shade(c,-34),3)}
 else if(body==='braid'){line(8.5,dark);line(3.6,c,d=>Math.sin(d*.22)*2.4);line(3.6,c2,d=>-Math.sin(d*.22)*2.4)}
 else if(body==='wire'){line(5.5,shade(c,-90));line(3,shade(c,-55));line(1,shade(c,20))}
 else if(body==='chain'){line(2.5,dark);each(12,(x,y,dx,dy,k)=>{const a=Math.atan2(dy,dx);for(const [w,col] of [[5,dark],[2.6,k%2?lite:c]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(x,y,8,k%2?4.4:1.8,a,0,7);ctx.stroke()}},6)}
 else if(body==='silk'){line(7,'rgba(235,238,255,.3)');line(3,'#f4f4ff');for(const o of [0,Math.PI])line(1.2,'#cfcbe6',d=>Math.sin(d*.09+o)*5)}
 else if(body==='glass'||body==='ice'){line(9,dark);line(6.4,c);line(2.4,'rgba(255,255,255,.75)',()=>-1.4)}
 else if(body==='kelp'){const w=d=>Math.sin(d*.03+t*1.8+seed)*4*Math.min(1,d/60);line(8,dark,w);line(5,c,w);line(1.5,lite,w)}
 else if(body==='char'){line(9,'#1c0d0a');line(6,'#4a2015');line(2.2,ghost?c2:`rgba(255,${120+Math.sin(t*3+seed)*40|0},30,.95)`,d=>Math.sin(d*.16+seed)*2)}
 else if(body==='neon'){line(13,alpha(c,.28));line(6,c);line(2.4,'#ffffff')}
 else if(body==='cloth'){line(9,shade(c2,-70));line(6.4,c2);marks(11,1.6,shade(c2,-45),4)}
 else if(body==='candy'){line(10,dark);line(7,'#ffffff');marks(12,4.6,c,3)}
 else if(body==='hose'){line(10,'#39415c');line(7,c);marks(8,1.6,'#6a7596',0);line(1.4,c2,()=>-2)}
 else if(body==='tentacle'){const w=d=>Math.sin(d*.03+t*2+seed)*3*Math.min(1,d/50);line(11,shade(c,-80),w);line(7.6,c,w);line(2,lite,w)}
 else if(body==='ribbon'){const w=d=>Math.sin(d*.05+seed)*2.6;line(9,shade(c,-60),w);line(6.4,c,w);line(1.4,c2,w)}
 else if(body==='paper'){line(2,dark);each(15,(x,y,dx,dy,k)=>{ctx.strokeStyle='#8a4a60';ctx.lineWidth=5.6;ctx.beginPath();ctx.ellipse(x,y,8.5,5,Math.atan2(dy,dx),0,7);ctx.stroke();ctx.strokeStyle=ghost?c:['#ff8fab','#8fd0ff','#ffe08a','#b8f0b0'][k%4];ctx.lineWidth=3.2;ctx.stroke()},7)}
 else if(body==='honey'){line(10,dark);line(7,c2);line(2,'rgba(255,255,255,.7)',()=>-1.8);each(46,(x,y,dx,dy,k)=>{const l=4+Math.sin(t*1.5+k*2+seed)*2;egg(ctx,x-dy*5,y+dx*5+l*.6,3.4,5+l*.5,c2)})}
 else if(body==='rainbow')['#ff5d6e','#ff9f3f','#ffe45c','#6fdc6a','#5db8ff','#b07dff'].forEach((q,k)=>line(2.6,ghost?c:q,()=>(k-2.5)*2));
 // what grows on it
 const pair=k=>k%2?1:-1,out=(dx,dy,k,lean)=>Math.atan2(dy,dx)+pair(k)*lean;
 const flower=(x,y,r,col)=>{for(let q=0;q<5;q++)disc(ctx,x+Math.cos(q*1.257+seed)*r*.75,y+Math.sin(q*1.257+seed)*r*.75,r*.6,col);disc(ctx,x,y,r*.42,ghost?c:col==='#ffd23f'?'#7a4a1a':'#ffe08a')};
 const bulb=(x,y,r,col,a=1)=>{if(!ghost)glow(ctx,x,y,r*3.2,col,.32*a);disc(ctx,x,y,r+1.3,dark);disc(ctx,x,y,r,col);disc(ctx,x-r*.3,y-r*.3,r*.3,'#ffffff')};
 const drop=(x,y,l,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.lineTo(x,y+l);ctx.fill()};
 const moss=(x,y,k,l)=>path(ctx,c2,2.2,()=>{for(let q=-1;q<2;q++){ctx.moveTo(x+q*4,y);ctx.quadraticCurveTo(x+q*5+Math.sin(t*1.5+k+q)*3,y+l*.5,x+q*5+Math.sin(t*1.5+k+q)*5,y+l*(1-Math.abs(q)*.3))}});
 const leafCol=k=>ghost?c2:two||shade(c,k%2?26:8);
 if(grow==='leaf')each(62,(x,y,dx,dy,k)=>vineLeaf(x,y,20+hash(seed*3+k)*7,out(dx,dy,k,1.05)+Math.sin(t*1.6+k+seed)*.1,leafCol(k)));
 else if(grow==='blade')each(38,(x,y,dx,dy,k)=>{for(const o of [.7,1.15])vineLeaf(x,y,25-o*5,out(dx,dy,k,o)+Math.sin(t*1.7+k)*.07,shade(c,o>1?30:10))});
 else if(grow==='frond')each(52,(x,y,dx,dy,k)=>{for(const o of [.55,.95,1.35])vineLeaf(x,y,21,out(dx,dy,k,o),shade(c,o*28-10))});
 else if(grow==='kelp')each(34,(x,y,dx,dy,k)=>vineLeaf(x,y,24,out(dx,dy,k,.6)+Math.sin(t*2+k)*.2,k%2?c2:shade(c2,-20)));
 else if(grow==='needle')each(17,(x,y,dx,dy,k)=>path(ctx,k%2?c2:shade(c2,-28),2.4,()=>{for(const o of [-1.1,-.7,.7,1.1]){const a=Math.atan2(dy,dx)+o;ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*13,y+Math.sin(a)*13)}}));
 else if(grow==='flower')each(56,(x,y,dx,dy,k)=>{vineLeaf(x,y,17,out(dx,dy,k,1.1),shade(c,20));flower(x-dy*7*pair(k),y+dx*7*pair(k),6.5,c2)});
 else if(grow==='moss')each(48,(x,y,dx,dy,k)=>moss(x,y,k,18+hash(seed+k)*8));
 else if(grow==='bulb')each(40,(x,y,dx,dy,k)=>{const col=ghost?c2:i===33?['#ff6a7a','#ffe45c','#7de8ff','#a4ee6f'][k%4]:c2;bulb(x-dy*6*pair(k),y+dx*6*pair(k),4.6,col,.7+.3*Math.sin(t*3+k*2))});
 else if(grow==='ball')each(20,(x,y,dx,dy,k)=>{disc(ctx,x,y,7.6,dark);disc(ctx,x,y,6.2,ghost?c2:['#ff5d6e','#ffd23f','#4cc9f0','#7ed957'][k%4]);disc(ctx,x-2,y-2,1.7,'#ffffff')},12);
 else if(grow==='bead')each(44,(x,y)=>{disc(ctx,x,y,7,dark);disc(ctx,x,y,5.4,c2);disc(ctx,x-1.6,y-1.6,1.5,'#ffffff')});
 else if(grow==='dew')each(32,(x,y,dx,dy,k)=>{disc(ctx,x,y,3.4+k%2,'rgba(210,225,255,.95)');disc(ctx,x-1,y-1,1.2,'#ffffff')});
 else if(grow==='shard')each(42,(x,y,dx,dy,k)=>{const s=pair(k);for(const [l,q,col] of [[17,0,c2],[12,7,c]])tri(ctx,x-dx*4,y-dy*4+q,x+dx*5,y+dy*5+q,x-dy*l*s+dx*6,y+dx*l*s+dy*6+q,col)});
 else if(grow==='icicle')each(36,(x,y,dx,dy,k)=>drop(x+pair(k)*5,y,15+k%3*4,3.6,k%2?'#ffffff':'#d2f0ff'));
 else if(grow==='spine')each(15,(x,y,dx,dy,k)=>path(ctx,'#f6efc8',1.7,()=>{for(const o of [-1.2,1.2]){const a=Math.atan2(dy,dx)+o;ctx.moveTo(x+Math.cos(a)*3,y+Math.sin(a)*3);ctx.lineTo(x+Math.cos(a)*10,y+Math.sin(a)*10)}}));
 else if(grow==='knot')each(58,(x,y,dx,dy)=>{ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx));for(const [w,h,col] of [[7.5,8,dark],[5.6,6.2,c2]]){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,0,w,h,0,0,7);ctx.fill()}ctx.restore()});
 else if(grow==='cup')each(54,(x,y,dx,dy,k)=>{disc(ctx,x,y,7,'#3c4c5c');disc(ctx,x,y,5,'#e8f2f8');if(!ghost&&Math.sin(t*2+k*3+seed)>.93)glow(ctx,x,y,20,c2,.7)});
 else if(grow==='glow')each(40,(x,y,dx,dy,k)=>{if(i===18)vineLeaf(x,y,20,out(dx,dy,k,1),shade(c,10));if(!ghost)glow(ctx,x-dy*6*pair(k),y+dx*6*pair(k),13,c2,.45+.2*Math.sin(t*2.4+k*2));disc(ctx,x-dy*6*pair(k),y+dx*6*pair(k),2.6,c2)});
 else if(grow==='shroom')each(50,(x,y,dx,dy,k)=>{const q=pair(k),X=x+q*9;path(ctx,'#fff0dc',3,()=>{ctx.moveTo(x,y+4);ctx.quadraticCurveTo(X,y+4,X,y-3)});ctx.fillStyle=k%2?c2:'#ffd0e4';ctx.strokeStyle='#5a2a44';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(X,y-3,7,Math.PI,0);ctx.closePath();ctx.fill();ctx.stroke()});
 else if(grow==='star')each(38,(x,y,dx,dy,k)=>{ctx.fillStyle=c2;starPath(ctx,x-dy*5*pair(k),y+dx*5*pair(k),5+Math.sin(t*3+k)*1.2);ctx.fill()});
 else if(grow==='sucker')each(15,(x,y,dx,dy)=>{disc(ctx,x-dy*3.4,y+dx*3.4,2.5,c2)});
 if(!tip)return;
 // its end, where your hands go
 const [x,y]=at(1),sw=Math.sin(t*1.8+seed)*.07;
 if(end==='leaves')for(const d of [-1,1,0])vineLeaf(x,y-3,d?23:21,1.57-d*1.05+sw,ghost?c2:two&&grow==='leaf'?shade(two,d?0:22):shade(c,d?34:58));
 else if(end==='blades')for(const d of [-1.5,1.5,-.6,.6])vineLeaf(x,y-3,26,1.57-d*.55+sw,shade(c,30-Math.abs(d)*8));
 else if(end==='fronds')for(const d of [-1.6,1.6,-.8,.8,0])vineLeaf(x,y-3,25,1.57-d*.62+sw,shade(c,34-Math.abs(d)*14));
 else if(end==='kelp')for(const d of [-1,1,0])vineLeaf(x,y-3,27,1.57-d*.6+sw*3,d?c2:shade(c2,26));
 else if(end==='needles')path(ctx,c2,2.8,()=>{for(let d=-4;d<5;d++){const a=1.57+d*.3;ctx.moveTo(x,y-3);ctx.lineTo(x+Math.cos(a)*18,y-3+Math.sin(a)*18)}});
 else if(end==='roots')path(ctx,shade(c,-20),3,()=>{for(const d of [-1.6,-.6,.5,1.5]){ctx.moveTo(x,y-2);ctx.quadraticCurveTo(x+d*8,y+7,x+d*7+sw*30,y+19-Math.abs(d)*3)}});
 else if(end==='moss'){moss(x,y-4,3,30);vineLeaf(x,y-3,18,2.5,shade(c,18));vineLeaf(x,y-3,18,.65,shade(c,18))}
 else if(end==='flower'){vineLeaf(x,y-4,19,2.4,shade(c,24));vineLeaf(x,y-4,19,.75,shade(c,24));flower(x,y+3,11,c2)}
 else if(end==='bulb'){disc(ctx,x,y-3,5,dark);bulb(x,y+6,8,c2)}
 else if(end==='ball'){disc(ctx,x,y+3,11,dark);disc(ctx,x,y+3,9.4,c2);disc(ctx,x-3,y,2.8,'#ffffff')}
 else if(end==='shroom'){path(ctx,'#fff0dc',6,()=>{ctx.moveTo(x,y-2);ctx.lineTo(x,y+7)});ctx.fillStyle=c2;ctx.strokeStyle='#5a2a44';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y+7,14,Math.PI,0);ctx.closePath();ctx.fill();ctx.stroke();disc(ctx,x-5,y+1,2.4,'#fff');disc(ctx,x+4,y-1,1.9,'#fff')}
 else if(end==='drop'){ctx.fillStyle=c2;ctx.strokeStyle=body==='silk'?'#a8a4c8':dark;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y-9);ctx.quadraticCurveTo(x+9,y+4,x,y+13);ctx.quadraticCurveTo(x-9,y+4,x,y-9);ctx.fill();ctx.stroke();disc(ctx,x-2,y+4,1.8,'#ffffff')}
 else if(end==='gem'){ctx.strokeStyle=dark;ctx.lineWidth=1.8;ctx.fillStyle=c2;ctx.beginPath();for(const [k,q] of [[0,-10],[8,0],[0,17],[-8,0]])ctx.lineTo(x+k,y+q);ctx.closePath();ctx.fill();ctx.stroke();tri(ctx,x,y-10,x+8,y,x,y+17,alpha(c,.7))}
 else if(end==='icicle')for(const [o,l] of [[-6,15],[6,17],[0,26]])drop(x+o,y-4,l,4.6,o?'#c8ecfb':'#ffffff');
 else if(end==='tassel'){disc(ctx,x,y,6.5,dark);disc(ctx,x,y,4.8,ghost?c2:'#ffd23f');path(ctx,c2,3,()=>{for(const d of [-1.5,-.5,.5,1.5]){ctx.moveTo(x+d*2,y+5);ctx.lineTo(x+d*5+sw*40,y+22)}})}
 else if(end==='loop')for(const [w,col] of [[8,dark],[5,c]])path(ctx,col,w,()=>{ctx.ellipse(x,y+12,10,13,0,-1.5,4.75)});
 else if(end==='hook')for(const [w,col] of [[8,'#2b3340'],[4.6,ghost?c2:body==='rope'?'#b8c2cc':c2===shade(c,40)?lite:shade(c,20)]])path(ctx,col,w,()=>{ctx.moveTo(x,y-4);ctx.lineTo(x,y+5);ctx.arc(x-7,y+7,7,0,2.7)});
 else if(end==='rag')for(const [d,l] of [[-1,17],[1,21]]){ctx.fillStyle=c2;ctx.strokeStyle=shade(c2,-70);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-4,y-4);ctx.lineTo(x+4,y-4);ctx.lineTo(x+d*8+5+sw*30,y+l);ctx.lineTo(x+d*8-5+sw*30,y+l-5);ctx.closePath();ctx.fill();ctx.stroke()}
 else if(end==='gumdrop'){ctx.fillStyle=ghost?c2:'#7de0a8';ctx.strokeStyle='#2a7a52';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-10,y+13);ctx.quadraticCurveTo(x-10,y-8,x,y-8);ctx.quadraticCurveTo(x+10,y-8,x+10,y+13);ctx.closePath();ctx.fill();ctx.stroke();disc(ctx,x-3,y,2.2,'#ffffff')}
 else if(end==='cloud'){for(const [o,q,r] of [[-9,6,7],[9,6,7],[0,2,9.5]])disc(ctx,x+o,y+q,r+1.6,'#a8bcd8');for(const [o,q,r] of [[-9,6,7],[9,6,7],[0,2,9.5]])disc(ctx,x+o,y+q,r,'#ffffff')}
 else if(end==='star'){for(const [r,col] of [[15,dark],[11.5,c2]]){ctx.fillStyle=col;starPath(ctx,x,y+3,r);ctx.fill()}}
 else if(end==='curl')for(const [w,col] of [[10,shade(c,-80)],[6.6,c]])path(ctx,col,w,()=>{ctx.moveTo(x,y-4);ctx.bezierCurveTo(x+2,y+20,x+22,y+16,x+15,y+4);ctx.quadraticCurveTo(x+11,y+1,x+9,y+7)});
 else if(end==='gear'){ctx.save();ctx.translate(x,y+5);ctx.rotate(t*.6);ctx.fillStyle=dark;for(let k=0;k<8;k++){ctx.rotate(.785);ctx.fillRect(-3,-15,6,8)}disc(ctx,0,0,11,dark);disc(ctx,0,0,8.6,c2);disc(ctx,0,0,3.6,dark);ctx.restore()}
 else if(end==='lantern'){path(ctx,'#3a2a14',2.5,()=>{ctx.moveTo(x,y-4);ctx.lineTo(x,y+3)});if(!ghost)glow(ctx,x,y+12,34,c2,.4);ctx.fillStyle='#3a2a14';ctx.fillRect(x-9,y+2,18,4);ctx.fillRect(x-9,y+20,18,4);ctx.fillStyle=ghost?c2:'#ffe08a';ctx.fillRect(x-7,y+6,14,14);ctx.fillStyle='#3a2a14';ctx.fillRect(x-1,y+6,2,14)}
 if(v.kind==='slick'){line(2.6,'rgba(214,246,255,.9)',d=>Math.sin(d*.03)*1.5-1);each(58,(x,y,dx,dy,k)=>{const o=k%2?5:-5;ctx.fillStyle='#bfeeff';ctx.strokeStyle='#2c7fa8';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x+o,y-9);ctx.quadraticCurveTo(x+o+8,y+4,x+o,y+6);ctx.quadraticCurveTo(x+o-8,y+4,x+o,y-9);ctx.fill();ctx.stroke()},24)}
 if(v.kind==='thin')each(74,(x,y)=>{for(const a of [2.5,.6])path(ctx,lite,1.4,()=>{ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*7)})},30);
 if(v.kind==='roam')each(64,(x,y,dx,dy,k)=>{path(ctx,'#4a1a10',11,()=>{ctx.moveTo(x-dx*5,y-dy*5);ctx.lineTo(x+dx*5,y+dy*5)});path(ctx,k%2?'#fff3d8':'#ff5a45',8,()=>{ctx.moveTo(x-dx*4,y-dy*4);ctx.lineTo(x+dx*4,y+dy*4)})},34);
}
// a vine nobody holds is painted once and then only leaned a little, so a screen full of them costs next to nothing
const swingArm=(n,p,q,k)=>{
 const x0=n==='a1'?5:-6,lo=n==='a1'?-3.67:-5.76,T=Math.PI*2,ang=v=>{let a=Math.atan2(v[1],v[0]-x0);while(a<lo)a+=T;while(a>=lo+T)a-=T;return a};
 const a=ang(p),r=Math.hypot(p[0]-x0,p[1]),A=a+(ang(q)-a)*k,R=r+(Math.hypot(q[0]-x0,q[1])-r)*k;return[x0+Math.cos(A)*R,Math.sin(A)*R]};
const easePose=(p,q,k)=>{const a1=swingArm('a1',p.a1,q.a1,k),a2=swingArm('a2',p.a2,q.a2,k);mixPose(p,q,k);p.a1=a1;p.a2=a2};
const layerRes=()=>Math.min(S0*K,1.6);
// how far down a scenery picture its first paint is, so the empty sky above it is never drawn
function trimTop(c){
 const w=80,h=60,s=document.createElement('canvas');s.width=w;s.height=h;const g=s.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,w,h);
 const d=g.getImageData(0,0,w,h).data;let row=0;scan:for(;row<h;row++)for(let i=3+row*w*4;i<(row+1)*w*4;i+=4)if(d[i]>0)break scan;
 c.from=Math.max(0,row-2)/h;return c;
}
function layer(zi,d){
 const key=zi+':'+d;let c=cache.get(key);
 if(c){cache.delete(key);cache.set(key,c);return c}
 if(d===2)c=makeCanopy(zi,layerRes());else{const job=jobs.get(key)||layerJob(zi,d,layerRes());let q;while(!(q=job.next()).done);jobs.delete(key);c=trimTop(q.value)}cache.set(key,c);
 while(cache.size>9)cache.delete(cache.keys().next().value);
 return c;
}
function drawTiles(img,par,y,h,a,d,zi){
 if(a<=.01)return;ctx.globalAlpha=a;const tw=TILE*K,off=((cam*par)%tw+tw)%tw;
 const s=1+(zm-1)*[.18,.38,.6][d],ay=d===2?-OY:H,slide=Math.max(-120,Math.min(120,(bgY-focus)*[.18,.4,.75][d]));
 ctx.save();ctx.translate(W/2,ay);ctx.scale(s,s);ctx.translate(-W/2,-ay+(d===2?Math.min(0,slide):slide));
 const lo=W/2-W/2/s,hi=W/2+W/2/s;
 for(let x=-off-tw;x<hi;x+=tw)if(x+tw>lo){const f=img.from||0;ctx.drawImage(img,0,f*img.height,img.width,(1-f)*img.height,x,y+f*h,tw+1,(1-f)*h)}
 if(d<2){ // below the scenery there is only deepening mist; above a cave, only rock
  const foot=mix(layerFoot(zi,d),ZONES[zi].haze,HAZED[d]),q=ctx.createLinearGradient(0,y+h,0,y+h+330);q.addColorStop(0,foot);q.addColorStop(1,mix(foot,'#01030a',.4));ctx.fillStyle=q;ctx.fillRect(lo-2,y+h-1,hi-lo+4,OY+420);
  const roof=layerRoof(zi,d);if(roof){ctx.fillStyle=mix(roof,ZONES[zi].haze,d?NEARHAZE:.16);ctx.fillRect(lo-2,y-OY-420,hi-lo+4,OY+421)}}
 ctx.restore();ctx.globalAlpha=1;
}
function backdrop(zi){
 const z=ZONES[zi],camWas=cam;cam+=runShift;
 const sky=ctx.createLinearGradient(0,-OY,0,H+OY);for(const u of [0,.4,.6,.8,1]){const y=u*(H+OY*2)-OY,veil=.55*Math.max(0,Math.min(1,(y-300)/(H-300)));const tint=q=>mix(mix(q.top,q.low,Math.min(1,u/.8)),q.haze,1-(1-veil)*.84);sky.addColorStop(u,skyMix?mix(tint(skyMix[0]),tint(skyMix[1]),skyMix[2]):tint(z))}
 ctx.fillStyle=sky;ctx.fillRect(0,-OY,W,H+OY*2);
 skyObject(z);
 drawTiles(layer(zi,0),.12,0,H,1,0,zi);
 living(zi,'far');
 drawTiles(layer(zi,1),.35,32,H,1,1,zi);
 living(zi,'near');
 drawTiles(layer(zi,2),.6,-OY-4+Math.sin(t*1.3)*2.5-2.5,120*K,1,2);cam=camWas;
}
const mod=(a,n)=>((a%n)+n)%n;
function particlesFx(type,a){
 if(a<=.02)return;ctx.globalAlpha=a*.5; // faint and few: this is only weather, and must never look like something to grab or dodge
 const many=type==='rain'||type==='snow'||type==='bubble'?18:8;
 for(let s=0;s<many;s++){
  const h=Math.abs(Math.sin(s*127.1)*43758.5)%1,v=Math.abs(Math.sin(s*311.7)*15731.7)%1,depth=.4+h;
  const fall={rain:620,bubble:-60,autumn:45,petal:30,sparkle:-6,leaf:35,mist:0,spore:-14,dust:6,firefly:0,ember:-75,snow:55}[type];
  const x=mod(v*2000-cam*.55*depth+Math.sin(t*.8+s)*28-(type==='snow'?t*20:0),W+60)-30,y=mod(h*977+t*fall*depth+Math.sin(t+s*2)*14,H);
  if(type==='leaf'||type==='autumn'||type==='petal'){const cols={leaf:['#8fd14f','#4c9a35'],autumn:['#ff9a2e','#d9481c'],petal:['#ffd1e3','#ff8fbb']}[type];ctx.fillStyle=cols[s%2];ctx.beginPath();ctx.ellipse(x,y,6*depth,2.6*depth,t*2+s,0,7);ctx.fill()}
  else if(type==='rain'){ctx.strokeStyle='rgba(200,225,255,.55)';ctx.lineWidth=1.6*depth;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5*depth,y+19*depth);ctx.stroke()}
  else if(type==='bubble'){ctx.strokeStyle='rgba(225,255,255,.6)';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,5*depth,0,7);ctx.stroke()}
  else if(type==='mist')glow(ctx,x,y,74,'#ffffff',.2)
  else{const col={sparkle:'#fff6c8',spore:'#bff4ff',dust:'#ffeab8',firefly:'#eaff6a',ember:'#ffae2b',snow:'#ffffff'}[type];
   if(type==='sparkle'||type==='firefly'||type==='ember'||type==='spore'){ctx.fillStyle=alpha(col,.18);ctx.beginPath();ctx.arc(x,y,8*depth,0,7);ctx.fill()}
   ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,2.1*depth,0,7);ctx.fill()}
 }
 ctx.globalAlpha=1;
}
function banana(x,y){
 const g=ctx;g.save();g.translate(x,y+Math.sin(t*3+x)*5);
 glow(g,0,0,38,'#ffe878',.55+Math.sin(t*4+x)*.12);
 g.fillStyle='#fffbd0';for(let i=0;i<3;i++){const a=t*2+i*2.09+x,r=29+Math.sin(t*4+i)*4,s=2.6+Math.sin(t*7+i*2)*1.8;if(s>1){starPath(g,Math.cos(a)*r,Math.sin(a)*r,s*1.9,4,.3);g.fill()}}
 g.rotate(Math.sin(t*2+x)*.25);stamp(g,spriteOf('banana',26,26,bananaArt),0,0,1.14+Math.sin(t*4+x)*.07);g.restore();
}
function idlePose(time){const p=clonePose('idle');p.a1[1]+=Math.sin(time*5)*7-8;p.a2[1]+=Math.sin(time*2.5)*3;return p}
function paint(c,k,time,poseName,wear,yaw){
 const g=c.getContext('2d'),s=c.width;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,s,s);
 const p=poseName?clonePose(poseName):idlePose(time);
 g.translate(s*.54,s*.56+Math.sin(time*2.5)*s*.015);g.scale(s/100,s/100);drawMonkey(g,k,p,time,.1,{wear,yaw:yaw===undefined?Math.sin(time*.9)*.45:yaw});
}
const THUMB={style:[-3,0,86],look:[-2,2,84],hat:[1,-22,70],face:[4,-15,46],shirt:[3,7,48],back:[-12,4,94]};
function trailThumb(g,it,s){
 if(it.shape==='rainbow'){it.cols.forEach((col,i)=>{g.strokeStyle=col;g.lineWidth=s*.075;g.beginPath();for(let x=0;x<=1.001;x+=.05){const y=s*(.33+i*.07+Math.sin(x*5)*.1);x?g.lineTo(x*s,y):g.moveTo(0,y)}g.stroke()});return}
 [[.22,.72,.07,.4],[.4,.5,.1,2],[.68,.62,.13,.9],[.66,.27,.085,3.6]].forEach(([x,y,r,a],i)=>trailShape(g,it.shape,s*x,s*y,s*r,it.cols[i%it.cols.length],a));
}
function thumb(c,it){
 const g=c.getContext('2d'),s=c.width;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,s,s);
 if(it.slot==='trail'){trailThumb(g,it,s);return}
 if(it.slot==='swing'){strandOn(g,it.id,s*.36,-s*.12,s*.62,s*1.08,s/88);return}
 const [x,y,z]=THUMB[it.slot];g.translate(s/2,s/2);g.scale(s/z,s/z);g.translate(-x,-y);drawMonkey(g,kit(),clonePose('idle'),1,.1,{wear:it.slot==='style'?{...save.wear,style:it.id}:{[it.slot]:it.id}});
}