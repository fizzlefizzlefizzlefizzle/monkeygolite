// Monkey Go Lite: what the borrowed art, sound and link files need to find when they start.
'use strict';
const $=id=>document.getElementById(id),cv=$('game');let ctx=cv.getContext('2d');
const H=780,K=H/600,PX=20;                       // the scenery is painted for a view 780 high
let W=1000,S=1,S0=1,OY=0,DPR=1;
const cache=new Map(),jobs=new Map();            // painted scenery
let t=0,frameDt=0,cam=0,camY=0,zm=.8,bgY=H/2,focus=H/2,runShift=0,skyMix=null;
let state='home',m={x:0,y:0,vx:0,vy:0},intro=null,score=0;
let place=0;                                     // which of the places we are in
const save={v:1,name:'',place:0,wear:{},hard:true,masterVol:.85,musicVol:.6,voiceVol:.8,ambVol:.6};
try{const s=JSON.parse(localStorage.getItem('monkeygolite'));if(s&&typeof s==='object')Object.assign(save,s)}catch(e){}
if(!save.wear||typeof save.wear!=='object')save.wear={};
const store=()=>{try{localStorage.setItem('monkeygolite',JSON.stringify(save))}catch(e){}};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const IN_APP=/MonkeyGoApp/.test(navigator.userAgent);
const viewW=()=>W/zm,viewH=()=>(H+OY*2)/zm;
const strain=()=>0,puffUp=()=>1;
