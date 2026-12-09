/* DT Studio 6: beginner scaffolding (first-visit guide, Help drawer, step tracker) + reveal animations */
(function(){
"use strict";
var KEYS="dtjke6steps",SEEN="dtjke6seen";
function lang(){return document.body.dataset.lang||"en"}
function bi(en,bm){return '<span class="en">'+en+'</span><span class="bm">'+bm+'</span>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var m=location.pathname.match(/(empathy|define|ideate|prototype|test)\.html$/i),phase=m?m[1].toLowerCase():"intro";
var P=(window.PH||[]).filter(function(p){return p.id===phase})[0];
var done=ls(KEYS)||{};
function toast(t){var e=document.getElementById("toast");if(!e)return;e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},1800)}

/* ---------- Help drawer ---------- */
var fab=document.createElement("button");fab.className="hp-fab";fab.type="button";fab.setAttribute("aria-haspopup","dialog");
fab.innerHTML='<b>?</b><span>'+bi("Need help?","Perlu bantuan?")+'</span>';
var dr=document.createElement("aside");dr.className="hp-dr";dr.setAttribute("role","dialog");dr.setAttribute("aria-label","Help");dr.hidden=true;
var bd=document.createElement("div");bd.className="hp-bd";bd.hidden=true;
document.body.appendChild(bd);document.body.appendChild(dr);document.body.appendChild(fab);

function pct(){var n=(P&&P.steps?P.steps.length:0);var d=(done[phase]||[]).length;return n?Math.round(d/n*100):0}
function build(){
  var h='<div class="hp-h"><div><small>'+(P?bi("You are in Phase "+P.n,"Anda berada di Fasa "+P.n):bi("Start here","Mula di sini"))+'</small><h2>'+(P?esc(P.name):bi("Your day in 5 steps","Hari anda dalam 5 fasa"))+'</h2></div><button class="hp-x" type="button" aria-label="Close">&#10005;</button></div><div class="hp-b">';
  if(P){
    h+='<p class="hp-goal">'+esc(P.goal)+'</p><div class="hp-time">'+esc(P.time)+' · '+P.min+' min</div>';
    var n=P.steps.length,d=(done[phase]||[]).length;
    h+='<h3>'+bi("1. Follow these steps in order","1. Ikut langkah ini mengikut urutan")+'</h3><div class="hp-prog"><i style="width:'+pct()+'%"></i></div><div class="hp-pt">'+d+' / '+n+' '+bi("done","selesai")+'</div><ol class="hp-steps">';
    P.steps.forEach(function(s,i){var ok=(done[phase]||[]).indexOf(i)>-1;
      h+='<li class="'+(ok?"ok":"")+'"><label><input type="checkbox" data-i="'+i+'"'+(ok?" checked":"")+'><span class="hp-t"><b>'+esc(s[0])+'</b><small>'+esc(s[1])+'</small></span></label><details><summary>'+bi("How?","Bagaimana?")+'</summary><p>'+esc(s[2])+'</p></details></li>'});
    h+='</ol>';
    if(P.ai&&P.ai.length){h+='<h3>'+bi("2. Stuck? Copy a prompt into your AI assistant","2. Menghadapi masalah? Salin prompt ke pembantu AI")+'</h3>';
      P.ai.forEach(function(a,i){h+='<div class="hp-ai"><b>'+esc(a[0])+'</b><small>'+esc(a[1])+'</small><button type="button" class="hp-cp" data-ai="'+i+'">'+bi("Copy prompt","Salin prompt")+'</button></div>'})}
    if(P.tips&&P.tips.length){h+='<h3>'+bi("3. Avoid common mistakes","3. Elakkan kesilapan lazim")+'</h3><ul class="hp-tips">';
      P.tips.forEach(function(t){h+='<li class="'+(/^do$/i.test(t[0])?"do":"dont")+'"><i>'+(/^do$/i.test(t[0])?"✓":"✕")+'</i><span>'+esc(t[1])+'</span></li>'});h+='</ul>'}
    h+='<div class="hp-out"><small>'+bi("What you should have at the end","Hasil pada akhir fasa")+'</small><p>'+esc(P.out)+'</p></div>';
  }else{
    h+='<p class="hp-goal">'+bi("Follow the phases in order. Each phase page tells you what to do, shows an example, and gives you a prompt if you get stuck.","Ikuti fasa mengikut urutan. Setiap halaman fasa menerangkan apa yang perlu dilakukan, menunjukkan contoh dan memberikan prompt sekiranya menghadapi masalah.")+'</p><ol class="hp-days">';
    (window.PH||[]).forEach(function(p){h+='<li><a href="'+p.id+'.html" style="--c:'+p.c+'"><b>'+p.n+'</b><span><strong>'+esc(p.name)+'</strong><small>'+esc(p.time)+'</small></span><i>&rarr;</i></a></li>'});h+='</ol>';
  }
  h+='<button type="button" class="hp-tour">'+bi("Show the 3-step guide again","Papar semula panduan 3 langkah")+'</button></div>';
  dr.innerHTML=h;
}
function open(){build();dr.hidden=false;bd.hidden=false;requestAnimationFrame(function(){dr.classList.add("on");bd.classList.add("on")});dr.querySelector(".hp-x").focus()}
function close(){dr.classList.remove("on");bd.classList.remove("on");setTimeout(function(){dr.hidden=true;bd.hidden=true},260);fab.focus()}
fab.onclick=open;bd.onclick=close;
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(!dr.hidden)close();var t=document.querySelector(".tour.on");if(t)t.remove()}});
dr.addEventListener("click",function(e){
  var t=e.target;
  if(t.closest(".hp-x"))return close();
  var cp=t.closest(".hp-cp");
  if(cp&&P){var txt=P.ai[+cp.dataset.ai][2];
    var ok=function(){cp.classList.add("ok");toast(lang()==="bm"?"Prompt disalin":"Prompt copied");setTimeout(function(){cp.classList.remove("ok")},1500)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,function(){fallback(txt);ok()});else{fallback(txt);ok()}return}
  if(t.closest(".hp-tour")){close();setTimeout(tour,300)}
});
function fallback(txt){var a=document.createElement("textarea");a.value=txt;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove()}
dr.addEventListener("change",function(e){var c=e.target;if(!c.matches("input[data-i]"))return;
  var a=done[phase]||[],i=+c.dataset.i,k=a.indexOf(i);if(c.checked&&k<0)a.push(i);if(!c.checked&&k>-1)a.splice(k,1);done[phase]=a;ls(KEYS,done);
  c.closest("li").classList.toggle("ok",c.checked);
  dr.querySelector(".hp-prog i").style.width=pct()+"%";dr.querySelector(".hp-pt").firstChild.nodeValue=a.length+" / "+P.steps.length+" ";
  updFab();
  if(a.length===P.steps.length)toast(lang()==="bm"?"Semua langkah selesai. Tahniah!":"All steps done. Well done!")});
function updFab(){if(!P){fab.style.removeProperty("--p");return}fab.style.setProperty("--p",pct()+"%");fab.classList.toggle("has",pct()>0)}
updFab();

/* ---------- First-visit 3-step guide ---------- */
function tour(){
  if(document.querySelector(".tour"))return;
  var steps=[
   ["1",bi("Pick a phase","Pilih fasa"),bi("Tap a coloured panel or the menu on top. Go in order: Empathy, Define, Ideate, Prototype, Test.","Tekan panel berwarna atau menu di bahagian atas. Ikut urutan: Empathy, Define, Ideate, Prototype, Test.")],
   ["2",bi("Do one activity at a time","Lakukan satu aktiviti pada satu masa"),bi("Read the short steps, look at the MakCik Aminah example, then do it with your group. Press Next Activity when done.","Baca langkah ringkas, lihat contoh MakCik Aminah, kemudian lakukan bersama kumpulan. Tekan Next Activity apabila selesai.")],
   ["3",bi("Stuck? Press the ? button","Menghadapi masalah? Tekan butang ?"),bi("It gives you the steps, a copy-paste AI prompt and common mistakes for this phase.","Ia memberikan langkah, prompt AI untuk disalin dan kesilapan lazim bagi fasa ini.")]];
  var t=document.createElement("div");t.className="tour on";t.setAttribute("role","dialog");t.setAttribute("aria-label","How to use");
  t.innerHTML='<div class="tour-c"><small>'+bi("Welcome. 20 seconds to learn this site","Selamat datang. 20 saat untuk mengenali laman web ini")+'</small><h2>'+bi("How to use DT Studio","Cara guna DT Studio")+'</h2><ol>'+steps.map(function(s){return'<li><b>'+s[0]+'</b><div><strong>'+s[1]+'</strong><p>'+s[2]+'</p></div></li>'}).join("")+'</ol><button type="button" class="btn tour-go">'+bi("Got it, let's start","Faham, mari mulakan")+'</button></div>';
  document.body.appendChild(t);
  t.querySelector(".tour-go").onclick=function(){t.remove();ls(SEEN,1)};t.querySelector(".tour-go").focus();
}
if(!ls(SEEN)&&phase==="intro")setTimeout(tour,700);

/* ---------- Reveal on scroll + ticker marquee ---------- */
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"IntersectionObserver"in window){
  document.documentElement.classList.add("js-rv");
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("rvin");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  function arm(){document.querySelectorAll(".webcard,.pnls,.webstats>*,.webwrap h2,.webwrap .webeyebrow,.emp-studio,.example-box,.outcome-box,.cstrip,.cfig,.aic").forEach(function(el,i){if(el.classList.contains("rv"))return;el.classList.add("rv");el.style.setProperty("--d",(i%5)*70+"ms");var r=el.getBoundingClientRect();if(r.top<innerHeight*.95)el.classList.add("rvin");else io.observe(el)})}
  arm();var mo=new MutationObserver(function(){clearTimeout(arm.t);arm.t=setTimeout(arm,120)});var dk=document.getElementById("deck");if(dk)mo.observe(dk,{childList:true,subtree:true});
  setTimeout(function(){document.querySelectorAll(".rv:not(.rvin)").forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add("rvin")})},1500);
}
var tk=document.querySelector(".webticker");
if(tk&&!tk.dataset.mq){tk.dataset.mq=1;var inner=tk.innerHTML;tk.innerHTML='<div class="mq"><div class="mqt">'+inner+inner+inner+inner+'</div></div>'}
})();
