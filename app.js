// old one-page links (#arnar-12, #timaverkefni, …) -> subpages
(function(){var h=location.hash,m=h.match(/^#(vatn|arnar|fossar|skridur)(-\d+)?$/);
if(/(^|\/)(index\.html)?$/.test(location.pathname)){if(m)location.replace(m[1]+'.html'+h);else if(/^#(timaverkefni|tv-)/.test(h))location.replace('verkefni.html'+h);}})();

// keep the active chip visible in the nav strip (horizontal only; never scrolls the page)
(function(){var on=document.querySelector('nav.top a.on');if(on){var n=on.parentNode;n.scrollLeft=on.offsetLeft-(n.clientWidth-on.offsetWidth)/2;}})();

// search across all slides
(function(){var q=document.getElementById('q'),res=document.getElementById('res');if(!q||typeof LEIT==='undefined')return;
var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
function run(){var t=q.value.trim().toLowerCase();if(!t){res.classList.remove('open');res.innerHTML='';return;}
var hits=LEIT.filter(function(r){return r[4].indexOf(t)>=0;});
res.innerHTML=hits.length?hits.slice(0,80).map(function(r){return '<a href="'+r[0]+'"><small>'+esc(r[1])+' · glæra '+r[2]+'</small><br>'+esc(r[3]||'(án titils)')+'</a>';}).join('')+(hits.length>80?'<p>…og '+(hits.length-80)+' í viðbót</p>':''):'<p>Engin glæra fannst.</p>';
res.classList.add('open');}
q.addEventListener('input',run);q.addEventListener('focus',run);
q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';run();q.blur();}else if(e.key==='Enter'){var a=res.querySelector('a');if(a)a.click();}});
document.addEventListener('click',function(e){if(!e.target.closest('.bar'))res.classList.remove('open');else if(e.target.closest('#res a'))res.classList.remove('open');});})();

// media hotspots: play/pause the slide's own audio/video
var lb=document.getElementById('lb');
function mediaFor(b){var card=b.closest('.slide')||(lb&&document.getElementById(lb.dataset.sid));if(!card)return null;var els=card.querySelectorAll('audio,video');return els[+b.dataset.media]||els[0]||null;}
document.addEventListener('click',function(e){var b=e.target.closest('.hotmedia');if(!b)return;e.preventDefault();e.stopPropagation();var m=mediaFor(b);if(!m)return;if(m.paused)m.play();else m.pause();},true);
document.addEventListener('play',function(e){document.querySelectorAll('audio,video').forEach(function(x){if(x!==e.target)x.pause();});},true);
function syncPlaying(){document.querySelectorAll('.hotmedia').forEach(function(b){var m=mediaFor(b);b.classList.toggle('playing',!!m&&!m.paused);});}
['play','pause','ended'].forEach(function(t){document.addEventListener(t,syncPlaying,true);});

// lightbox
if(lb){var frame=document.getElementById('lbframe'),lbt=document.getElementById('lbtitle');
function show(card){lb.dataset.sid=card.id;var w=card.querySelector('.imgwrap');frame.innerHTML='';
  var img=w.querySelector('img').cloneNode();img.loading='eager';frame.appendChild(img);w.querySelectorAll('.hot').forEach(function(h){frame.appendChild(h.cloneNode(true));});
  lbt.textContent=card.dataset.label+' · Glæra '+card.dataset.n+'/'+card.dataset.total+(card.dataset.title?' · '+card.dataset.title:'');
  document.getElementById('lbprev').disabled=card.dataset.n==='1';document.getElementById('lbnext').disabled=card.dataset.n===card.dataset.total;syncPlaying();}
function openLb(card){show(card);lb.classList.add('open');document.body.classList.add('lbopen');history.replaceState(null,'','#'+card.id);}
function closeLb(){if(!lb.classList.contains('open'))return;lb.classList.remove('open');document.body.classList.remove('lbopen');var c=document.getElementById(lb.dataset.sid);if(c)c.scrollIntoView({block:'start'});}
function step(d){var c=document.getElementById(lb.dataset.sid);var nx=document.getElementById(c.dataset.deck+'-'+(+c.dataset.n+d));if(nx){show(nx);history.replaceState(null,'','#'+nx.id);}}
document.querySelectorAll('.slide .imgwrap').forEach(function(w){w.addEventListener('click',function(e){if(e.target.closest('.hot'))return;openLb(w.closest('.slide'));});});
document.getElementById('lbclose').onclick=closeLb;document.getElementById('lbprev').onclick=function(){step(-1);};document.getElementById('lbnext').onclick=function(){step(1);};
document.getElementById('lbstage').addEventListener('click',function(e){if(e.target.id==='lbstage')closeLb();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();closeLb();}else if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();step(1);}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();step(-1);}});
var sx=null,sy=null;lb.addEventListener('touchstart',function(e){if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY;}},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))step(dx<0?1:-1);});}
