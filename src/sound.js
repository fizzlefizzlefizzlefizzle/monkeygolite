// Sounds, monkey voices and the recorded song from MonkeyGo! 5.5. Made by tools/extract.js.
let AC=null,masterOut=null,sfxOut=null,voiceOut=null,ambOut=null,sfxBus=null,sfxNoise=null,sfxCount={};
const sfxLast={};
let sfxBoost=1;
function audioStart(){
 const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
 if(!AC){
  AC=new Ctx();const squash=AC.createDynamicsCompressor();sfxBus=squash;squash.threshold.value=-6;squash.knee.value=4;squash.ratio.value=8;squash.attack.value=.003;squash.release.value=.15;masterOut=AC.createGain();masterOut.gain.value=volOf('masterVol');squash.connect(masterOut);masterOut.connect(AC.destination); // the squash only catches pile-ups
 
  sfxOut=AC.createGain();sfxOut.gain.value=.9;sfxOut.connect(squash); // game effects: they follow the master slider
  voiceOut=AC.createGain();voiceOut.gain.value=.9*volOf('voiceVol');voiceOut.connect(squash);
  ambOut=AC.createGain();ambOut.gain.value=ambLevel();ambOut.connect(squash);
  sfxNoise=AC.createBuffer(1,AC.sampleRate*1.2,AC.sampleRate);const d=sfxNoise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 }
 if(AC.state!=='running'&&!document.hidden)AC.resume().catch(()=>{});
 musicStart();
}
// everything goes through the master. Monkey sounds, music and ambient noise each have a slider of their own as well
const volOf=key=>Math.pow(save[key]||0,1.5),ambLevel=()=>.78*volOf('ambVol')*musicDuck;
function setLevels(){if(!AC)return;const now=AC.currentTime;masterOut.gain.setTargetAtTime(volOf('masterVol'),now,.04);voiceOut.gain.setTargetAtTime(.9*volOf('voiceVol'),now,.04);setMusicLevel()}
function envelope(vol,start,dur,attack){
 vol*=sfxBoost;const g=AC.createGain();g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(vol,start+attack);g.gain.exponentialRampToValueAtTime(.0001,start+dur);g.connect(sfxOut);return g;
}
// a pitched note that can slide from f to f2
function tone(f,dur,{to,type='sine',vol=.3,at=0,attack=.005}={}){
 const s=AC.currentTime+at,o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+dur);
 o.connect(envelope(vol,s,dur,attack));o.start(s);o.stop(s+dur+.02);
}
// filtered noise, for whooshes, thuds and rustles
function hiss(dur,{f=1200,to,q=1,kind='bandpass',vol=.3,at=0,attack=.01}={}){
 const s=AC.currentTime+at,n=AC.createBufferSource(),flt=AC.createBiquadFilter();n.buffer=sfxNoise;flt.type=kind;flt.Q.value=q;flt.frequency.setValueAtTime(f,s);if(to)flt.frequency.exponentialRampToValueAtTime(to,s+dur);
 n.connect(flt);flt.connect(envelope(vol,s,dur,attack));n.start(s,Math.random()*.1);n.stop(s+dur+.02);
}
const notes=(list,step,o={})=>list.forEach((f,i)=>tone(f,o.dur||.16,{...o,at:(o.at||0)+i*step}));
const SOUNDS={
 tap:()=>tone(520,.07,{to:760,type:'triangle',vol:.18}),
 jig:()=>notes([523,659,784,659,880,1047],.095,{type:'triangle',vol:.13,dur:.13}),
 jig2:()=>notes([784,659,784,988,880,784,1175],.085,{type:'triangle',vol:.12,dur:.12}),
 jig3:()=>notes([392,523,494,659,587,784],.11,{type:'square',vol:.055,dur:.1}),
 jig4:()=>notes([659,659,880,740,988,880,1319],.09,{type:'triangle',vol:.12,dur:.11}),
 grab:()=>{hiss(.09,{f:700,to:300,vol:.22});tone(190,.1,{to:120,type:'triangle',vol:.22})},
 release:(speed=600)=>{const p=Math.min(1,speed/2200);hiss(.2+p*.18,{f:350+p*500,to:1500+p*2200,q:1.4,vol:.12+p*.18,attack:.05})},
 great:()=>notes([784,988],.06,{type:'triangle',vol:.12,dur:.18}),
 clean:(n=2)=>notes([660*Math.pow(1.122,n),990*Math.pow(1.122,n)],.06,{type:'triangle',vol:.2}),
 banana:(n=1)=>{const f=880*Math.pow(1.059,Math.min(12,(n-1)*2));notes([f,f*1.5],.055,{type:'square',vol:.09,dur:.11})},
 warn:()=>notes([740,740],.14,{type:'square',vol:.08,dur:.09}),
 bonk:()=>{tone(300,.22,{to:70,type:'square',vol:.2});hiss(.16,{f:500,kind:'lowpass',vol:.4})},
 smash:()=>{hiss(.2,{f:2400,to:500,vol:.3});tone(180,.14,{to:90,type:'sawtooth',vol:.15})},
 slice:()=>hiss(.14,{f:6000,to:1800,q:4,vol:.3}),
 splat:()=>{tone(760,1.25,{to:85,type:'triangle',vol:.2});hiss(1.1,{f:900,kind:'lowpass',vol:.16,at:.15})},
 creak:(n=0)=>{const k=n/6;hiss(.028+k*.012,{f:1500+(n*677%5)*420,q:2.4,vol:.24+k*.26,attack:.001});tone(210+(n*331%4)*55,.05,{to:120,type:'triangle',vol:.1+k*.12,attack:.002})},
 vinesnap:()=>{hiss(.05,{f:3200,q:.9,vol:.75,attack:.001});hiss(.16,{f:1100,to:380,q:1.2,vol:.4,at:.012,attack:.002});tone(260,.13,{to:70,type:'triangle',vol:.42,attack:.002});hiss(.03,{f:2100,q:2,vol:.28,at:.07,attack:.001})},
 tick:(n=1)=>{tone(n%2?1500:1150,.045,{type:'square',vol:.1+n*.035});hiss(.03,{f:3400,q:3,vol:.12+n*.03,attack:.002})},
 snap:()=>{hiss(.13,{f:2600,to:500,q:1.2,vol:.38,attack:.002});tone(520,.28,{to:110,type:'sawtooth',vol:.13})},
 ready:()=>notes([784,1175],.09,{type:'triangle',vol:.17}),
 // rides, tokens, missions and the spin
 crate:()=>{hiss(.18,{f:900,to:2600,vol:.3});notes([523,659,784,1047,1319],.055,{type:'square',vol:.1,at:.05})},
 shine:()=>notes([1568,1976,2349,3136],.07,{type:'triangle',vol:.13,dur:.4}),
 found:()=>{hiss(.7,{f:400,to:5200,vol:.26,attack:.3});notes([392,523,659,784],.11,{type:'triangle',vol:.2,dur:.25});notes([1047,1319,1568,2093],.085,{type:'square',vol:.1,at:.6,dur:.5});tone(131,.8,{type:'triangle',vol:.2,at:.6})},
 flap:()=>{hiss(.13,{f:420,to:950,q:1.1,vol:.28,attack:.03});tone(300,.08,{to:430,type:'sine',vol:.07})},
 thrust:()=>hiss(.2,{f:520,to:320,kind:'lowpass',vol:.24,attack:.03}),
 chop:()=>{for(let i=0;i<2;i++)hiss(.05,{f:360,q:2.4,vol:.2,at:i*.08,attack:.004})},
 ridebreak:()=>{hiss(.3,{f:1900,to:260,vol:.42,attack:.002});tone(340,.3,{to:70,type:'square',vol:.16});notes([180,140],.09,{type:'sawtooth',vol:.1,at:.06})},
 rideoff:()=>notes([880,659,523],.08,{type:'triangle',vol:.17}),
 token:()=>notes([1319,1760,2093],.06,{type:'triangle',vol:.15,dur:.2}),
 mission:()=>notes([784,988,1175,1568],.085,{type:'triangle',vol:.2,dur:.22}),
 reelstop:(n=0)=>{tone(440*Math.pow(1.26,n),.14,{type:'square',vol:.1});hiss(.05,{f:2600,q:3,vol:.2})},
 level:()=>notes([523,659,784,1047],.09,{type:'triangle',vol:.2,dur:.24}),
 travel:()=>{hiss(.7,{f:300,to:2000,vol:.14,attack:.25});notes([392,587],.18,{type:'sine',vol:.16,dur:.4})},
 buy:()=>notes([659,880,1319],.07,{type:'square',vol:.1}),
 count:()=>tone(600,.09,{type:'triangle',vol:.18}),
 boing:()=>{tone(180,.32,{to:640,type:'sine',vol:.32});tone(360,.2,{to:900,type:'triangle',vol:.1})},
 boom:()=>{tone(130,.45,{to:40,vol:.5});hiss(.4,{f:1400,to:150,kind:'lowpass',vol:.5})},
 saved:()=>notes([587,740,880,1175],.07,{type:'triangle',vol:.22,dur:.22}),
 // powers
 jump:()=>tone(330,.18,{to:760,type:'square',vol:.13}),
 dash:()=>{hiss(.3,{f:500,to:3600,q:2,vol:.34});tone(220,.2,{to:440,type:'sawtooth',vol:.08})},
 cape:()=>hiss(.42,{f:900,to:420,vol:.26,attack:.08}),
 web:()=>{tone(1500,.16,{to:300,type:'sawtooth',vol:.12});hiss(.1,{f:3800,vol:.2})},
 slow:()=>tone(700,.7,{to:160,type:'sine',vol:.24,attack:.05}),
 howl:()=>{tone(170,.75,{to:430,type:'sawtooth',vol:.13});tone(258,.75,{to:610,type:'triangle',vol:.16,at:.03});hiss(.6,{f:700,to:1500,q:1.4,vol:.16})},
 bunch:()=>{hiss(.35,{f:2600,to:1200,vol:.22});for(let i=0;i<5;i++)tone(520+i*110,.09,{type:'triangle',vol:.13,at:.08+i*.06})},
 gravflip:()=>{tone(200,.34,{to:900,vol:.2});tone(900,.34,{to:200,type:'triangle',vol:.14})},
 aim:()=>tone(120,.5,{to:240,type:'sawtooth',vol:.1,attack:.2}),
 shroom:()=>{tone(260,.16,{to:520,vol:.26});tone(520,.14,{to:390,vol:.2,at:.12})},
 slam:()=>tone(760,.3,{to:130,type:'sawtooth',vol:.15}),
 power:()=>notes([440,660],.07,{type:'triangle',vol:.2}),
};
function play(name,arg){sfxBoost=TRIM[name]||1;(SOUNDS[name]||SOUNDS.power)(arg);sfxBoost=1}
// loudness trim for each sound, so the quiet ones still come through a phone speaker
const TRIM={tap:0.44,grab:0.66,release:1.56,clean:0.79,banana:1.26,warn:1.39,bonk:0.93,smash:0.84,slice:1.02,splat:1.03,ready:0.88,level:1.11,travel:1.06,buy:1.34,count:0.54,boing:0.61,boom:0.44,saved:1.06,jump:0.89,dash:1.9,cape:1.33,web:0.64,slow:0.67,gravflip:0.42,aim:1.25,shroom:0.81,slam:0.84,power:0.73};
function sfx(name,arg){
 sfxCount[name]=(sfxCount[name]||0)+1;
 if(!(save.masterVol>0)||!AC||AC.state!=='running')return;
 const now=performance.now();if(now-(sfxLast[name]||0)<45)return;sfxLast[name]=now; // never stack the same sound
 play(name,arg);
}

// ---------- monkey noises ----------
// Each call is built sample by sample, the way a real throat works: puffs of air from
// vocal cords that are never perfectly steady, breath hiss, three mouth resonances that
// move as the mouth opens, quick in-breaths between hoots, a raspy edge when the monkey
// yells, and a little echo off the trees. No two calls come out the same.
const VOICE_SR=24000;
// mouth shapes: the three resonances of a small throat
const MOUTH={mm:[330,850,2300],uh:[820,1500,2900],ih:[650,2500,3500],aw:[880,1350,2800],oo:[520,1150,2700],oh:[700,1300,2800],ah:[1150,1850,3200],eh:[900,2300,3300],ee:[620,2900,3800]};
// one syllable: at (start), len, pitch (points it glides through), mouth (shapes it moves through),
// and optionally loud, air (breathiness), rasp (rough edge), inhale (a gasp drawn inwards)
const sy=(at,len,pitch,mouth,o={})=>Object.assign({at,len,pitch,mouth:mouth.split(' '),loud:1,air:.12,rasp:.1},o);
const gasp=(at,len=.085,f=620,loud=.3)=>sy(at,len,[f,f*1.18],'oh ah',{loud,air:.85,rasp:.35,inhale:true});
const CALLS={
 hoo:()=>[sy(0,.15,[350,480,430],'oo oo',{loud:.75,air:.22}),gasp(.17,.07,430,.2),sy(.27,.19,[390,580,470],'oo oh oo',{air:.2})],
 // the classic: soft hoots that speed up and climb into loud "ah ah AH"
 ooahah:()=>[sy(0,.17,[330,440,390],'oo oo',{loud:.55,air:.25}),gasp(.19,.07,420,.18),sy(.28,.14,[380,520,450],'oo oh',{loud:.7,air:.2}),gasp(.43,.055,520,.22),
  sy(.5,.1,[500,720,590],'oh ah',{loud:.85}),gasp(.61,.04,700,.25),sy(.66,.1,[590,860,690],'oh ah oh',{rasp:.22}),gasp(.77,.04,780,.25),sy(.82,.19,[660,1010,880,560],'ah ah oh',{rasp:.38})],
 chatter:()=>{const out=[];let at=0;const n=5+((Math.random()*3)|0);for(let i=0;i<n;i++){const f=620+Math.random()*330+i*18,len=.04+Math.random()*.03;out.push(sy(at,len,[f*.85,f*1.2,f*.9],i%3?'eh ah':'ee eh',{loud:.55+Math.random()*.45,rasp:.3,air:.18}));at+=len+.018+Math.random()*.045}return out},
 eek:()=>[sy(0,.12,[850,1500,1250],'eh ee',{rasp:.45,loud:.75}),gasp(.13,.04,900,.2),sy(.18,.3,[1000,1720,1580,1150],'ee ee eh',{rasp:.6,air:.2})],
 whee:()=>[sy(0,.58,[390,520,820,1160,960],'oo oo oh ee eh',{rasp:.14,air:.16})],
 yip:()=>[sy(0,.11,[520,960,640],'oh ah oh',{rasp:.22})],
 hup:()=>[sy(0,.1,[250,330,240],'oh oo',{air:.45,rasp:.35})],
 ouch:()=>[sy(0,.12,[700,1260,980],'eh ah',{rasp:.55}),gasp(.13,.045,700,.25),sy(.19,.28,[880,760,420,330],'ah oh oo',{rasp:.3,air:.22,loud:.8})],
 wail:()=>[sy(0,.3,[640,1180,1040],'oh ah ah',{rasp:.4}),sy(.29,.58,[1040,880,900,560,300],'ah ah oh oo',{rasp:.28,air:.22,wobble:1,loud:.85})],
 // --- while swinging ---
 swoop:()=>[sy(0,.34,[300,350,520,860,780],'oo oo oh ah',{air:.22,loud:.85})],
 woop:()=>[sy(0,.13,[330,520,760],'oo oh',{air:.2,loud:.8}),sy(.2,.17,[390,640,930],'oo oh ah',{air:.18})],
 woohoo:()=>[sy(0,.2,[480,760,700],'oo oo',{loud:.75}),gasp(.21,.04,700,.2),sy(.27,.46,[640,1120,1060,820,560],'oo oh oo oo',{rasp:.16,air:.18})],
 yeehaw:()=>[sy(0,.16,[560,860,1000],'ee eh',{rasp:.25}),sy(.2,.4,[900,1260,1100,700],'ah ah ah oh',{rasp:.4})],
 effort:()=>[sy(0,.15,[190,235,205],'oh oh',{air:.55,rasp:.45,loud:.8}),sy(.17,.08,[270,340],'oo ah',{air:.35,rasp:.3})],
 umf:()=>[sy(0,.13,[300,215],'oh oo',{air:.6,rasp:.4})],
 // --- while falling ---
 falling:()=>[sy(0,1.25,[760,1180,1050,860,700,520,360,250],'eh ah ah ah oh oh oo oo',{rasp:.26,air:.24,wobble:1})],
 scream:()=>[sy(0,.26,[900,1500,1620],'eh ee ee',{rasp:.5}),gasp(.28,.05,900,.25),sy(.35,.85,[1560,1500,1250,900,520],'ee ee eh ah oo',{rasp:.5,air:.22,wobble:1,loud:.85})],
 nooo:()=>[sy(0,.13,[620,840],'eh ah',{rasp:.3}),sy(.18,1.0,[780,820,700,520,330],'oh oh oh oo oo',{rasp:.22,air:.28,wobble:1})],
 uhoh:()=>[sy(0,.16,[520,545,510],'ah ah',{air:.3,loud:.75}),sy(.25,.3,[390,410,300],'oh oh oo',{air:.34,loud:.8})],
 whimper:()=>[sy(0,.13,[900,1080,760],'ee oo',{air:.4,loud:.65}),sy(.18,.12,[840,980,690],'ee oo',{air:.4,loud:.6}),sy(.35,.23,[800,940,560],'ee eh oo',{air:.42,loud:.55,wobble:1})],
 // --- bumps, joy and idle noises ---
 oof:()=>[sy(0,.16,[420,300,190],'ah oh oo',{air:.5,rasp:.5}),gasp(.19,.1,500,.3)],
 grumble:()=>{const out=[];for(let i=0;i<4;i++)out.push(sy(i*.12,.09,[215-i*9,265-i*9,190-i*8],'oo oh',{rasp:.55,air:.3,loud:.75-i*.06}));return out},
 giggle:()=>{const out=[];let at=0;for(let i=0;i<6;i++){const f=560+(i<3?i:5-i)*95+Math.random()*60;out.push(sy(at,.06,[f,f*1.28,f*1.06],'eh ee',{air:.34,loud:.62+Math.random()*.3,rasp:.14}));at+=.095+Math.random()*.02}return out},
 cheer:()=>[sy(0,.11,[460,700,610],'oo ah',{loud:.8}),sy(.15,.11,[560,850,740],'oo ah'),sy(.3,.11,[660,1000,880],'oh ah'),sy(.47,.42,[760,1380,1450,1040],'eh ee ee ah',{rasp:.3})],
 hum:()=>[sy(0,.18,[300,320,305],'oo oo',{loud:.55,air:.2}),sy(.24,.14,[370,385],'oo oo',{loud:.55}),sy(.43,.3,[335,350,300],'oo oh oo',{loud:.55,wobble:1})],
 sniff:()=>[gasp(0,.09,520,.45),gasp(.14,.09,560,.4),sy(.32,.12,[250,300,235],'oh oo',{loud:.6,air:.5})],
 yay:()=>[sy(0,.12,[420,590,500],'oo oh',{loud:.7,air:.2}),gasp(.13,.05,520,.2),sy(.19,.11,[540,790,660],'oh ah',{loud:.85}),gasp(.31,.04,650,.2),sy(.36,.1,[640,930,760],'oh ah',{rasp:.22}),sy(.48,.32,[720,1220,1330,940],'eh ee ah',{rasp:.32})],
};
// smooth curve through a list of points (u runs from 0 to 1)
function glide(p,u){
 const n=p.length-1;if(!n)return p[0];const x=Math.min(n-1e-6,Math.max(0,u*n)),i=x|0,f=x-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(n,i+2)];
 return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)));
}
const wiggle=(s)=>1+(Math.random()*2-1)*s;
function singSyllable(out,start,y,pitch){
 const len=y.len*wiggle(.1),N=Math.floor(len*VOICE_SR),size=Math.pow(pitch,.45),own=[wiggle(.05),wiggle(.04),wiggle(.04)],tune=wiggle(.045);
 const raw=new Float32Array(N),res=[0,1,2].map(()=>({x1:0,x2:0,y1:0,y2:0,b0:0,a1:0,a2:0}));
 let phase=0,jit=1,shim=1,odd=0,drift=0,driftTo=0,last=0,low=0,peak=1e-6;
 for(let i=0;i<N;i++){
  const u=i/N;
  if(i%260===0)driftTo=(Math.random()*2-1)*(y.wobble?.075:.028);   // the pitch wanders, never in a regular pattern
  drift+=(driftTo-drift)*.012;
  const sec=i/VOICE_SR,shake=y.trill?1+Math.sin(2*Math.PI*y.trill[0]*sec)*y.trill[1]:1;
  const f0=Math.max(55,glide(y.pitch,u)*pitch*tune*(1+drift*(y.tone?.3:1))*shake*(y.tone?1:jit));
  phase+=f0/VOICE_SR;
  if(phase>=1){phase-=1;odd^=1;jit=wiggle(.012+y.rasp*.03);shim=wiggle(.07+y.rasp*.2)}
  // one puff of air: opens smoothly, snaps shut
  const flow=phase<.42?.5-.5*Math.cos(Math.PI*phase/.42):phase<.62?Math.cos(Math.PI/2*(phase-.42)/.2):0;
  let buzz=(flow-last)*VOICE_SR/f0*.22;last=flow;
  buzz*=shim*(odd?1-y.rasp*.55:1);                                 // every other puff weaker = a raspy yell
  const white=Math.random()*2-1;low+=(white-low)*.55;
  // a click is one tiny burst that rings in the mouth; everything else is breath and buzz
  const src=y.pop?(i<48?white*3*(1-i/48):0):buzz*(y.inhale?.25:1)+low*(y.air*(.35+flow*.65))*.55+white*y.rasp*flow*.16;
  if(i%48===0){
   const m=y.mouth.map(k=>MOUTH[k]);
   for(let k=0;k<3;k++){
    const f=Math.min(VOICE_SR*.45,glide(m.map(v=>v[k]),u)*size*own[k]),bw=[150,210,380][k]*(y.inhale?2:y.pop?1.4:1),w=2*Math.PI*f/VOICE_SR,al=Math.sin(w)*bw/(2*f),r=res[k],a0=1+al;
    r.b0=al/a0;r.a1=-2*Math.cos(w)/a0;r.a2=(1-al)/a0;
   }
  }
  let v=src*.07;
  for(let k=0;k<3;k++){const r=res[k],o=r.b0*(src-r.x2)-r.a1*r.y1-r.a2*r.y2;r.x2=r.x1;r.x1=src;r.y2=r.y1;r.y1=o;v+=o*[1,.75,.34][k]*[2.2,2.6,3][k]}
  // quick start, a swell, then a natural tail
  const env=y.inhale?Math.pow(Math.sin(Math.PI*Math.pow(u,1.4)),1.2):Math.min(1,i/(VOICE_SR*.012))*Math.pow(Math.max(0,1-Math.pow(u,2.4)),.9)*(.72+.28*Math.sin(Math.PI*Math.min(1,u*1.25)));
  if(y.tone)v=v*(1-y.tone)+(Math.sin(2*Math.PI*phase)*.5+Math.sin(4*Math.PI*phase)*.04+white*y.air*.05)*y.tone;
  const roll=y.flutter?1-y.flutter[1]*(.5+.5*Math.cos(2*Math.PI*y.flutter[0]*sec)):1; // a rolled, purring or buzzing breath
  raw[i]=v*env*roll;peak=Math.max(peak,Math.abs(raw[i]));
 }
 // every syllable is levelled, then set to its own loudness
 const g=y.loud*wiggle(.08)/peak,at=Math.floor((start+y.at*wiggle(.04))*VOICE_SR);
 for(let i=0;i<N&&at+i<out.length;i++)out[at+i]+=Math.tanh(raw[i]*g*(1.15+y.rasp))*.8;
}
// the whole call as plain samples
function singCall(kind,pitch){
 const parts=CALLS[kind](),end=parts.reduce((a,y)=>Math.max(a,(y.at+y.len)*1.15),0),dry=new Float32Array(Math.ceil((end+.22)*VOICE_SR));
 for(const y of parts)singSyllable(dry,0,y,pitch);
 // short, dull echoes: leaves and tree trunks around the monkey
 const out=dry.slice();
 for(const [sec,g] of [[.029,.17],[.047,.12],[.083,.09],[.131,.06]]){const d=Math.floor(sec*VOICE_SR);let lp=0;for(let i=d;i<out.length;i++){lp+=(dry[i-d]-lp)*.4;out[i]+=lp*g}}
 let sum=0,n=0,peak=1e-6;for(const v of out){const a=Math.abs(v);peak=Math.max(peak,a);if(a>.02){sum+=v*v;n++}}
 // same perceived loudness for every call, without ever clipping
 const g=Math.min(.95/peak,.2/Math.sqrt(sum/(n||1)||1));for(let i=0;i<out.length;i++)out[i]*=g;
 return out;
}
// pure whistles and clicks sit lower in the mix so they never pierce
const softer={zipw:.42,wheeoo:.42,ping:.4,whistlefall:.5,squeak:.38,tweetie:.4,whistletune:.4,kiss:.45,clicks:.6,chatterteeth:.55,lipsmack:.55,snore:.55,purr:.6,mutter:.6,sigh:.6,thinking:.6,humtune:.6,burp:.6,cough:.65,hiccup:.6,babble:.65,raspberry:.6};
const callVol=k=>softer[k]||.8;
// every monkey has its own voice: big ones are deep, little ones squeak
const VOICES={coco:1,slam:.74,cannon:.8,monkeyman:.82,midas:.89,moon:.91,tick:1.2,rewind:.7,dice:1.2,spider:1.14,shroom:1.17,dash:1.07,stretch:.95,magnet:.93};
const voiceOf=id=>VOICES[id]||(.87+([...id].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%34)/100);
// how loud each kind of call is next to the others (little grunts stay little)
const CALLVOL={hoo:.85,ooahah:1,chatter:.8,eek:.78,whee:.8,yip:.8,hup:.55,ouch:.9,wail:.95,yay:1,swoop:.75,woop:.72,woohoo:.85,yeehaw:.82,effort:.6,umf:.55,falling:.95,scream:.82,nooo:.95,uhoh:.85,whimper:.72,oof:.9,grumble:.75,giggle:.75,cheer:1,hum:.6,sniff:.6};
// Each moment has a big set of its own. A set is dealt like a deck of cards: every noise in it
// gets a turn before any comes round again, and nothing heard recently is picked from any set.
const SETS={
 grab:['hup','effort','umf','hiyah','heave','strain','ip','ahup','gotcha'],
 swing:['swoop','woop','hoo','swish','yoohoo','yahoo','brrip','zipw','wheeoo','wowee','oohooh','ip'],
 bigswing:['whee','woohoo','yeehaw','yodel','weehee','trillee','gibbon','howlup','rocketman','yahoo','woowoo'],
 power:['yip','woop','effort','kiai','chargeup','tada','ping','bark','aha','hiyah'],
 fall:['falling','scream','nooo','wail','yelps','warblefall','whistlefall','boohoo','gulpfall','gibberfall','longnoo'],
 panic:['eek','uhoh','whimper','yikes','nervous','chatterteeth','squeak','gaspgasp','screech'],
 hurt:['ouch','oof','grumble','yow','owowow','dizzy','wheeze','heyy','growl','boohoo'],
 happy:['giggle','yay','chatter','yum','kiss','oohooh','purr','hoho','snicker','tweetie','teehee','wowee'],
 cheer:['cheer','ooahah','yay','panthoot','woowoo','yeah','hiphip','screech','drumroll','gibbon','tada'],
 idle:['hum','sniff','hoo','chatter','giggle','ooahah','yawn','sneeze','cough','hiccup','sigh','snore','raspberry','clicks','whistletune','babble','huh','thinking','mutter','lipsmack','burp','howler','humtune','beatbox','purr'],
 tickled:['tickle','giggle','teehee'],dropped:['falling','whistlefall','warblefall','longnoo'],
 tap:['ooahah','giggle','cheer','hum','woohoo','uhoh','peekaboo','nyahnyah','boo','hiya','surprise','tickle','mwah','raspberry','kiss','beatbox','whistletune','teehee','heyy','tada']};
const bags={},heard=[],HEARD=30;
const shuffled=list=>{const a=list.slice();for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function fromSet(name){
 const list=SETS[name];if(!list)return name;
 if(!bags[name]||!bags[name].length)bags[name]=shuffled(list);
 const fresh=k=>!heard.includes(k);let from=bags[name].filter(fresh);
 if(!from.length)from=list.filter(fresh);
 if(!from.length){const age=k=>heard.lastIndexOf(k);from=[list.slice().sort((a,b)=>age(a)-age(b))[0]]} // the one heard longest ago
 // in the middle of a swing, take one that is already made so the game never stutters
 if(typeof AC!=='undefined'&&AC&&state==='play'){const pitch=voiceOf(kit().vid),ready=from.filter(k=>(takes.get(takeKey(k,pitch))||[]).length);if(ready.length)from=ready}
 const kind=from[(Math.random()*from.length)|0],at=bags[name].indexOf(kind);if(at>=0)bags[name].splice(at,1);
 heard.push(kind);if(heard.length>HEARD)heard.shift();
 return kind;
}
// Building a call takes a moment, so a few takes of each are made ahead of time while
// nothing is moving (menus, pauses). Playing one then costs nothing in the middle of a swing.
const takes=new Map();
const takeKey=(kind,pitch)=>kind+'|'+pitch.toFixed(2);
function newTake(kind,pitch){
 const data=singCall(kind,pitch),buf=AC.createBuffer(1,data.length,VOICE_SR);buf.getChannelData(0).set(data);return{buf,used:false};
}
function getTake(kind,pitch){
 const key=takeKey(kind,pitch);let list=takes.get(key);if(!list)takes.set(key,list=[]);
 if(!list.length)list.push(newTake(kind,pitch));
 list[0].used=true;return list[0].buf;
}
// the order to get ready in: a few from every moment first, then the rest
const WARM=(()=>{const out=[],lists=Object.values(SETS);for(let i=0;i<30;i++)for(const l of lists)if(l[i]&&!out.includes(l[i]))out.push(l[i]);return out})();
// one small job at a time: fill in missing takes for the current monkey, then swap out heard ones
function warmVoices(){
 if(!AC||AC.state!=='running'||state==='play'&&m.started||state==='count'||intro&&intro.open!==null&&intro.open<2.8||!(save.voiceVol*save.masterVol>0))return false;
 const pitch=voiceOf(kit().vid),mine='|'+pitch.toFixed(2);
 for(const kind of WARM){const key=takeKey(kind,pitch);if(!(takes.get(key)||[]).length){
  for(const old of [...takes.keys()])if(takes.size>WARM.length+12&&!old.endsWith(mine))takes.delete(old); // other monkeys' voices make room
  takes.set(key,[newTake(kind,pitch)]);return true}}
 for(const kind of WARM){const list=takes.get(takeKey(kind,pitch));if(list[0].used&&!heard.slice(-3).includes(kind)){list[0]=newTake(kind,pitch);return true}}
 return false;
}
setInterval(warmVoices,110);
function playCall(kind,pitch,vol=1,at=0){
 const src=AC.createBufferSource(),g=AC.createGain();src.buffer=getTake(kind,pitch);src.playbackRate.value=.97+Math.random()*.06;g.gain.value=.55*(CALLVOL[kind]||callVol(kind))*vol;src.connect(g);g.connect(voiceOut);src.start(AC.currentTime+at+.005);
}
let voiceFree=0,quietFor=0;
const SPACING=4.5; // seconds of quiet before a monkey chips in again on its own
// chance: how often it speaks up. loud moments (force) always do; chit-chat waits its turn.
function monkeyCall(name,{chance=1,force=false,id,vol=1,at=0,gap=SPACING}={}){
 const now=performance.now()/1000;
 if(!force&&(now<voiceFree||Math.random()>chance))return false;
 const kind=fromSet(name),long=CALLS[kind]().reduce((a,y)=>Math.max(a,y.at+y.len),0);
 voiceFree=now+at+long+(force?2:gap);quietFor=0;
 sfxCount['m_'+kind]=(sfxCount['m_'+kind]||0)+1;
 if(save.voiceVol*save.masterVol>0&&AC&&AC.state==='running')playCall(kind,voiceOf(id||kit().vid),vol,at);
 return true;
}
// ---------- many more things to say ----------
// helpers: a run of n syllables, one after another; a whistle; a tongue or lip click
const phrase=(n,make,at=0)=>{const out=[];for(let i=0;i<n;i++){const y=make(i,at);out.push(y);at=y.at+y.len+(y.rest===undefined?.04:y.rest)}return out};
const tweet=(at,len,pitch,o={})=>sy(at,len,pitch,'oo oo',Object.assign({tone:1,rasp:0,air:.05},o));
const click=(at,mouth='oh',loud=.6)=>sy(at,.035,[200,200],mouth+' '+mouth,{pop:true,loud});
const R=(a,b)=>a+Math.random()*(b-a);
Object.assign(CALLS,{
 // catching hold
 hiyah:()=>[sy(0,.07,[390,430],'ee eh',{rasp:.2,loud:.7}),sy(.11,.2,[700,940,600],'ah ah oh',{rasp:.45})],
 heave:()=>[sy(0,.3,[170,200,290],'uh uh ah',{rasp:.5,air:.45})],
 strain:()=>[sy(0,.34,[230,262,250],'mm mm uh',{rasp:.6,air:.3,flutter:[17,.5]})],
 ip:()=>[sy(0,.06,[720,1060],'ih ee',{air:.25})],
 ahup:()=>[sy(0,.08,[300,320],'uh uh',{air:.4}),sy(.13,.1,[470,600],'ah oo',{rasp:.25})],
 gotcha:()=>[sy(0,.08,[520,560],'aw aw',{loud:.75}),click(.11,'ee'),sy(.15,.13,[760,620],'ah ah',{rasp:.3})],
 // swinging through the air
 swish:()=>[sy(0,.42,[900,1180,760,430],'ee ee oo oo',{air:.4,loud:.8})],
 yoohoo:()=>[sy(0,.16,[780,800],'ee oo',{air:.15}),sy(.23,.34,[1040,1020,700],'oo oo oo',{air:.15})],
 yahoo:()=>[sy(0,.1,[430,520],'ee ah',{rasp:.2}),sy(.14,.34,[780,1200,1000,640],'ah oo oo oo',{rasp:.2})],
 brrip:()=>[sy(0,.4,[260,300,520,860],'oo oo oh ee',{flutter:[27,.85],air:.3})],
 zipw:()=>[tweet(0,.3,[950,1300,2300])],
 wheeoo:()=>[tweet(0,.18,[1200,2000]),tweet(.24,.26,[1900,2100,1150])],
 // big launches
 yodel:()=>phrase(6,(i,at)=>sy(at,.1,i%2?[960,990]:[500,520],i%2?'ee ee':'oh oh',{rest:.008,air:.1})),
 weehee:()=>[sy(0,.34,[600,980,1120],'oo ee ee',{rasp:.15}),...phrase(3,(i,at)=>sy(at,.07,[900-i*60,1080-i*70],'ee eh',{air:.4,rest:.035}),.42)],
 trillee:()=>[sy(0,.7,[500,800,1150,1100],'oo oh ee ee',{trill:[11,.09],rasp:.15})],
 gibbon:()=>phrase(4,(i,at)=>sy(at,.17+i*.03,[420+i*110,620+i*170,600+i*150],'oo oo oh',{rest:.06,air:.08,tone:.35})),
 howlup:()=>[sy(0,.85,[210,300,430,470,400],'oo oo oh aw oo',{rasp:.3,air:.2,loud:.9})],
 rocketman:()=>[sy(0,.55,[230,420,800,1500],'uh oh ah ee',{rasp:.35,flutter:[19,.4]})],
 // using a power
 kiai:()=>[sy(0,.26,[640,820,430],'eh ah aw',{rasp:.65})],
 chargeup:()=>[sy(0,.34,[200,240,330],'mm mm uh',{flutter:[22,.5],rasp:.3}),sy(.37,.2,[720,900,640],'ah ah ah',{rasp:.4})],
 tada:()=>[sy(0,.09,[520,530],'ah ah',{loud:.7}),sy(.14,.4,[780,880,860],'ah ah ah',{trill:[7,.03]})],
 ping:()=>[tweet(0,.08,[1500,2200]),tweet(.11,.2,[2500,2480])],
 bark:()=>phrase(2,(i,at)=>sy(at,.1,[330+i*60,430+i*60,250],'aw ah oh',{rasp:.75,air:.3,rest:.07})),
 aha:()=>[sy(0,.09,[420,460],'ah ah'),sy(.15,.28,[620,900,780],'ah ah aw',{rasp:.18})],
 // tumbling into the abyss
 yelps:()=>phrase(5,(i,at)=>sy(at,.12,[1350-i*180,1500-i*200,1000-i*140],'eh ee eh',{rasp:.4,rest:.09,loud:1-i*.1})),
 warblefall:()=>[sy(0,1.3,[1000,950,760,520,300],'ah ah oh oo oo',{trill:[9,.13],rasp:.2,air:.2})],
 whistlefall:()=>[tweet(0,1.2,[2300,2100,1500,1000,620],{trill:[8,.025]})],
 boohoo:()=>[...phrase(3,(i,at)=>sy(at,.1,[760-i*40,820-i*40,600],'aw oo oo',{air:.4,rest:.07})),sy(.52,.75,[860,780,560,350],'ah aw oh oo',{trill:[6,.06],air:.35})],
 gulpfall:()=>[sy(0,.09,[260,150],'oh mm',{loud:.7}),click(.14,'oo'),sy(.26,.95,[700,1400,1200,640,300],'ah ee ah oh oo',{rasp:.45,wobble:1})],
 gibberfall:()=>phrase(10,(i,at)=>sy(at,.06,[R(700,1300)-i*35,R(900,1500)-i*45],['eh ee','ah eh','ee ah'][i%3],{rasp:.45,rest:.02})),
 longnoo:()=>[sy(0,.5,[390,470,450],'oo oh oh',{air:.3}),sy(.52,.85,[455,420,320,200],'oh oh oo oo',{rasp:.35,wobble:1})],
 // getting nervous
 yikes:()=>[sy(0,.18,[700,1200,1300],'ee ah ah',{rasp:.3}),sy(.2,.07,[1100,900],'ee ih',{rasp:.3}),click(.31,'eh')],
 nervous:()=>phrase(5,(i,at)=>sy(at,.055,[700+i*25,760+i*25,650],'eh ih',{air:.55,rest:.075,loud:.7})),
 chatterteeth:()=>phrase(11,(i,at)=>Object.assign(click(at,i%2?'ee':'eh',R(.4,.8)),{rest:R(.02,.045)})),
 squeak:()=>[tweet(0,.07,[1800,2600]),tweet(.12,.12,[2400,2900,2000],{trill:[22,.05]})],
 gaspgasp:()=>[gasp(0,.12,500,.6),gasp(.2,.18,720,.75),sy(.43,.2,[880,840],'ee ih',{air:.6,loud:.5,wobble:1})],
 // ouch
 yow:()=>[sy(0,.34,[620,1300,900,500],'ee ah aw oo',{rasp:.4})],
 owowow:()=>phrase(4,(i,at)=>sy(at,.1,[850-i*70,700-i*70],'ah oo',{rasp:.3,rest:.045,loud:1-i*.12})),
 dizzy:()=>[sy(0,.95,[520,480,430,390],'oo ah oo ah oo ah oo',{trill:[5,.17],air:.25})],
 wheeze:()=>[gasp(0,.24,430,.7),sy(.28,.34,[340,250,210],'ih uh mm',{air:.8,rasp:.4})],
 heyy:()=>[sy(0,.28,[330,520,560],'eh eh ee',{rasp:.5})],
 growl:()=>[sy(0,.5,[150,170,135],'aw uh aw',{rasp:.8,flutter:[31,.55],air:.35})],
 // happy
 yum:()=>[sy(0,.42,[330,420,370,300],'mm mm mm mm',{loud:.8}),click(.47,'oo'),sy(.55,.2,[390,500],'mm mm')],
 kiss:()=>phrase(2,(i,at)=>tweet(at,.07,[1500,2600+i*200],{rest:.09,air:.3,tone:.8})),
 oohooh:()=>[sy(0,.13,[600,760],'oo oo'),sy(.19,.13,[700,900],'oo oo'),sy(.38,.24,[860,1200,1060],'oo oh oo')],
 purr:()=>[sy(0,.7,[130,150,140,125],'mm mm oo mm',{flutter:[24,.8],air:.3})],
 hoho:()=>phrase(4,(i,at)=>sy(at,.1,[300-i*18,360-i*20,270-i*18],'oh aw oh',{air:.3,rest:.075})),
 snicker:()=>phrase(7,(i,at)=>sy(at,.045,[640-i*14,720-i*14],'ih mm',{air:.6,rest:.045,loud:.75})),
 tweetie:()=>[tweet(0,.09,[1900,2400]),tweet(.13,.07,[2100,2100]),tweet(.24,.09,[1700,2500]),tweet(.37,.22,[2600,2200],{trill:[14,.04]})],
 teehee:()=>[sy(0,.09,[880,920],'ee ee',{air:.35}),sy(.15,.09,[1040,1100],'ee ee',{air:.35}),...phrase(4,(i,at)=>sy(at,.05,[960-i*60,1020-i*60],'ih ih',{air:.5,rest:.03}),.3)],
 wowee:()=>[sy(0,.5,[400,700,560,860,1150],'oo ah oo eh ee',{rasp:.12})],
 // victory
 panthoot:()=>[...phrase(4,(i,at)=>[sy(at,.12,[260+i*40,360+i*55,330+i*45],'oo oo oo',{air:.25,rest:.015}),gasp(at+.135,.06,400+i*60,.3)][0]),gasp(.2,.06,420,.3),gasp(.48,.06,500,.3),sy(.66,.5,[560,1100,1250,700],'oh ah ah oh',{rasp:.45})],
 woowoo:()=>phrase(3,(i,at)=>sy(at,.17,[500+i*120,900+i*150,640+i*100],'oo oo oo',{rest:.05})),
 yeah:()=>[sy(0,.44,[520,700,640,430],'ee eh ah ah',{rasp:.45})],
 hiphip:()=>[sy(0,.08,[480,560],'ih ih'),sy(.16,.08,[520,600],'ih ih'),sy(.34,.48,[700,1180,1100,820],'oo eh ee eh',{rasp:.2})],
 screech:()=>[sy(0,.62,[1200,1750,1600,1700,1300],'eh ee eh ee eh',{rasp:.65,trill:[16,.04]})],
 drumroll:()=>[...phrase(8,(i,at)=>Object.assign(click(at,'aw',.35+i*.07),{rest:.025-i*.002})),sy(.5,.4,[600,1000,900],'oh ah ah',{rasp:.3})],
 // just being a monkey
 yawn:()=>[gasp(0,.34,300,.45),sy(.38,.8,[250,430,390,240,190],'oh ah ah oh mm',{air:.42,loud:.7})],
 sneeze:()=>[gasp(0,.12,420,.35),gasp(.17,.14,520,.45),sy(.35,.05,[800,1000],'ah ah',{air:.5}),sy(.4,.17,[900,300],'ih oo',{air:2.2,rasp:.9})],
 cough:()=>phrase(2,(i,at)=>sy(at,.11,[280-i*30,190-i*20],'uh oh',{air:1.4,rasp:.8,rest:.11})),
 hiccup:()=>[sy(0,.07,[340,760],'uh ih',{rasp:.15}),click(.075,'mm',.35),sy(.55,.07,[360,820],'uh ih',{rasp:.15})],
 sigh:()=>[gasp(0,.2,380,.35),sy(.25,.7,[440,360,260,230],'ah aw oh oo',{air:1.1,loud:.65,rasp:.05})],
 snore:()=>[sy(0,.5,[88,95,85],'aw oh aw',{flutter:[23,.9],rasp:.7,air:.5}),tweet(.62,.5,[900,1150,760],{air:.2,loud:.35})],
 raspberry:()=>[sy(0,.55,[95,110,80],'mm uh mm',{flutter:[29,.95],air:1.8,rasp:.9})],
 clicks:()=>[click(0,'oo',.8),click(.14,'ee',.6),click(.24,'ee',.6),click(.4,'oh',.8),click(.5,'ah',.7)],
 whistletune:()=>phrase(5,(i,at)=>tweet(at,[.13,.09,.09,.13,.24][i],[[1560,1560],[1760,1760],[1960,1960],[1750,1750],[2080,2090]][i],{rest:.045,trill:[6,.012]})),
 babble:()=>phrase(8,(i,at)=>sy(at,R(.06,.13),[R(240,440),R(260,480),R(220,420)],['oo ah oh','ee oo aw','ah mm eh','uh ih ah'][(Math.random()*4)|0],{rest:R(.01,.07),loud:R(.55,.95),rasp:.15})),
 huh:()=>[sy(0,.24,[320,330,580],'uh uh eh',{air:.35})],
 thinking:()=>[sy(0,.4,[290,300,265],'mm mm mm'),sy(.58,.3,[330,300,400],'mm mm mm')],
 mutter:()=>phrase(6,(i,at)=>sy(at,R(.07,.12),[R(165,220),R(160,230)],['mm uh','oh mm','uh oh'][i%3],{air:.4,rest:R(.02,.09),rasp:.35,loud:.7})),
 lipsmack:()=>[click(0,'oo',.9),click(.17,'oo',.7),click(.32,'mm',.9),sy(.43,.18,[420,480],'mm oo',{loud:.6})],
 burp:()=>[sy(0,.4,[150,185,95],'oh aw oh',{rasp:.9,flutter:[26,.65],air:.4})],
 howler:()=>[sy(0,.45,[135,185,170],'oo aw oo',{rasp:.65,air:.3}),sy(.5,.75,[150,215,195,140],'oo aw aw oo',{rasp:.75,air:.35,flutter:[14,.35]})],
 humtune:()=>phrase(5,(i,at)=>sy(at,i===4?.34:.14,[[330,330],[415,415],[495,495],[415,415],[550,555]][i],'mm mm',{rest:.035,air:.08,trill:[6,.015]})),
 beatbox:()=>[sy(0,.11,[150,70],'oh oo',{loud:1}),click(.17,'ee',.7),sy(.3,.1,[150,70],'oh oo'),sy(.43,.07,[1800,1700],'ee ee',{air:2.4,rasp:.9,loud:.45}),sy(.57,.11,[150,70],'oh oo'),click(.73,'ee',.8),click(.83,'ah',.8)],
 // saying hello when tapped
 peekaboo:()=>[sy(0,.1,[600,640],'ee ee'),sy(.17,.08,[520,540],'ah ah'),sy(.31,.36,[700,1250,900],'oo oo oo')],
 nyahnyah:()=>phrase(5,(i,at)=>sy(at,i===2?.22:.13,[[780,780],[660,660],[880,870],[780,780],[660,650]][i],'eh ih',{rest:.04,rasp:.25})),
 boo:()=>[sy(0,.4,[250,480,300],'oo oo oo',{rasp:.5,loud:1})],
 hiya:()=>[sy(0,.12,[680,880],'ah ee',{air:.2}),sy(.17,.27,[940,1120,760],'ee ah ah',{air:.2})],
 surprise:()=>[gasp(0,.12,640,.55),sy(.17,.4,[520,1100,1000],'oh oh oo',{air:.2})],
 tickle:()=>[sy(0,.14,[900,1300],'ih ee',{rasp:.2}),...phrase(7,(i,at)=>sy(at,R(.04,.075),[R(650,1250),R(750,1400)],['ah eh','ee ih','eh ah'][i%3],{air:.4,rest:R(.015,.05)}),.18)],
 mwah:()=>[sy(0,.3,[360,420,390],'mm mm mm'),tweet(.33,.08,[1300,2500],{air:.35,tone:.75})],
});
// The soundtrack: a very bouncy jungle tune, played note by note with Web Audio (no files).
// Swung eighths, a rubber-band bass, off-beat chord hops, marimba tunes, claps and bongos.
let musicOut=null,musicTimer=0,musicStep=0,musicAt=0,musicDuck=1;
const BPM=135,BEAT=60/BPM,SKIPFEEL=.667; // the second eighth of each beat lands late: that is the skip
const hz=n=>440*Math.pow(2,(n-69)/12);
const CHORDS={E:[52,[64,68,71]],Em:[52,[64,67,71]],C:[48,[64,67,72]],F:[53,[65,69,72]],G:[55,[62,67,71]],Am:[57,[64,69,72]],Dm:[50,[65,69,74]],Bb:[46,[65,70,74]]};
// each tune: one string per bar, eight eighth-notes ('.' is a rest)
const bars=s=>s.split('|').map(b=>b.trim().split(/\s+/).map(v=>v==='.'?0:+v));
const PARTS={
 hop:{lead:'marimba',chords:'C C F G C Am F G',tune:bars('76 . 79 76 . 72 74 . | 76 . 79 . 84 . 79 . | 77 . 81 77 . 72 74 . | 74 76 77 . 79 . . . | 76 . 79 76 . 72 74 . | 76 . 81 . 84 81 . 76 | 77 . 76 77 . 81 79 77 | 79 . 74 . 79 . 83 .')},
 skip:{lead:'pluck',chords:'F F C C Dm G C G',tune:bars('81 81 . 84 . 81 77 . | 81 . 84 86 84 . 81 . | 79 79 . 84 . 79 76 . | 72 . 76 . 79 . . . | 77 . 74 77 . 81 . 77 | 79 . 83 . 86 . 83 79 | 84 . 79 76 . 79 84 . | 83 81 79 77 76 . 74 .')},
 boing:{lead:'boing',chords:'Am F C G Am F G G',tune:bars('69 . 76 . 72 . 76 . | 69 . 77 . 72 . 77 . | 67 . 76 . 72 . 76 . | 67 . 74 . 71 . 74 79 | 81 . . 76 . . 72 . | 81 . . 77 . . 72 . | 74 . 79 . 83 . 86 . | . . 79 81 83 . 86 .')},
 whistle:{lead:'whistle',chords:'C Bb F C C Bb G G',tune:bars('84 . . . 79 . 84 . | 86 . . . 82 . 77 . | 84 . 81 . 77 . 81 . | 79 . . . . . . . | 84 . . . 79 . 84 . | 86 . . 89 . . 86 . | 83 . 86 . 83 . 79 . | . . . . 74 76 77 78')},
 // island calypso on ringing steel drums
 island:{lead:'steel',chords:'F Bb C F Dm Bb C C',tune:bars('77 81 . 84 . 81 . 77 | 82 86 . 89 . 86 . 82 | 79 84 . 88 . 86 84 . | 81 . 77 . 81 84 . . | 86 . 84 81 . 77 81 . | 82 . 84 86 . 82 . 77 | 79 . 79 84 . 79 76 . | 79 81 82 84 86 88 . .')},
 // a sneaky minor-key creep through the leaves
 sneak:{lead:'pluck',chords:'Am Am Dm Dm F G Am E',groove:'tiptoe',tune:bars('69 . 72 . 76 . 75 76 | . 72 . 69 . . 68 69 | 74 . 77 . 81 . 80 81 | . 77 . 74 . . 73 74 | 77 . 81 . 84 . 81 . | 79 . 83 . 86 . 83 . | 81 84 . 81 76 . 72 . | 76 . 80 . 83 . 88 .')},
 // a big wide chorus with the whole band
 parade:{lead:'brass',chords:'C G Am F C G F G',groove:'big',tune:bars('76 . 79 . 84 . 83 84 | 86 . 83 . 79 . . . | 84 . 81 . 76 . 81 84 | 84 . 81 . 77 . . . | 76 . 79 . 84 . 86 88 | 91 . 86 . 83 . 79 . | 89 . 88 86 . 84 81 . | 83 . 86 . 88 86 83 79')},
 // half-time sway: lots of room, then it springs back
 sway:{lead:'whistle',chords:'F G Em Am F G C C',groove:'sway',tune:bars('81 . . . 84 . . . | 83 . . . 79 . . . | 79 . . . 83 . . . | 81 . . . . . 76 79 | 81 . . . 84 . . 86 | 86 . . . 83 . . 79 | 84 . . . . . . . | . . 72 74 76 79 81 83')},
 // a breather with just bass and drums, then the tune comes back
 drums:{lead:'',chords:'C C F G',tune:bars('. . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . . . . .')},
};
// [tune, extras]: h = a second voice in harmony, s = sparkling chord notes, c = congas, up = key lift
const SONG=[
 ['hop',''],['hop','c'],['skip',''],['hop','h'],['boing','c'],['whistle','s'],['drums',''],
 ['island','c'],['island','ch'],['skip','s'],['sneak',''],['sneak','c'],['parade','c'],['hop','hs'],
 ['sway','s'],['boing','hc'],['drums','c'],['whistle','sc'],
 ['island','hs',2],['parade','hsc',2],['skip','hc',2],['hop','hsc',2],['sway','s']];
const SCORE=SONG.flatMap(([name,extra,up=0])=>{const p=PARTS[name];return p.chords.split(' ').map((c,i,a)=>{const [root,hop]=CHORDS[c];
 return{name,lead:p.lead,groove:p.groove||'',extra,chord:[root+up,hop.map(n=>n+up)],notes:p.tune[i].map(n=>n&&n+up),first:i===0,last:i===a.length-1}})});
// the harmony note: the nearest chord note a comfortable step below the tune
function under(n,chord){for(let d=3;d<10;d++)if(chord.some(c=>(n-d-c)%12===0))return n-d;return n-12}
// depth: instruments sit left and right of each other, and the tune gets a soft echo
let band=null;
function room(){
 if(band&&band.out===musicOut)return band;
 const side=p=>{if(!AC.createStereoPanner)return musicOut;const n=AC.createStereoPanner();n.pan.value=p;n.connect(musicOut);return n};
 band={out:musicOut,lead:side(.14),hops:side(-.3),shaker:side(.38),wood:side(-.4)};
 const send=AC.createGain(),delay=AC.createDelay(1),dull=AC.createBiquadFilter(),back=AC.createGain(),wet=side(-.22);
 delay.delayTime.value=BEAT*SKIPFEEL;dull.type='lowpass';dull.frequency.value=2300;back.gain.value=.27;
 send.connect(delay);delay.connect(dull);dull.connect(back);back.connect(delay);dull.connect(wet);band.echo=send;
 const soft=AC.createBiquadFilter();soft.type='lowpass';soft.frequency.value=2600;soft.connect(side(.08));band.warmLead=soft;
 const warm=AC.createBiquadFilter();warm.type='lowpass';warm.frequency.value=950;warm.connect(musicOut);band.warm=warm;
 return band;
}
// a soft, warm chord under each bar. It swells between the beats, which adds to the bounce.
function pad(s,list){
 const g=AC.createGain();g.gain.setValueAtTime(.0001,s);
 for(let b=0;b<4;b++){const at=s+b*BEAT;g.gain.linearRampToValueAtTime(.027,at+BEAT*SKIPFEEL);g.gain.linearRampToValueAtTime(.004,at+BEAT*.99)}
 g.gain.linearRampToValueAtTime(.0001,s+BEAT*4+.05);g.connect(room().warm);
 for(const n of list)for(const cents of [-7,7]){const o=AC.createOscillator();o.type='triangle';o.frequency.value=hz(n-12);o.detune.value=cents;o.connect(g);o.start(s);o.stop(s+BEAT*4+.08)}
}
function mGain(vol,s,dur,attack=.004,dest=musicOut,echo=0){const g=AC.createGain();g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+attack);g.gain.exponentialRampToValueAtTime(.0001,s+dur);g.connect(dest);if(echo){const e=AC.createGain();e.gain.value=echo;g.connect(e);e.connect(room().echo)}return g}
function mNote(s,f,dur,vol,type='sine',bend,bendT,attack,dest,echo){
 const o=AC.createOscillator();o.type=type;if(bend){o.frequency.setValueAtTime(f*bend,s);o.frequency.exponentialRampToValueAtTime(f,s+bendT)}else o.frequency.setValueAtTime(f,s);
 o.connect(mGain(vol,s,dur,attack,dest,echo));o.start(s);o.stop(s+dur+.02);return o;
}
function mNoise(s,dur,f,vol,kind='highpass',q=1,dest){
 const n=AC.createBufferSource(),flt=AC.createBiquadFilter();n.buffer=sfxNoise;flt.type=kind;flt.frequency.value=f;flt.Q.value=q;n.connect(flt);flt.connect(mGain(vol,s,dur,.002,dest));n.start(s,(musicStep%11)*.05);n.stop(s+dur+.02);
}
const LEADS={
 steel(s,f){const r=room().lead;mNote(s,f,.34,.15,'sine',1.03,.025,undefined,r,.3);mNote(s,f*2.005,.2,.065,'sine',0,0,undefined,r,.16);mNote(s,f*3.01,.09,.03,'sine',0,0,undefined,r)},
 brass(s,f){const r=room().lead;for(const c of [.996,1.004])mNote(s,f*c,.27,.052,'sawtooth',.93,.05,.022,room().warmLead,.2);mNote(s,f,.25,.085,'triangle',.95,.04,.012,r,.22);mNote(s,f/2,.24,.055,'sine',0,0,undefined,r)},
 marimba(s,f){const r=room().lead;mNote(s,f,.28,.2,'sine',1.04,.03,undefined,r,.3);mNote(s,f*4,.05,.05,'sine',0,0,undefined,r);mNote(s,f/2,.2,.045,'sine',0,0,undefined,r)},
 pluck(s,f){const r=room().lead;mNote(s,f,.18,.13,'triangle',.94,.035,undefined,r,.3);mNote(s,f*2,.09,.04,'sine',0,0,undefined,r);mNote(s,f/2,.15,.05,'sine',0,0,undefined,r)},
 boing(s,f){const r=room().lead;mNote(s,f,.3,.19,'triangle',.67,.09,undefined,r,.26);mNote(s,f/2,.22,.05,'sine',.67,.09,undefined,r)}, // slides up into every note
 whistle(s,f){const o=mNote(s,f,.4,.11,'sine',.9,.07,.02,room().lead,.38),w=AC.createOscillator(),d=AC.createGain();w.frequency.value=7;d.gain.value=f*.014;w.connect(d);d.connect(o.frequency);w.start(s);w.stop(s+.42)},
};
const kick=s=>mNote(s,58,.16,.43,'sine',3.8,.085);
// the springy bass note: swoops up past its pitch, then drops back, like a rubber ball
function springBass(s,f,dur,vol){const o=AC.createOscillator();o.type='triangle';o.frequency.setValueAtTime(f*.54,s);o.frequency.exponentialRampToValueAtTime(f*1.09,s+.05);o.frequency.exponentialRampToValueAtTime(f,s+.1);o.connect(mGain(vol,s,dur));o.start(s);o.stop(s+dur+.02)}
const clap=s=>{mNoise(s,.09,1700,.2,'bandpass',.9);mNoise(s+.012,.07,1500,.13,'bandpass',.9)};
const wood=(s,f,v=.1)=>mNote(s,f,.07,v,'sine',1.35,.02,undefined,room().wood,.18);
const bongo=(s,f)=>mNote(s,f,.14,.22,'triangle',1.7,.04,undefined,room().wood,.14);
// where each eighth-note falls inside its beat
const eighthAt=i=>(i>>1)*BEAT+(i&1?BEAT*SKIPFEEL:0);
// a low round thump under the bass gives the floor some weight
const sub808=(s,f,dur,vol)=>mNote(s,f,dur,vol,'sine',1.9,.07,.008);
// the rubber ball: a quick upward "bwoip" in the gap just before a beat
const bwoip=(s,f)=>mNote(s,f,.11,.09,'sine',.45,.07,.004,room().wood,.1);
const conga=(s,f,v=.12)=>mNote(s,f,.11,v,'sine',1.3,.025,.002,room().hops,.08);
// everything that happens on one eighth-note (step counts eighths from the start of the song)
function playStep(step,s){
 const bar=SCORE[((step/8)|0)%SCORE.length],i=step%8,[root,hop]=bar.chord,quiet=bar.name==='drums',has=c=>bar.extra.includes(c),sway=bar.groove==='sway',tiptoe=bar.groove==='tiptoe',big=bar.groove==='big';
 // rubber-band bass: low root, high fifth, each one springing into pitch, with a deep floor under it
 if(!(i&1)){if(!sway||i!==2&&i!==6){const n=i===2||i===6?root+7:i===4?root+12:root;springBass(s,hz(n),sway?.42:.24,.32);sub808(s,hz(n-12),sway?.34:.2,i%4?.15:.23)}}
 else if(i===7&&(bar.last||step%16===15))mNote(s,hz(root+10),.14,.2,'triangle',.7,.04);
 else if(i===3&&!tiptoe)springBass(s,hz(root+7),.1,.13); // a little skip between the beats
 // chords hop on every off-beat: short and snappy, so the gaps do the bouncing
 if(i&1&&!quiet&&!(tiptoe&&i%4!==3))for(const n of hop)mNote(s,hz(n),big?.1:.072,.056,'square',.94,.022,undefined,room().hops,.1);
 const n=bar.notes[i];
 if(n&&bar.lead){LEADS[bar.lead](s,hz(n));
  if(has('h'))mNote(s+.006,hz(under(n,hop)),.2,.052,'triangle',.95,.03,undefined,room().wood,.22);
  if(big)mNote(s,hz(n+12),.12,.028,'sine',1.02,.02,undefined,room().shaker,.3)}
 // sparkles: the chord rippling high up, answered by the echo
 if(has('s')&&(i&1))mNote(s,hz(hop[(i>>1)%3]+24),.13,.026,'sine',0,0,.004,room().shaker,.42);
 // drums
 if(i===0||i===4&&!sway)kick(s);
 if(i===7&&!sway)kick(s+.01);
 if(big&&(i===2||i===6))mNote(s,55,.11,.2,'sine',3,.06);
 if(sway?i===4:i===2||i===6)clap(s);
 mNoise(s,i&1?.055:.028,7200,i&1?.078:.034,'highpass',1,room().shaker);
 if(big&&i&1)mNoise(s+BEAT*.17,.025,9000,.035,'highpass',1,room().shaker);
 if(i===0&&!quiet)pad(s,hop);
 if(i===1||i===5)bwoip(s,hz(root+(i===1?31:36)));
 if(i===3)wood(s,hz(root+36));
 if(i===5&&(step/8|0)%2)wood(s,hz(root+31),.08);
 if(has('c')){const v=[0,.07,.11,0,0,.07,.12,.12][i];if(v)conga(s,hz(i===2||i===6?root+19:root+24),v)}
 if(quiet){const f=[330,0,247,330,0,392,247,294][i];if(f)bongo(s,f)}
 if(bar.last&&i>=4){bongo(s,[392,330,294,247][i-4]);if(i===7)bongo(s+BEAT*.17,220)}
 if(bar.first&&i===0)mNote(s,hz(root+24),.34,.12,'sine',.5,.2); // a big "boing" opens each part
}
function tickMusic(){
 if(!AC||AC.state!=='running'||!musicOut||!(save.musicVol>0))return;
 const now=AC.currentTime;
 if(musicAt<now-.05)musicAt=now+.06; // woke up late: carry on from here instead of rushing to catch up
 while(musicAt<now+.2){
  const i=musicStep%8,barStart=musicAt-eighthAt(i);
  playStep(musicStep,musicAt);musicStep++;
  musicAt=barStart+(i===7?BEAT*4:eighthAt(i+1));
 }
}
const musicLevel=()=>1.3*Math.pow(save.musicVol||0,1.5)*musicDuck;
function setMusicLevel(glide=.08){if(ambOut)ambOut.gain.setTargetAtTime(ambLevel(),AC.currentTime,glide);if(musicOut)musicOut.gain.setTargetAtTime(musicLevel(),AC.currentTime,glide)}
// quieter while paused or after a splat
function duckMusic(d){if(d===musicDuck)return;musicDuck=d;setMusicLevel(.18)}
// Depth without any new notes: a fuller low end, and a soft, dark room around the band
function addDepth(from,to){
 const low=AC.createBiquadFilter();low.type='lowshelf';low.frequency.value=180;low.gain.value=2;from.connect(low);low.connect(to);
 if(!AC.createConvolver)return;
 const sr=AC.sampleRate,n=(sr*1.1)|0,echoes=AC.createBuffer(2,n,sr),roll=seeded(41);
 for(let ch=0;ch<2;ch++){const d=echoes.getChannelData(ch);let soft=0;
  for(let i=(sr*.012)|0;i<n;i++){soft+=((roll()*2-1)-soft)*.35;d[i]=soft*Math.pow(1-i/n,2.6)}}
 const thin=AC.createBiquadFilter(),hall=AC.createConvolver(),wet=AC.createGain();
 thin.type='highpass';thin.frequency.value=260; // keeps the bass and kick tight, so the bounce stays
 hall.buffer=echoes;wet.gain.value=.17;from.connect(thin);thin.connect(hall);hall.connect(wet);wet.connect(to);
}
function musicStart(){
 if(musicOut||!AC)return;
 musicOut=AC.createGain();musicOut.gain.value=musicLevel();musicOut.connect(sfxBus);
 musicTimer=setInterval(tickTapes,200);tickTapes();
}
// The phone only plays recordings of the song (made by tools/music, kept at the end of this page), queued many seconds ahead,
// so a busy moment in the game can't make the music stumble. If a phone can't read them, the band above plays live instead.
const TAPELEAD=.1; // each recording starts with this much silence, then the first beat
const tapes={};
let deck=null,bed=null;
function tape(name){ // the recording if it is ready, or null while it is on its way
 const had=tapes[name];if(had&&had.buffer)return had;
 if(had&&performance.now()-had.asked<4000)return null; // still on its way. After that it is asked for again
 const e=document.getElementById('tape-'+name);if(!e)return null;
 const q=tapes[name]={buffer:null,asked:performance.now(),tries:had?had.tries+1:1,len:+e.dataset.len,vol:+e.dataset.vol};
 try{
  const raw=atob(e.textContent),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  const done=AC.decodeAudioData(bytes.buffer,b=>{q.buffer=b;if(musicTimer)tickTapes()},()=>noTape(name));if(done&&done.catch)done.catch(()=>{});
 }catch(x){noTape(name)}
 return null;
}
function noTape(name){const q=tapes[name];if(q&&q.tries<3)q.asked=performance.now()-3600; // try twice more, soon
 if(name==='s0'&&tapes.s0&&tapes.s0.tries>2&&!deck)playLive()}
function tapeReady(){if(AC&&musicOut)tickTapes()} // called by the page as soon as the opening has loaded
function playLive(){
 clearInterval(musicTimer);musicOut.disconnect();musicOut=AC.createGain();musicOut.gain.value=musicLevel();addDepth(musicOut,sfxBus);
 musicTimer=setInterval(tickMusic,30);
}
const SONGLEN={s:SONG.length,m:7};
// which song and which world sound belong to this moment
function fadeOut(d,secs){const g=d.out.gain,now=AC.currentTime;g.cancelScheduledValues(now);g.setTargetAtTime(0,now,secs/4);for(const n of d.on)try{n.stop(now+secs)}catch(x){}}
// the band runs down like an old record player, waits, and starts its song again from the top
let hushed=false;
function bandStop(){
 if(hushed||!deck||!AC)return;hushed=true;const now=AC.currentTime,g=deck.out.gain;
 for(const n of deck.on){n.playbackRate.setValueAtTime(1,now);n.playbackRate.linearRampToValueAtTime(.25,now+1.25);try{n.stop(now+1.35)}catch(x){}}
 g.cancelScheduledValues(now);g.setValueAtTime(1,now);g.setValueAtTime(1,now+.7);g.linearRampToValueAtTime(0,now+1.3);deck=null;
}
function bandBack(){if(!hushed)return;hushed=false;tickTapes()}
function tickTapes(){
 if(!AC||!musicOut)return;if(hushed){tape(wantSong()+0);return}
 const now=AC.currentTime,song=wantSong();
 if(!deck||deck.song!==song){
  if(tape(song+0)){
   const swap=!!deck;if(swap)fadeOut(deck,1.2);if(bed)fadeOut(bed,1.2);bed=null; // the world's theme starts over in time with the new song
  
   deck={song,next:0,at:now+(swap?.6:TAPELEAD+.02),on:[],out:AC.createGain()};deck.out.connect(musicOut);
  }
 }
 if(deck){
  while(deck.at-now<9){ // sections are 7 to 14 seconds long
   let name=deck.song+deck.next,q=tape(name);if(!q&&deck.next&&deck.at-now<.5&&(q=tape(deck.song+0))){deck.next=0;name=deck.song+0}if(!q)break;
   if(deck.at<now+.02)deck.at=now+TAPELEAD+.02;
   const n=AC.createBufferSource(),when=deck.at-TAPELEAD,d=deck;n.buffer=q.buffer;n.connect(d.out);n.start(Math.max(now,when),Math.max(0,now-when));
   d.on.push(n);n.onended=()=>{d.on=d.on.filter(o=>o!==n);n.disconnect()};
   deck.at+=q.len;deck.next=(deck.next+1)%SONGLEN[deck.song];
   for(const k in tapes)if(/^[sm]\d/.test(k)&&k!==name&&k!=='s0'&&k!=='m0'&&tapes[k].buffer)delete tapes[k]; // a playing recording keeps its own copy alive
  }
  tape(deck.song+deck.next);
 }
 const want=wantBed()||null;
 if((bed?bed.name:null)!==want){
  const q=want&&tape(want);
  if(!want||q&&deck){
   if(bed)fadeOut(bed,2.4);bed=null;
   if(q){
    const n=AC.createBufferSource(),out=AC.createGain();n.buffer=q.buffer;n.loop=true;n.loopStart=TAPELEAD;n.loopEnd=TAPELEAD+q.len;n.connect(out);out.connect(ambOut);
    out.gain.value=0;out.gain.setTargetAtTime(q.vol,now,.8);const into=(now+.05-deck.at)%q.len;n.start(now+.05,TAPELEAD+(into<0?into+q.len:into));bed={name:want,out,on:[n]};n.onended=()=>out.disconnect();
    for(const k in tapes)if(k[0]==='w'&&k!==want&&tapes[k].buffer)delete tapes[k];
   }
  }
 }
}