// ============================================================
// shared.js — Common header, footer, and utility functions
// Used by all inner pages to avoid code duplication
// ============================================================

function renderTopBar() {
  return `<div class="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between">
    <div class="flex flex-wrap items-center gap-4 text-sm">
      <span><i class="fas fa-phone-alt"></i> <a href="tel:${SITE.topBar.phone}">${SITE.topBar.phone}</a></span>
      <span><i class="far fa-envelope"></i> <a href="mailto:${SITE.topBar.email}">${SITE.topBar.email}</a></span>
      <span class="hidden lg:inline"><i class="fas fa-map-marker-alt"></i> ${SITE.topBar.address}</span>
    </div>
    <div class="social-icons flex gap-2">
      <a href="${SITE.social.facebook}" target="_blank"><i class="fab fa-facebook-f"></i></a>
      <a href="${SITE.social.twitter}" target="_blank"><i class="fab fa-x-twitter"></i></a>
      <a href="${SITE.social.youtube}" target="_blank"><i class="fab fa-youtube"></i></a>
      <a href="${SITE.social.instagram}" target="_blank"><i class="fab fa-instagram"></i></a>
    </div>
  </div>`;
}

function renderHeader(currentPage) {
  return `<div class="max-w-7xl mx-auto px-4 flex items-center justify-between">
    <a href="/" class="logo py-2"><img src="${SITE.meta.logo}" alt="${SITE.meta.title}"></a>
    <nav class="desktop-nav hidden lg:flex items-center">
      ${SITE.nav.map(n => `<a href="${n.href}" class="${n.href === currentPage ? 'active' : ''}">${n.label}</a>`).join('')}
    </nav>
    <button class="mobile-menu-btn" onclick="document.getElementById('mobileNav').classList.toggle('open')"><i class="fas fa-bars"></i></button>
  </div>
  <div class="mobile-nav" id="mobileNav">
    ${SITE.nav.map(n => `<a href="${n.href}" class="${n.href === currentPage ? 'active' : ''}">${n.label}</a>`).join('')}
  </div>`;
}

function renderInnerBanner(title) {
  return `<h1>${title}</h1>
    <div class="breadcrumb"><a href="/">Home</a> <span> / ${title}</span></div>`;
}

function renderFooter() {
  document.getElementById('site-footer').innerHTML = `
    <div class="footer-newsletter"><div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
      <div class="footer-social-bar"><span>Follow Us</span>
        <a href="${SITE.social.facebook}" target="_blank"><i class="fa fa-facebook-f"></i></a>
        <a href="${SITE.social.twitter}" target="_blank"><i class="fab fa-x-twitter"></i></a>
        <a href="${SITE.social.youtube}" target="_blank"><i class="fa fa-youtube"></i></a>
        <a href="${SITE.social.instagram}" target="_blank"><i class="fa fa-instagram"></i></a>
      </div>
      <div class="flex flex-col md:flex-row items-start md:items-center gap-4">
        <h4 class="newsletter-title whitespace-nowrap">${SITE.footer.newsletter.title}</h4>
        <div class="newsletter-form w-full"><input type="email" placeholder="${SITE.footer.newsletter.placeholder}"><button class="subscribe-btn">${SITE.footer.newsletter.btnText}</button></div>
      </div>
    </div></div>
    <div class="footer-top"><div class="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div class="footer-widget"><div class="mb-4"><a href="/"><img src="${SITE.footer.logo}" alt="Logo" style="max-width:200px;"></a></div><p>${SITE.footer.about}</p>
        <ul class="contact-info mt-4" style="list-style:none;padding:0;">
          <li style="padding-left:30px;position:relative;"><i class="fas fa-map-marker-alt" style="position:absolute;left:0;top:8px;color:var(--secondary);"></i>${SITE.meta.address}</li>
          <li style="padding-left:30px;position:relative;"><i class="fas fa-phone" style="position:absolute;left:0;top:8px;color:var(--secondary);"></i><a href="tel:${SITE.meta.phone}">${SITE.meta.phone}</a></li>
          <li style="padding-left:30px;position:relative;"><i class="far fa-envelope" style="position:absolute;left:0;top:8px;color:var(--secondary);"></i><a href="mailto:${SITE.meta.email}">${SITE.meta.email}</a></li>
        </ul></div>
      <div class="footer-widget"><h3>Services</h3><ul>${SITE.footer.services.map(s=>`<li><a href="${s.link}">${s.label}</a></li>`).join('')}</ul></div>
      <div class="footer-widget"><h3>Quick Links</h3><ul>${SITE.footer.quickLinks.map(l=>`<li><a href="${l.link}">${l.label}</a></li>`).join('')}</ul></div>
      <div class="footer-widget"><h3>Opening Hours</h3><ul class="opening-hours">${SITE.footer.openingHours.map(h=>`<li><span>${h.day}</span><span class="${h.closed?'closed':''}">${h.time}</span></li>`).join('')}</ul></div>
    </div></div>
    <div class="footer-bottom"><div class="max-w-7xl mx-auto px-4">${SITE.footer.copyright}</div></div>`;
}

function initScrollAnimations() {
  const o = new IntersectionObserver(e => { e.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); o.unobserve(e.target); } }); }, { threshold: 0.15 });
  document.querySelectorAll('.animate-on-scroll,.animate-left,.animate-right').forEach(e => o.observe(e));
}

function initCounters() {
  const o = new IntersectionObserver(e => { e.forEach(e => { if (e.isIntersecting) { const el = e.target, t = parseInt(el.dataset.count); let c = 0; const inc = t / 60; const timer = setInterval(() => { c += inc; if (c >= t) { c = t; clearInterval(timer); } el.textContent = Math.floor(c); }, 30); o.unobserve(el); } }); }, { threshold: 0.5 });
  document.querySelectorAll('.stat-number').forEach(e => o.observe(e));
}

function initScrollToTop() {
  const b = document.getElementById('scrollToTop');
  window.addEventListener('scroll', () => b.classList.toggle('visible', window.scrollY > 400));
  b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initPage(pageName) {
  setTimeout(() => document.getElementById('preloader').classList.add('fade-out'), 600);
  document.getElementById('top-bar').innerHTML = renderTopBar();
  document.getElementById('site-header').innerHTML = renderHeader(pageName);
  if (document.getElementById('inner-banner')) {
    const titles = {
      'services.html': SITE.servicesPage.bannerTitle,
      'gallery.html': SITE.galleryPage.bannerTitle,
      'blog.html': SITE.blogPage.bannerTitle,
      'faq.html': SITE.faqPage.bannerTitle,
      'contact.html': SITE.contactPage.bannerTitle,
      'testimonials.html': 'Testimonials',
      'about.html': SITE.aboutPage.bannerTitle,
    };
    document.getElementById('inner-banner').innerHTML = renderInnerBanner(titles[pageName] || 'Page');
  }
  renderFooter();
  initScrollAnimations();
  initScrollToTop();
}
