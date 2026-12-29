(function(){
var root=document.documentElement;root.classList.remove('nojs');
var list=document.getElementById('items');if(!list)return;
var cards=[].slice.call(list.querySelectorAll('details.card'));
cards.forEach(function(c,i){c.dataset.rank=i;});
var cur='All',sort='imp',all=false;
function render(){
  var arr=cards.slice();
  if(sort==='ver')arr.sort(function(a,b){return (b.dataset.ver-a.dataset.ver)||(a.dataset.rank-b.dataset.rank)});
  var n=0;
  arr.forEach(function(c){var show=cur==='All'||c.dataset.cat===cur;c.hidden=!show;if(show)n++;list.appendChild(c)});
  var ct=document.getElementById('count');if(ct)ct.textContent=n+' '+(n===1?'story':'stories');
  [].forEach.call(document.querySelectorAll('#chips button'),function(b){b.setAttribute('aria-pressed',b.dataset.c===cur?'true':'false')});
  [].forEach.call(document.querySelectorAll('#sorts button'),function(b){b.setAttribute('aria-pressed',b.dataset.s===sort?'true':'false')});
}
[].forEach.call(document.querySelectorAll('#chips button'),function(b){b.onclick=function(){cur=b.dataset.c;render()}});
[].forEach.call(document.querySelectorAll('#sorts button'),function(b){b.onclick=function(){sort=b.dataset.s;render()}});
var ea=document.getElementById('expand-all');
if(ea)ea.onclick=function(){all=!all;cards.forEach(function(c){c.open=all});ea.textContent=all?'Collapse all':'Expand all'};
function openHash(){var h=location.hash.slice(1);if(!h)return;var t=document.getElementById(h);if(t&&t.tagName==='DETAILS'){cur='All';render();t.hidden=false;t.open=true;t.scrollIntoView()}}
[].forEach.call(document.querySelectorAll('.top3 a'),function(a){a.addEventListener('click',function(){var id=a.getAttribute('href').slice(1);var t=document.getElementById(id);if(t){cur='All';sort='imp';render();t.open=true}})});
window.addEventListener('hashchange',openHash);
render();openHash();
})();
(function(){
var lead=document.querySelector('article.lead');
if(lead){
  var chips=document.getElementById('chips');
  var cnt=document.getElementById('count');
  function syncLead(){
    var on=chips?chips.querySelector('button[aria-pressed=true]'):null;
    var cur=on?on.dataset.c:'All';
    var show=cur==='All'||lead.dataset.cat===cur;
    lead.hidden=!show;
    if(cnt){var n=document.querySelectorAll('#items details.card:not([hidden])').length+(show?1:0);cnt.textContent=n+' '+(n===1?'story':'stories')}
  }
  if(chips)[].forEach.call(chips.querySelectorAll('button'),function(b){b.addEventListener('click',function(){setTimeout(syncLead,0)})});
  var sorts=document.getElementById('sorts');
  if(sorts)[].forEach.call(sorts.querySelectorAll('button'),function(b){b.addEventListener('click',function(){setTimeout(syncLead,0)})});
  syncLead();
}
function jump(){var h=location.hash.slice(1);if(!h)return;var t=document.getElementById(h);if(!t)return;if(t.tagName==='DETAILS')t.open=true;if(t.hidden){t.hidden=false}setTimeout(function(){t.scrollIntoView()},0)}
window.addEventListener('hashchange',jump);jump();
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('.copybtn'):null;if(!b)return;
  var url=location.origin+b.dataset.link;
  function done(){var o=b.textContent;b.textContent='Link copied';setTimeout(function(){b.textContent=o},1600)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){prompt('Copy this link',url)})}else{prompt('Copy this link',url)}
});
var tt=document.querySelector('.totop');
if(tt){var upd=function(){tt.classList.toggle('show',window.scrollY>700)};window.addEventListener('scroll',upd,{passive:true});upd();tt.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})}}
var tq=document.getElementById('tq');
if(tq){
  var items=[].slice.call(document.querySelectorAll('#tlist .titem')),cat='All';
  var none=document.getElementById('tnone'),tc=document.getElementById('tcount');
  var run=function(){
    var q=tq.value.trim().toLowerCase().split(/s+/).filter(Boolean),n=0;
    items.forEach(function(a){var ok=(cat==='All'||a.dataset.cat===cat)&&q.every(function(w){return a.dataset.text.indexOf(w)>=0});a.hidden=!ok;if(ok)n++});
    if(tc)tc.textContent=n+' '+(n===1?'story':'stories');
    if(none)none.hidden=n>0;
    [].forEach.call(document.querySelectorAll('#tchips button'),function(b){b.setAttribute('aria-pressed',b.dataset.c===cat?'true':'false')});
  };
  tq.addEventListener('input',run);
  [].forEach.call(document.querySelectorAll('#tchips button'),function(b){b.onclick=function(){cat=b.dataset.c;run()}});
  var h=location.hash.slice(1);if(h&&[].some.call(document.querySelectorAll('#tchips button'),function(b){return b.dataset.c===h})){cat=h}
  run();
}
window.addEventListener('beforeprint',function(){[].forEach.call(document.querySelectorAll('details'),function(d){d.dataset.wasOpen=d.open?'1':'';d.open=true})});
window.addEventListener('afterprint',function(){[].forEach.call(document.querySelectorAll('details'),function(d){d.open=d.dataset.wasOpen==='1'})});
})();

