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

function X(en,bm){return bm?bi(esc(en),esc(bm)):esc(en)}
function D(){return (window.BMS&&window.BMS[phase])||{}}
function pct(){var n=(P&&P.steps?P.steps.length:0);var d=(done[phase]||[]).length;return n?Math.round(d/n*100):0}
function build(){
  var h='<div class="hp-h"><div><small>'+(P?bi("You are in Phase "+P.n,"Anda berada di Fasa "+P.n):bi("Start here","Mula di sini"))+'</small><h2>'+(P?esc(P.name):bi("Your day in 5 steps","Hari anda dalam 5 fasa"))+'</h2></div><button class="hp-x" type="button" aria-label="Close">&#10005;</button></div><div class="hp-b">';
  if(P){
    h+='<p class="hp-goal">'+esc(P.goal)+'</p><div class="hp-time">'+esc(P.time)+' · '+P.min+' min</div>';
    var n=P.steps.length,d=(done[phase]||[]).length;
    h+='<h3>'+bi("1. Follow these steps in order","1. Ikut langkah ini mengikut urutan")+'</h3><div class="hp-prog"><i style="width:'+pct()+'%"></i></div><div class="hp-pt">'+d+' / '+n+' '+bi("done","selesai")+'</div><ol class="hp-steps">';
    P.steps.forEach(function(s,i){var ok=(done[phase]||[]).indexOf(i)>-1;
      h+='<li class="'+(ok?"ok":"")+'"><label><input type="checkbox" data-i="'+i+'"'+(ok?" checked":"")+'><span class="hp-t"><b>'+X(s[0],(D().steps&&D().steps[i]||[])[0])+'</b><small>'+esc(s[1])+'</small></span></label><details><summary>'+bi("How?","Bagaimana?")+'</summary><p>'+X(s[2],(D().steps&&D().steps[i]||[])[1])+'</p></details></li>'});
    h+='</ol>';
    if(P.ai&&P.ai.length){h+='<h3>'+bi("2. Stuck? Copy a prompt into your AI assistant","2. Menghadapi masalah? Salin prompt ke pembantu AI")+'</h3>';
      P.ai.forEach(function(a,i){h+='<div class="hp-ai"><b>'+esc(a[0])+'</b><small>'+esc(a[1])+'</small><button type="button" class="hp-cp" data-ai="'+i+'">'+bi("Copy prompt","Salin prompt")+'</button></div>'})}
    if(P.tips&&P.tips.length){h+='<h3>'+bi("3. Avoid common mistakes","3. Elakkan kesilapan lazim")+'</h3><ul class="hp-tips">';
      P.tips.forEach(function(t,ti){h+='<li class="'+(/^do$/i.test(t[0])?"do":"dont")+'"><i>'+(/^do$/i.test(t[0])?"✓":"✕")+'</i><span>'+X(t[1],D().tips&&D().tips[ti])+'</span></li>'});h+='</ul>'}
    h+='<div class="hp-out"><small>'+bi("What you should have at the end","Hasil pada akhir fasa")+'</small><p>'+X(P.out,D().out)+'</p></div>';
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

/* ---------- 6.2 landing upgrades ---------- */
(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* EN|BM cross-fade */
function lf(){document.body.classList.remove("lf");void document.body.offsetWidth;document.body.classList.add("lf");setTimeout(function(){document.body.classList.remove("lf")},450)}
document.addEventListener("click",function(e){if(e.target.closest("#lang,#headlang"))lf()},true);
/* count-up stats */
var nums=[].slice.call(document.querySelectorAll(".webstats b"));
if(nums.length&&!RM&&"IntersectionObserver"in window){
  nums.forEach(function(b){b.dataset.t=b.textContent;b.textContent="0"});
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);var b=e.target,t=+b.dataset.t,t0=performance.now(),d=1100+t*6;
    (function f(n){var k=Math.min(1,(n-t0)/d),v=1-Math.pow(1-k,3);b.textContent=Math.round(t*v);if(k<1)requestAnimationFrame(f);else b.textContent=t})(t0)})},{threshold:.6});
  nums.forEach(function(b){io2.observe(b)});
}
/* CDIO bridge */
var pn=document.querySelectorAll("#homePhases .pnl");
document.addEventListener("mouseover",function(e){var c=e.target.closest(".cdio-c");hl(c)});
document.addEventListener("focusin",function(e){var c=e.target.closest(".cdio-c");if(c)hl(c)});
document.addEventListener("click",function(e){var c=e.target.closest(".cdio-c");if(c){hl(c);c.classList.toggle("on")}});
function hl(c){var ids=c&&c.dataset.hl?c.dataset.hl.split(" "):[];document.querySelectorAll(".cdio-c").forEach(function(x){x.classList.toggle("lit",x===c)});pn.forEach(function(a){a.classList.toggle("hl",ids.some(function(i){return a.getAttribute("href")===i+".html"}))});
  if(ids.length){var f=[].filter.call(pn,function(a){return a.classList.contains("hl")})[0];if(f&&!f.classList.contains("on")){pn.forEach(function(x){x.classList.toggle("on",x===f)})}}}
var cd=document.querySelector(".cdio-r");if(cd)cd.addEventListener("mouseleave",function(){hl(null)});
/* onboarding progress pill */
function ticks(){
  var o=document.getElementById("obp");if(!o)return;
  var St=window.S||{},vis=ls("dtjke6vis")||{};
  var got={welcome:true,
    group:!!(St["g.team"]||St["g.no"]||St["g.sup"]),
    pretest:Object.keys(St).some(function(k){return /^pre[.+]/.test(k)&&St[k]&&String(St[k]).length}),
    agenda:!!vis.agenda};
  var n=0;o.querySelectorAll(".obp-c").forEach(function(c){var ok=got[c.dataset.k];if(ok)n++;c.classList.toggle("ok",!!ok)});
  document.getElementById("obpN").textContent=n+" / 4";document.getElementById("obpF").style.width=n*25+"%";
  var nx=false;o.querySelectorAll(".obp-c").forEach(function(c){var is=!nx&&!c.classList.contains("ok");if(is)nx=true;c.classList.toggle("nx",is)});o.classList.toggle("full",n===4)}
document.addEventListener("click",function(e){var c=e.target.closest(".obp-c");if(c&&c.dataset.k==="agenda"){var v=ls("dtjke6vis")||{};v.agenda=1;ls("dtjke6vis",v)}setTimeout(ticks,300)});
document.addEventListener("input",function(){clearTimeout(ticks.t);ticks.t=setTimeout(ticks,600)});
setInterval(ticks,2500);setTimeout(ticks,500);
/* Aminah story stepper */
function stepper(){
  var jr=document.querySelector(".jr");if(!jr||jr.dataset.stp)return;jr.dataset.stp=1;
  var cards=[].slice.call(jr.children),idx=0;
  var nav=document.createElement("div");nav.className="stp-nav";
  var heads=["Pain","Need","Idea","Prototype","Test"];
  nav.innerHTML='<div class="stp-line"><i></i></div>'+cards.map(function(c,i){var b=c.querySelector("b");return '<button type="button" data-i="'+i+'"><span>'+(i+1)+'</span>'+(b?b.textContent.split(" / ")[0]:"")+'</button>'}).join("");
  jr.parentNode.insertBefore(nav,jr);jr.classList.add("stp");
  var ctl=document.createElement("div");ctl.className="stp-ctl";ctl.innerHTML='<button type="button" class="btn ghost" data-d="-1">&larr; '+bi("Previous step","Langkah sebelumnya")+'</button><button type="button" class="btn lime" data-d="1">'+bi("Next step","Langkah seterusnya")+' &rarr;</button>';
  jr.parentNode.insertBefore(ctl,jr.nextSibling);
  function set(i){idx=Math.max(0,Math.min(cards.length-1,i));cards.forEach(function(c,k){c.classList.toggle("act",k===idx)});
    nav.querySelectorAll("button").forEach(function(b,k){b.classList.toggle("on",k===idx);b.classList.toggle("past",k<idx)});
    nav.querySelector(".stp-line i").style.width=(idx/(cards.length-1)*100)+"%";jr.style.setProperty("--sc",cards[idx].style.background||"#e4ff3c");
    ctl.querySelector('[data-d="-1"]').disabled=idx===0;ctl.querySelector('[data-d="1"]').disabled=idx===cards.length-1}
  nav.addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(+b.dataset.i)});
  ctl.addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(idx+ +b.dataset.d)});
  set(0);
}
stepper();
})();
})();

/* welcome-back resume bar */
(function(){try{
  var ph=document.body.dataset.phase||"",ok=/^(empathy|define|ideate|prototype|test)$/;
  if(ok.test(ph)){localStorage.setItem("dtjke6last",ph)}
  var last=localStorage.getItem("dtjke6last"),St=window.S||{};
  var team=St["g.team"]||St["g.no"]||"";
  if(!last||!ok.test(last))return;
  var cta=document.querySelector(".webhero-copy");if(!cta||document.getElementById("resume"))return;
  var names={empathy:"Empathy",define:"Define",ideate:"Ideate",prototype:"Prototype",test:"Test"};
  var a=document.createElement("a");a.id="resume";a.className="resume";a.href=last+".html";
  a.innerHTML='<span>'+bi("Welcome back"+(team?", "+team:""),"Selamat kembali"+(team?", "+team:""))+'</span><b>'+bi("Resume "+names[last],"Sambung "+names[last])+' &#8599;</b>';
  cta.appendChild(a);
}catch(e){}})();

document.addEventListener("click",function(e){var b=e.target.closest("[data-act=helpOpen]");if(b){var f=document.querySelector(".hp-fab");if(f)f.click()}});
