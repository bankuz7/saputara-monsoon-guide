
/* Privacy-conscious visitor analytics */
(() => {
  const SUPABASE_URL = window.SAPUTARA_SUPABASE_URL || "";
  const SUPABASE_KEY = window.SAPUTARA_SUPABASE_KEY || "";
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  const key = "saputara_session";
  let sid = localStorage.getItem(key);
  if (!sid) {
    sid = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
    localStorage.setItem(key, sid);
  }
  const device = /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "desktop";
  const payload = {
    p_path: location.pathname,
    p_referrer: document.referrer || null,
    p_device: device,
    p_country: null,
    p_city: null,
    p_session_id: sid
  };
  fetch(`${SUPABASE_URL}/rest/v1/rpc/record_page_view`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload),
    keepalive: true
  }).catch(() => {});
})();

const filters=document.querySelectorAll('.filter');const hotels=document.querySelectorAll('.hotel');filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));btn.classList.add('active');const type=btn.dataset.filter;hotels.forEach(card=>{card.style.display=type==='all'||card.dataset.type===type?'block':'none'})}));const menu=document.querySelector('.menu');const nav=document.querySelector('.nav nav');menu?.addEventListener('click',()=>{nav.style.display=nav.style.display==='flex'?'none':'flex';nav.style.position='absolute';nav.style.top='78px';nav.style.right='6vw';nav.style.background='#102b27';nav.style.padding='18px';nav.style.borderRadius='14px';nav.style.flexDirection='column';nav.style.gap='16px'});
