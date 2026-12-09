/* Home page: headline words, live schedule (countdown / current phase), pre-test status. */
(function(w,d){
'use strict';
var RM=DT.RM;
function bl(e,b){return '<span class="en">'+e+'</span><span class="bm">'+b+'</span>'}
function pad(n){return (n<10?'0':'')+n}

/* headline words rise in */
var h1=d.querySelector('.hero h1');
if(h1&&!RM){[].slice.call(h1.children).forEach(function(lang){var i=0;(function walk(n){[].slice.call(n.childNodes).forEach(function(c){
 if(c.nodeType===3){var f=d.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p))f.appendChild(d.createTextNode(p));else{var s=d.createElement('span');s.className='w';s.style.setProperty('--i',i++);s.textContent=p;f.appendChild(s)}});n.replaceChild(f,c)}
 else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})})(lang)})}

/* live schedule. Preview any time with ?now=2026-12-10T10:15 (Malaysia time). */
var T0=Date.now(),base=T0,m=/[?&]now=([^&]+)/.exec(location.search);
if(m){var raw=decodeURIComponent(m[1]);if(/T\d\d:\d\d(:\d\d)?$/.test(raw))raw+='+08:00';var t=Date.parse(raw);if(!isNaN(t))base=t}
function now(){return base+(Date.now()-T0)}
var START=Date.UTC(2026,11,10,0,30),END=Date.UTC(2026,11,10,9,0);
var WIN=[['intro',510,570,'Briefing','Taklimat','9.30'],['empathy',570,660,'Empathy','Empathy','11.00'],['define',660,720,'Define','Define','12.00'],['ideate',720,780,'Ideate','Ideate','1.00'],['rest',780,855,'Rest','Rehat','2.15'],['prototype',855,975,'Prototype','Prototype','4.15'],['test',975,1020,'Test and pitch','Uji dan bentang','5.00']];
var ORDER=['empathy','define','ideate','prototype','test'];
var chip=d.getElementById('live'),lc=chip&&chip.querySelector('.lc'),cur=null,sig='';
function tick(){
 var ms=now(),en,bm,on=false;cur=null;
 if(ms<START){var x=START-ms,dy=Math.floor(x/864e5),h=Math.floor(x%864e5/36e5),mi=Math.floor(x%36e5/6e4),s=Math.floor(x%6e4/1e3),tx=dy>0?dy+'d '+h+'h '+pad(mi)+'m':pad(h)+':'+pad(mi)+':'+pad(s);
  en='<em>Starts in</em> <b>'+tx+'</b>';bm='<em>Bermula dalam</em> <b>'+tx+'</b>'}
 else if(ms<END){var md=new Date(ms+288e5),min=md.getUTCHours()*60+md.getUTCMinutes(),wn=WIN.filter(function(a){return min>=a[1]&&min<a[2]})[0]||WIN[0];cur=wn[0];
  if(cur==='rest'){en='<b>Rest</b> <em>· back at 2.15 pm</em>';bm='<b>Rehat</b> <em>· sambung 2.15 petang</em>'}
  else{on=true;en='<b>Live now</b> <em>· '+wn[3]+' · until '+wn[5]+'</em>';bm='<b>Sedang berlangsung</b> <em>· '+wn[4]+' · hingga '+wn[5]+'</em>'}}
 else{en='<b>Workshop complete</b> <em>· final presentation 17 Dec</em>';bm='<b>Bengkel tamat</b> <em>· pembentangan akhir 17 Dis</em>'}
 if(lc){var html=bl(en,bm);if(html!==sig){sig=html;lc.innerHTML=html}chip.classList.toggle('on',on)}
 var pos=cur?(cur==='intro'?-1:cur==='rest'?2.5:ORDER.indexOf(cur)):(ms>=END?9:-2);
 d.querySelectorAll('.mod[data-mod]').forEach(function(el){var k=ORDER.indexOf(el.dataset.mod),st=pos===-2?'':(k===pos?'live':(k>pos&&k-pos<1.6&&pos>=-1?'next':(k<pos?'done':'')));
  if(el.dataset.st===st)return;el.dataset.st=st;el.classList.toggle('is-live',st==='live');el.classList.toggle('is-done',st==='done');
  var b=el.querySelector('.lb');if(b)b.remove();
  if(st){b=d.createElement('span');b.className='lb';b.innerHTML='<i></i>'+(st==='live'?bl('Live now','Sedang berlangsung'):st==='next'?bl('Up next','Seterusnya'):bl('Done ✓','Selesai ✓'));el.insertBefore(b,el.firstChild)}})
}
tick();setInterval(tick,1000);
if(chip)chip.addEventListener('click',function(){var t=cur&&cur!=='rest'&&cur!=='intro'?d.querySelector('.mod[data-mod="'+cur+'"]'):d.querySelector('a[data-step="agenda"]');if(t)t.click()});

/* before-you-begin: tick finished steps */
var pre=DT.get('pre.t');if(pre){var p=d.querySelector('[data-step="pretest"]');if(p)p.classList.add('done')}
DT.reveal('.step,.mod,.block h2,.facts');
})(window,document);
