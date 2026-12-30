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
if(tt){
 var protectedLinks=document.querySelectorAll('.sources-back a,.edition-source-ref a,.edition-sources-links a');
 var upd=function(){
   tt.classList.toggle('show',window.scrollY>700);
   var b=tt.getBoundingClientRect(),overlap=false;
   for(var i=0;i<protectedLinks.length&&!overlap;i++){
     var rects=protectedLinks[i].getClientRects();
     for(var j=0;j<rects.length;j++){
       var r=rects[j];
       if(r.width&&r.height&&r.left<b.right+6&&r.right>b.left-6&&r.top<b.bottom+6&&r.bottom>b.top-6){overlap=true;break;}
     }
   }
   tt.classList.toggle('totop-avoid',overlap);
 };
 var pending=false;
 var scheduleTop=function(){if(!pending){pending=true;window.requestAnimationFrame(function(){pending=false;upd();});}};
 window.addEventListener('scroll',scheduleTop,{passive:true});
 window.addEventListener('resize',scheduleTop);
 window.addEventListener('load',scheduleTop);
 document.addEventListener('focusin',scheduleTop);
 document.addEventListener('toggle',scheduleTop,true);
 if(protectedLinks.length){
   if(window.ResizeObserver)new ResizeObserver(scheduleTop).observe(document.body);
   if(window.MutationObserver)new MutationObserver(scheduleTop).observe(document.querySelector('main')||document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','open']});
 }
 upd();
 tt.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
}
var tq=document.getElementById('tq');
if(tq){
  var items=[].slice.call(document.querySelectorAll('#tlist .titem')),cat='All';
  var none=document.getElementById('tnone'),tc=document.getElementById('tcount');
  var moreBox=document.getElementById('tmore-box'),more=document.getElementById('tmore'),moreAll=document.getElementById('tmore-all');
  var pageSize=30,limit=pageSize;
  var run=function(){
    var q=tq.value.trim().toLowerCase().split(/\s+/).filter(Boolean),n=0;
    items.forEach(function(a){
      var ok=(cat==='All'||a.dataset.cat===cat)&&q.every(function(w){return a.dataset.text.indexOf(w)>=0});
      if(ok)n++;
      var later=!!(ok&&moreBox&&n>limit);
      a.classList.toggle('t-later',later);
      a.hidden=!ok||later;
    });
    var shown=moreBox?Math.min(n,limit):n;
    if(tc)tc.textContent=(shown<n?'Showing '+shown+' of '+n+' stories':n+' '+(n===1?'story':'stories'));
    if(none)none.hidden=n>0;
    if(moreBox){
      moreBox.hidden=n<=limit;
      more.textContent='Show '+Math.min(pageSize,Math.max(0,n-limit))+(n-limit===1?' more story':' more stories');
      moreAll.textContent='Show all '+n+' stories';
      moreAll.hidden=n-limit<=pageSize;
    }
    [].forEach.call(document.querySelectorAll('#tchips button'),function(b){b.setAttribute('aria-pressed',b.dataset.c===cat?'true':'false')});
  };
  tq.addEventListener('input',function(){limit=pageSize;run()});
  [].forEach.call(document.querySelectorAll('#tchips button'),function(b){b.onclick=function(){cat=b.dataset.c;limit=pageSize;run()}});
  function topicHash(){
    var h=location.hash.slice(1);
    if(h&&[].some.call(document.querySelectorAll('#tchips button'),function(b){return b.dataset.c===h})){cat=h;limit=pageSize;}
  }
  function expandTopics(showAll){
    var previous=limit;
    limit=showAll?items.length:limit+pageSize;
    run();
    var matching=items.filter(function(a){return !a.hidden});
    if(matching[previous])matching[previous].focus({preventScroll:true});
  }
  if(moreBox){
    moreBox.setAttribute('aria-label','More stories');
    more.setAttribute('aria-controls','tlist');
    moreAll.setAttribute('aria-controls','tlist');
    more.addEventListener('click',function(){expandTopics(false)});
    moreAll.addEventListener('click',function(){expandTopics(true)});
  }
  topicHash();
  window.addEventListener('hashchange',function(){topicHash();run()});
  run();
  var restoredQuery=tq.value;
  window.addEventListener('pageshow',function(){
    if(tq.value!==restoredQuery){limit=pageSize;restoredQuery=tq.value;run();}
  });
  tq.addEventListener('input',function(){restoredQuery=tq.value});
}
window.addEventListener('beforeprint',function(){[].forEach.call(document.querySelectorAll('details'),function(d){d.dataset.wasOpen=d.open?'1':'';d.open=true})});
window.addEventListener('afterprint',function(){[].forEach.call(document.querySelectorAll('details'),function(d){d.open=d.dataset.wasOpen==='1'})});
})();
(function(){
var form=document.getElementById('sources-search');if(!form)return;
var input=document.getElementById('sources-q'),clear=document.getElementById('sources-clear');
var status=document.getElementById('sources-status'),empty=document.getElementById('sources-empty');
var groups=[].slice.call(document.querySelectorAll('.sources-main .dir-group'));
var entries=[].slice.call(document.querySelectorAll('.sources-main [data-source]'));
function norm(v){v=String(v||'').toLowerCase();return v.normalize?v.normalize('NFD').replace(/[̀-ͯ]/g,''):v;}
var total=new Set(entries.map(function(e){return e.getAttribute('data-source')})).size;
var mobile=window.matchMedia?window.matchMedia('(max-width:640px)'):null;
var searching=false;
var allToggle=document.createElement('button');
var lastQuery='';
function setGroup(g,open){
 g.classList.toggle('source-folded',!open);
 var b=g.querySelector('.source-toggle');
 if(b){b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?'Collapse':'Expand';b.setAttribute('aria-label',(open?'Collapse ':'Expand ')+(b.dataset.section||''));}
}
function syncAll(){
 var visible=groups.filter(function(g){return !g.hidden});
 allToggle.textContent=visible.some(function(g){return g.classList.contains('source-folded')})?'Expand all sections':'Collapse all sections';
}
function applyFolding(){
 var enabled=!!(mobile&&mobile.matches);
 document.querySelector('.sources-main').classList.toggle('sources-folding',enabled);
 allToggle.hidden=!enabled;
}
if(mobile){
 groups.forEach(function(g,i){
   var heading=g.querySelector('h2'),b=document.createElement('button');
   var content=g.querySelector('.dir,.dir-also');
   b.type='button';b.className='source-toggle';
   b.setAttribute('aria-label',heading.firstChild.textContent.trim());
   // The visible action and section name together describe the control.
   b.dataset.section=heading.firstChild.textContent.trim();
   if(content){content.id=g.id+'-entries';b.setAttribute('aria-controls',content.id);}
   heading.parentNode.insertBefore(b,heading.nextSibling);
   b.addEventListener('click',function(){setGroup(g,g.classList.contains('source-folded'));syncAll()});
   setGroup(g,i===0);
 });
 allToggle.type='button';allToggle.className='sources-toggle-all';
 allToggle.addEventListener('click',function(){
   var open=groups.some(function(g){return !g.hidden&&g.classList.contains('source-folded')});
   groups.forEach(function(g){if(!g.hidden)setGroup(g,open)});
   syncAll();
 });
 document.getElementById('sources-nav').appendChild(allToggle);
 applyFolding();syncAll();
 if(mobile.addEventListener)mobile.addEventListener('change',applyFolding);
 else if(mobile.addListener)mobile.addListener(applyFolding);
}
function openSourceHash(hash){
 if(!mobile||!hash)return;
 var id=hash.replace(/^#/,'');
 groups.forEach(function(g){if(g.id===id)setGroup(g,true)});
 syncAll();
}
function run(){
 var words=norm(input.value).trim().split(/\s+/).filter(Boolean),found={};
 entries.forEach(function(e){var text=norm(e.getAttribute('data-text'));var ok=words.every(function(w){return text.indexOf(w)>=0});e.hidden=!ok;if(ok)found[e.getAttribute('data-source')]=true;});
 groups.forEach(function(g){var n=g.querySelectorAll('[data-source]:not([hidden])').length;g.hidden=words.length>0&&(n===0||g.id==='sources-frequent');var c=g.querySelector('h2 .cnt');if(c&&g.id!=='sources-frequent')c.textContent=n;[].forEach.call(document.querySelectorAll('.sources-nav a'),function(link){if(link.getAttribute('href')==='#'+g.id)link.parentNode.hidden=g.hidden;});});
 var n=Object.keys(found).length;
 status.textContent=words.length?n+' of '+total+' sources match.':'Showing all '+total+' sources.';
 empty.hidden=n>0||words.length===0;clear.hidden=!input.value;
 var also=document.querySelector('.dir-also');if(also)also.classList.toggle('filtered',words.length>0);
 if(mobile){
   var query=words.join(' ');
   if(query!==lastQuery){
     if(words.length){
       if(!searching)groups.forEach(function(g){g.dataset.beforeSearch=g.classList.contains('source-folded')?'0':'1'});
       groups.forEach(function(g){if(!g.hidden)setGroup(g,true)});
     }else if(searching){
       groups.forEach(function(g){setGroup(g,g.dataset.beforeSearch!=='0')});
     }
     searching=words.length>0;
     lastQuery=query;
   }
   syncAll();
 }
}
function reset(){input.value='';run();}
input.addEventListener('input',run);
form.addEventListener('submit',function(e){e.preventDefault();run();});
clear.addEventListener('click',function(){reset();input.focus();});
input.addEventListener('keydown',function(e){if(e.key==='Escape'&&input.value){e.preventDefault();reset();}});
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a'):null;if(!a)return;var h=a.getAttribute('href')||'';if(h.indexOf('#sources-')!==0)return;var t=document.getElementById(h.slice(1));if(t&&t.hidden)reset();openSourceHash(h);});
window.addEventListener('hashchange',function(){var t=document.getElementById(location.hash.slice(1));if(t&&(t.hidden||(groups.indexOf(t)>=0&&input.value.trim()&&!t.querySelector('[data-source]:not([hidden])'))||(t.id==='sources-frequent'&&input.value.trim()))){reset();t.scrollIntoView();}openSourceHash(location.hash);});
window.addEventListener('pageshow',function(){if(input.value.trim()!==lastQuery)run();});
form.hidden=false;run();
openSourceHash(location.hash);
})();
(function(){
var pairs=[];
var editionBar=document.querySelector('.bar'),editionList=document.getElementById('items');
var topicBar=document.querySelector('.topic-tools'),topicList=document.getElementById('tlist');
if(editionBar&&editionList)pairs.push({bar:editionBar,end:editionList,extra:[]});
if(topicBar&&topicList)pairs.push({bar:topicBar,end:topicList,extra:[document.getElementById('tmore-box'),document.getElementById('tnone')]});
if(!pairs.length)return;
var queued=false;
function updateBars(){
 queued=false;
 pairs.forEach(function(pair){
   var bar=pair.bar,b=bar.getBoundingClientRect();
   var bottom=pair.end.getBoundingClientRect().bottom;
   pair.extra.forEach(function(e){if(e&&!e.hidden)bottom=Math.max(bottom,e.getBoundingClientRect().bottom)});
   var past=b.top<=1&&window.scrollY>0&&bottom<=b.height;
   bar.classList.toggle('filter-past',past);
   if('inert' in bar)bar.inert=past;
 });
}
function scheduleBars(){if(!queued){queued=true;window.requestAnimationFrame(updateBars)}}
window.addEventListener('scroll',scheduleBars,{passive:true});
window.addEventListener('resize',scheduleBars);
window.addEventListener('pageshow',scheduleBars);
window.addEventListener('hashchange',scheduleBars);
window.addEventListener('load',scheduleBars);
if(window.ResizeObserver){var ro=new ResizeObserver(scheduleBars);pairs.forEach(function(p){ro.observe(p.end);ro.observe(p.bar)});ro.observe(document.body)}
if(window.MutationObserver){var mo=new MutationObserver(scheduleBars);pairs.forEach(function(p){mo.observe(p.end,{attributes:true,childList:true,subtree:true,attributeFilter:['hidden','open','class']});p.extra.forEach(function(e){if(e)mo.observe(e,{attributes:true,attributeFilter:['hidden']})})})}
document.addEventListener('click',scheduleBars);
updateBars();
})();

