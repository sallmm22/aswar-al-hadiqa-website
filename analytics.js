// Google tag (Google Analytics 4) for aswaralhadiqa.com
// Property: "Aswar Al Hadiqa Website", web stream 16632272856
const TAG_ID = 'GTM-KS8KDKQK';

(function () {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + TAG_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());

  // count every WhatsApp click (header, footer, floating button) as an event
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="wa.me"]');
    if (a) gtag('event', 'whatsapp_click', { link_text: a.textContent.trim().slice(0, 60) });
  });
})();
