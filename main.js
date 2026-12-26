// Aswar Al Hadiqa – website v4 (editorial + motion)
{
const WA = 'https://wa.me/962792222143?text=';
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;



const T = {
 ar: {
  cur: 'د.أ', incl: 'شامل التوصيل', order: 'ضيف للطلب', items: n => `${n} أصناف`, ask: 'ضيف للطلب', inBag: 'بطلبك ✓', daily: 'السعر حسب اليوم',
  added: n => `انضاف ${n} لطلبك`, sent: 'فتحنا الواتساب برسالة طلبك. اكبس إرسال هناك.', cleared: 'فضّينا الطلب', count: n => `بطلبك ${n} ${n === 1 || n > 10 ? 'قطعة' : 'قطع'}`, shown: n => `ظاهر ${n} بوكسات`,
  dnote: 'سعر البوكسات شامل التوصيل داخل عمّان. سعر المنتجات المنفصلة بنأكده معك على الواتساب.', plus: '+ منتجات سعرها حسب اليوم', inc: 'زيد', dec: 'نقّص', bagL: 'طلبك',
  wa: { hi: 'مرحبا أسوار الحديقة، بدي أطلب:', tot: 'المجموع', delivery: '(سعر البوكسات شامل التوصيل)', daily: 'السعر حسب اليوم', name: 'الاسم', area: 'المنطقة', note: 'ملاحظات' },
  catName: { veg: 'خضار', fruit: 'فواكه', greens: 'ورقيات' },
    boxes: [
   ['أسوار الصغير', 'veg', 5.49, ['lettuce', 'baby-cucumber'], ['صحن بندورة عناقيد كبيرة', 'صحن خيار (1 كيلو)', 'بصل (1 كيلو)', 'بطاطا (1 كيلو)', 'صحن خس (حبة)', 'علبة بقدونس']],
   ['ورقيات أسوار', 'greens', 5.99, ['lettuce'], ['علبة بقدونس', 'علبة كزبرة', 'علبة جرجير', 'علبة نعنع', 'علبة بقلة']],
   ['سوبر أسوار', 'veg', 9.99, ['baby-cucumber', 'pepper', 'lettuce'], ['صحن بندورة شيري', 'صحن خيار بيبي', 'صحن خس (حبتين)', 'كيس بصل', 'ضمة بصل أخضر', 'صحن فجل', 'كيس فليفلة حلوة ملوّنة (حبتين)', 'علبة بقلة']],
   ['ضيافة أسوار', 'fruit', 11.99, ['apple-red', 'apple-yellow', 'banana', 'mango'], ['صحن تفاح أحمر', 'صحن تفاح أصفر', 'صحن موز صومالي', 'مانجا (حبتين)', 'كيس برتقال أبو صرة']],
   ['أسوار الشامل', 'veg', 14.99, ['eggplant', 'cabbage', 'lemon', 'lettuce'], ['صحن بندورة (6 حبات)', 'صحن خيار', 'كيس بطاطا (1.5 كيلو)', 'كيس بصل بلدي (1 كيلو)', 'حبة زهرة', 'صحن باذنجان (حبتين)', 'ملفوف أخضر (2 كيلو)', 'ملفوف أحمر (800 غرام)', 'كيس بروكلي (500 غرام)', 'كيس ثوم (500 غرام)', 'صحن ليمون (6 حبات)', 'حبة خس بلدي']],
   ['ضيافة العيلة', 'fruit', 19.99, ['apple-red', 'kiwi', 'banana', 'mango'], ['صحن تفاح أحمر', 'صحن إجاص', 'صحن كيوي', 'كيس برتقال أبو صرة (1.5 كيلو)', 'كيس برتقال عصير (1.5 كيلو)', 'صحن موز صومالي (2 كيلو)', 'مانجا (حبتين)']]
  ],
  prods: ['خيار بيبي', 'باذنجان', 'فليفلة ملوّنة', 'خس', 'ملفوف', 'ليمون', 'تفاح أحمر', 'تفاح أخضر', 'تفاح أصفر', 'موز', 'كيوي', 'مانجا'],
  story: [['st-check', 'الصبح', 'الاستلام', 'الخضرة والفواكه بتوصلنا كل يوم الصبح، وبتدخل التبريد فورًا.'], ['st-pack', 'المحطة 2', 'الفحص حبة حبة', 'بنشيك على اللون والقساوة والنظافة. اللي مش مزبوط بيطلع برا، وما بيوصل لبيتك.'], ['apple-red', 'المحطة 3', 'التغليف', 'بعلب نظيفة ونايلون، وعليها ستيكرنا مع QR ورقمنا. امسح الكود عن أي علبة وبتوصل لهون.'], ['st-box', 'نفس اليوم', 'التوصيل', 'لباب بيتك بعمّان بنفس يوم الطلب، وبتدفع كاش أو CliQ أو فيزا.']],
  fresh: [['بندورة', 'room', 'حرارة الغرفة', 'لحد ما تستوي. بعدها الثلاجة بتبطّئ استواءها.'], ['موز', 'room', 'حرارة الغرفة', 'بعيد عن باقي الفواكه، لأنه بيسرّع استواءها.'], ['مانجا وكيوي', 'room', 'حرارة الغرفة', 'لحد ما تطرى، وبعدها الثلاجة.'], ['بصل وبطاطا', 'room', 'مكان بارد ومعتم', 'كل واحد لحاله، مش مع بعض.'], ['خيار', 'fr', 'الثلاجة', 'بدرج الخضرة، وبعيد عن الموز والتفاح.'], ['خس وورقيات', 'fr', 'الثلاجة', 'بعلبتها أو بكيس مع محرمة ورق بتمتص الرطوبة.'], ['تفاح وليمون', 'fr', 'الثلاجة', 'بيضلوا طازة أطول بكثير من برا.']],
  room: 'برا الثلاجة',
  rec: [['super', 'baby-cucumber', 'فتوش', '20 دقيقة', '4 أشخاص', 'خس، بندورة شيري، خيار بيبي، فجل، بصل أخضر، فليفلة ملوّنة، بقلة', 'خبز عربي محمّص، دبس رمان، زيت زيتون، ليمون، سماق، ملح', ['قطّع الخضرة قطع متوسطة وحطها بوعاء كبير.', 'اخلط دبس الرمان مع زيت الزيتون والليمون والسماق والملح.', 'صب الصلصة قبل التقديم بشوي، وزيد الخبز المحمّص آخر إشي عشان يضل مقرمش.']],
   ['hosp', 'mango', 'سلطة فواكه', '15 دقيقة', '4 أشخاص', 'تفاح أحمر وأصفر، موز، مانجا، برتقال أبو صرة', 'عصير برتقال أو ليمون، وعسل إذا بدك', ['قشّر البرتقال والمانجا وقطّع كل الفواكه مكعبات صغيرة.', 'رش عليها عصير برتقال أو ليمون عشان التفاح والموز ما يسودّوا.', 'خليها بالثلاجة ربع ساعة وقدّمها باردة.']],
   ['complete', 'eggplant', 'صينية خضار بالفرن', '50 دقيقة', '4 – 6 أشخاص', 'بطاطا، بصل، زهرة، باذنجان، بروكلي، ثوم، ليمون', 'زيت زيتون، ملح، كمون، فلفل أسود', ['سخّن الفرن على 200 درجة، وقطّع الخضرة قطع قريبة من بعض بالحجم.', 'اخلطها بالزيت والثوم والبهارات، ورتّبها بطبقة وحدة بالصينية.', 'خليها 35 – 40 دقيقة لحد ما تحمّر، واعصر عليها ليمون وهي سخنة.']]],
  recFrom: 'من البوكس:', recHome: 'من البيت:', recSteps: 'طريقة التحضير', recAdd: n => `ضيف ${n} لطلبك`, recTime: 'الوقت', recServes: 'بتكفي',
  how: [['ضيف لطلبك', 'اختار البوكس اللي بناسب بيتك، وزيد عليه منتجات إذا بدك.'], ['ابعته على الواتساب', 'اكبس «ابعت الطلب» وبتفتحلك رسالة جاهزة فيها كل طلبك. بنأكدلك العنوان والوقت.'], ['استلم وادفع', 'طلبك بوصلك نفس اليوم، وبتدفع كاش أو CliQ أو فيزا.']],
  faq: [['وين بتوصلوا؟', 'بنوصّل داخل عمّان، وبنفس يوم الطلب.'], ['كيف بقدر أدفع؟', 'كاش، أو CliQ، أو فيزا. اختار اللي بريحك وقت ما تطلب.'], ['هل السعر شامل التوصيل؟', 'آه، سعر البوكس شامل التوصيل داخل عمّان.'], ['بقدر أغيّر محتوى البوكس أو أزيد عليه؟', 'أكيد. احكيلنا على الواتساب شو بدك تغيّر أو تزيد، وبنحكيلك شو متوفر اليوم وكم السعر.'], ['ليش محتوى البوكس ممكن يتغير؟', 'لأنه بنحط اللي طازة بالموسم. إذا صنف مش بالمستوى اللي بدنا إياه، بنبدّله وبنحكيلك قبل التوصيل.']]
 },
 en: {
  cur: 'JD', incl: 'Delivery included', order: 'Add to order', items: n => `${n} items`, ask: 'Add to order', inBag: 'In your order ✓', daily: 'Today\'s price',
  added: n => `${n} added to your order`, sent: 'WhatsApp opened with your order. Tap send there.', cleared: 'Order cleared', count: n => `${n} in your order`, shown: n => `Showing ${n} boxes`,
  dnote: 'Box prices include delivery inside Amman. We confirm prices for single products on WhatsApp.', plus: '+ products at today\'s price', inc: 'Add one', dec: 'Remove one', bagL: 'Your order',
  wa: { hi: 'Hello Aswar Al Hadiqa, I would like to order:', tot: 'Total', delivery: '(box prices include delivery)', daily: 'today\'s price', name: 'Name', area: 'Area', note: 'Notes' },
  catName: { veg: 'Vegetables', fruit: 'Fruit', greens: 'Greens' },
    boxes: [
   ['Aswar Small', 'veg', 5.49, ['lettuce', 'baby-cucumber'], ['Tray of large vine tomatoes', 'Tray of cucumbers (1 kg)', 'Onions (1 kg)', 'Potatoes (1 kg)', 'Tray of lettuce (1 head)', 'Box of parsley']],
   ['Aswar Greens', 'greens', 5.99, ['lettuce'], ['Box of parsley', 'Box of coriander', 'Box of rocket', 'Box of mint', 'Box of purslane']],
   ['Super Aswar', 'veg', 9.99, ['baby-cucumber', 'pepper', 'lettuce'], ['Tray of cherry tomatoes', 'Tray of baby cucumbers', 'Tray of lettuce (2 heads)', 'Bag of onions', 'Bunch of green onions', 'Tray of radish', 'Bag of sweet coloured peppers (2)', 'Box of purslane']],
   ['Aswar Hospitality', 'fruit', 11.99, ['apple-red', 'apple-yellow', 'banana', 'mango'], ['Tray of red apples', 'Tray of yellow apples', 'Tray of Somali bananas', 'Mango (2)', 'Bag of navel oranges']],
   ['Aswar Complete', 'veg', 14.99, ['eggplant', 'cabbage', 'lemon', 'lettuce'], ['Tray of tomatoes (6)', 'Tray of cucumbers', 'Bag of potatoes (1.5 kg)', 'Bag of local onions (1 kg)', 'Cauliflower (1)', 'Tray of eggplant (2)', 'Green cabbage (2 kg)', 'Red cabbage (800 g)', 'Bag of broccoli (500 g)', 'Bag of garlic (500 g)', 'Tray of lemons (6)', 'Local lettuce (1)']],
   ['Family Hospitality', 'fruit', 19.99, ['apple-red', 'kiwi', 'banana', 'mango'], ['Tray of red apples', 'Tray of pears', 'Tray of kiwi', 'Bag of navel oranges (1.5 kg)', 'Bag of juice oranges (1.5 kg)', 'Tray of Somali bananas (2 kg)', 'Mango (2)']]
  ],
  prods: ['Baby cucumbers', 'Eggplant', 'Sweet peppers', 'Lettuce', 'Cabbage', 'Lemons', 'Red apples', 'Green apples', 'Yellow apples', 'Bananas', 'Kiwi', 'Mango'],
  story: [['st-check', 'Morning', 'Arrival', 'Fresh produce reaches us every morning and goes straight into cold storage.'], ['st-pack', 'Station 2', 'Checked one by one', 'Colour, firmness, cleanliness. Anything not right stays out and never reaches your home.'], ['apple-red', 'Station 3', 'Packing', 'Clean trays and film, with our sticker, QR code and number. Scan the code on any tray and you land here.'], ['st-box', 'Same day', 'Delivery', 'To your door in Amman on the day you order. Pay by cash, CliQ or Visa.']],
  fresh: [['Tomatoes', 'room', 'Room temperature', 'Until ripe. After that the fridge slows ripening.'], ['Bananas', 'room', 'Room temperature', 'Away from other fruit, because they speed up ripening.'], ['Mango & kiwi', 'room', 'Room temperature', 'Until soft, then the fridge.'], ['Onions & potatoes', 'room', 'Cool, dark place', 'Store them apart, not together.'], ['Cucumbers', 'fr', 'Fridge', 'In the crisper drawer, away from bananas and apples.'], ['Lettuce & greens', 'fr', 'Fridge', 'In their box, or a bag with a paper towel to absorb moisture.'], ['Apples & lemons', 'fr', 'Fridge', 'They stay fresh much longer than outside.']],
  room: 'Outside the fridge',
  rec: [['super', 'baby-cucumber', 'Fattoush', '20 min', '4 people', 'Lettuce, cherry tomatoes, baby cucumbers, radish, green onion, sweet peppers, purslane', 'Toasted flatbread, pomegranate molasses, olive oil, lemon, sumac, salt', ['Chop the vegetables into medium pieces in a large bowl.', 'Whisk pomegranate molasses, olive oil, lemon, sumac and salt.', 'Dress just before serving and add the toasted bread last so it stays crisp.']],
   ['hosp', 'mango', 'Fruit salad', '15 min', '4 people', 'Red and yellow apples, bananas, mango, navel oranges', 'Orange or lemon juice, honey if you like', ['Peel the oranges and mango and cut all the fruit into small cubes.', 'Sprinkle with orange or lemon juice so the apples and bananas stay bright.', 'Chill for fifteen minutes and serve cold.']],
   ['complete', 'eggplant', 'Oven-roasted vegetables', '50 min', '4 – 6 people', 'Potatoes, onions, cauliflower, eggplant, broccoli, garlic, lemon', 'Olive oil, salt, cumin, black pepper', ['Heat the oven to 200°C and cut the vegetables to similar sizes.', 'Toss with oil, garlic and spices and spread in one layer on a tray.', 'Roast 35–40 minutes until golden, and squeeze lemon over while hot.']]],
  recFrom: 'From the box:', recHome: 'From your kitchen:', recSteps: 'Method', recAdd: n => `Add ${n} to your order`, recTime: 'Time', recServes: 'Serves',
  how: [['Add to your order', 'Pick the box that suits your home, and add products if you like.'], ['Send it on WhatsApp', 'Tap "Send order" and a ready message with your whole order opens. We confirm address and time.'], ['Receive and pay', 'Your order arrives the same day. Pay by cash, CliQ or Visa.']],
  faq: [['Where do you deliver?', 'Inside Amman, on the same day you order.'], ['How can I pay?', 'Cash, CliQ or Visa. Choose what suits you when you order.'], ['Does the price include delivery?', 'Yes, the box price includes delivery inside Amman.'], ['Can I change or add to a box?', 'Of course. Tell us on WhatsApp what you want to change or add, and we will tell you what is available today and the price.'], ['Why can box contents change?', 'We pack what is fresh in season. If an item is not up to our standard, we replace it and tell you before delivery.']]
 },
 txt: {skip:'Skip to boxes',tb1:'Same-day delivery inside Amman',tb2:'Pay by cash, CliQ or Visa',n0:'Our story',n1:'Boxes',n2:'Products',n3:'Keep it fresh',n5:'FAQ',wa:'Order on WhatsApp',kick:'Aswar Al Hadiqa · Amman',h1a:'Picked',h1b:'one by one.',hp:'Vegetables and fruit checked by hand, packed in clean trays with our sticker, and delivered to your door in Amman the same day.',c1:'Choose your box',c3:'How we work',f1:'JD, smallest box',f2b:'Same day',f2:'Delivery inside Amman',f3:'or cash on delivery',s_k:'From the farm to your door',s_h:'Every order passes four stations, and at each one a hand checks it.',b_k:'Boxes',b_h:'Six boxes, each planned for a home.',b_s:'Choose a box to see exactly what is inside. Prices include delivery inside Amman.',b_n:'Contents may change slightly with the season; we confirm them with you on WhatsApp before delivery.',n4:'Recipes',r_k:'From box to plate',r_h:'What can you cook with it?',r_s:'Each recipe takes its fresh ingredients from one box. The rest is probably already in your kitchen.',fb:'Or tell us what you thought of your order, the good and the bad, on the same number →',p_k:'By the piece',p_h:'Want something on its own?',p_s:'Every product is packed in its own tray with our sticker. Add it to your order and we will tell you today\'s price on WhatsApp.',fr_k:'After it arrives',fr_h:'How to keep it fresh for longer.',fr_s:'General home storage tips. Not everything belongs in the fridge.',h_h:'Easier than a trip to the market.',pay:'Payment methods:',p1:'Cash',p3:'Visa',f_h:'Frequently asked questions',e_h:'Ready to order?',ft:'Vegetables and fruit picked one by one and brought to your door in Amman.',ft1:'Shop',ft2:'Delivery & payment',ft3:'Inside Amman, same day',ft4:'Cash, CliQ or Visa',ft5:'Contact us',ftw:'WhatsApp:',word:'Aswar Al Hadiqa',review:'Review and send',d_h:'Your order',empty:'Your order is empty. Add a box or a product from the page.',lname:'Name (optional)',larea:'Area in Amman (optional)',lnote:'Notes (optional)',tot:'Total',send:'Send order on WhatsApp',clear:'Clear order'}
};
const BID = ['small', 'greens', 'super', 'hosp', 'complete', 'family'];
const PIMG = ['baby-cucumber', 'eggplant', 'pepper', 'lettuce', 'cabbage', 'lemon', 'apple-red', 'apple-green', 'apple-yellow', 'banana', 'kiwi', 'mango'];

const AR = {};
document.querySelectorAll('[data-k]').forEach(e => { AR[e.dataset.k] = e.innerHTML; });
let L = 'ar', sel = 0;


const img = (n, alt, eager) => `<img src="${n}-s.webp" srcset="${n}-s.webp 480w, ${n}.webp 720w" sizes="(max-width:600px) 92vw, 400px" alt="${alt}" width="480" height="600" ${eager ? '' : 'loading="lazy"'} decoding="async">`;
function ctl(id) {
  const d = T[L], q = bag[id] || 0;
  return q ? `<div class="step" data-id="${id}"><button type="button" data-act="dec" aria-label="${d.dec}">−</button><output aria-live="polite">${q}</output><button type="button" data-act="inc" aria-label="${d.inc}">+</button></div>`
           : `<button class="btn b-g add" type="button" data-id="${id}" data-act="inc">${d.order}</button>`;
}
function drawBoxes() {
  const d = T[L];
  $('#blist').innerHTML = d.boxes.map((b, i) => `<button type="button" role="tab" id="tab-${BID[i]}" aria-selected="${i === sel}" aria-controls="bpanel" tabindex="${i === sel ? 0 : -1}" data-i="${i}"><span><b>${b[0]}${bag[BID[i]] ? `<span class="cnt">${bag[BID[i]]}</span>` : ''}</b><small>${d.catName[b[1]]} · ${d.items(b[4].length)}</small></span><span class="pr">${b[2].toFixed(2)}</span></button>`).join('');
  drawPanel(false);
}
function drawPanel(anim) {
  const d = T[L], b = d.boxes[sel], id = BID[sel];
  const p = $('#bpanel'); p.setAttribute('aria-labelledby', 'tab-' + id);
  p.innerHTML = `<div class="mos n${b[3].length}${anim ? ' swap' : ''}">${b[3].map(n => img(n, '', true)).join('')}</div>
    <div class="binfo${anim ? ' swap' : ''}"><span class="tag">${d.catName[b[1]]}</span><h3>${b[0]}</h3><p class="ic2">${d.items(b[4].length)}</p>
      <ul>${b[4].map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="bfoot"><div class="price">${b[2].toFixed(2)}<small>${d.cur}</small><em>${d.incl}</em></div><div class="ctl" id="c-${id}">${ctl(id)}</div></div></div>`;
}
function pick(i, focus) {
  sel = i; drawBoxes(); drawPanel(true);
  if (focus) document.getElementById('tab-' + BID[i]).focus();
}
$('#blist').addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) pick(+b.dataset.i); });
$('#blist').addEventListener('keydown', e => {
  const n = BID.length, rtl = document.dir === 'rtl';
  const k = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
  if (k) { e.preventDefault(); pick((sel + k + n) % n, true); }
  if (e.key === 'Home') { e.preventDefault(); pick(0, true); } if (e.key === 'End') { e.preventDefault(); pick(n - 1, true); }
});
function drawProds() {
  const d = T[L];
  $('#rail').innerHTML = d.prods.map((n, i) => `<div class="pc"><div class="ph">${img(PIMG[i], n)}</div><div class="pi"><strong>${n}</strong><button class="padd${bag[PIMG[i]] ? ' in' : ''}" type="button" data-pid="${PIMG[i]}">${bag[PIMG[i]] ? d.inBag : '+ ' + d.ask}</button></div></div>`).join('');
}
function railBy(dir) { const r = $('#rail'), step = r.querySelector('.pc').offsetWidth + 18; r.scrollBy({ left: dir * step * (document.dir === 'rtl' ? -1 : 1), behavior: reduce ? 'auto' : 'smooth' }); }
$('#rnext').addEventListener('click', () => railBy(1));
$('#rprev').addEventListener('click', () => railBy(-1));
$('#rail').addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); const f = (e.key === 'ArrowLeft') === (document.dir === 'rtl') ? 1 : -1; railBy(f); } });

function drawStory() {
  const d = T[L];
  $('#sstack').innerHTML = d.story.map((c, i) => `<img src="${c[0]}.webp" alt="" width="720" height="900" ${i ? 'loading="lazy"' : ''} class="${i === 0 ? 'on' : ''}" data-c="${i}">`).join('') + `<span class="cap" id="scap">${d.story[0][2]}</span>`;
  $('#chapters').innerHTML = d.story.map((c, i) => `<li data-c="${i}" class="${i === 0 ? 'on' : ''}"><img class="mimg" src="${c[0]}.webp" alt="" loading="lazy" width="720" height="450"><span class="n">0${i + 1} · ${c[1]}</span><h3>${c[2]}</h3><p>${c[3]}</p></li>`).join('');
  document.querySelectorAll('#chapters li').forEach(li => sio && sio.observe(li));
}
const sio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const c = e.target.dataset.c;
  document.querySelectorAll('#chapters li').forEach(li => li.classList.toggle('on', li.dataset.c === c));
  document.querySelectorAll('#sstack img').forEach(im => im.classList.toggle('on', +im.dataset.c <= +c));
  const cap = $('#scap'); if (cap) cap.textContent = T[L].story[c][2];
}), { rootMargin: '-45% 0px -45% 0px' }) : null;

function drawRecipes() {
  const d = T[L];
  $('#rgrid').innerHTML = d.rec.map(r => { const bi = BID.indexOf(r[0]), bn = d.boxes[bi][0];
    return `<article class="rc"><div class="rimg"><img src="${r[1]}-s.webp" srcset="${r[1]}-s.webp 480w, ${r[1]}.webp 720w" sizes="(max-width:860px) 92vw, 420px" alt="" width="480" height="600" loading="lazy" decoding="async"></div>
      <div class="rmeta"><span>${d.recTime}: ${r[3]}</span><span>${d.recServes}: ${r[4]}</span></div>
      <h3>${r[2]}</h3><p class="from">${d.recFrom} <b>${bn}</b> · ${r[5]}</p><p class="home">${d.recHome} ${r[6]}</p>
      <details><summary>${d.recSteps}</summary><ol>${r[7].map(x => `<li>${x}</li>`).join('')}</ol></details>
      <button class="btn b-g" type="button" data-addbox="${r[0]}">${d.recAdd(bn)}</button></article>`; }).join('');
}
document.addEventListener('click', e => { const b = e.target.closest('[data-addbox]'); if (b) { const id = b.dataset.addbox; setQty(id, (bag[id] || 0) + 1); } });

function drawFresh() {
  const d = T[L];
  $('#flist').innerHTML = d.fresh.map(f => `<li><b>${f[0]}</b><span class="w${f[1] === 'room' ? ' room' : ''}">${f[2]}</span><span>${f[3]}</span></li>`).join('');
}

/* ---------- basket ---------- */
let bag = {};
try { bag = JSON.parse(localStorage.getItem('aswar-bag') || '{}') || {}; } catch (e) { bag = {}; }
const save = () => { try { localStorage.setItem('aswar-bag', JSON.stringify(bag)); } catch (e) {} };
function info(id) {
  const d = T[L], bi = BID.indexOf(id);
  if (bi > -1) { const b = d.boxes[bi]; return { name: b[0], price: b[2], img: b[3][0] }; }
  const pi = PIMG.indexOf(id); return { name: d.prods[pi], price: null, img: id };
}
function setQty(id, q, silent) {
  q = Math.max(0, Math.min(20, q));
  const before = bag[id] || 0;
  if (q) bag[id] = q; else delete bag[id];
  save();
  const c = document.getElementById('c-' + id); if (c) c.innerHTML = ctl(id);
  if (BID.includes(id)) { const t = document.getElementById('tab-' + id); if (t) { const bb = t.querySelector('b'); const nm = T[L].boxes[BID.indexOf(id)][0]; bb.innerHTML = nm + (q ? `<span class="cnt">${q}</span>` : ''); } }
  drawProdsBtn(id); drawBag();
  if (!silent && q > before) { toast(T[L].added(info(id).name)); const bd = $('#badge'); bd.classList.remove('pop'); void bd.offsetWidth; bd.classList.add('pop'); }
}
function drawProdsBtn(id) {
  const b = document.querySelector(`.padd[data-pid="${id}"]`); if (!b) return;
  const on = !!bag[id]; b.classList.toggle('in', on); b.textContent = on ? T[L].inBag : '+ ' + T[L].ask;
}
function totals() {
  let n = 0, sum = 0, daily = false;
  for (const id in bag) { const it = info(id); n += bag[id]; if (it.price == null) daily = true; else sum += it.price * bag[id]; }
  return { n, sum, daily };
}
function drawBag() {
  const d = T[L], t = totals(), ids = Object.keys(bag);
  const bd = $('#badge'); bd.hidden = !t.n; bd.textContent = t.n;
  $('#obar').hidden = !t.n; document.body.classList.toggle('has-bag', !!t.n);
  $('#ocount').textContent = d.count(t.n);
  $('#ototal').textContent = `${t.sum.toFixed(2)} ${d.cur}${t.daily ? ' ' + d.plus : ''}`;
  $('#olist').innerHTML = ids.map(id => { const it = info(id);
    return `<li><img src="${it.img}-s.webp" alt="" width="56" height="56"><div><strong>${it.name}</strong><small>${it.price == null ? d.daily : (it.price * bag[id]).toFixed(2) + ' ' + d.cur}</small></div><div class="step" data-id="${id}"><button type="button" data-act="dec" aria-label="${d.dec}: ${it.name}">−</button><output>${bag[id]}</output><button type="button" data-act="inc" aria-label="${d.inc}: ${it.name}">+</button></div></li>`; }).join('');
  $('#oempty').hidden = !!ids.length; $('#oform').hidden = !ids.length; $('#dfoot').hidden = !ids.length;
  $('#dtotal').textContent = `${t.sum.toFixed(2)} ${d.cur}`;
  $('#dnote').textContent = d.dnote + (t.daily ? ' ' + d.plus : '');
}
function message() {
  const d = T[L], w = d.wa, t = totals();
  const lines = [w.hi];
  for (const id in bag) { const it = info(id); lines.push(`• ${it.name} × ${bag[id]}${it.price == null ? ` (${w.daily})` : ` = ${(it.price * bag[id]).toFixed(2)} ${d.cur}`}`); }
  lines.push('', `${w.tot}: ${t.sum.toFixed(2)} ${d.cur} ${w.delivery}${t.daily ? ' ' + d.plus : ''}`);
  const f = [['oname', w.name], ['oarea', w.area], ['onote', w.note]];
  f.forEach(([id, lab]) => { const v = $('#' + id).value.trim(); if (v) lines.push(`${lab}: ${v}`); });
  return lines.join('\n');
}
let tt;
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); }

/* drawer open / close with focus handling */
let lastFocus = null;
function openD() {
  lastFocus = document.activeElement;
  $('#drawer').hidden = false; $('#scrim').hidden = false; document.body.style.overflow = 'hidden';
  $('#dclose').focus();
}
function closeD() {
  $('#drawer').hidden = true; $('#scrim').hidden = true; document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
$('#bagBtn').addEventListener('click', openD);
$('#oopen').addEventListener('click', openD);
$('#dclose').addEventListener('click', closeD);
$('#scrim').addEventListener('click', closeD);
addEventListener('keydown', e => {
  if ($('#drawer').hidden) return;
  if (e.key === 'Escape') closeD();
  if (e.key === 'Tab') {
    const f = [...$('#drawer').querySelectorAll('button,input,textarea,a[href]')].filter(x => !x.closest('[hidden]'));
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) { const id = b.dataset.id || b.closest('[data-id]').dataset.id; const q = bag[id] || 0; setQty(id, b.dataset.act === 'inc' ? q + 1 : q - 1);
    if (b.closest('.ctl')) { const c = document.getElementById('c-' + id); const nb = c && c.querySelector(`[data-act="${b.dataset.act}"]`) || c && c.querySelector('button'); if (nb) nb.focus(); }
    if (b.closest('.olist')) { const row = document.querySelector(`.olist [data-id="${id}"] [data-act="${b.dataset.act}"]`); (row || $('#dclose')).focus(); }
    return; }
  const p = e.target.closest('.padd');
  if (p) { const id = p.dataset.pid; setQty(id, bag[id] ? 0 : 1); }
});
$('#osend').addEventListener('click', () => {
  window.open(WA + encodeURIComponent(message()), '_blank', 'noopener');
  if (typeof gtag === 'function') gtag('event', 'whatsapp_order', { value: totals().sum, currency: 'JOD', items: totals().n });
  toast(T[L].sent);
});
$('#oclear').addEventListener('click', () => { bag = {}; save(); drawBoxes(); drawProds(); drawBag(); toast(T[L].cleared); $('#dclose').focus(); });

function render() {
  const d = T[L];
  document.querySelectorAll('[data-k]').forEach(e => { const k = e.dataset.k; e.innerHTML = L === 'en' && T.txt[k] ? T.txt[k] : AR[k]; });
  $('#hg').innerHTML = d.how.map((h, i) => `<li><b aria-hidden="true">0${i + 1}</b><strong>${h[0]}</strong><span>${h[1]}</span></li>`).join('');
  $('#fq').innerHTML = d.faq.map((f, i) => `<div class="fq${i === 0 ? ' open' : ''}"><button type="button" aria-expanded="${i === 0}" aria-controls="fa${i}">${f[0]}<i aria-hidden="true">+</i></button><div id="fa${i}"><p>${f[1]}</p></div></div>`).join('');
  document.title = L === 'ar' ? 'أسوار الحديقة | بوكسات خضرة وفواكه بتوصل بنفس اليوم بعمّان' : 'Aswar Al Hadiqa | Fresh produce boxes, same-day delivery in Amman';
  $('#bagBtn').setAttribute('aria-label', d.bagL);
  $('#rprev').setAttribute('aria-label', L === 'ar' ? 'السابق' : 'Previous'); $('#rnext').setAttribute('aria-label', L === 'ar' ? 'التالي' : 'Next');
  $('#rprev').textContent = L === 'ar' ? '→' : '←'; $('#rnext').textContent = L === 'ar' ? '←' : '→';
  drawStory(); drawBoxes(); drawRecipes(); drawProds(); drawFresh(); drawBag();
}

$('#fq').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const f = b.parentElement, o = f.classList.toggle('open'); b.setAttribute('aria-expanded', o);
});
$('#lang').addEventListener('click', () => {
  L = L === 'ar' ? 'en' : 'ar';
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  $('#lang').textContent = L === 'ar' ? 'EN' : 'عربي';
  $('#lang').setAttribute('lang', L === 'ar' ? 'en' : 'ar');
  $('#lang').setAttribute('aria-label', L === 'ar' ? 'Switch to English' : 'التبديل للعربي');
  render();
});
$('#burger').addEventListener('click', () => { const o = $('#hdr').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => $('#hdr').classList.remove('open')));

const v = $('#vid');
const pauseI = '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>', playI = '<path d="M8 5v14l11-7z"/>';
const setPP = () => { $('#ppi').innerHTML = v.paused ? playI : pauseI; $('#pp').setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video'); };
v.addEventListener('play', setPP); v.addEventListener('pause', setPP);
$('#pp').addEventListener('click', () => v.paused ? v.play() : v.pause());
const saveData = navigator.connection && navigator.connection.saveData;
if (!reduce && !saveData) addEventListener('load', () => { v.preload = 'auto'; v.play().then(() => { $('#pp').hidden = false; }).catch(() => {}); });

render();

/* ---------- motion (GSAP + ScrollTrigger), skipped for reduced motion ---------- */
addEventListener('load', () => {
  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  // hero: lines rise from their mask, then the rest
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero .ln > span', { yPercent: 110, duration: 1.1, stagger: .12 })
    .from('.hero .kick, .hero .lede, .hero .cta', { y: 24, opacity: 0, duration: .8, stagger: .08 }, '-=.7')
    .from('.facts li', { y: 20, opacity: 0, duration: .7, stagger: .08 }, '-=.5');
  // hero on scroll: the camera pushes in slightly while the text drifts up and out
  gsap.to('#hframe', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('#htxt, .facts', { yPercent: -18, opacity: .15, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  // section headings reveal once
  gsap.utils.toArray('.shead, .bhead, .phead, .rc, .fintro, .how h2, .fq2 > h2, .fend').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));
  // selector + guide rows come in as a group
  gsap.from('.sel', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.sel', start: 'top 85%', once: true } });
  gsap.from('.flist li', { y: 18, opacity: 0, duration: .6, stagger: .06, ease: 'power2.out', scrollTrigger: { trigger: '.flist', start: 'top 80%', once: true } });
  gsap.from('.hrow li', { y: 30, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.hrow', start: 'top 85%', once: true } });
  // footer wordmark slides with the scroll
  gsap.fromTo('.word', { xPercent: () => document.dir === 'rtl' ? -8 : 8 }, { xPercent: () => document.dir === 'rtl' ? 8 : -8, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
});
}
