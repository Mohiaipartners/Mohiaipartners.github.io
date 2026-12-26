// Google Analytics for mohiaipartners.github.io
(function () {
  if (location.hostname !== 'mohiaipartners.github.io') return;
  var ID = 'G-4BPCP5Q74K';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  // Count clicks on any email link ("Email me", "Message me", etc.)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (a) gtag('event', 'email_click', { link_text: a.textContent.trim().slice(0, 100) });
    var b = e.target.closest && e.target.closest('a[href^="https://calendar.app.google/"]');
    if (b) gtag('event', 'booking_click', { link_text: b.textContent.trim().slice(0, 100) });
  });
})();
