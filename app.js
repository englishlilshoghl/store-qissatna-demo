const SAMPLE_DATE='١٠ يونيو ٢٠٢٤';
// f: [key,label,type,placeholder,required,opts]
const P=[
{id:'frame',img:'frame',n:'إطار الأسماء بالخط العربي',cat:'wedding',p:790,d:'إطار خشب بتصميم أنيق، أسماؤكم وتاريخكم بخط عربي على ورق كريمي فاخر. هدية زفاف أو خطوبة أو ذكرى.',days:'٥ إلى ٧',th:{k:'mat'},
 f:[['n1','الاسم الأول','text','أحمد',1],['n2','الاسم الثاني','text','سارة',1],['date','التاريخ','text',SAMPLE_DATE,1],['line','جملة قصيرة (اختياري)','text','يوم قلنا نعم',0]]},
{id:'starmap',img:'starmap',n:'خريطة النجوم «ليلة زفافنا»',cat:'wedding',p:650,d:'السما زي ما كانت في ليلتكم، مطبوعة بالذهبي على خلفية كحلي، بعنوان بالخط العربي وإطار أسود.',days:'٤ إلى ٦',th:{k:'navy'},
 f:[['title','العنوان','text','ليلة زفافنا',1],['date','التاريخ (مهم لحساب السما)','text',SAMPLE_DATE,1],['city','المدينة والبلد (مهم لحساب السما)','text','القاهرة، مصر',1]]},
{id:'mugs',img:'mugs',n:'مج زوجي وزوجتي (طقم اثنين)',cat:'couples',p:450,d:'طقم مجين سيراميك مطفي بحواف ذهبية، «زوجي» و«زوجتي» بخط عربي مع تاريخكم، في علبة هدايا.',days:'٤ إلى ٦',th:{k:'mugs'},
 f:[['t1','نص المج الأول','text','زوجي',1],['t2','نص المج الثاني','text','زوجتي',1],['date','التاريخ','text',SAMPLE_DATE,0]]},
{id:'plaque',img:'plaque',n:'لوحة دعاء الزواج على خشب جوز',cat:'wedding',p:890,d:'«اللهم بارك لهما وبارك عليهما واجمع بينهما في خير» محفورة بالليزر على خشب، مع الأسماء والتاريخ.',days:'٥ إلى ٨',th:{k:'wood'},
 f:[['n1','الاسمان','text','أحمد وسارة',1],['date','التاريخ','text',SAMPLE_DATE,1]]},
{id:'necklace',img:'necklace',n:'سلسلة اسم بالعربي مطلية بالذهب',cat:'couples',p:950,d:'ميدالية بيضاوية باسمك محفور بخط عربي واضح على سلسلة مطلية بالذهب، في علبة هدية.',days:'٥ إلى ٧',th:{k:'gold'},
 f:[['name','الاسم (كلمة أو اثنتين)','text','سارة',1],['len','طول السلسلة','sel','',1,['٤٠ سم','٤٥ سم','٥٠ سم']]]},
{id:'keychain',img:'keychain',n:'ميداليات جلد بالحروف والتاريخ (طقم اثنين)',cat:'couples',p:369,d:'ميداليتان جلد بخياطة بارزة وحلقة معدن، حروفكم والتاريخ محفورين أو مذهبين.',days:'٣ إلى ٥',th:{k:'leather'},
 f:[['l1','الحرف الأول','text','أ',1],['l2','الحرف الثاني','text','س',1],['date','التاريخ','text',SAMPLE_DATE,1],['line','عبارة قصيرة (اختياري)','text','معاً للأبد',0]]},
{id:'cushion',img:'cushion',n:'مخدة «بيتنا الصغير»',cat:'home',p:499,d:'مخدة كتانية بطباعة عربية بلون التيراكوتا وأيقونة بيت صغيرة، مع التاريخ.',days:'٤ إلى ٦',th:{k:'linen'},
 f:[['title','العنوان','text','بيتنا الصغير',1],['date','التاريخ (اختياري)','text',SAMPLE_DATE,0],['col','لون الكتابة','sel','',1,['تيراكوتا','رمادي فحمي']]]},
{id:'guestbook',img:'guestbook',n:'سجل التهاني بغلاف قماش',cat:'wedding',p:650,d:'غلاف أخضر بعنوان «سجل التهاني» وأسماؤكم بالتذهيب، وصفحات لتوقيعات الضيوف.',days:'٧ إلى ١٠',th:{k:'green'},
 f:[['n1','الأسماء','text','أحمد وسارة',1],['date','التاريخ','text',SAMPLE_DATE,1]]},
{id:'memorybox',img:'memorybox',n:'صندوق الذكريات الخشبي «قصتنا»',cat:'home',p:790,d:'صندوق خشبي لحفظ رسائلكم وتذاكركم وصوركم، بلوحة معدنية محفورة بعنوان «قصتنا» أو اسمكما.',days:'٥ إلى ٨',th:{k:'box'},
 f:[['plate','نص اللوحة','text','قصتنا',1],['n1','الأسماء (اختياري)','text','أحمد وسارة',0]]},
{id:'cards',img:'cards',n:'كروت «عشرة أسباب لأحبك»',cat:'couples',p:270,d:'علبة صلبة بعنوان مذهب وعشرة كروت بخط عربي واضح. كلمات رقيقة ومحتشمة.',days:'٣ إلى ٥',th:{k:'cards'},
 f:[['mode','النص','sel','',1,['نصوص جاهزة من عندنا','أكتب أسبابي بنفسي']],['note','لو هتكتب بنفسك: اكتب الأسباب (حتى ١٠، كل سبب في سطر)','area','سبب ١\nسبب ٢',0]]}
];
const CATS={all:'الكل',wedding:'الزفاف',couples:'للأزواج',home:'للبيت الجديد'};
const SHIP={cg:['القاهرة والجيزة',97],up:['الصعيد',140],ot:['محافظة أخرى (تتحدد عند التأكيد)',0]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>(+n).toLocaleString('en')+' ج.م';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cart=[];try{cart=JSON.parse(localStorage.getItem('cart')||'[]').filter(c=>P.find(p=>p.id==c.id))}catch(e){cart=[]}
let ship=localStorage.getItem('ship')||'cg';
const save=()=>{localStorage.setItem('cart',JSON.stringify(cart));localStorage.setItem('ship',ship);$('#cc').textContent=cart.reduce((a,b)=>a+b.q,0)};
const prod_=id=>P.find(x=>x.id==id);
const sub=()=>cart.reduce((a,c)=>a+prod_(c.id).p*c.q,0);

/* preview-approval flow */
const STEPS=[['١','تطلب','تختار المنتج وتكتب الأسماء والتاريخ'],['٢','معاينة التصميم','نبعتلك صورة التصميم على واتساب'],['٣','موافقتك','تراجع الإملاء وتوافق كتابةً أو تطلب تعديل مجاني'],['٤','التصنيع والشحن','نبدأ التصنيع بعد موافقتك فقط']];
const flow=(compact)=>`<div class="flow ${compact?'compact':''}">${STEPS.map(s=>`<div class="fs"><span class="fn">${s[0]}</span><b>${s[1]}</b>${compact?'':`<p>${s[2]}</p>`}</div>`).join('')}</div>`;
const approvalNote='لا نبدأ التصنيع قبل موافقتك على معاينة التصميم. بعد موافقتك يتحول النص المعتمد إلى مسؤوليتك، ولا يُسترجع المنتج إلا في حالة عيب التصنيع.';

/* live design preview */
function pvHTML(p,v){const g=k=>{const x=(v[k]||'').trim();return x||(p.f.find(f=>f[0]==k)||[])[3]||''};
 const dt=g('date');
 switch(p.th.k){
 case 'mat':return `<div class="pv mat"><i class="orn2">◇</i><div class="nm">${esc(g('n1'))}<br>و${esc(g('n2'))}</div><div class="dt">${esc(dt)}</div><div class="sm">${esc(g('line'))}</div></div>`;
 case 'navy':return `<div class="pv navy"><div class="circ">✦ ✧ ✦</div><div class="nm">${esc(g('title'))}</div><div class="dt">${esc(dt)}</div><div class="sm">${esc(g('city'))}</div></div>`;
 case 'mugs':return `<div class="pv mugs"><div class="mg"><div class="nm">${esc(g('t1'))}</div><div class="sm">${esc(dt)}</div></div><div class="mg"><div class="nm">${esc(g('t2'))}</div><div class="sm">${esc(dt)}</div></div></div>`;
 case 'wood':return `<div class="pv wood"><div class="nm sm2">اللهم بارك لهما وبارك عليهما<br>واجمع بينهما في خير</div><div class="sm">${esc(g('n1'))} · ${esc(dt)}</div></div>`;
 case 'gold':return `<div class="pv gold"><div class="oval"><span>${esc(g('name'))}</span></div></div>`;
 case 'leather':return `<div class="pv leather"><div class="tag t1"><div class="nm">${esc(g('l1'))} + ${esc(g('l2'))}</div><div class="sm">${esc(dt)}</div></div><div class="tag t2"><div class="nm sm2">${esc(g('line'))}</div><div class="sm">${esc(dt)}</div></div></div>`;
 case 'linen':{const c=(v.col||'تيراكوتا')=='تيراكوتا'?'#B5553A':'#4a4642';return `<div class="pv linen"><div class="nm" style="color:${c}">${esc(g('title'))}</div><div class="sm" style="color:${c}">${esc(dt)}</div></div>`}
 case 'green':return `<div class="pv green"><div class="sm2 gl">سجل التهاني</div><div class="nm">${esc(g('n1'))}</div><div class="sm">${esc(dt)}</div></div>`;
 case 'box':return `<div class="pv box"><div class="plate">${esc(g('plate'))}</div><div class="sm">${esc(g('n1'))}</div></div>`;
 case 'cards':return `<div class="pv cards"><div class="nm">عشرة أسباب لأحبك</div><div class="sm">${(v.mode||'نصوص جاهزة من عندنا')=='نصوص جاهزة من عندنا'?'الكروت: نصوص جاهزة من عندنا':'الكروت: بنصوصك أنت'}</div></div>`}
 return ''}

const card=p=>`<a class="card" href="#/p/${p.id}"><img loading="lazy" src="img/${p.img}-s.jpg" alt="${esc(p.n)}"><div class="t"><h3>${p.n}</h3><div class="p">${fmt(p.p)}</div><div class="eta">معاينة قبل التصنيع</div></div></a>`;
const FAQ=[['هل هشوف المنتج قبل ما يتصنع؟','أيوه. بعد طلبك بنبعتلك معاينة التصميم بالأسماء والتاريخ اللي كتبتها على واتساب. مفيش تصنيع قبل موافقتك.'],['لو لقيت غلطة في المعاينة؟','قولنا وبنعدلها قبل التصنيع. عدد التعديلات المجانية [يتحدد عند الإطلاق].'],['إمتى أقدر أسترجع؟','بعد موافقتك على المعاينة يبدأ التصنيع والمنتج مخصص باسمكم، فلا استرجاع إلا في حالة عيب التصنيع أو كسر الشحن.'],['الدفع إزاي؟','الدفع عند الاستلام متاح داخل مصر بعد تأكيد واتساب. الدفع بالكارت قريباً.'],['بتشحنوا لفين؟','لكل محافظات مصر عن طريق شركة شحن. الخليج لاحقاً.']];
function home(){return `
<div class="hero"><div><div class="orn">◆ ◆ ◆</div><h1>هدية بتحكي<br>حكايتكم</h1><p>أسماؤكم وتاريخكم بخط عربي أصيل، على خشب وجلد وسيراميك. بنصمم كل قطعة مخصوص ليكم وتشوف معاينة التصميم وتوافق عليها قبل ما نبدأ التصنيع.</p><a class="btn" href="#/shop">اختار هديتك</a> <a class="btn ghost" href="#/how">إزاي بنشتغل</a></div><div class="heroimg"><img src="img/frame.jpg" alt="إطار الأسماء"></div></div>
<div class="strip"><div><span>◆ معاينة وموافقة قبل التصنيع</span><span>◆ تصميم عربي مراجع حرف بحرف</span><span>◆ تغليف جاهز للإهداء</span><span>◆ شحن لكل المحافظات</span></div></div>
<section><div class="sec-h"><div class="orn">◆</div><h2>الأكثر طلباً</h2><p>قطع بتتصنع خصيصاً باسمكم</p></div><div class="grid">${['frame','plaque','mugs','starmap'].map(i=>card(prod_(i))).join('')}</div></section>
<section style="background:var(--cream2);max-width:none"><div style="max-width:1180px;margin:auto"><div class="sec-h"><h2>تشوف قبل ما نصنع</h2><p>طلبك ما بيتصنعش غير بعد ما توافق على معاينة التصميم</p></div>${flow()}<p class="note c">${approvalNote} <span class="draft">(صيغة مسودة، لم تُراجع قانونياً)</span></p></div></section>
<section><div class="sec-h"><h2>كل الهدايا</h2></div><div class="grid">${P.slice(4).map(card).join('')}</div></section>
<section style="background:var(--cream2);max-width:none"><div style="max-width:820px;margin:auto"><div class="sec-h"><h2>أسئلة شائعة</h2></div>${FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></section>
<section class="quote"><h2>قصتكم تستاهل تتكتب</h2><p>اختار هديتك وابعتلنا الأسماء والتاريخ، ونبعتلك المعاينة.</p><a class="btn gold" href="#/shop">ابدأ دلوقتي</a></section>`}
function shop(c){c=CATS[c]?c:'all';const l=P.filter(p=>c=='all'||p.cat==c);return `<section><div class="sec-h"><h2>الهدايا</h2><div class="tabs">${Object.entries(CATS).map(([k,v])=>`<a href="#/shop/${k}" class="${k==c?'on':''}">${v}</a>`).join('')}</div></div><div class="grid">${l.map(card).join('')}</div></section>`}
function field([k,l,t,ph,req,o]){const r=req?'<em>*</em>':'';
 if(t=='sel')return `<label for="f-${k}">${l}${r}</label><select id="f-${k}" onchange="pv()">${o.map(x=>`<option>${x}</option>`).join('')}</select>`;
 if(t=='area')return `<label for="f-${k}">${l}${r}</label><textarea id="f-${k}" rows="4" placeholder="${esc(ph)}" oninput="pv()"></textarea>`;
 return `<label for="f-${k}">${l}${r}</label><input id="f-${k}" placeholder="${esc(ph)}" oninput="pv()" autocomplete="off"><div class="err" id="e-${k}"></div>`}
function prod(id){const p=prod_(id);if(!p)return shop();const rel=P.filter(x=>x.id!=id&&x.cat==p.cat).concat(P.filter(x=>x.id!=id&&x.cat!=p.cat)).slice(0,4);
return `<section class="pp"><div class="gal"><img id="gimg" src="img/${p.img}.jpg" alt="${esc(p.n)}" onclick="zoom('${p.img}')" title="اضغط للتكبير"><div class="hint c">اضغط على الصورة للتكبير. الأسماء في الصورة مثال.</div></div><div><div class="crumbs"><a href="#/">الرئيسية</a> / <a href="#/shop">الهدايا</a> / ${p.n}</div><h1>${p.n}</h1><div class="price">${fmt(p.p)}</div><p>${p.d}</p>
<div class="form"><h4>١. اكتب بياناتك</h4>${p.f.map(field).join('')}
<h4 style="margin-top:18px">٢. مسودة التصميم (للتوضيح)</h4><div id="pvbox"></div><p class="hint">دي مسودة سريعة للتوضيح. معاينة التصميم الحقيقية على المنتج نبعتها لك على واتساب وتوافق عليها قبل التصنيع.</p></div>
<div class="row"><input id="qty" class="qty" type="number" min="1" max="20" value="1" aria-label="الكمية"><button class="btn" onclick="add('${id}')">أضف للسلة</button><span class="eta2">التجهيز بعد موافقتك: ${p.days} أيام عمل</span></div>
<div class="mini"><b>طريقة الطلب</b>${flow(true)}<p class="hint">${approvalNote}</p></div>
<details><summary>الشحن</summary><p>القاهرة والجيزة ٩٧ ج.م، الصعيد ١٤٠ ج.م، وباقي المحافظات تتحدد عند التأكيد. الدفع عند الاستلام بعد تأكيد واتساب.</p></details><details><summary>الاسترجاع</summary><p>${approvalNote} <a href="#/returns">التفاصيل</a></p></details></div></section>
<section><div class="sec-h"><h2>هدايا تانية</h2></div><div class="grid">${rel.map(card).join('')}</div></section>`}
const vals=()=>{const v={};$$('[id^=f-]').forEach(e=>v[e.id.slice(2)]=e.value);return v};
function pv(){const b=$('#pvbox');if(!b)return;const p=prod_(location.hash.split('/')[2]);if(p)b.innerHTML=pvHTML(p,vals())}
function validate(p){let ok=true;p.f.forEach(([k,l,t,ph,req])=>{const e=$('#f-'+k),m=$('#e-'+k);if(!e||!m)return;m.textContent='';e.classList.remove('bad');const x=e.value.trim();
 if(req&&!x){m.textContent='الحقل ده مطلوب';ok=false;e.classList.add('bad')}
 else if(x&&k!='note'&&/[A-Za-z]{3,}/.test(x)&&!['city'].includes(k)){m.textContent='اكتب بالعربي لو سمحت (نص التصميم بالعربي)';ok=false;e.classList.add('bad')}});
 if(!ok){const f=document.querySelector('.bad');if(f)f.focus()}return ok}
function add(id){const p=prod_(id);if(!validate(p))return;const v=vals();const o=p.f.map(([k,l])=>[l.replace(/ \(.*\)/,''),(v[k]||'').trim()]).filter(x=>x[1]);const q=Math.min(20,Math.max(1,parseInt($('#qty').value)||1));
 const key=id+JSON.stringify(o);const ex=cart.find(c=>c.key==key);if(ex)ex.q=Math.min(20,ex.q+q);else cart.push({key,id,o,q});save();draw();toast('اتضافت للسلة');open_()}
function chg(i,d){cart[i].q=Math.min(20,Math.max(1,cart[i].q+d));save();draw()}
const rm=i=>{cart.splice(i,1);save();draw()};
function draw(){const el=$('#items');
 if(!cart.length){el.innerHTML='<div class="empty"><p>السلة فاضية</p><a class="btn ghost" href="#/shop" onclick="close_()">شوف الهدايا</a></div>';$('#df').style.display='none';return}
 $('#df').style.display='block';
 el.innerHTML=cart.map((c,i)=>{const p=prod_(c.id);return `<div class="it"><img src="img/${p.img}-s.jpg" alt=""><div><b>${p.n}</b><small>${c.o.map(x=>esc(x[0])+': '+esc(x[1])).join('<br>')}</small><div class="qrow"><button aria-label="نقص" onclick="chg(${i},-1)">−</button><span>${c.q}</span><button aria-label="زود" onclick="chg(${i},1)">+</button><button class="x" onclick="rm(${i})">حذف</button></div></div><div class="ip">${fmt(p.p*c.q)}</div></div>`}).join('');
 const s=sub(),sh=SHIP[ship][1];
 $('#sub').textContent=fmt(s);$('#shp').textContent=ship=='ot'?'تتحدد عند التأكيد':fmt(sh);$('#tot').textContent=fmt(s+sh)+(ship=='ot'?' + الشحن':'');$('#shsel').value=ship}
const setShip=v=>{ship=v;save();draw()};
const open_=()=>{$('#drawer').classList.add('open');$('#veil').classList.add('on');$('#drawer').setAttribute('aria-hidden','false')},close_=()=>{$('#drawer').classList.remove('open');$('#veil').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true')};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1800)}
function zoom(img){$('#lb').innerHTML=`<img src="img/${img}.jpg" alt="">`;$('#lb').classList.add('on')}
function checkout(){if(!cart.length)return;close_();$('#co').classList.add('on');$('#co-s').innerHTML=cart.map(c=>`<li>${prod_(c.id).n} ×${c.q}</li>`).join('');$('#co-t').textContent=$('#tot').textContent;$('#co-form').style.display='block';$('#co-out').style.display='none'}
function mkmsg(){const g=i=>$('#'+i).value.trim();let ok=true;['cn','cp','ca'].forEach(i=>{const e=$('#'+i);const bad=!g(i)||(i=='cp'&&!/^(\+?20|0)?1[0125]\d{8}$/.test(g(i).replace(/[\s-]/g,'')));$('#e-'+i).textContent=bad?(i=='cp'?'اكتب رقم موبايل مصري صحيح':'الحقل ده مطلوب'):'';if(bad)ok=false});
 if(!$('#agree').checked){$('#e-agree').textContent='لازم توافق على الشرط ده';ok=false}else $('#e-agree').textContent='';
 if(!ok)return;const s=sub(),sh=SHIP[ship][1];
 const m='السلام عليكم، حابب أطلب:\n'+cart.map(c=>'• '+prod_(c.id).n+' ×'+c.q+'\n  '+c.o.map(x=>x[0]+': '+x[1]).join(' | ')).join('\n')+'\n\nالإجمالي: '+s+' ج.م'+(ship=='ot'?' + الشحن (يتحدد)':' + شحن '+sh+' ج.م = '+(s+sh)+' ج.م')+'\nالاسم: '+g('cn')+'\nالموبايل: '+g('cp')+'\nالمحافظة: '+SHIP[ship][0]+'\nالعنوان: '+g('ca')+'\nالدفع: عند الاستلام\n\nمفهوم إن التصنيع بيبدأ بعد موافقتي على معاينة التصميم.';
 $('#msg').textContent=m;$('#co-form').style.display='none';$('#co-out').style.display='block'}
function copyMsg(){const t=$('#msg').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('اتنسخت الرسالة'),()=>{const r=document.createRange();r.selectNode($('#msg'));getSelection().removeAllRanges();getSelection().addRange(r);toast('حدد الرسالة وانسخها')})}
const closeCo=()=>$('#co').classList.remove('on');
const DRAFT='<p class="note">صفحة مسودة: صيغة السياسة لم تُراجع قانونياً ولم يتم التحقق من نصوص قانون حماية المستهلك المصري. المدد والأسعار نهائية بعد تأكيد المصنع.</p>';
const PAGES={
how:['إزاي بنشتغل',`<p>كل قطعة بتتصنع باسمكم، فعشان كده المعاينة هي أهم خطوة.</p>${flow()}<h3>ليه المعاينة؟</h3><p>بتشوف التصميم بالأسماء والتاريخ بالظبط، وبتراجع الإملاء، وبعدين توافق. كده مفيش مفاجآت وقت الاستلام.</p><p class="note">${approvalNote}</p>${DRAFT}`],
returns:['الاستبدال والاسترجاع',`${flow(true)}<h3>قبل الموافقة على المعاينة</h3><p>تقدر تعدل النص أو تلغي الطلب بدون أي رسوم، لأن التصنيع لسه ما بدأش. عدد التعديلات المجانية [يتحدد عند الإطلاق].</p><h3>بعد الموافقة</h3><p>موافقتك على المعاينة تعني اعتماد النص والتصميم. المنتج مخصص باسمكم، فلا يُسترجع ولا يُستبدل إلا في الحالات التالية.</p><h3>العيب</h3><p>لو وصلتك القطعة بها عيب تصنيع أو كسر شحن، صورها (ويفضل فيديو فتح الطرد) خلال ٤٨ ساعة من الاستلام، وهنصلحها أو نعيد صنعها مجاناً.</p><h3>اختلاف عن المعاينة</h3><p>لو القطعة اختلفت عن المعاينة الموافق عليها، نعيد التنفيذ مجاناً. لو الخطأ في نص أكدته أنت، لا نتحمل التكلفة.</p>${DRAFT}`],
shipping:['الشحن والدفع',`<h3>الشحن</h3><p>لكل محافظات مصر عن طريق شركة شحن. القاهرة والجيزة ٩٧ ج.م، الصعيد ١٤٠ ج.م، وباقي المحافظات تتحدد عند التأكيد. مدة التجهيز بعد موافقتك على المعاينة مكتوبة في كل منتج، ثم التوصيل ١ إلى ٤ أيام.</p><h3>الدفع عند الاستلام</h3><p>متاح داخل مصر. بعد طلبك نتواصل معك على واتساب، نبعت المعاينة، ولا نبدأ التصنيع غير بعد موافقتك وتأكيد العنوان.</p><h3>الدفع بالكارت</h3><p>قريباً.</p>${DRAFT}`],
privacy:['الخصوصية',`<p>نجمع الاسم ورقم الهاتف والعنوان ونص التخصيص لتنفيذ الطلب والشحن والتواصل معك فقط. نشاركها مع شركة الشحن والمصنع بالقدر اللازم. لا نبيع بياناتك. لا نخزن بيانات بطاقات الدفع.</p>${DRAFT}`],
contact:['اتصل بنا',`<p>الطلبات والاستفسارات عن طريق واتساب. <span class="note">رقم الواتساب سيُضاف عند الإطلاق.</span></p><p>الدفع والشحن والاسترجاع: راجع <a href="#/shipping">الشحن والدفع</a> و<a href="#/returns">الاسترجاع</a>.</p>`]};
const TITLES={how:'إزاي بنشتغل',returns:'الاسترجاع',shipping:'الشحن والدفع',privacy:'الخصوصية',contact:'اتصل بنا',shop:'الهدايا'};
function route(){const h=location.hash.slice(2).split('/'),m=$('#main');let html,t='قصتنا | هدايا الزفاف والأزواج بالخط العربي';
 if(!h[0])html=home();else if(h[0]=='shop'){html=shop(h[1]);t='الهدايا | قصتنا'}else if(h[0]=='p'&&prod_(h[1])){html=prod(h[1]);t=prod_(h[1]).n+' | قصتنا'}else if(PAGES[h[0]]){html=`<div class="page"><h1>${PAGES[h[0]][0]}</h1>${PAGES[h[0]][1]}</div>`;t=TITLES[h[0]]+' | قصتنا'}else html=home();
 m.innerHTML=html;document.title=t;scrollTo(0,0);close_();$('#nav').classList.remove('open');if(h[0]=='p')pv();
 $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#/'+h[0]))}
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key=='Escape'){close_();closeCo();$('#lb').classList.remove('on')}});
document.addEventListener('DOMContentLoaded',()=>{$('#shsel').innerHTML=Object.entries(SHIP).map(([k,v])=>`<option value="${k}">${v[0]}${v[1]?' - '+fmt(v[1]):''}</option>`).join('');save();draw();route()});
document.addEventListener('input',e=>{const t=e.target;if(!t.id)return;const m=document.getElementById('e-'+(t.id.startsWith('f-')?t.id.slice(2):t.id));if(m&&t.value.trim())m.textContent='';t.classList.remove('bad')});
document.addEventListener('change',e=>{if(e.target.id=='agree'&&e.target.checked)$('#e-agree').textContent=''});
