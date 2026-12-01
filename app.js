const P=[
{id:'frame',img:'frame',n:'إطار الأسماء بالخط العربي',cat:'wedding',p:790,d:'إطار خشب بتصميم أنيق، أسماؤكم وتاريخكم بخط عربي على ورق كريمي فاخر. هدية زفاف أو خطوبة أو ذكرى.',f:[['n1','الاسم الأول','text','أحمد'],['n2','الاسم الثاني','text','سارة'],['date','التاريخ','text','١٠ يونيو ٢٠٢٤'],['line','جملة قصيرة (اختياري)','text','يوم قلنا نعم']],pv:['n1','n2']},
{id:'starmap',img:'starmap',n:'خريطة النجوم «ليلة زفافنا»',cat:'wedding',p:650,d:'السما زي ما كانت في ليلتكم، مطبوعة بالذهبي على خلفية كحلي، بعنوان بالخط العربي وإطار أسود.',f:[['date','التاريخ','text','١٠ يونيو ٢٠٢٤'],['city','المدينة والبلد','text','القاهرة، مصر'],['title','العنوان','text','ليلة زفافنا']],pv:['title']},
{id:'mugs',img:'mugs',n:'مج زوجي وزوجتي (طقم اثنين)',cat:'couples',p:450,d:'طقم مجين سيراميك مطفي بحواف ذهبية، «زوجي» و«زوجتي» بخط عربي مع تاريخكم، في علبة هدايا.',f:[['date','التاريخ','text','١٠ يونيو ٢٠٢٤'],['t1','نص المج الأول','text','زوجي'],['t2','نص المج الثاني','text','زوجتي']],pv:['t1','t2']},
{id:'plaque',img:'plaque',n:'لوحة دعاء الزواج على خشب جوز',cat:'wedding',p:890,d:'«اللهم بارك لهما وبارك عليهما واجمع بينهما في خير» محفورة بالليزر على خشب، مع الأسماء والتاريخ.',f:[['n1','الاسمان','text','أحمد وسارة'],['date','التاريخ','text','١٠ يونيو ٢٠٢٤']],pv:['n1']},
{id:'necklace',img:'necklace',n:'سلسلة اسم بالعربي مطلية بالذهب',cat:'couples',p:950,d:'ميدالية بيضاوية باسمك محفور بخط عربي واضح على سلسلة مطلية بالذهب، في علبة هدية.',f:[['name','الاسم (كلمة أو اثنتين)','text','سارة'],['len','طول السلسلة','sel',['40 سم','45 سم','50 سم']]],pv:['name']},
{id:'keychain',img:'keychain',n:'ميداليات جلد بالحروف والتاريخ (طقم اثنين)',cat:'couples',p:369,d:'ميداليتان جلد بخياطة بارزة وحلقة معدن، حروفكم والتاريخ محفورين أو مذهبين.',f:[['l1','الحرف الأول','text','أ'],['l2','الحرف الثاني','text','س'],['date','التاريخ','text','١٠ يونيو ٢٠٢٤'],['line','عبارة قصيرة','text','معاً للأبد']],pv:['line']},
{id:'cushion',img:'cushion',n:'مخدة «بيتنا الصغير»',cat:'home',p:499,d:'مخدة كتانية بطباعة عربية بلون التيراكوتا وأيقونة بيت صغيرة، مع التاريخ.',f:[['title','العنوان','text','بيتنا الصغير'],['date','التاريخ','text','١٠ يونيو ٢٠٢٤'],['col','اللون','sel',['تيراكوتا','رمادي فحمي']]],pv:['title']},
{id:'guestbook',img:'guestbook',n:'سجل التهاني بغلاف قماش',cat:'wedding',p:650,d:'غلاف أخضر بعنوان «سجل التهاني» وأسماؤكم بالتذهيب، وصفحات لتوقيعات الضيوف.',f:[['n1','الأسماء','text','أحمد وسارة'],['date','التاريخ','text','١٠ يونيو ٢٠٢٤']],pv:['n1']},
{id:'memorybox',img:'memorybox',n:'صندوق الذكريات الخشبي «قصتنا»',cat:'home',p:790,d:'صندوق خشبي لحفظ رسائلكم وتذاكركم وصوركم، بلوحة معدنية محفورة بعنوان «قصتنا» أو اسمكما.',f:[['plate','نص اللوحة','text','قصتنا'],['n1','الأسماء (اختياري)','text','']],pv:['plate']},
{id:'cards',img:'cards',n:'كروت «عشرة أسباب لأحبك»',cat:'couples',p:270,d:'علبة صلبة بعنوان مذهب وعشرة كروت بخط عربي واضح. كلمات رقيقة ومحتشمة.',f:[['mode','النص','sel',['نصوص جاهزة من عندنا','أكتب أسبابي بنفسي']],['note','لو هتكتب بنفسك: اكتب الأسباب هنا','area','']],pv:[]}
];
const CATS={all:'الكل',wedding:'الزفاف',couples:'للأزواج',home:'للبيت الجديد'};
const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('en')+' ج.م';
let cart=JSON.parse(localStorage.getItem('cart')||'[]');
const save=()=>{localStorage.setItem('cart',JSON.stringify(cart));$('#cc').textContent=cart.reduce((a,b)=>a+b.q,0)};
const card=p=>`<a class="card" href="#/p/${p.id}"><img loading="lazy" src="${p.img}-s.jpg" alt="${p.n}"><div class="t"><h3>${p.n}</h3><div class="p">${fmt(p.p)}</div></div></a>`;
function home(){return `
<div class="hero"><div><div class="orn">◆ ◆ ◆</div><h1>هدية بتحكي<br>حكايتكم</h1><p>أسماؤكم وتاريخكم بخط عربي أصيل، على خشب وجلد وسيراميك. بنصمم كل قطعة مخصوص ليكم ونبعتلك المعاينة قبل ما نبدأ.</p><a class="btn" href="#/shop">اختار هديتك</a></div><div class="heroimg"><img src="frame.jpg" alt="إطار الأسماء"></div></div>
<div class="strip"><div><span>◆ تصميم عربي مراجع حرف بحرف</span><span>◆ معاينة قبل التنفيذ</span><span>◆ تغليف جاهز للإهداء</span><span>◆ شحن لكل المحافظات</span></div></div>
<section><div class="sec-h"><div class="orn">◆</div><h2>الأكثر طلباً</h2><p>قطع بتتصنع خصيصاً باسمكم</p></div><div class="grid">${['frame','plaque','mugs','starmap'].map(i=>card(P.find(x=>x.id==i))).join('')}</div><p style="text-align:center;margin-top:30px"><a class="btn ghost" href="#/shop">شوف كل الهدايا</a></p></section>
<section style="background:var(--cream2);max-width:none"><div style="max-width:1180px;margin:auto"><div class="sec-h"><h2>إزاي تطلب؟</h2></div><div class="steps"><div><div class="n">١</div><h3>اختار واكتب</h3><p>اختار المنتج واكتب الأسماء والتاريخ.</p></div><div><div class="n">٢</div><h3>وافق على المعاينة</h3><p>نبعتلك تصميم المعاينة على واتساب وتوافق عليه.</p></div><div><div class="n">٣</div><h3>نصنع ونوصل</h3><p>نصنعها ونوصلها لحد بابك بتغليف هدية.</p></div></div></div></section>
<section><div class="sec-h"><h2>كل الهدايا</h2></div><div class="grid">${P.slice(4).map(card).join('')}</div></section>
<section class="quote"><h2>قصتكم تستاهل تتكتب</h2><p>ابعتلنا الأسماء والتاريخ، واحنا نكمل الباقي.</p><a class="btn gold" href="#/shop">ابدأ دلوقتي</a></section>`}
function shop(c){c=c||'all';const l=P.filter(p=>c=='all'||p.cat==c);return `<section><div class="sec-h"><h2>الهدايا</h2><p>${Object.entries(CATS).map(([k,v])=>`<a href="#/shop/${k}" style="margin:0 10px;font-weight:${k==c?800:500};color:${k==c?'#B8924A':'inherit'}">${v}</a>`).join('')}</p></div><div class="grid">${l.map(card).join('')}</div></section>`}
function prod(id){const p=P.find(x=>x.id==id);if(!p)return shop();
const fields=p.f.map(([k,l,t,v])=>t=='sel'?`<label>${l}</label><select id="f-${k}">${v.map(o=>`<option>${o}</option>`).join('')}</select>`:t=='area'?`<label>${l}</label><textarea id="f-${k}" rows="3"></textarea>`:`<label>${l}</label><input id="f-${k}" value="${v}" oninput="pv('${id}')">`).join('');
return `<section class="pp"><div class="gal"><img src="${p.img}.jpg" alt="${p.n}"></div><div><div class="crumbs"><a href="#/">الرئيسية</a> / <a href="#/shop">الهدايا</a></div><h1>${p.n}</h1><div class="price">${fmt(p.p)}</div><p>${p.d}</p>
<div class="form"><h4>خصّص هديتك</h4>${fields}${p.pv.length?`<div class="prev"><div class="l">معاينة النص</div><div class="txt" id="pvt"></div></div>`:''}<p class="hint" style="margin-top:8px">راجع الإملاء جيداً، بننفذ النص زي ما اتكتب. هنبعتلك معاينة التصميم على واتساب قبل التصنيع.</p></div>
<div class="row"><input id="qty" class="qty" type="number" min="1" value="1"><button class="btn" onclick="add('${id}')">أضف للسلة</button></div>
<ul class="f"><li>مصنوع خصيصاً بالاسم والتاريخ</li><li>معاينة قبل التنفيذ</li><li>تغليف جاهز للإهداء</li></ul>
<details><summary>الشحن</summary><p>القاهرة والجيزة ٩٧ ج.م، الصعيد ١٤٠ ج.م (نسخة تجريبية)</p></details><details><summary>الاسترجاع</summary><p>المنتجات المخصصة لا تُسترجع إلا في حالة العيب. <a href="#/returns" style="color:var(--gold)">التفاصيل</a></p></details></div></section>`}
function pv(id){const p=P.find(x=>x.id==id),e=$('#pvt');if(!e)return;e.textContent=p.pv.map(k=>($('#f-'+k)||{}).value||'').filter(Boolean).join(' · ')}
function add(id){const p=P.find(x=>x.id==id);const o=p.f.map(([k,l])=>[l,($('#f-'+k)||{}).value||'']).filter(x=>x[1]);cart.push({id,o,q:Math.max(1,+$('#qty').value||1)});save();draw();open_()}
function draw(){const el=$('#items');if(!cart.length){el.innerHTML='<p style="padding:30px 0;text-align:center;color:#8b7a66">السلة فاضية</p>';$('#tot').textContent=fmt(0);return}
el.innerHTML=cart.map((c,i)=>{const p=P.find(x=>x.id==c.id);return `<div class="it"><img src="${p.img}-s.jpg"><div><b>${p.n}</b><small>${c.o.map(x=>x[0]+': '+x[1]).join('<br>')}</small><button class="x" onclick="rm(${i})">حذف</button></div><div>×${c.q}<br>${fmt(p.p*c.q)}</div></div>`}).join('');
$('#tot').textContent=fmt(cart.reduce((a,c)=>a+P.find(x=>x.id==c.id).p*c.q,0))}
const rm=i=>{cart.splice(i,1);save();draw()};
const open_=()=>{$('#drawer').classList.add('open');$('#veil').classList.add('on')},close_=()=>{$('#drawer').classList.remove('open');$('#veil').classList.remove('on')};
function order(){if(!cart.length)return;const t=cart.reduce((a,c)=>a+P.find(x=>x.id==c.id).p*c.q,0);
$('#msg').textContent='السلام عليكم، حابب أطلب:\n'+cart.map(c=>{const p=P.find(x=>x.id==c.id);return '• '+p.n+' ×'+c.q+'\n  '+c.o.map(x=>x[0]+': '+x[1]).join(' | ')}).join('\n')+'\n\nالإجمالي قبل الشحن: '+t+' ج.م\nالاسم: \nالعنوان والمحافظة: ';
$('#modal').classList.add('on')}
const PAGES={returns:['الاستبدال والاسترجاع',`<p>كل منتجاتنا مصنوعة خصيصاً باسمكم، فلا يمكن استرجاعها أو استبدالها بعد بدء التصنيع إلا في حالة العيب.</p><h3>العيب</h3><p>لو وصلتك القطعة بها عيب تصنيع أو كسر شحن، صورها خلال ٤٨ ساعة من الاستلام وهنصلحها أو نعيد صنعها مجاناً.</p><h3>خطأ في النص</h3><p>لو الخطأ منا (مختلف عن المعاينة الموافق عليها) نعيد التنفيذ مجاناً. لو الخطأ في النص الذي أكدته أنت، لا نتحمل التكلفة.</p>`],
shipping:['الشحن والدفع',`<h3>الشحن</h3><p>داخل مصر عن طريق بوسطة. القاهرة والجيزة ٩٧ ج.م، الصعيد ١٤٠ ج.م. مدة التجهيز بعد موافقتك على المعاينة، ثم التوصيل ١ إلى ٤ أيام.</p><h3>الدفع عند الاستلام</h3><p>متاح داخل مصر. قبل أي تصنيع نتواصل معك على واتساب لتأكيد الطلب والعنوان والنص.</p><p class="note">صفحة تجريبية: الأسعار والمدد نهائية بعد تأكيد المصنع.</p>`],
privacy:['الخصوصية',`<p>نجمع الاسم ورقم الهاتف والعنوان ونص التخصيص لتنفيذ الطلب والشحن والتواصل معك فقط. نشاركها مع شركة الشحن والمصنع بالقدر اللازم. لا نبيع بياناتك.</p>`],
contact:['اتصل بنا',`<p>الطلبات والاستفسارات عن طريق واتساب. <span class="note">رقم الواتساب سيُضاف عند الإطلاق.</span></p>`]};
function route(){const h=location.hash.slice(2).split('/'),m=$('#main');let html;
if(!h[0])html=home();else if(h[0]=='shop')html=shop(h[1]);else if(h[0]=='p')html=prod(h[1]);else if(PAGES[h[0]])html=`<div class="page"><h1>${PAGES[h[0]][0]}</h1>${PAGES[h[0]][1]}</div>`;else html=home();
m.innerHTML=html;scrollTo(0,0);if(h[0]=='p')pv(h[1])}
addEventListener('hashchange',route);
document.addEventListener('DOMContentLoaded',()=>{save();draw();route()});
