/* Empathy module: contents navigation, task progress, sticky-note boards, persona preview, copy buttons. */
(function(w,d){
'use strict';
var $=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var TASKS=['t01','t02','t03','t04','t05'];

/* ---- progress ---- */
function progress(){
 var n=0;TASKS.forEach(function(t){var done=!!DT.get('emp.done.'+t);if(done)n++;
  $$('a[data-sec="'+t+'"]').forEach(function(a){a.classList.toggle('done',done)})});
 $('#pcount').textContent=n+' / '+TASKS.length;$('#pbar').style.width=(n/TASKS.length*100)+'%';
 return n}
d.addEventListener('change',function(e){var c=e.target.closest('[data-done]');if(!c)return;var n=progress();
 DT.toast(c.checked?(n===TASKS.length?'All 5 tasks done. Great work!':'Task saved ✓ '+n+'/'+TASKS.length):'Marked as not done')});

/* ---- scroll spy for contents ---- */
var secs=$$('.sec'),links=$$('[data-sec]');
function setOn(id){links.forEach(function(a){a.classList.toggle('on',a.dataset.sec===id)});
 var a=$('.toc a[data-sec="'+id+'"]');var lab=$('#tocnow');if(a&&lab)lab.innerHTML=a.querySelector('.l').innerHTML}
if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setOn(e.target.id)})},{rootMargin:'-25% 0px -65% 0px'});secs.forEach(function(s){io.observe(s)})}
$$('.tocm a').forEach(function(a){a.addEventListener('click',function(){$('.tocm').open=false})});

/* ---- sticky-note boards (stored as one note per line, same as the classic hub) ---- */
function lines(v){return (v||'').split('\n').filter(function(x){return x.trim()})}
function render(b){var ta=$('textarea',b),l=$('.sbl',b);l.innerHTML='';lines(ta.value).forEach(function(t,i){var s=d.createElement('span');s.className='note';var x=d.createElement('span');x.textContent=t;var bt=d.createElement('button');bt.type='button';bt.dataset.sd=i;bt.setAttribute('aria-label','Delete note');bt.textContent='×';s.appendChild(x);s.appendChild(bt);l.appendChild(s)})}
function put(b,arr){var ta=$('textarea',b);ta.value=arr.join('\n');DT.set(ta.dataset.k,ta.value);render(b)}
function add(b){var i=$('.sba input',b),t=i.value.trim();if(!t)return;var arr=lines($('textarea',b).value);arr.push(t);put(b,arr);i.value='';i.focus()}
d.addEventListener('click',function(e){var x=e.target.closest('[data-sd]');if(x){var b=x.closest('.sbq'),arr=lines($('textarea',b).value);arr.splice(+x.dataset.sd,1);put(b,arr);return}var a=e.target.closest('.sba button');if(a)add(a.closest('.sbq'))});
d.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches&&e.target.matches('.sba input')){e.preventDefault();add(e.target.closest('.sbq'))}});

/* ---- persona preview ---- */
function persona(){var c=$('#pcard');if(!c)return;var g=function(k){return (DT.get(k)||'').toString().trim()},n=g('ps.n')||'Your user / Pengguna anda';
 c.innerHTML='';var av=d.createElement('div');av.className='av';av.textContent=n.charAt(0).toUpperCase();var b=d.createElement('div');
 var h=d.createElement('h4');h.textContent=n;b.appendChild(h);
 var meta=[g('ps.a'),g('ps.o'),g('ps.f')].filter(Boolean).join(' · ');if(meta){var p=d.createElement('p');p.textContent=meta;b.appendChild(p)}
 var q=g('ps.q');if(q){var pq=d.createElement('p');pq.textContent='“'+q+'”';b.appendChild(pq)}
 c.appendChild(av);c.appendChild(b)}
d.addEventListener('input',function(e){if(e.target.matches('[data-k^="ps."]'))persona()});

/* ---- copy AI prompts ---- */
d.addEventListener('click',function(e){var b=e.target.closest('.cp');if(!b)return;var pre=b.closest('.aic').querySelector('pre'),txt=pre.textContent;
 function ok(){b.textContent='Copied';b.classList.add('ok');DT.toast('Prompt copied');setTimeout(function(){b.textContent='Copy';b.classList.remove('ok')},1400)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb();
 function fb(){var t=d.createElement('textarea');t.value=txt;d.body.appendChild(t);t.select();try{d.execCommand('copy');ok()}catch(x){}t.remove()}});

/* ---- start ---- */
DT.bind(d);$$('.sbq').forEach(render);persona();progress();DT.reveal('.tile');
d.addEventListener('toggle',function(e){if(e.target.matches&&e.target.matches('details.dr'))$$('textarea').forEach(DT.grow)},true);
})(window,document);
