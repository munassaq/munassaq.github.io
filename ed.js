/* منسّق: الخطوط المشتركة وأداة التعديل الحر */
(function(){
const FONTS=[
 ['Tajawal','تجوال'],['Cairo','القاهرة'],['Almarai','المراعي'],['IBM Plex Sans Arabic','بلكس'],['Readex Pro','ريدكس'],
 ['Noto Kufi Arabic','كوفي حديث'],['Alexandria','الإسكندرية'],['Zain','زين'],['Beiruti','بيروتي'],['Changa','شانجا'],['Mada','مدى'],
 ['El Messiri','المسيري'],['Amiri','أميري (نسخ)'],['Noto Naskh Arabic','نسخ'],['Scheherazade New','شهرزاد'],['Lateef','لطيف'],
 ['Aref Ruqaa','رقعة'],['Aref Ruqaa Ink','رقعة الحبر'],['Reem Kufi','ريم كوفي'],['Reem Kufi Fun','ريم المرح'],['Kufam','كوفام'],['Qahiri','قاهري'],
 ['Lalezar','لاله زار'],['Rakkas','ركّاس'],['Lemonada','ليموناضة'],['Marhey','مرحي'],['Jomhuria','جمهورية'],['Katibeh','كاتبة'],
 ['Mirza','ميرزا'],['Harmattan','هرمتان'],['Baloo Bhaijaan 2','بالو'],['Vibes','فايبز'],['Blaka','بلاكا'],['Badeen Display','بديع'],
 ['Ruwudu','رودو'],['Gulzar','غلزار'],['Playpen Sans Arabic','بليبن']];
const l=document.createElement('link');l.rel='stylesheet';
l.href='https://fonts.googleapis.com/css2?'+FONTS.map(f=>'family='+f[0].replace(/ /g,'+')+':wght@400;700').join('&')+'&display=swap';
document.head.appendChild(l);
const EFONTS=[['Great Vibes'],['Playfair Display'],['Cormorant Garamond'],['Cinzel'],['Dancing Script'],['Montserrat'],['Poppins'],['Pacifico'],['Lobster'],['Josefin Sans'],['Abril Fatface'],['Sacramento'],['Bebas Neue'],['Parisienne'],['Allura'],['Satisfy'],['Lora'],['Raleway'],['Marcellus'],['Italiana']];
const l2=document.createElement('link');l2.rel='stylesheet';
l2.href='https://fonts.googleapis.com/css2?'+EFONTS.map(f=>'family='+f[0].replace(/ /g,'+')).join('&')+'&display=swap';
document.head.appendChild(l2);

const CSS=`
.med-on [data-mid]{cursor:move;outline:3px dashed rgba(26,115,232,.45);outline-offset:3px}
.med-on [data-mid].med-sel{outline:6px solid #1a73e8;outline-offset:6px}
.med-on .med-hid{visibility:visible!important;opacity:.25!important}
.med-on{touch-action:none;user-select:none;-webkit-user-select:none}
#med{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;color:#1f2a2c;border-top:3px solid #1a73e8;box-shadow:0 -10px 30px rgba(0,0,0,.25);max-height:46vh;overflow:auto;font-family:Tajawal,sans-serif;padding:10px 14px 14px}
#med[hidden],#med [hidden]{display:none!important}
#med .mh{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;max-width:900px;margin:0 auto}
#med .mh b{font-size:17px}
#med .hint{font-size:14px;color:#5b6b6e;max-width:900px;margin:6px auto 0}
#med .mb{max-width:900px;margin:8px auto 0}
#med .row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:7px 0}
#med .row>span{min-width:70px;font-weight:700;font-size:14px}
#med button,#med select{font:inherit;font-size:15px;min-height:40px;padding:4px 12px;border:1px solid #c9d3d4;border-radius:10px;background:#f4f7f7;color:#1f2a2c;cursor:pointer}
#med button[aria-pressed=true]{background:#1a73e8;color:#fff;border-color:#1a73e8}
#med button.pri{background:#1a73e8;color:#fff;border-color:#1a73e8;font-weight:800}
#med input[type=range]{flex:1;min-width:120px;accent-color:#1a73e8;min-height:36px}
#med select{flex:1;min-width:160px}
#med textarea{flex:1;min-width:200px;min-height:60px;font:inherit;font-size:16px;padding:8px;border:1px solid #c9d3d4;border-radius:10px}
#med .sw{display:flex;flex-wrap:wrap;gap:6px}
#med .sw button{width:34px;height:34px;min-height:0;padding:0;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #9aa}
#med input[type=color]{width:44px;height:38px;border:0;padding:0;background:none}
#med .shp button{min-width:54px;font-size:20px}
#med .lock{background:#fff4e0;border:1px solid #f0c27a;border-radius:10px;padding:8px 12px;font-size:14px;margin:6px 0}
body.med-pad{padding-bottom:48vh}
.medcta{margin:22px 0 8px;padding:16px;border-radius:14px;background:linear-gradient(135deg,#eef4ff,#fff7ea);border:2px dashed #1a73e8;text-align:center;font-family:Tajawal,sans-serif}
.medcta b{display:block;font-size:18px;color:#0f2f5c}
.medcta p{margin:6px 0 12px;font-size:14px;color:#4a5a5e;line-height:1.6}
.medcta button{font:inherit;font-weight:800;font-size:17px;min-height:50px;padding:10px 26px;border:0;border-radius:12px;background:#1a73e8;color:#fff;cursor:pointer}
.medcta button[aria-pressed=true]{background:#0b8043}`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

const COLORS=['#000000','#ffffff','#C9A24A','#B8860B','#0E3B43','#1F4FA3','#6B1E33','#C62828','#E0942A','#2E7D32','#00897B','#8E24AA','#D81B60','#5D4037','#757575'];
const SHAPES={circle:'<circle cx="50" cy="50" r="48" fill="C"/>',ring:'<circle cx="50" cy="50" r="44" fill="none" stroke="C" stroke-width="7"/>',
 square:'<rect x="2" y="2" width="96" height="96" rx="10" fill="C"/>',frame:'<rect x="4" y="4" width="92" height="92" fill="none" stroke="C" stroke-width="5"/>',
 line:'<rect x="0" y="0" width="100" height="100" fill="C"/>',diamond:'<path d="M50 2 L98 50 L50 98 L2 50Z" fill="C"/>',
 star:'<path d="M50 3 L62 37 L98 38 L69 59 L80 95 L50 74 L20 95 L31 59 L2 38 L38 37Z" fill="C"/>',
 heart:'<path d="M50 92 C20 70 2 52 2 30 C2 14 14 4 28 4 C38 4 46 10 50 18 C54 10 62 4 72 4 C86 4 98 14 98 30 C98 52 80 70 50 92Z" fill="C"/>',
 crescent:'<path d="M62 4 A46 46 0 1 0 96 70 A38 38 0 1 1 62 4Z" fill="C"/>'};
const SHN={circle:'●',ring:'○',square:'■',frame:'□',line:'━',diamond:'◆',star:'★',heart:'♥',crescent:'☾'};

let O={tool:'x',canAdd:()=>true,onBuy:()=>{},colors:()=>[],textSize:48,btn:null};
let DB={},on=false,roots=[],sel=null,drag=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=()=>{try{DB=JSON.parse(localStorage.getItem('munassaq-ed-'+O.tool)||'{}')}catch(e){DB={}}};
const save=()=>{try{localStorage.setItem('munassaq-ed-'+O.tool,JSON.stringify(DB))}catch(e){}};
const rec=k=>DB[k]||(DB[k]={i:{},n:[]});
const isText=el=>!el.matches('img,.lg,.ph,.dv,.med-shp');

function list(root){
 const out=[],cnt={};
 root.querySelectorAll('*').forEach(el=>{
  if(el.closest('svg')||el.closest('.med-add'))return;
  if(el.matches('img')&&el.closest('.lg,.ph'))return;
  let ok=false;
  if(el.matches('img,.lg,.ph,.dv'))ok=true;
  else if(!el.closest('.lg,.ph')&&[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))ok=true;
  if(!ok)return;
  const sig=el.tagName+'.'+(el.getAttribute('class')||'').replace(/\bmed-\S+/g,'').trim();
  cnt[sig]=(cnt[sig]||0)+1;out.push([sig+'#'+cnt[sig],el]);
 });
 return out;
}
function paint(el,o){
 const z=el._m0;el.setAttribute('style',z.s);if(!o)return el.classList.remove('med-hid');
 const t=isText(el),m=o.m||1,x=o.x||0,y=o.y||0;
 if(t&&m!==1)el.style.fontSize=(z.fs*m)+'px';
 if(x||y||(!t&&m!==1)){if(z.d==='inline')el.style.display='inline-block';el.style.transformOrigin='center';
  el.style.transform=(z.t?z.t+' ':'')+`translate(${x}px,${y}px)`+(!t&&m!==1?` scale(${m})`:'')}
 if(o.f)el.style.fontFamily=`'${o.f}',Tajawal,sans-serif`;
 if(o.c){el.style.color=o.c;if(el.matches('.dv'))el.style.background=o.c}
 if(o.w)el.style.fontWeight=o.w;
 if(o.a)el.style.textAlign=o.a;
 if(o.o!=null&&o.o<1)el.style.opacity=o.o;
 el.classList.toggle('med-hid',!!o.h);if(o.h)el.style.visibility='hidden';
}
function addHTML(a,i){
 const op=a.o!=null&&a.o<1?`opacity:${a.o};`:'',m=a.m||1,vis=a.h?'visibility:hidden;':'';
 if(a.t==='text')return `<div class="med-add${a.h?' med-hid':''}" data-mid="n${i}" style="position:absolute;left:${a.x}px;top:${a.y}px;z-index:6;white-space:pre-wrap;line-height:1.35;font-size:${a.fs*m}px;font-family:'${a.f||'Tajawal'}',Tajawal,sans-serif;color:${a.c};font-weight:${a.w||400};text-align:${a.a||'center'};${op}${vis}">${esc(a.txt||' ')}</div>`;
 const w=a.sz*m,h=a.s==='line'?Math.max(4,w*.05):w;
 return `<div class="med-add med-shp${a.h?' med-hid':''}" data-mid="n${i}" style="position:absolute;left:${a.x}px;top:${a.y}px;width:${w}px;height:${h}px;z-index:5;${op}${vis}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style="display:block;overflow:visible">${SHAPES[a.s].replace(/"C"/g,'"'+a.c+'"')}</svg></div>`;
}
function apply(root,key,live){
 if(!root)return;
 root.querySelectorAll('.med-add').forEach(e=>e.remove());
 const r=DB[key]||{i:{},n:[]},items=list(root);
 items.forEach(([id,el])=>{if(!el._m0){const cs=getComputedStyle(el);el._m0={s:el.getAttribute('style')||'',fs:parseFloat(cs.fontSize)||16,d:cs.display,t:el.style.transform||''}}
  el.dataset.mid=id;paint(el,r.i[id])});
 if(r.n.length)root.insertAdjacentHTML('beforeend',r.n.map(addHTML).join(''));
 if(live){root.classList.toggle('med-on',on);root._mk=key}
}
function findEl(){if(!sel)return null;const R=roots.find(r=>r[1]===sel.k);if(!R)return null;return R[0].querySelector(`[data-mid="${CSS_esc(sel.id)}"]`)}
const CSS_esc=s=>s.replace(/["\\]/g,'\\$&');
function mark(){roots.forEach(([r])=>r.querySelectorAll('.med-sel').forEach(e=>e.classList.remove('med-sel')));const e=findEl();if(e)e.classList.add('med-sel')}
function cur(){if(!sel)return null;const r=rec(sel.k);if(sel.id[0]==='n'&&/^n\d+$/.test(sel.id))return r.n[+sel.id.slice(1)];return r.i[sel.id]||(r.i[sel.id]={})}
function refresh(){const R=roots.find(r=>r[1]===sel.k);if(!R)return;const id=sel.id;
 if(/^n\d+$/.test(id)){const a=rec(sel.k).n[+id.slice(1)],old=R[0].querySelector(`[data-mid="${id}"]`);if(old&&a)old.outerHTML=addHTML(a,+id.slice(1))}
 else{const el=R[0].querySelector(`[data-mid="${CSS_esc(id)}"]`);if(el)paint(el,rec(sel.k).i[id])}
 mark();save()}

/* ---------- panel ---------- */
let P;
function panel(){
 if(P)return P;P=document.createElement('div');P.id='med';P.hidden=true;P.dir='rtl';document.body.appendChild(P);
 P.addEventListener('click',onClick);P.addEventListener('input',onInput);P.addEventListener('change',onInput);return P}
function ui(){
 const p=panel(),o=cur(),add=sel&&/^n\d+$/.test(sel.id),el=findEl(),t=el?(!el.matches('img,.lg,.ph,.dv,.med-shp')):false;
 const cols=[...new Set([...(O.colors()||[]),...COLORS])].slice(0,20);
 let h=`<div class="mh"><b>✏️ التعديل الحر</b><div class="row" style="margin:0"><button data-a="addt">＋ نص</button><button data-a="adds">＋ شكل</button><button data-a="resetall">↺ إعادة الكل</button><button data-a="done" class="pri">✓ تم</button></div></div>`;
 h+=`<div class="mb"><div class="shp row" id="medshp" hidden>${Object.keys(SHAPES).map(s=>`<button data-shape="${s}" aria-label="${s}">${SHN[s]}</button>`).join('')}</div>`;
 if(!O.canAdd())h+=`<div class="lock">👀 أنت في وضع التجربة: جرّب التحريك والتكبير والألوان والخطوط. إضافة نصوص وأشكال جديدة والحفظ PDF بعد الشراء.</div>`;
 if(!o||!el){h+=`<p class="hint">اضغط على أي نص أو شعار أو صورة في التصميم لتختاره، ثم اسحبه بإصبعك لتحريكه، أو غيّر حجمه وخطه ولونه من هنا.</p></div>`;p.innerHTML=h;return}
 const m=Math.round((o.m||1)*100),op=Math.round((o.o==null?1:o.o)*100);
 h+=`<div class="row"><span>الحجم</span><button data-a="sz" data-v="-10" aria-label="تصغير">−</button><input type="range" data-r="m" min="20" max="400" value="${m}" aria-label="الحجم"><button data-a="sz" data-v="10" aria-label="تكبير">＋</button><b id="medm">${m}%</b></div>
 <div class="row"><span>التحريك</span><button data-a="mv" data-x="0" data-y="-1">↑</button><button data-a="mv" data-x="0" data-y="1">↓</button><button data-a="mv" data-x="1" data-y="0">→</button><button data-a="mv" data-x="-1" data-y="0">←</button><button data-a="mv0">↺ مكانه الأصلي</button></div>`;
 if(t)h+=`<div class="row"><span>الخط</span><select data-r="f" aria-label="الخط"><option value="">الخط الأصلي</option>${FONTS.map(f=>`<option value="${f[0]}" ${o.f===f[0]?'selected':''} style="font-family:'${f[0]}'">${f[1]}</option>`).join('')}</select></div>`;
 if(t||add||(el&&el.matches('.dv')))h+=`<div class="row"><span>اللون</span><div class="sw">${cols.map(c=>`<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div><input type="color" data-r="c" value="${/^#[0-9a-f]{6}$/i.test(o.c||'')?o.c:'#000000'}" aria-label="لون مخصص"></div>`;
 if(t)h+=`<div class="row"><span>النمط</span><button data-a="w" aria-pressed="${o.w==='800'}"><b>B</b> عريض</button><button data-a="al" data-v="right" aria-pressed="${o.a==='right'}">يمين</button><button data-a="al" data-v="center" aria-pressed="${o.a==='center'}">وسط</button><button data-a="al" data-v="left" aria-pressed="${o.a==='left'}">يسار</button></div>`;
 if(add&&o.t==='text')h+=`<div class="row"><span>النص</span><textarea data-r="txt" aria-label="النص">${esc(o.txt||'')}</textarea></div>`;
 h+=`<div class="row"><span>الشفافية</span><input type="range" data-r="o" min="10" max="100" value="${op}" aria-label="الشفافية"></div>
 <div class="row"><button data-a="hide">${o.h?'👁 إظهار':'🚫 إخفاء'}</button>${add?'<button data-a="del">🗑 حذف</button><button data-a="dup">⧉ نسخ</button>':'<button data-a="reset">↺ إرجاع العنصر كما كان</button>'}<button data-a="desel">إلغاء التحديد</button></div></div>`;
 p.innerHTML=h;
}
function rootBox(k){const R=roots.find(r=>r[1]===k)||roots[0];return R?R[0]:null}
function onClick(e){
 const b=e.target.closest('button');if(!b)return;const a=b.dataset.a,o=cur();
 if(a==='done')return MED.toggle(false);
 if(a==='addt'||a==='adds'){if(!O.canAdd())return O.onBuy();
  if(a==='adds'){const s=P.querySelector('#medshp');s.hidden=!s.hidden;return}
  const R=roots[0];if(!R)return;const W=R[0].offsetWidth,H=R[0].offsetHeight,r=rec(R[1]);
  r.n.push({t:'text',txt:'اكتب هنا',x:Math.round(W/2-O.textSize*2.2),y:Math.round(H/2-O.textSize*.7),fs:O.textSize,c:(O.colors()||[])[0]||'#000000',f:'',a:'center'});
  sel={k:R[1],id:'n'+(r.n.length-1)};save();MED.remount();ui();setTimeout(()=>{const t=P.querySelector('textarea');if(t){t.focus();t.select()}},50);return}
 if(b.dataset.shape){const R=roots[0];if(!R)return;const W=R[0].offsetWidth,H=R[0].offsetHeight,r=rec(R[1]),sz=Math.round(Math.min(W,H)*.22);
  r.n.push({t:'shape',s:b.dataset.shape,x:Math.round(W/2-sz/2),y:Math.round(H/2-sz/2),sz,c:(O.colors()||[])[1]||'#C9A24A',o:b.dataset.shape==='line'?1:.85});
  sel={k:R[1],id:'n'+(r.n.length-1)};save();MED.remount();ui();return}
 if(a==='resetall'){if(!confirm('هل تريد إرجاع هذا التصميم كما كان، وحذف كل تعديلاتك عليه؟'))return;roots.forEach(([,k])=>delete DB[k]);sel=null;save();MED.remount();ui();return}
 if(!o)return;
 const add=/^n\d+$/.test(sel.id);
 if(a==='desel'){sel=null;mark();ui();return}
 if(a==='sz'){o.m=Math.max(.2,Math.min(4,(o.m||1)+(+b.dataset.v)/100))}
 else if(a==='mv'){const st=10;if(add){o.x+=st*b.dataset.x;o.y+=st*b.dataset.y}else{o.x=(o.x||0)+st*b.dataset.x;o.y=(o.y||0)+st*b.dataset.y}}
 else if(a==='mv0'){if(add){const R=rootBox(sel.k);o.x=Math.round(R.offsetWidth/2-O.textSize*2.2);o.y=Math.round(R.offsetHeight/2-O.textSize*.7)}else{o.x=0;o.y=0}}
 else if(a==='w')o.w=o.w==='800'?'':'800';
 else if(a==='al')o.a=o.a===b.dataset.v?'':b.dataset.v;
 else if(a==='hide')o.h=!o.h;
 else if(a==='reset'){delete rec(sel.k).i[sel.id];refresh();ui();return}
 else if(a==='del'){rec(sel.k).n.splice(+sel.id.slice(1),1);sel=null;save();MED.remount();ui();return}
 else if(a==='dup'){const r=rec(sel.k),c={...o,x:o.x+30,y:o.y+30};r.n.push(c);sel={k:sel.k,id:'n'+(r.n.length-1)};save();MED.remount();ui();return}
 else if(b.dataset.c){o.c=b.dataset.c}
 else return;
 refresh();ui();
}
function onInput(e){
 const r=e.target.dataset.r,o=cur();if(!r||!o)return;const v=e.target.value;
 if(r==='m'){o.m=v/100;const q=P.querySelector('#medm');if(q)q.textContent=v+'%'}
 else if(r==='o')o.o=v/100;else if(r==='f')o.f=v;else if(r==='c')o.c=v;else if(r==='txt')o.txt=v;
 refresh();
}

/* ---------- drag ---------- */
function down(e){
 if(!on)return;const root=e.currentTarget,t=e.target.closest('[data-mid]');
 if(!t||!root.contains(t)){if(e.target.closest('.med-on')){sel=null;mark();ui()}return}
 e.preventDefault();sel={k:root._mk,id:t.dataset.mid};mark();ui();
 const o=cur(),sc=root.getBoundingClientRect().width/root.offsetWidth||1;
 drag={sx:e.clientX,sy:e.clientY,ox:o.x||0,oy:o.y||0,sc,mv:0,pid:e.pointerId};
 try{t.setPointerCapture(e.pointerId)}catch(_){}
}
function move(e){if(!drag||e.pointerId!==drag.pid)return;const o=cur();if(!o)return;
 const dx=(e.clientX-drag.sx)/drag.sc,dy=(e.clientY-drag.sy)/drag.sc;if(Math.abs(dx)+Math.abs(dy)>2)drag.mv=1;
 o.x=Math.round(drag.ox+dx);o.y=Math.round(drag.oy+dy);
 const el=findEl();if(!el)return;if(/^n\d+$/.test(sel.id)){el.style.left=o.x+'px';el.style.top=o.y+'px'}else paint(el,o);e.preventDefault()}
function up(){if(!drag)return;drag=null;save();refresh()}
addEventListener('pointermove',move,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);

const MED={FONTS,EFONTS,
 init(opt){O={...O,...opt};load();panel();if(O.btn)O.btn.addEventListener('click',()=>MED.toggle(!on));document.addEventListener('click',e=>{if(e.target.closest('[data-medbtn]'))MED.toggle(!on)})},
 cta(t){return `<div class="medcta"><b>✨ ${t||'لمسة أخيرة على مزاجك'}</b><p>حرّك أي نص بإصبعك، وكبّره أو صغّره، وغيّر خطه ولونه، وأضف نصوصًا وأشكالًا كما تحب.</p><button type="button" data-medbtn aria-pressed="${on}">${on?'✓ إنهاء التعديل':'✏️ عدّل على مزاجك'}</button></div>`},
 mount(list){roots=list.filter(x=>x[0]);roots.forEach(([r,k])=>{apply(r,k,true);if(!r._mbound){r._mbound=1;r.addEventListener('pointerdown',down)}});
  if(sel&&!roots.some(r=>r[1]===sel.k))sel=null;mark();if(on)ui()},
 remount(){roots.forEach(([r,k])=>apply(r,k,true));mark()},
 apply(root,key){apply(root,key,false);root.querySelectorAll('.med-sel').forEach(e=>e.classList.remove('med-sel'))},
 toggle(v){on=v;panel().hidden=!on;document.body.classList.toggle('med-pad',on);roots.forEach(([r])=>r.classList.toggle('med-on',on));
  if(!on){sel=null;mark()}else{ui();const r=roots[0];if(r&&r[0].scrollIntoView)r[0].closest('.paper,[id]')?.scrollIntoView({block:'start',behavior:'smooth'})}
  [O.btn,...document.querySelectorAll('[data-medbtn]')].forEach(b=>{if(!b)return;b.setAttribute('aria-pressed',on);b.textContent=on?'✓ إنهاء التعديل':'✏️ عدّل على مزاجك'})},
 get on(){return on}};
window.MED=MED;
})();
