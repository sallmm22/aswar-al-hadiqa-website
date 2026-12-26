// Google Analytics 4
// 1) Create a GA4 property at analytics.google.com
// 2) Copy the Measurement ID (looks like G-ABC123XYZ) and paste it below
const GA_ID = 'G-XXXXXXXXXX';

if (GA_ID && !GA_ID.includes('XXXX')) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);

  // count every WhatsApp order click as an event
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="wa.me"]');
    if (a) gtag('event', 'whatsapp_click', { link_text: a.textContent.trim().slice(0, 60) });
  });
}
