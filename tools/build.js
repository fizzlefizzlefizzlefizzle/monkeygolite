// Puts the pieces of Monkey Go Lite into one page. usage: node build.js <src folder> <out.html>
const fs=require('fs'),[,,src,out]=process.argv,r=f=>fs.readFileSync(src+'/'+f,'utf8');
// Fire tablets can have a browser from years back, so newer ways of writing are turned into older ones. usage needs TypeScript (npm i -g typescript)
const ts=require(process.env.TS||'typescript'),old=code=>ts.transpileModule(code,{compilerOptions:{target:'ES2018',module:'None',allowJs:true,removeComments:false}}).outputText;
fs.writeFileSync(out,`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#0d2418">
<title>Monkey Go Lite</title>
<meta name="claude:search" content="Monkey Go Lite, a very easy vine-swinging monkey game for toddlers, a simple version of MonkeyGo! Hold to swing, let go to fly, bounce on mushrooms, eat bananas, and dance at the end. No losing and no prices: every hat, fur, shirt, wing and place is free. Cartoon jungle look.">
<style>
${r('font.css')}
${r('style.css')}</style>
</head>
<body>
${r('page.html')}${r('peer.html').replace(/(<script[^>]*>)([^]*)(<\/script>)/,(a,b,c,d)=>b+old(c)+d)}
<script type="application/json" id="pics">${r('pics.json')}</script>
<script>
${old(['core.js','art.js','sound.js','link.js','game.js'].map(r).join('\n'))}</script>
${r('tapes.html')}
<script>tapeReady()</script>
</body>
</html>
`);
