/* ============================================
   FARMÁCIA SÃO JOSÉ - Pages JS
   Category, Cart, Account Pages
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initSmoothScroll();
  initBackToTop();
  initCategoryPage();
  initCartPage();
  initAccountPage();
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

/* ---------- SHARED PRODUCT DATA ---------- */
const ALL_PRODUCTS = [
  { id: 1, name: 'Vitamina C 1000mg – 60 cápsulas', brand: 'Sundown', category: 'medicamentos', subcategory: 'Vitaminas', img: 'https://tse2.mm.bing.net/th?q=Vitamina+C+1000mg+Sundown+frasco+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 29.90, oldPrice: 39.90, rating: 4.5, reviews: 128, badge: 'offer', discount: '-25%', installments: '3x de R$ 9,97' },
  { id: 2, name: 'Protetor Solar FPS 50 – 120ml', brand: 'La Roche-Posay', category: 'cosmeticos', subcategory: 'Proteção Solar', img: 'https://tse2.mm.bing.net/th?q=Protetor+Solar+FPS+50+La+Roche-Posay+Anthelios+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 49.90, oldPrice: 69.90, rating: 5, reviews: 256, badge: 'popular', discount: '-29%', installments: '3x de R$ 16,63' },
  { id: 3, name: 'Kit Higiene Premium – 3 itens', brand: 'Dove', category: 'higiene', subcategory: 'Kits', img: 'https://tse2.mm.bing.net/th?q=Kit+Higiene+Dove+Sabonete+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 34.90, oldPrice: null, rating: 4, reviews: 87, badge: 'new', discount: null, installments: '3x de R$ 11,63' },
  { id: 4, name: 'Joelheira Ortopédica Ajustável', brand: 'Mercur', category: 'ortopedicos', subcategory: 'Joelheiras', img: 'https://tse2.mm.bing.net/th?q=Joelheira+Ortopedica+Ajustavel+Mercur+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 89.90, oldPrice: 119.90, rating: 4.5, reviews: 64, badge: 'offer', discount: '-25%', installments: '3x de R$ 29,97' },
  { id: 5, name: 'Colágeno Hidrolisado – 90 caps', brand: 'Vitafor', category: 'vida-saudavel', subcategory: 'Colágeno', img: 'https://tse2.mm.bing.net/th?q=Colageno+Hidrolisado+Vitafor+90+caps+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 59.90, oldPrice: 79.90, rating: 4.5, reviews: 195, badge: 'popular', discount: '-25%', installments: '3x de R$ 19,97' },
  { id: 6, name: 'Creme Facial Hidratante 50g', brand: 'Nivea', category: 'cosmeticos', subcategory: 'Cuidados Faciais', img: 'https://tse2.mm.bing.net/th?q=Creme+Facial+Hidratante+Nivea+50g+latinha+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 24.50, oldPrice: 32.90, rating: 4, reviews: 143, badge: 'offer', discount: '-26%', installments: '2x de R$ 12,25' },
  { id: 7, name: 'Ômega 3 1000mg – 120 cápsulas', brand: 'Sundown', category: 'vida-saudavel', subcategory: 'Suplementos', img: 'https://tse2.mm.bing.net/th?q=Omega+3+Sundown+1000mg+120+capsulas+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 45.90, oldPrice: 59.90, rating: 5, reviews: 312, badge: 'popular', discount: '-23%', installments: '3x de R$ 15,30' },
  { id: 8, name: 'Desodorante Antitranspirante 48h', brand: 'Rexona', category: 'higiene', subcategory: 'Desodorantes', img: 'https://tse2.mm.bing.net/th?q=Desodorante+Antitranspirante+Rexona+Aerosol+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 15.90, oldPrice: 22.90, rating: 4, reviews: 98, badge: 'offer', discount: '-31%', installments: null },
  { id: 9, name: 'Multivitamínico A-Z – 60 comp', brand: 'Centrum', category: 'medicamentos', subcategory: 'Vitaminas', img: 'https://tse2.mm.bing.net/th?q=Multivitaminico+Centrum+A-Z+60+comp+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 69.90, oldPrice: 95.90, rating: 5, reviews: 401, badge: 'popular', discount: '-27%', installments: '3x de R$ 23,30' },
  { id: 10, name: 'Fralda Geriátrica M – 20 unid', brand: 'Bigfral', category: 'ortopedicos', subcategory: 'Fraldas', img: 'https://tse2.mm.bing.net/th?q=Fralda+Geriatrica+Bigfral+M+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 42.90, oldPrice: 54.90, rating: 4, reviews: 76, badge: 'frete', discount: '-22%', installments: '3x de R$ 14,30' },
  { id: 11, name: 'Shampoo Antiqueda 400ml', brand: 'Clear', category: 'higiene', subcategory: 'Cabelos', img: 'https://tse2.mm.bing.net/th?q=Shampoo+Clear+Antiqueda+400ml+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 19.90, oldPrice: 28.90, rating: 4.5, reviews: 167, badge: 'offer', discount: '-31%', installments: null },
  { id: 12, name: 'Dipirona 500mg – 10 comp', brand: 'Medley', category: 'medicamentos', subcategory: 'Analgésicos', img: 'https://tse2.mm.bing.net/th?q=Dipirona+500mg+Medley+caixa+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 5.49, oldPrice: 7.90, rating: 4.5, reviews: 524, badge: 'offer', discount: '-31%', installments: null },
  { id: 13, name: 'Granola Premium Mix Nuts 500g', brand: 'Jasmine', category: 'alimentos', subcategory: 'Cereais', img: 'https://tse2.mm.bing.net/th?q=Granola+Premium+Mix+Nuts+500g+Jasmine+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 18.90, oldPrice: 24.90, rating: 4, reviews: 89, badge: 'offer', discount: '-24%', installments: null },
  { id: 14, name: 'Barra de Proteína – 12 unid', brand: 'Nutrata', category: 'alimentos', subcategory: 'Barras', img: 'https://tse2.mm.bing.net/th?q=Barra+de+Proteina+Nutrata+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 39.90, oldPrice: 49.90, rating: 4.5, reviews: 156, badge: 'popular', discount: '-20%', installments: '3x de R$ 13,30' },
  { id: 15, name: 'Creme Anti-idade Retinol 30ml', brand: 'RoC', category: 'cosmeticos', subcategory: 'Anti-idade', img: 'https://tse2.mm.bing.net/th?q=Creme+Anti-idade+RoC+Retinol+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 79.90, oldPrice: 109.90, rating: 5, reviews: 234, badge: 'offer', discount: '-27%', installments: '3x de R$ 26,63' },
  { id: 16, name: 'Faixa Elástica Terapêutica', brand: 'Mercur', category: 'ortopedicos', subcategory: 'Faixas', img: 'https://tse2.mm.bing.net/th?q=Faixa+Elastica+Terapeutica+Mercur+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 32.90, oldPrice: 44.90, rating: 4, reviews: 52, badge: 'offer', discount: '-27%', installments: '2x de R$ 16,45' },
  { id: 17, name: 'Sabonete Líquido Íntimo 200ml', brand: 'Dermacyd', category: 'higiene', subcategory: 'Higiene Íntima', img: 'https://tse2.mm.bing.net/th?q=Sabonete+Liquido+Intimo+Dermacyd+200ml+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 22.90, oldPrice: 29.90, rating: 4.5, reviews: 203, badge: 'popular', discount: '-23%', installments: null },
  { id: 18, name: 'Whey Protein Isolado 900g', brand: 'Integralmedica', category: 'vida-saudavel', subcategory: 'Proteínas', img: 'https://tse2.mm.bing.net/th?q=Whey+Protein+Isolado+Integralmedica+900g+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 129.90, oldPrice: 169.90, rating: 5, reviews: 478, badge: 'popular', discount: '-24%', installments: '3x de R$ 43,30' },
  { id: 19, name: 'Ibuprofeno 400mg – 20 comp', brand: 'EMS', category: 'medicamentos', subcategory: 'Anti-inflamatórios', img: 'https://tse2.mm.bing.net/th?q=Ibuprofeno+400mg+EMS+caixa+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 12.90, oldPrice: 18.90, rating: 4, reviews: 312, badge: 'offer', discount: '-32%', installments: null },
  { id: 20, name: 'Mel Puro Orgânico 500g', brand: 'Breyer', category: 'alimentos', subcategory: 'Naturais', img: 'https://tse2.mm.bing.net/th?q=Mel+Puro+Organico+Breyer+500g+fundo+branco&w=400&h=400&c=7&rs=1&p=0&dpr=1&pid=1.7&mkt=pt-BR&adlt=moderate', price: 28.90, oldPrice: 36.90, rating: 4.5, reviews: 134, badge: 'new', discount: '-22%', installments: '2x de R$ 14,45' },
];

/* ---------- CATEGORY PAGE ---------- */
function initCategoryPage() {
  const grid = document.getElementById('categoryProductsGrid');
  if (!grid) return;

  const categorySlug = document.body.dataset.category;
  let products = categorySlug === 'ofertas'
    ? ALL_PRODUCTS.filter(p => p.oldPrice)
    : ALL_PRODUCTS.filter(p => p.category === categorySlug);

  // If no products match the slug, show all
  if (products.length === 0) products = ALL_PRODUCTS;

  // Update count
  const countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = products.length;

  // Sort handler
  const sortSelect = document.getElementById('sortProducts');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const sorted = [...products];
      switch (sortSelect.value) {
        case 'price-asc': sorted.sort((a, b) => a.price - b.price); break;
        case 'price-desc': sorted.sort((a, b) => b.price - a.price); break;
        case 'rating': sorted.sort((a, b) => b.rating - a.rating); break;
        case 'name': sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
        default: break;
      }
      renderCategoryProducts(grid, sorted);
    });
  }

  // Filter apply
  const filterBtn = document.getElementById('btnFilterApply');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      const minPrice = parseFloat(document.getElementById('priceMin')?.value) || 0;
      const maxPrice = parseFloat(document.getElementById('priceMax')?.value) || Infinity;
      const filtered = products.filter(p => p.price >= minPrice && p.price <= maxPrice);
      renderCategoryProducts(grid, filtered);
      if (countEl) countEl.textContent = filtered.length;
    });
  }

  // Collapsible filter groups
  document.querySelectorAll('.filter-group-header').forEach(header => {
    header.addEventListener('click', () => {
      header.closest('.filter-group').classList.toggle('collapsed');
    });
  });

  renderCategoryProducts(grid, products);
}

function renderCategoryProducts(grid, products) {
  grid.innerHTML = products.map((p, i) => {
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
  initCartButtons();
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

/* ---------- CART BUTTONS (shared) ---------- */
function initCartButtons() {
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = 'true';
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      addToCart(id);

      btn.style.background = '#1b5e20';
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Adicionado!';
      setTimeout(() => {
        btn.style.background = '';
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg> Adicionar';
      }, 1500);

      const badge = document.querySelector('.cart-badge');
      if (badge) {
        const cart = getCart();
        badge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
        badge.style.transform = 'scale(1.4)';
        setTimeout(() => badge.style.transform = '', 200);
      }
    });
  });
}

/* ---------- LOCAL STORAGE CART ---------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem('fsj_cart') || '[]'); }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('fsj_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
}

function updateCartBadge() {
  const badge = document.querySelector('.cart-badge');
  if (badge) {
    const cart = getCart();
    badge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  }
}

/* ---------- CART PAGE ---------- */
function initCartPage() {
  const cartItemsEl = document.getElementById('cartItemsList');
  if (!cartItemsEl) return;

  renderCartPage();

  // Quantity buttons
  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;

    const itemId = parseInt(btn.dataset.itemId);
    const action = btn.dataset.action;
    const cart = getCart();
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    if (action === 'increase') {
      item.qty++;
    } else if (action === 'decrease') {
      item.qty = Math.max(1, item.qty - 1);
    } else if (action === 'remove') {
      const idx = cart.indexOf(item);
      cart.splice(idx, 1);
    }
    saveCart(cart);
    renderCartPage();
  });

  // Remove buttons
  cartItemsEl.addEventListener('click', (e) => {
    const rmBtn = e.target.closest('.cart-item-remove');
    if (!rmBtn) return;
    const itemId = parseInt(rmBtn.dataset.itemId);
    const cart = getCart().filter(i => i.id !== itemId);
    saveCart(cart);
    renderCartPage();
  });
}

function renderCartPage() {
  const cartItemsEl = document.getElementById('cartItemsList');
  const cartMainEl = document.getElementById('cartMain');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartSummaryEl = document.getElementById('cartSummary');
  if (!cartItemsEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    if (cartMainEl) cartMainEl.style.display = 'none';
    if (cartSummaryEl) cartSummaryEl.style.display = 'none';
    if (cartEmptyEl) cartEmptyEl.style.display = 'block';
    return;
  }

  if (cartMainEl) cartMainEl.style.display = 'block';
  if (cartSummaryEl) cartSummaryEl.style.display = 'block';
  if (cartEmptyEl) cartEmptyEl.style.display = 'none';

  let subtotal = 0;
  let totalDiscount = 0;

  cartItemsEl.innerHTML = cart.map(cartItem => {
    const product = ALL_PRODUCTS.find(p => p.id === cartItem.id);
    if (!product) return '';

    const itemTotal = product.price * cartItem.qty;
    subtotal += itemTotal;
    if (product.oldPrice) {
      totalDiscount += (product.oldPrice - product.price) * cartItem.qty;
    }

    return `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${product.img}" alt="${product.name}"></div>
      <div class="cart-item-info">
        ${product.badge === 'offer' ? '<span class="cart-item-badge">Super Oferta</span>' : ''}
        <div class="cart-item-name">${product.name}</div>
        <div class="cart-item-brand">${product.brand}</div>
        <div class="cart-item-seller">Vendido e entregue por <a href="#">Farmácia São José</a></div>
      </div>
      <div class="cart-item-pricing">
        ${product.oldPrice ? `<div class="cart-item-old-price">R$ ${product.oldPrice.toFixed(2).replace('.', ',')}</div>` : ''}
        <div class="cart-item-price">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn delete" data-item-id="${product.id}" data-action="remove" aria-label="Remover"><svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg></button>
        <button class="qty-btn" data-item-id="${product.id}" data-action="decrease" aria-label="Diminuir">−</button>
        <span class="qty-value">${cartItem.qty}</span>
        <button class="qty-btn" data-item-id="${product.id}" data-action="increase" aria-label="Aumentar">+</button>
      </div>
      <div class="cart-item-subtotal">
        <div class="cart-item-subtotal-value">R$ ${itemTotal.toFixed(2).replace('.', ',')}</div>
      </div>
    </div>`;
  }).join('');

  // Update summary
  const total = subtotal;
  const summSubtotal = document.getElementById('summarySubtotal');
  const summDiscount = document.getElementById('summaryDiscount');
  const summTotal = document.getElementById('summaryTotal');
  if (summSubtotal) summSubtotal.textContent = `R$ ${(subtotal + totalDiscount).toFixed(2).replace('.', ',')}`;
  if (summDiscount) summDiscount.textContent = `-R$ ${totalDiscount.toFixed(2).replace('.', ',')}`;
  if (summTotal) summTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

  updateCartBadge();
}

/* ---------- ACCOUNT PAGE ---------- */
function initAccountPage() {
  const tabs = document.querySelectorAll('.account-tab');
  if (tabs.length === 0) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      document.querySelectorAll('.account-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === target);
      });
    });
  });

  // Password toggle
  document.querySelectorAll('.input-toggle-password').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const input = toggle.previousElementSibling;
      if (input.type === 'password') {
        input.type = 'text';
        toggle.innerHTML = '<svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
      } else {
        input.type = 'password';
        toggle.innerHTML = '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
      }
    });
  });

  // Form validation - enable submit button
  document.querySelectorAll('.account-form-group input').forEach(input => {
    input.addEventListener('input', () => {
      const form = input.closest('form');
      if (!form) return;
      const btn = form.querySelector('.btn-account-submit');
      if (!btn) return;
      const inputs = form.querySelectorAll('input[required]');
      const allFilled = [...inputs].every(i => i.value.trim().length > 0);
      btn.classList.toggle('ready', allFilled);
    });
  });

  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('#loginEmail')?.value;
      const senha = loginForm.querySelector('#loginPassword')?.value;
      if (email && senha) {
        alert('Login realizado com sucesso! Bem-vindo à Farmácia São José.');
      }
    });
  }

  // Register form
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = registerForm.querySelector('#registerEmail')?.value;
      if (email) {
        alert('Enviamos um código de acesso para ' + email);
      }
    });
  }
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

// Update cart badge on load
updateCartBadge();
