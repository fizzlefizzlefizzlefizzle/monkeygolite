// How phones reach each other, from MonkeyGo! 6.0. Made by tools/extract.js.
const loadPeer=()=>{if(!window.Peer){const e=document.createElement('script');e.textContent=$('peerlib').textContent;document.head.append(e)}return window.Peer}; // PeerJS is only started for those who play with friends
const ROOM='monkeygolite-play-',CODEABC='BCDFGHJKMNPQRTVWXY';
const NEAR=()=>window.MonkeyLink||null;
const WEBPLAY='RTCPeerConnection' in window&&(IN_APP||/(^|\.)github\.io$|^localhost$/.test(location.hostname));
const hub={hosting:false,open:false,near:new Set(),far:new Map(),up:'',peer:null,code:'',round:0,
 host(name){this.stop();this.hosting=this.open=true;const n=NEAR();if(n)n.host(name);if(WEBPLAY){this.code=this.newCode();this.meet(ROOM+this.code)}},
 find(){this.stop();const n=NEAR();if(n)n.find()},
 join(id){if(id[0]==='c')this.call(id.slice(1));else if(NEAR())NEAR().join(id)},
 send(line){if(this.hosting){if(NEAR())NEAR().send(line);for(const p of this.far.values())this.tell(p,'0'+line)}else if(this.up==='near')NEAR().send(line);else for(const p of this.far.values())this.tell(p,line)},
 door(on){this.open=on;if(NEAR())NEAR().door(on);if(on&&WEBPLAY)this.back()},
 drop(id){if(this.near.delete(id))NEAR().drop(id);const p=this.far.get(id);if(p)this.hangUp(p)},
 stop(){this.round++;const n=NEAR();if(n)n.stop();for(const p of [...this.far.values()])this.hangUp(p);this.far.clear();this.near.clear();this.hosting=this.open=false;this.up=this.code='';const q=this.peer;this.peer=null;if(q)setTimeout(()=>q.destroy(),500)},
 newCode:()=>Array.from({length:4},()=>CODEABC[Math.random()*CODEABC.length|0]).join(''),
 // ---- what the app says
 heardNear(what,text,more){const id=parseInt(more,10);
  if(this.hosting){
   if(what==='open'){if(this.far.has(id)){NEAR().drop(id);return}this.near.add(id)}
   else if(what==='line'){if(!this.near.has(id))return;for(const p of this.far.values())this.tell(p,id+text)}
   else if(what==='closed'&&!this.near.delete(id))return}
  else if(what==='open')this.up='near';else if(this.up==='far')return;
  if(what==='closed'&&!this.hosting)this.up='';linkSays(what,text,more)},
 // ---- the meeting point
 meet(id,then){
  if(this.peer)this.peer.destroy();const now=this.round,old=()=>now!==this.round||this.peer!==q;let q;
  try{const P=loadPeer();q=this.peer=id?new P(id,{debug:0}):new P({debug:0})}catch(e){this.peer=null;this.noMeeting();return}
  q.on('open',()=>{if(old())return;if(this.hosting){if(duo){duo.code=this.code;duo.offline=false;if(!duo.playing)buildDuo()}}else if(then)then(q)});
  q.on('connection',c=>{if(old()||!this.hosting){c.close();return}this.wire(c)});
  q.on('error',e=>{if(old())return;
   if(e.type==='unavailable-id'&&this.hosting){if(!this.far.size){this.code=this.newCode();this.meet(ROOM+this.code)}}
   else if(e.type==='peer-unavailable'){if(!this.hosting&&!this.up)this.failed('No lobby has that code')}
   else if(e.type!=='webrtc')this.noMeeting()});
  q.on('disconnected',()=>{if(!old()&&this.hosting)setTimeout(()=>{if(!old()&&this.open)this.back()},3000)});
 },
 back(){const q=this.peer;if(!q||q.destroyed)this.meet(ROOM+this.code);else if(q.disconnected)q.reconnect()}, // the line to the meeting point can drop, for instance while the phone was locked
 noMeeting(){if(this.hosting){if(duo&&!duo.playing){duo.code='';duo.offline=true;buildDuo()}if(this.peer&&this.peer.destroyed){const now=this.round;setTimeout(()=>{if(now===this.round&&this.open&&(!this.peer||this.peer.destroyed))this.back()},3000)}}else if(!this.up)this.failed('The internet is needed to find a code')},
 failed(say){for(const p of [...this.far.values(),...this.calls])this.hangUp(p);const q=this.peer;this.peer=null;if(q)setTimeout(()=>q.destroy(),500);linkSays('failed','','');if(duo&&!duo.back){duo.say=say;buildDuo()}},
 calls:new Set(), // two phones that are still finding each other
 // one line to another phone: what is said goes over the library's channel, where the monkeys are over a second one that never waits for lost messages
 wire(c){
  const p={c,p:null,id:-1,now:this.round};this.calls.add(p);setTimeout(()=>{if(p.id===-1)this.lost(p)},20000);
  c.on('data',d=>{if(p.now===this.round&&typeof d==='string'&&d.length<16384)this.heardFar(p,d)});c.on('close',()=>this.lost(p));c.on('error',()=>this.lost(p));
  c.on('open',()=>{if(p.now!==this.round||p.id===-2)return;p.p=c.peerConnection.createDataChannel('p',{negotiated:true,id:900,ordered:false,maxRetransmits:0});p.p.bufferedAmountLowThreshold=150;p.p.onbufferedamountlow=()=>this.places(p);p.p.onmessage=e=>{if(p.now===this.round&&typeof e.data==='string'&&e.data.length<4096)this.heardFar(p,e.data)};this.linked(p)})},
 // the one who joins makes up a name for itself: asking the service for one is a web request, and the app refuses those
 call(code){for(const p of [...this.far.values(),...this.calls])this.hangUp(p);this.meet(ROOM+'to-'+Array.from({length:4},()=>this.newCode()).join(''),q=>this.wire(q.connect(ROOM+code,{label:'m',serialization:'raw',reliable:true})))},
 slot(){for(let i=3;i>0;i--)if(!this.near.has(i)&&!this.far.has(i))return i;return -1},
 linked(p){
  if(p.id>=0)return;if(!this.hosting){p.id=0;this.far.set(0,p);return}
  const id=this.slot();if(id<0||!this.open){p.c.send('!full');this.hangUp(p);return}p.id=id;this.far.set(id,p);const n=NEAR();if(n&&n.hold)n.hold(id,true);p.c.send('#'+id);linkSays('open','host',''+id)},
 tell(p,text){try{if(text[0]!=='p'&&text[1]!=='p')p.c.send(text);else{(p.late||(p.late=new Map())).set(text.slice(0,text.indexOf('[')),text);this.places(p)}}catch(e){}},
 places(p){
  const fast=p.p&&p.p.readyState==='open'?p.p:null,slow=p.c.dataChannel;if(!p.late||!fast&&!(slow&&slow.readyState==='open'))return;
  for(const [k,text] of p.late){if((fast||slow).bufferedAmount>400)return;p.late.delete(k);if(fast)fast.send(text);else p.c.send(text)}},
 heardFar(p,text){
  if(p.id<0)return;
  if(this.hosting){if(text[0]==='#')return;for(const o of this.far.values())if(o!==p)this.tell(o,p.id+text);const n=NEAR();if(n&&n.sendAs)n.sendAs(p.id,text);linkSays('line',text,''+p.id)}
  else if(text==='!full')this.failed('That lobby is full, or already going');
  else if(/^#[1-3]$/.test(text)){this.up='far';if(this.peer)this.peer.disconnect();const n=NEAR();if(n)n.stop();linkSays('open','guest',text[1])}
  else if(/^[0-3]./.test(text))linkSays('line',text.slice(1),text[0])},
 hangUp(p){const id=p.id;p.id=-2;this.calls.delete(p);if(id>=0&&this.far.get(id)===p){this.far.delete(id);const n=NEAR();if(this.hosting&&n&&n.hold)n.hold(id,false)}setTimeout(()=>p.c.close(),400)}, // time for the last words
 lost(p){if(p.id===-2||p.now!==this.round)return;const id=p.id;this.hangUp(p);if(id>=0&&!this.hosting)this.up='';if(id>=0)linkSays('closed','',''+id);else if(!this.hosting&&!this.up)this.failed('That did not work. Use the same Wi-Fi and try again')}
};
window.linkEvent=(what,text,more)=>hub.heardNear(what,text,more);