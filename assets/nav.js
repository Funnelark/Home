/* nav.js — inject shared nav + footer, handle mobile menu, active link */
(function() {
  const path = window.location.pathname.split('/').pop() || 'index.html';

  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'services.html', label: 'Services' },
    { href: 'portfolio.html', label: 'Portfolio' },
    { href: 'about.html', label: 'About' },
    { href: 'contact.html', label: 'Contact' },
  ];

  const navHTML = `
  <nav id="main-nav">
    <div class="container nav-inner">
      <a href="index.html" class="logo">Funnel<span>ark</span></a>
      <ul class="nav-links" id="nav-links">
        ${pages.map(p => `<li><a href="${p.href}" class="${path === p.href ? 'active' : ''}">${p.label}</a></li>`).join('')}
      </ul>
      <a href="contact.html" class="btn btn-primary nav-cta" style="padding:10px 20px;font-size:0.78rem;">Book Free Audit</a>
      <div class="hamburger" id="hamburger">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>`;

  const footerHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo" style="display:inline-block;margin-bottom:12px;">Funnel<span>ark</span></a>
          <p>Performance advertising for US & EU Shopify and DTC brands. We build the paid growth systems that turn ad spend into predictable revenue.</p>
        </div>
        <div class="footer-col">
          <h4>Navigation</h4>
          <ul>
            ${pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join('')}
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:hello@funnelark.com">hello@funnelark.com</a></li>
            <li><a href="https://linkedin.com/company/funnelark" target="_blank">LinkedIn</a></li>
            <li><a href="contact.html">Book Free Audit →</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Funnelark. All rights reserved.</span>
        <span>Ecommerce Performance Agency · US & EU Brands</span>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // Mobile menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translateY(7px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Scroll nav shadow
  window.addEventListener('scroll', () => {
    document.getElementById('main-nav').style.boxShadow =
      window.scrollY > 20 ? '0 4px 32px rgba(0,0,0,0.5)' : '';
  });
})();
