// makes the website: the game plus what a phone needs to install it from the browser and open it without internet
// usage: node web.js <index.html made by build.js> <square icon.png without see-through corners> <site folder>
const fs=require('fs'),path=require('path'),[,,page,icon,out]=process.argv;
const HOME='https://fizzlefizzlefizzlefizzle.github.io/monkeygolite/',SAY='An easy vine-swinging monkey game for little kids. No losing, everything is free.';
const head=`<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="Monkey Go Lite">
<meta name="description" content="${SAY}">
<meta property="og:title" content="Monkey Go Lite">
<meta property="og:description" content="${SAY}">
<meta property="og:image" content="${HOME}icon-512.png">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="manifest" href="manifest.webmanifest">
<style>`;
const html=fs.readFileSync(page,'utf8'),i=html.indexOf('<style>'),j=html.lastIndexOf('</body>');if(i<0||j<0)throw Error('unexpected page');
const start=`<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script>\n`;
const put=(f,s)=>fs.writeFileSync(path.join(out,f),s);fs.mkdirSync(out,{recursive:true});
put('index.html',html.slice(0,i)+head+html.slice(i+7,j)+start+html.slice(j));
put('manifest.webmanifest',JSON.stringify({name:'Monkey Go Lite',short_name:'Monkey Go Lite',id:'./',start_url:'./',scope:'./',display:'fullscreen',orientation:'landscape',background_color:'#0d2418',theme_color:'#0d2418',icons:[192,512].map(n=>({src:`icon-${n}.png`,sizes:`${n}x${n}`,type:'image/png'}))},null,1)+'\n');
put('sw.js',`// Keeps a copy of the game on the phone, so it opens without internet once it is on the home screen.
// The newest version comes first whenever there is a connection.
const SHELF = 'monkeygolite';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const kept = key => caches.open(SHELF).then(c => c.match(key));
self.addEventListener('install', e => e.waitUntil(caches.open(SHELF).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const key = r.mode === 'navigate' ? './' : r;
  const fresh = fetch(r).then(a => {
    if (a.ok) { const copy = a.clone(); e.waitUntil(caches.open(SHELF).then(c => c.put(key, copy))); }
    return a;
  });
  // a weak connection gets four seconds before the copy steps in
  const slow = new Promise(go => setTimeout(go, 4000)).then(() => kept(key)).then(a => a || fresh);
  e.respondWith(Promise.race([fresh, slow]).catch(() => kept(key).then(a => a || Response.error())));
});
`);
put('.nojekyll','');put('.gitignore','*.apk\n*.jks\n*.keystore\n*.p12\n*.pem\nkey/\n');
put('README.md',`<img src="icon-192.png" width="96" alt="Monkey Go Lite icon">

# Monkey Go Lite

${SAY} Hold to swing, let go to fly. It is the simple little brother of [MonkeyGo!](https://fizzlefizzlefizzlefizzle.github.io/monkeygo/)

**[Play it now](${HOME})** on iPhone or Android. To keep it on your phone like an app:

- **iPhone or iPad:** open the link in Safari, tap Share, then Add to Home Screen.
- **Android:** open the link in Chrome, tap the ⋮ menu, then Add to Home screen or Install app.

It works without internet after the first time. Playing together (up to 4) needs internet to connect: one phone starts a game and the others tap in its 4 letters.

© 2026 Fizzle. All rights reserved. The Fredoka font is used under the SIL Open Font License.
`);
require('child_process').execFileSync('python3',['-c','import sys\nfrom PIL import Image\nb=Image.open(sys.argv[1])\nfor n in (180,192,512):b.convert("RGB").resize((n,n),Image.LANCZOS).save(f"{sys.argv[2]}/icon-{n}.png")',icon,out]);
