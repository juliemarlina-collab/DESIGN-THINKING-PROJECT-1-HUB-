/* DT Studio 3.0 shared helpers: storage, language, view, toast, ripple, reveal, progress bar.
   Storage key and data-k names are the same as the classic hub (hub.html), so saved work is shared. */
(function(w,d){
'use strict';
var KEY='dtjke2',RM=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
var S={},dirty={},tm;
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}

function flush(){
 var cur={};try{cur=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
 Object.keys(dirty).forEach(function(k){cur[k]=S[k]});dirty={};
 try{localStorage.setItem(KEY,JSON.stringify(cur))}catch(e){toast('Storage unavailable / Storan tidak tersedia')}
}
function set(k,v){S[k]=v;dirty[k]=1;clearTimeout(tm);tm=setTimeout(function(){flush();d.dispatchEvent(new CustomEvent('dt:saved'))},300)}
function get(k){return S[k]}

function grow(t){if(t.tagName==='TEXTAREA'&&t.offsetParent){t.style.height='auto';t.style.height=Math.max(t.scrollHeight+2,56)+'px'}}
function bind(root){
 (root||d).querySelectorAll('[data-k]').forEach(function(el){
  if(el.dataset.bound)return;el.dataset.bound='1';
  var k=el.dataset.k,v=S[k];
  if(el.type==='checkbox')el.checked=!!v;else if(v!=null)el.value=v;
  var h=function(){var val=el.type==='checkbox'?el.checked:el.value;set(k,val);grow(el)};
  el.addEventListener('input',h);el.addEventListener('change',h);grow(el)})
}

/* toast */
var tt;function toast(m){var t=d.getElementById('toast');if(!t){t=d.createElement('div');t.id='toast';t.className='toast';t.setAttribute('role','status');d.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1800)}

/* language: same key as the classic hub */
function setLang(l){d.body.dataset.lang=l;try{localStorage.setItem('dtlang',l)}catch(e){}
 d.querySelectorAll('[data-lang-toggle]').forEach(function(b){b.innerHTML='<span class="lo'+(l==='en'?' on':'')+'">EN</span> | <span class="lo'+(l==='bm'?' on':'')+'">BM</span>';b.setAttribute('aria-label',l==='en'?'Language: English. Switch to Bahasa Melayu':'Bahasa: Melayu. Tukar ke English')})}
var lang='en';try{lang=localStorage.getItem('dtlang')||'en'}catch(e){}if(lang!=='bm')lang='en';setLang(lang);
d.addEventListener('click',function(e){if(e.target.closest('[data-lang-toggle]')){setLang(d.body.dataset.lang==='en'?'bm':'en')}});

/* student / trainer view */
function setView(t){d.body.classList.toggle('trainer',t);try{localStorage.setItem('dt3view',t?'trainer':'student')}catch(e){}
 d.querySelectorAll('[data-view-toggle]').forEach(function(b){b.setAttribute('aria-pressed',t?'true':'false');b.innerHTML=t?'<span class="en">Trainer view</span><span class="bm">Paparan trainer</span>':'<span class="en">Student view</span><span class="bm">Paparan pelajar</span>'});
 if(t)d.querySelectorAll('details.dr').forEach(function(x){x.open=true})}
var tv=false;try{tv=localStorage.getItem('dt3view')==='trainer'}catch(e){}
d.addEventListener('click',function(e){if(e.target.closest('[data-view-toggle]')){setView(!d.body.classList.contains('trainer'));toast(d.body.classList.contains('trainer')?'Trainer view: teaching content only':'Student view: tasks and templates')}});

/* ripple */
if(!RM)d.addEventListener('pointerdown',function(e){var t=e.target.closest('.btn,.step,.mod');if(!t)return;var r=t.getBoundingClientRect(),z=Math.max(r.width,r.height)*2,s=d.createElement('span');s.className='ripple';s.style.cssText='width:'+z+'px;height:'+z+'px;left:'+(e.clientX-r.left-z/2)+'px;top:'+(e.clientY-r.top-z/2)+'px';t.appendChild(s);setTimeout(function(){s.remove()},650)});

/* scroll reveal: classes are removed after the animation so hover effects stay snappy */
function reveal(sel){
 var els=[].slice.call(d.querySelectorAll(sel));if(RM||!('IntersectionObserver' in w))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);
  var i=[].indexOf.call(el.parentNode.children,el),dl=Math.min(i,6)*70;el.style.transitionDelay=dl+'ms';requestAnimationFrame(function(){el.classList.add('in')});
  setTimeout(function(){el.classList.remove('rv','in');el.style.transitionDelay=''},dl+850)})},{threshold:0,rootMargin:'0px 0px -8% 0px'});
 els.forEach(function(el){el.classList.add('rv');io.observe(el)})}

/* reading progress bar */
var bar=d.createElement('div');bar.className='scrollbar';d.body.appendChild(bar);
var q=false;function fr(){q=false;var h=d.documentElement.scrollHeight-w.innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,w.scrollY/h):0)+')'}
w.addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(fr)}},{passive:true});fr();

d.addEventListener('DOMContentLoaded',function(){setView(tv);bind(d)});
if(d.readyState!=='loading'){setView(tv);bind(d)}
w.DT={S:S,get:get,set:set,bind:bind,grow:grow,toast:toast,reveal:reveal,RM:RM,flush:flush};
w.addEventListener('pagehide',flush);
})(window,document);
