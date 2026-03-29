/* ============================================
   FARMÁCIA SÃO JOSÉ - E-Commerce Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initScrollReveal();
  initSmoothScroll();
  initBackToTop();
  initCartSystem();
  initSearchFilter();
  initHeroCarousel();
  initMegaMenu();
});

/* ---------- MEGA MENU ---------- */
function initMegaMenu() {
  const btn = document.getElementById('btnMegaMenu');
  const menu = document.getElementById('megaMenu');
  if (!btn || !menu) return;

  // Toggle
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = menu.classList.contains('active');
    menu.classList.toggle('active', !isActive);
    btn.setAttribute('aria-expanded', !isActive);
  });

  // Click fora fecha o menu
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && e.target !== btn) {
      menu.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Fechar ao rolar a página muito
  window.addEventListener('scroll', () => {
    if (window.scrollY > 150 && menu.classList.contains('active')) {
      menu.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    }
  }, { passive: true });

  // Hover e Click nas abas superiores
  const topTabs = document.querySelectorAll('.mega-tab');
  const tabContents = document.querySelectorAll('.mega-tab-content');
  
  topTabs.forEach(tab => {
    const activateTab = () => {
      topTabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    };
    tab.addEventListener('mouseenter', activateTab);
    tab.addEventListener('click', activateTab);
  });

  // Hover e Click nas categorias laterais
  const subTabs = document.querySelectorAll('.mega-side-btn');
  
  subTabs.forEach(tab => {
    const activateSubTab = () => {
      const parentContent = tab.closest('.mega-tab-content');
      if (!parentContent) return;
      parentContent.querySelectorAll('.mega-side-btn').forEach(btn => btn.classList.remove('active'));
      parentContent.querySelectorAll('.mega-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const targetPanel = parentContent.querySelector('#' + tab.dataset.panel);
      if (targetPanel) targetPanel.classList.add('active');
    };
    tab.addEventListener('mouseenter', activateSubTab);
    tab.addEventListener('click', activateSubTab);
  });
}

/* ---------- PRODUCT DATA ---------- */
const PRODUCTS = [
  { id: 1, name: 'Vitamina C 1000mg – 60 cápsulas', brand: 'Sundown', category: 'Suplemento', img: 'https://tse2.mm.bing.net/th?q=Vitamina+C+1000mg+Sundown+frasco+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 29.90, oldPrice: 39.90, rating: 4.5, reviews: 128, badge: 'offer', discount: '-25%', installments: '3x de R$ 9,97' },
  { id: 2, name: 'Protetor Solar FPS 50 – 120ml', brand: 'La Roche-Posay', category: 'Cosméticos', img: 'https://tse2.mm.bing.net/th?q=Protetor+Solar+FPS+50+La+Roche-Posay+Anthelios+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 49.90, oldPrice: 69.90, rating: 5, reviews: 256, badge: 'popular', discount: '-29%', installments: '3x de R$ 16,63' },
  { id: 3, name: 'Kit Higiene Premium – 3 itens', brand: 'Dove', category: 'Higiene', img: 'https://tse2.mm.bing.net/th?q=Kit+Higiene+Dove+Sabonete+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 34.90, oldPrice: null, rating: 4, reviews: 87, badge: 'new', discount: null, installments: '3x de R$ 11,63' },
  { id: 4, name: 'Joelheira Ortopédica Ajustável', brand: 'Mercur', category: 'Ortopédico', img: 'https://tse2.mm.bing.net/th?q=Joelheira+Ortopedica+Ajustavel+Mercur+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 89.90, oldPrice: 119.90, rating: 4.5, reviews: 64, badge: 'offer', discount: '-25%', installments: '3x de R$ 29,97' },
  { id: 5, name: 'Colágeno Hidrolisado – 90 caps', brand: 'Vitafor', category: 'Suplemento', img: 'https://tse2.mm.bing.net/th?q=Colageno+Hidrolisado+Vitafor+90+caps+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 59.90, oldPrice: 79.90, rating: 4.5, reviews: 195, badge: 'popular', discount: '-25%', installments: '3x de R$ 19,97' },
  { id: 6, name: 'Creme Facial Hidratante 50g', brand: 'Nivea', category: 'Cosméticos', img: 'https://tse2.mm.bing.net/th?q=Creme+Facial+Hidratante+Nivea+50g+latinha+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 24.50, oldPrice: 32.90, rating: 4, reviews: 143, badge: 'offer', discount: '-26%', installments: '2x de R$ 12,25' },
  { id: 7, name: 'Ômega 3 1000mg – 120 cápsulas', brand: 'Sundown', category: 'Suplemento', img: 'https://tse2.mm.bing.net/th?q=Omega+3+Sundown+1000mg+120+capsulas+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 45.90, oldPrice: 59.90, rating: 5, reviews: 312, badge: 'popular', discount: '-23%', installments: '3x de R$ 15,30' },
  { id: 8, name: 'Desodorante Antitranspirante 48h', brand: 'Rexona', category: 'Higiene', img: 'https://tse2.mm.bing.net/th?q=Desodorante+Antitranspirante+Rexona+Aerosol+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 15.90, oldPrice: 22.90, rating: 4, reviews: 98, badge: 'offer', discount: '-31%', installments: null },
  { id: 9, name: 'Multivitamínico A-Z – 60 comp', brand: 'Centrum', category: 'Suplemento', img: 'https://tse2.mm.bing.net/th?q=Multivitaminico+Centrum+A-Z+60+comp+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 69.90, oldPrice: 95.90, rating: 5, reviews: 401, badge: 'popular', discount: '-27%', installments: '3x de R$ 23,30' },
  { id: 10, name: 'Fralda Geriátrica M – 20 unid', brand: 'Bigfral', category: 'Ortopédico', img: 'https://tse2.mm.bing.net/th?q=Fralda+Geriatrica+Bigfral+M+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 42.90, oldPrice: 54.90, rating: 4, reviews: 76, badge: 'frete', discount: '-22%', installments: '3x de R$ 14,30' },
  { id: 11, name: 'Shampoo Antiqueda 400ml', brand: 'Clear', category: 'Higiene', img: 'https://tse2.mm.bing.net/th?q=Shampoo+Clear+Antiqueda+400ml+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 19.90, oldPrice: 28.90, rating: 4.5, reviews: 167, badge: 'offer', discount: '-31%', installments: null },
  { id: 12, name: 'Dipirona 500mg – 10 comp', brand: 'Medley', category: 'Medicamento', img: 'https://tse2.mm.bing.net/th?q=Dipirona+500mg+Medley+caixa+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 5.49, oldPrice: 7.90, rating: 4.5, reviews: 524, badge: 'offer', discount: '-31%', installments: null },
];

/* ---------- RENDER PRODUCTS ---------- */
function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  let items = PRODUCTS;
  if (filter) {
    const q = filter.toLowerCase();
    items = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    );
  }

  grid.innerHTML = items.map((p, i) => {
    const priceInt = Math.floor(p.price);
    const priceCents = ((p.price % 1) * 100).toFixed(0).padStart(2, '0');
    const starsHtml = renderStars(p.rating);
    const badgeCls = { offer: 'badge-offer', new: 'badge-new', popular: 'badge-popular', frete: 'badge-frete' };
    const badgeText = { offer: 'Super Oferta', new: 'Novo', popular: 'Mais Vendido', frete: 'Frete Grátis' };
    const wppMsg = encodeURIComponent(`Olá! Gostaria de comprar: ${p.name} (R$ ${p.price.toFixed(2).replace('.', ',')})`);

    return `
    <div class="product-card reveal stg-${(i % 8) + 1}">
      <div class="product-badges">
        ${p.badge ? `<span class="badge ${badgeCls[p.badge]}">${badgeText[p.badge]}</span>` : ''}
      </div>
      <button class="product-wishlist" aria-label="Favoritar"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
      <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="product-body">
        <div class="product-brand">${p.brand}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <div class="product-stars">${starsHtml}</div>
          <span class="product-rating-count">${p.reviews} avaliações</span>
        </div>
        <div class="product-pricing">
          ${p.oldPrice ? `<div class="product-price-old">R$ ${p.oldPrice.toFixed(2).replace('.', ',')}</div>` : ''}
          <div class="product-price-row">
            <span class="product-price"><span class="currency">R$</span> ${priceInt},<span class="cents">${priceCents}</span></span>
            ${p.discount ? `<span class="product-discount-tag">${p.discount}</span>` : ''}
          </div>
          ${p.installments ? `<div class="product-installments">ou ${p.installments} sem juros</div>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn-add-cart" data-id="${p.id}"><svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg> Adicionar</button>
          <a href="https://wa.me/5585981113676?text=${wppMsg}" class="btn-buy-now" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> 
            Comprar
          </a>
        </div>
      </div>
    </div>`;
  }).join('');

  initScrollReveal();
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<svg viewBox="0 0 24 24" fill="#ffc107" stroke="#ffc107" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    } else if (i - 0.5 <= rating) {
      html += '<svg viewBox="0 0 24 24" fill="url(#halfStar)" stroke="#ffc107" stroke-width="1"><defs><linearGradient id="halfStar"><stop offset="50%" stop-color="#ffc107"/><stop offset="50%" stop-color="transparent" stop-opacity="1"/></linearGradient></defs><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    } else {
      html += '<svg viewBox="0 0 24 24" fill="none" stroke="#adb5bd" stroke-width="1.5" class="empty"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    }
  }
  return html;
}

/* ---------- CART SYSTEM ---------- */
let cartCount = 0;

function initCartSystem() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add-cart');
    if (!btn) return;

    cartCount++;
    const badge = document.querySelector('.cart-badge');
    if (badge) badge.textContent = cartCount;

    // Animate button
    btn.style.background = '#1b5e20';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Adicionado!';
    setTimeout(() => {
      btn.style.background = '';
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg> Adicionar';
    }, 1500);

    // Animate badge
    if (badge) {
      badge.style.transform = 'scale(1.4)';
      setTimeout(() => badge.style.transform = '', 200);
    }
  });

  // Wishlist toggle
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-wishlist');
    if (!btn) return;
    const svg = btn.querySelector('svg');
    const isFilled = svg.getAttribute('fill') === '#e53935';
    svg.setAttribute('fill', isFilled ? 'none' : '#e53935');
    svg.setAttribute('stroke', isFilled ? '#adb5bd' : '#e53935');
  });
}

/* ---------- SEARCH ---------- */
function initSearchFilter() {
  const input = document.getElementById('searchInput');
  if (!input) return;

  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      renderProducts(input.value);
      if (input.value.length > 0) {
        document.getElementById('destaques')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 350);
  });
}

/* ---------- HERO CAROUSEL ---------- */
function initHeroCarousel() {
  const carousel = document.getElementById('heroCarousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.hero-slide');
  const dots = carousel.querySelectorAll('.hero-dot');
  const btnPrev = carousel.querySelector('.hero-carousel-btn.prev');
  const btnNext = carousel.querySelector('.hero-carousel-btn.next');
  if (!slides.length) return;

  let current = 0;
  const count = slides.length;
  let interval;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    current = index;
    if (current >= count) current = 0;
    if (current < 0) current = count - 1;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function nextSlide() { showSlide(current + 1); }
  function prevSlide() { showSlide(current - 1); }
  
  function startAuto() { interval = setInterval(nextSlide, 5000); }
  function stopAuto() { clearInterval(interval); }

  if (btnNext) btnNext.addEventListener('click', () => { stopAuto(); nextSlide(); startAuto(); });
  if (btnPrev) btnPrev.addEventListener('click', () => { stopAuto(); prevSlide(); startAuto(); });
  
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => { stopAuto(); showSlide(idx); startAuto(); });
  });

  // Pause on hover
  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);

  // Touch/Swipe Support
  let startX = 0;
  carousel.addEventListener('touchstart', e => { 
    startX = e.touches[0].clientX; 
    stopAuto(); 
  }, {passive:true});
  
  carousel.addEventListener('touchend', e => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    startAuto();
  });

  startAuto();
}

/* ---------- SCROLL REVEAL ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal:not(.vis)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('vis')); return; }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  els.forEach(e => obs.observe(e));
}

/* ---------- SMOOTH SCROLL ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      const headerH = document.querySelector('.header')?.offsetHeight || 80;
      const rect = t.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      window.scrollTo({ top: rect.top + scrollTop - headerH, behavior: 'smooth' });
    });
  });
}

/* ---------- BACK TO TOP ---------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- PHONE MASK ---------- */
function initPhoneMask() {
  const input = document.getElementById('cPhone');
  if (!input) return;
  input.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    else if (v.length > 0) v = `(${v}`;
    e.target.value = v;
  });
}
