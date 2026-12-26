// Takes MonkeyGo!'s drawings, sounds and phone-to-phone link out of its page, for Monkey Go Lite.
// usage: node extract.js <MonkeyGo! 6.0 index.html> <src folder>
// link.js was fixed by hand afterwards (call() makes up its own name, a lost line empties "up", failed() while coming back): keep that when extracting again
const fs=require('fs'),[,,page,out]=process.argv,L=fs.readFileSync(page,'utf8').split('\n');
const at=(s,from=0)=>{const i=L.findIndex((l,n)=>n>=from&&l.startsWith(s));if(i<0)throw Error('not found: '+s);return i};
const cut=(a,b)=>{const i=at(a);return L.slice(i,at(b,i+1)).join('\n')};
const fn=(...names)=>names.map(n=>{const i=at(n);let j=i+1;while(/^[ })]/.test(L[j]))j++;return L.slice(i,j).join('\n')}).join('\n');
const art=[
 '// Art from MonkeyGo! 6.0: the monkey, what it wears, the critters and the painted scenery. Made by tools/extract.js.',
 cut('const MONKEYS=[','// the next world\'s obstacles'),cut('// ---------- greenery','// ---------- shared bits for the crossings'),
 fn('const underground='),cut('const SIG={','function sigBurst'),cut('function crewStrand','function crewPower').replace(/\n\/\/ -+ special powers[^]*$/,''),
 cut('const ease=','let danceBag'),cut('const INK=','function rich'),
 fn('const PLAIN_FUR=','const box_=','const VINES={'),cut('const GIANTS=[','const GIANTSIZE'),cut('const addItem=','const KINDS='),
 cut("const solid=","Object.assign(ZONEHAZ"),
 cut('const SWING={','// the spare vine'),cut('const WORLDVINES=[','const PICLEN'),fn('const swingArm=','const easePose='),
 cut('const layerRes=','// paint the next world'),fn('function layer(','function drawTiles(','function backdrop(','const mod=','function particlesFx(','function banana('),
 fn('function idlePose(','function paint(','const THUMB=','function trailThumb(','function thumb('),
].join('\n');
fs.writeFileSync(out+'/art.js',art);
fs.writeFileSync(out+'/sound.js','// Sounds, monkey voices and the recorded song from MonkeyGo! 6.0. Made by tools/extract.js.\n'+cut('let AC=null','const HAZ=300').replace(/\n\/\/ Obstacles live[^]*$/,'').replace(/^const (inRun|wantSong|wantBed)=.*\n/gm,''));
fs.writeFileSync(out+'/link.js','// How phones reach each other, from MonkeyGo! 6.0. Made by tools/extract.js.\n'+cut('const loadPeer=','window.linkEvent=').replace("'monkeygo-play-'","'monkeygolite-play-'")+"\n"+fn('window.linkEvent='));
fs.writeFileSync(out+'/font.css',L.filter(l=>l.startsWith('/* Fredoka')||l.startsWith('@font-face')).join('\n'));
const tag=id=>{const i=L.findIndex(l=>l.includes('id="'+id+'"'));let j=i;while(!L[j].includes('</script>'))j++;return L.slice(i,j+1).join('\n')};
fs.writeFileSync(out+'/peer.html',tag('peerlib'));
const PLACES=JSON.parse(fs.readFileSync(out+'/places.json')),route=JSON.parse('['+L[at('const ROUTE=')].slice(13).replace(/'/g,'"').replace(/,\s*$/,'')+','+L[at('const ROUTE=')+1].trim().replace(/'/g,'"').replace(/;$/,''));
const pics=JSON.parse(tag('levelpics').replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''));
fs.writeFileSync(out+'/pics.json',JSON.stringify(PLACES.map(n=>pics[route.indexOf(n)])));
fs.writeFileSync(out+'/tapes.html',[...Array(23).keys()].map(i=>tag('tape-s'+i)).concat(PLACES.map(n=>tag('tape-w'+route.indexOf(n)))).join('\n'));
