/* منسّق: معاينة مثبّتة أعلى الشاشة في الجوال */
(function(){
var st=document.querySelector('.stage');if(!st)return;
var mq=matchMedia('(max-width:900px)'),big=false;
var css=document.createElement('style');
css.textContent='.mzoom{display:none}@media(max-width:900px){'+
'.stage{position:sticky!important;top:0!important;z-index:40;order:-1;padding:6px 0 6px;margin-bottom:8px}'+
'html{overflow-x:clip}.stage::before{content:"";position:absolute;top:0;bottom:0;left:calc(50% - 50vw);right:calc(50% - 50vw);background:var(--bg,#f6f3ee);box-shadow:0 10px 14px -12px rgba(0,0,0,.55);z-index:-1}'+
'.stage .cap,.stage .note{display:none!important}'+
'.stage .bar{margin-bottom:6px}'+
'.panel{overflow:clip!important}.mtabs{position:sticky!important;top:var(--stH,0px);z-index:35;background:var(--card,#fff);border-radius:0!important}.mtabs::before{content:"";position:absolute;top:-6px;bottom:0;left:-20px;right:-20px;background:var(--card,#fff);box-shadow:0 8px 10px -10px rgba(0,0,0,.4);z-index:-1}'+
'.mzoom{display:block;margin:6px auto 0;font:600 12px/1 Tajawal,system-ui,sans-serif;padding:7px 14px;border-radius:99px;border:1px solid rgba(0,0,0,.15);background:#fff;color:#333}}';
document.head.appendChild(css);
var b=document.createElement('button');b.type='button';b.className='mzoom';
function lbl(){b.textContent=big?'🔽 تصغير المعاينة':'🔍 تكبير المعاينة'}lbl();
b.onclick=function(){big=!big;lbl();adj()};
st.appendChild(b);
var pn=st.parentElement.querySelector('.panel'),tb=pn&&(pn.querySelector('.tabs')||document.getElementById('steps')),home=tb&&tb.parentNode,nx=tb&&tb.nextSibling;
if(tb)tb.classList.add('mtabs');
if(tb)new MutationObserver(function(){if(!mq.matches)return;var c=tb.querySelector('[aria-current],[aria-selected="true"]');if(c&&tb.scrollWidth>tb.clientWidth){var r=c.getBoundingClientRect(),q=tb.getBoundingClientRect();if(r.left<q.left||r.right>q.right)tb.scrollLeft+=(r.left+r.width/2)-(q.left+q.width/2)}}).observe(tb,{subtree:true,attributes:true,attributeFilter:['aria-current','aria-selected']});
function place(){if(!tb||!pn||pn.contains(home))return;if(mq.matches){if(tb.nextSibling!==pn)pn.parentNode.insertBefore(tb,pn)}else if(tb.parentNode!==home)home.insertBefore(tb,nx)}
var t=0;
function adj(){
 place();document.documentElement.style.setProperty('--stH',(mq.matches?Math.round(st.getBoundingClientRect().height):0)+'px');
 var ps=[].slice.call(st.querySelectorAll('.paper'));
 if(!mq.matches){ps.forEach(function(p){p.style.maxWidth='';p.style.marginInline=''});return}
 var full=st.clientWidth,sh=st.getBoundingClientRect().height,ph=0,rs=[];
 ps.forEach(function(p){var r=p.getBoundingClientRect();ph+=r.height;rs.push(r.height/Math.max(1,r.width))});
 if(!ph)return;
 var avail=innerHeight*(big?0.75:0.46)-(sh-ph),per=Math.max(90,avail/ps.length);
 ps.forEach(function(p,i){var tw=Math.round(Math.max(110,Math.min(full,per/rs[i]))),cur=p.getBoundingClientRect().width;
  if(Math.abs(tw-cur)>4){p.style.maxWidth=tw+'px';p.style.marginInline='auto'}});
}
function q(){clearTimeout(t);t=setTimeout(adj,80)}
new ResizeObserver(q).observe(st);addEventListener('resize',q);
if(mq.addEventListener)mq.addEventListener('change',q);
})();
