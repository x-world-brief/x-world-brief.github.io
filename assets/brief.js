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
