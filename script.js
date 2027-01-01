"use strict";
const SUPABASE_URL = "https://bmbekcyplcxaesygpusf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_xevHH6sKOo8j0_iVYVGsrg_dEjsSvGW";  
const OWNER_WA = "";

const $ = id => document.getElementById(id);

window.addEventListener('load', () => setTimeout(() => $('splash').classList.add('hide'), 2200));

const hdr = $('hdr'), menu = $('menu');
addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 50), {passive:true});
$('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

const io = new IntersectionObserver((es, o) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-visible'); o.unobserve(e.target); }
}), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const sl = $('slider');
$('next').addEventListener('click', () => sl.scrollBy({left: sl.clientWidth * .6, behavior: 'smooth'}));
$('prev').addEventListener('click', () => sl.scrollBy({left: -sl.clientWidth * .6, behavior: 'smooth'}));

const revs = [...document.querySelectorAll('.rev')], dots = [...document.querySelectorAll('#dots button')];
let ri = 0;
function showRev(i){ ri = i; revs.forEach((r,k) => r.classList.toggle('on', k===i)); dots.forEach((d,k) => d.classList.toggle('on', k===i)); }
dots.forEach((d,k) => d.addEventListener('click', () => showRev(k)));
setInterval(() => showRev((ri + 1) % revs.length), 5000);

const U = 'https://images.unsplash.com/';
const services = {
  bridalhd: {title:"Bridal HD Makeup", desc:"A complete bridal look designed around your outfit, skin tone and wedding theme, built to last from the first ritual to the last photo.",
    photos:["Images/hd1.jpeg", "Images/hd2.jpeg"],
    steps:["Consultation: we discuss your outfit, theme and the look you want.","Skin prep: As per skin type.","Makeup inluding Eye lashes and Lens", "Hairstyle including hair extensions and accessories","Saree Draping: styling, dupatta and jewellery setting."],
    brands:"MAC Cosematics, Huda Beauty, NARS Cosmetics, Make Up For Ever, Too Faced, Laura Mercier, etc.",
    price:"Starting from Rs. 23,000"},
  bridalairbrush: {title:"Bridal Airbrush Makeup", desc:"A soft, elegant glam that looks beautiful in person and in ring-ceremony photos.",
    photos:["Images/airbrush.jpeg?w=600","Images/airbrush2.jpeg?w=600","Images/airbrush3.jpeg?w=600"],
    steps:["Consultation: we discuss your outfit, theme and the look you want.","Skin prep: As per skin type.","Airbrush Makeup inluding Eye lashes and Lens", "Hairstyle including hair extensions and accessories","Saree Draping: styling, dupatta and jewellery setting."],
    brands:"Temptu air gun machine, Dior Beauty, Charlotte Tilbury, Chanel Beauty, YSL, Givenchy makeup by MARIO, Urban Decay, Bobbi Brown, Kylie Cosmetics, Fenty Beauty.",
    price:"Starting from Rs. 25,000"},
  babyshower: {title:"Baby-Shower Makeup", desc:"A bold, camera-ready evening look with defined eyes and a long-lasting finish.",
    photos:["Images/babyshower1.jpeg?w=600", "Images/babyshower2.jpeg?w=600"],
    steps:["Look selection","Skin prep and a flawless, photo-friendly base."," Lashes and lenses.","Hair styling, draping and final setting."],
     price:"Starting from Rs. 9,500"},
  party: {title:"Party Makeup", desc:"Fresh, fun and glowing looks for birthdays, parties and photoshoots.",
    photos:["Images/party1.jpeg", "Images/party3.jpeg?w=600"],
    steps:["Quick chat about your outfit and party theme.","Light skin prep and a fresh base.","Eye lashes and lenses.","Hair styling and finishing spray."],
     price:"DM for packages."}
};
const svcModal = $('svcModal'), modal = $('modal');
let currentSvc = '';
function el(tag, text, attrs){ const e = document.createElement(tag); if (text) e.textContent = text; if (attrs) Object.assign(e, attrs); return e; }

document.querySelectorAll('.card[data-service]').forEach(card => card.addEventListener('click', () => {
  const s = services[card.dataset.service]; if (!s) return;
  currentSvc = s.title;
  $('svcTitle').textContent = s.title; $('svcDesc').textContent = s.desc;
  const g = $('svcGallery'); g.replaceChildren();
  s.photos.forEach((p,i) => { const im = el('img', '', {src:p, alt:s.title}); im.style.animationDelay = (i*.12)+'s'; g.appendChild(im); });
  const st = $('svcSteps'); st.replaceChildren();
  s.steps.forEach((t,i) => { const li = el('li', t); li.style.animationDelay = (.3+i*.1)+'s'; st.appendChild(li); });
    const bw = $('svcBrandsWrap');
  if (s.brands) { $('svcBrands').textContent = s.brands; bw.hidden = false; }
  else { bw.hidden = true; }
  const m = $('svcMeta'); m.replaceChildren();
  [['Price', s.price]].filter(([k,v]) => v).forEach(([k,v]) => { const sp = el('span'); sp.appendChild(el('b', k+': ')); sp.appendChild(document.createTextNode(v)); m.appendChild(sp); });
  svcModal.classList.add('open');
}));
$('svcClose').addEventListener('click', () => svcModal.classList.remove('open'));
svcModal.addEventListener('click', e => { if (e.target === svcModal) svcModal.classList.remove('open'); });
$('svcBook').addEventListener('click', () => {
  svcModal.classList.remove('open'); modal.classList.add('open');
  const sel = $('f_reason'); [...sel.options].forEach(o => { if (o.text === currentSvc) sel.value = o.text; });
});

const openM = () => modal.classList.add('open'), closeM = () => modal.classList.remove('open');
$('bookTop').addEventListener('click', openM); $('bookHero').addEventListener('click', openM);
$('closeModal').addEventListener('click', closeM);
modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeM(); svcModal.classList.remove('open'); } });
$('f_date').min = new Date().toISOString().split('T')[0];

const form = $('bookForm'), msg = $('formMsg'), btn = $('submitBtn');
const say = (t, ok) => { msg.textContent = t; msg.className = 'msg ' + (ok ? 'ok' : 'err'); };

form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(form);
  if (f.get('website')) return;                                   
  const last = +localStorage.getItem('va_last') || 0;
  if (Date.now() - last < 60000) return say('Please wait a minute before sending another request.', false);

    const name = f.get('name').trim(), phone = f.get('phone').trim(), venue = f.get('venue').trim();
  if (name.length < 2) return say('Please enter your full name.', false);
  if (!/^[0-9+ ]{10,15}$/.test(phone)) return say('Enter a valid WhatsApp number with country code, e.g. +91 98765 43210.', false);
  if (!f.get('date') || !f.get('reason') || venue.length < 2) return say('Please fill all required fields.', false);
  if (!f.get('consent')) return say('Please accept the Privacy Policy and WhatsApp contact.', false);
    const whatsapp = (f.get('whatsapp') || '').trim();
  if (whatsapp && !/^[0-9+ ]{10,15}$/.test(whatsapp)) return say('Enter a valid WhatsApp number with country code, e.g. +91 98765 43210.', false);
  btn.disabled = true; say('Sending...', true);
  try {
    const res = await fetch(SUPABASE_URL + '/rest/v1/bookings', {
      method: 'POST',
      headers: {'Content-Type':'application/json', 'apikey':SUPABASE_ANON_KEY, 'Authorization':'Bearer '+SUPABASE_ANON_KEY, 'Prefer':'return=minimal'},
      body: JSON.stringify({full_name:name, phone, whatsapp: whatsapp || null, booking_date:f.get('date'), reason:f.get('reason'), venue, additional_info:(f.get('info')||'').trim() || null, consent:true})
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
        localStorage.setItem('va_last', Date.now());
    const text = `Hi, I just submitted a booking request.\nName: ${name}\nService: ${f.get('reason')}\nDate: ${f.get('date')}\nVenue: ${venue}`;
    msg.className = 'msg ok';
    msg.textContent = 'Thank you! Your request has been received. We will contact you on WhatsApp shortly. ';
    const a = document.createElement('a');
    a.href = 'https://wa.me/' + 919503547133 + '?text=' + encodeURIComponent(text);
    a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'Chat with us on WhatsApp';
    msg.appendChild(a);
    form.reset(); 
    setTimeout(() => { window.location.href = waLink; }, 1200);
  } catch (err) {
    say('Sorry, something went wrong. Please try again or contact us on WhatsApp.', false);
  } finally { btn.disabled = false; }
});

(function () {
  const slider = document.getElementById('slider');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const imgs = [...slider.querySelectorAll('img')];
  let cur = 0;

  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    lbImg.classList.add('swap');
    setTimeout(() => {
      lbImg.src = imgs[cur].src;
      lbImg.alt = imgs[cur].alt;
      lbImg.classList.remove('swap');
    }, 150);
  }
  function openLb(i) {
    lbImg.src = imgs[i].src;
    lbImg.alt = imgs[i].alt;
    cur = i;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  imgs.forEach((im, i) => im.addEventListener('click', () => openLb(i)));
  document.getElementById('lbClose').onclick = closeLb;
  document.getElementById('lbPrev').onclick = e => { e.stopPropagation(); show(cur - 1); };
  document.getElementById('lbNext').onclick = e => { e.stopPropagation(); show(cur + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
})();

(function () {
  const img = document.getElementById('lbImg');
  const lb = document.getElementById('lightbox');
  let startDist = 0, startMid = null, scale = 1, tx = 0, ty = 0;

  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const mid = t => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });

  function apply() {
    img.style.scale = scale;
    img.style.translate = tx + 'px ' + ty + 'px';
  }
  function reset() {
    img.classList.remove('pinching');
    scale = 1; tx = 0; ty = 0;
    img.style.scale = 1;
    img.style.translate = '0px 0px';
  }

  img.addEventListener('touchstart', e => {
    if (e.touches.length === 2) {
      startDist = dist(e.touches);
      startMid = mid(e.touches);
      img.classList.add('pinching');
    }
  }, { passive: false });

  img.addEventListener('touchmove', e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const m = mid(e.touches);
      scale = Math.min(4, Math.max(1, dist(e.touches) / startDist));
      tx = m.x - startMid.x;
      ty = m.y - startMid.y;
      apply();
    }
  }, { passive: false });

  img.addEventListener('touchend', e => {
    if (e.touches.length < 2) reset();
  });
  img.addEventListener('touchcancel', reset);

    img.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    img.classList.add('pinching');
    scale = Math.min(4, Math.max(1, scale - e.deltaY * 0.01));
    apply();
    clearTimeout(img._t);
    img._t = setTimeout(reset, 400);
  }, { passive: false });

  new MutationObserver(() => { if (!lb.classList.contains('open')) reset(); })
    .observe(lb, { attributes: true, attributeFilter: ['class'] });
})();

