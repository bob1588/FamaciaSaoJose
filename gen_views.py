import os
import re

base_dir = r"c:\Users\pcbob\Documents\sites\FamaciaSaoJose"

with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    index_html = f.read()

# Extract sections
head_match = re.search(r'(<!DOCTYPE html>.*?<head>.*?</head>)', index_html, re.DOTALL)
top_nav_match = re.search(r'(<!-- TOP BAR -->.*?)</header>', index_html, re.DOTALL)
mobile_nav_match = re.search(r'(<!-- Mobile Nav -->.*?</div>\n</div>)', index_html, re.DOTALL)
footer_match = re.search(r'(<!-- FOOTER -->.*?)<script src="script.js"></script>', index_html, re.DOTALL)
end_match = re.search(r'(</body>\s*</html>)', index_html, re.DOTALL)

if not (head_match and top_nav_match and footer_match):
    print("Could not parse index.html!")
    exit(1)

head = head_match.group(1).replace('<title>Farmácia São José | Loja Online de Saúde e Bem-Estar</title>', '<title>{TITLE} | Farmácia São José</title>').replace('<link rel="stylesheet" href="styles.css">', '<link rel="stylesheet" href="styles.css">\n  <link rel="stylesheet" href="pages.css">')

top_nav = top_nav_match.group(1) + "\n</header>\n"
mobile_nav = """
<!-- Mobile Nav -->
<div class="nav-overlay" id="navOverlay"></div>
<div class="nav-menu-mobile" id="navMobile">
  <div class="nav-mobile-search"><input type="text" placeholder="Buscar produtos..."></div>
  <a href="index.html" class="nav-mobile-link"><svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg> Home</a>
  <a href="ofertas.html" class="nav-mobile-link"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Ofertas</a>
  <a href="medicamentos.html" class="nav-mobile-link"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> Medicamentos</a>
</div>
"""

# Update links
top_nav = top_nav.replace('href="#destaques" class="catnav-link highlight"', 'href="ofertas.html" class="catnav-link highlight"')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link catnav-all"', 'href="index.html#departamentos" class="catnav-link catnav-all"')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link">Medicamentos', 'href="medicamentos.html" class="catnav-link">Medicamentos')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link">Cosméticos', 'href="cosmeticos.html" class="catnav-link">Cosméticos')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link">Higiene', 'href="higiene.html" class="catnav-link">Higiene')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link">Prod', 'href="ortopedicos.html" class="catnav-link">Prod')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link">Alimentos', 'href="alimentos.html" class="catnav-link">Alimentos')
top_nav = top_nav.replace('href="#departamentos" class="catnav-link">Vida', 'href="vida-saudavel.html" class="catnav-link">Vida')
top_nav = top_nav.replace('id="cartBtn"', 'onclick="window.location.href=\'carrinho.html\'" id="cartBtn" style="cursor:pointer"')
top_nav = top_nav.replace('href="#contato" class="header-action"', 'href="minha-conta.html" class="header-action"')
top_nav = top_nav.replace('href="#" class="header-logo"', 'href="index.html" class="header-logo"')

footer = footer_match.group(1)
footer = footer.replace('href="#home"', 'href="index.html"').replace('href="#departamentos"', 'href="index.html#departamentos"').replace('href="#destaques"', 'href="ofertas.html"')

end = end_match.group(1)

def get_category_html(slug, title, desc):
    return f"""
<div class="breadcrumb container">
  <a href="index.html">Home</a>
  <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
  <span class="current">{title}</span>
</div>

<main class="category-page container">
  <div class="category-layout">
    
    <div class="category-header">
      <div class="category-header-inner">
        <h1>{title}</h1>
        <p>{desc}</p>
        <div class="badge-count"><span id="productCount">0</span> produtos encontrados</div>
      </div>
    </div>

    <aside class="filter-sidebar">
      <div class="filter-sidebar-title">
        <svg viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        Filtros
      </div>
      
      <div class="filter-group">
        <div class="filter-group-header">
          <h4>Preço</h4>
          <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div class="filter-options">
          <div class="price-range-inputs">
            <input type="number" id="priceMin" placeholder="R$ Min">
            <span>-</span>
            <input type="number" id="priceMax" placeholder="R$ Max">
          </div>
          <button class="btn-filter-apply" id="btnFilterApply">Aplicar Filtro</button>
        </div>
      </div>

      <div class="filter-group">
        <div class="filter-group-header">
          <h4>Marcas (Exemplo)</h4>
          <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div class="filter-options">
          <label class="filter-option"><input type="checkbox"> Pague Menos <span class="count">12</span></label>
          <label class="filter-option"><input type="checkbox"> Sundown <span class="count">8</span></label>
          <label class="filter-option"><input type="checkbox"> Nivea <span class="count">5</span></label>
          <label class="filter-option"><input type="checkbox"> Medley <span class="count">14</span></label>
        </div>
      </div>
    </aside>

    <div class="product-list-area">
      <div class="product-list-toolbar">
        <div class="product-list-info">Mostrando produtos para <strong>"{title}"</strong></div>
        <div class="product-list-sort">
          <label for="sortProducts">Ordenar por:</label>
          <select id="sortProducts">
            <option value="relevance">Relevância</option>
            <option value="price-asc">Menor Preço</option>
            <option value="price-desc">Maior Preço</option>
            <option value="rating">Melhor Avaliado</option>
            <option value="name">A - Z</option>
          </select>
        </div>
      </div>

      <div class="category-products-grid" id="categoryProductsGrid">
        <!-- Products injected by JS -->
      </div>

      <div class="pagination">
        <button class="pagination-btn"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></button>
        <button class="pagination-btn active">1</button>
        <button class="pagination-btn">2</button>
        <button class="pagination-btn">3</button>
        <button class="pagination-btn"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></button>
      </div>
    </div>

  </div>
</main>
"""

categories = [
    {"file": "ofertas.html", "slug": "ofertas", "title": "Ofertas Especiais", "desc": "Aproveite descontos de até 50% OFF em produtos selecionados para sua saúde e bem-estar."},
    {"file": "medicamentos.html", "slug": "medicamentos", "title": "Medicamentos", "desc": "Ampla variedade de medicamentos de referência, genéricos e similares com os melhores preços."},
    {"file": "cosmeticos.html", "slug": "cosmeticos", "title": "Cosméticos e Beleza", "desc": "Os melhores produtos para cuidados com a pele, cabelo e maquiagem das marcas mais conceituadas."},
    {"file": "higiene.html", "slug": "higiene", "title": "Higiene Pessoal", "desc": "Tudo para seu cuidado diário: sabonetes, desodorantes, saúde bucal e cuidados íntimos."},
    {"file": "ortopedicos.html", "slug": "ortopedicos", "title": "Produtos Ortopédicos", "desc": "Soluções para reabilitação, conforto e mobilidade. Joelheiras, faixas, tipoias e muito mais."},
    {"file": "alimentos.html", "slug": "alimentos", "title": "Alimentos e Bebidas", "desc": "Produtos selecionados para sua nutrição: integrais, diet, light, sem glúten e lanches saudáveis."},
    {"file": "vida-saudavel.html", "slug": "vida-saudavel", "title": "Vida Saudável", "desc": "Suplementos, vitaminas, minerais e complementos nutricionais para turbinar sua saúde."}
]

for cat in categories:
    html_content = head.replace("{TITLE}", cat["title"]) + f'\n<body data-category="{cat["slug"]}">\n' + top_nav + mobile_nav + get_category_html(cat["slug"], cat["title"], cat["desc"]) + footer + '<script src="pages.js"></script>\n' + end
    with open(os.path.join(base_dir, cat["file"]), "w", encoding="utf-8") as f:
        f.write(html_content)

cart_html = """
<div class="breadcrumb container">
  <a href="index.html">Home</a>
  <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
  <span class="current">Meu Carrinho</span>
</div>

<main class="cart-page container">
  <h1 class="cart-page-title">
    <svg viewBox="0 0 24 24"><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/></svg>
    Meu Carrinho
  </h1>

  <!-- Vazio -->
  <div class="cart-empty" id="cartEmpty" style="display:none">
    <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
    <h3>Seu carrinho está vazio</h3>
    <p>Adicione produtos ao seu carrinho para continuar comprando.</p>
    <a href="index.html" class="btn-continue-shopping">
      <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      Continuar Comprando
    </a>
  </div>

  <div class="cart-layout" id="cartMain">
    <div class="cart-col-main">
      <div class="cart-delivery">
        <h3>Calcular Entrega</h3>
        <div class="cart-cep-row">
          <input type="text" placeholder="Digite seu CEP..." maxlength="9">
          <button class="btn-cep">Calcular</button>
        </div>
        <a href="https://buscacepinter.correios.com.br/app/endereco/index.php" target="_blank" class="cart-cep-link">
          Não sei meu CEP <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>

      <div class="cart-items">
        <h3>Lista de Itens</h3>
        <div id="cartItemsList">
          <!-- Items via JS -->
        </div>
      </div>
    </div>

    <aside class="cart-summary" id="cartSummary">
      <h3 class="cart-summary-title">Resumo do Pedido</h3>
      
      <div class="cart-coupon">
        <div class="cart-coupon-label"><svg viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg> Cupom</div>
        <input type="text" placeholder="Código do cupom">
        <button class="btn-coupon">Aplicar</button>
      </div>

      <div class="cart-summary-row">
        <span class="label">Subtotal</span>
        <span class="value" id="summarySubtotal">R$ 0,00</span>
      </div>
      <div class="cart-summary-row">
        <span class="label">Descontos</span>
        <span class="value discount" id="summaryDiscount">-R$ 0,00</span>
      </div>
      <div class="cart-summary-row">
        <span class="label">Frete</span>
        <span class="value">A calcular</span>
      </div>

      <div class="cart-summary-total">
        <span class="label">Total</span>
        <span class="value" id="summaryTotal">R$ 0,00</span>
      </div>

      <a href="https://wa.me/5585981113676?text=Olá,%20gostaria%20de%20finalizar%20meu%20pedido." class="btn-checkout" target="_blank">Finalizar Compra <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></a>
      <a href="index.html" class="cart-more-link">Escolher mais produtos</a>

      <div class="cart-consultant">
        <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span class="cart-consultant-label">Código do consultor</span>
      </div>
      <div class="cart-coupon" style="margin-top:8px; border:none; padding:0">
        <input type="text" placeholder="Código">
        <button class="btn-coupon">Aplicar</button>
      </div>
    </aside>
  </div>
</main>
"""

html_cart = head.replace("{TITLE}", "Meu Carrinho") + '\n<body>\n' + top_nav + mobile_nav + cart_html + footer + '<script src="pages.js"></script>\n' + end
with open(os.path.join(base_dir, "carrinho.html"), "w", encoding="utf-8") as f:
    f.write(html_cart)


account_html = """
<div class="breadcrumb container">
  <a href="index.html">Home</a>
  <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
  <span class="current">Minha Conta</span>
</div>

<main class="account-page container">
  <div class="account-layout">
    <div class="account-banner">
      <div class="account-banner-content">
        <img src="logo.png" alt="Farmácia São José" class="account-banner-logo">
        <div class="account-banner-img">
          <img src="assets/images/cat-higiene.png" alt="Produtos">
        </div>
        <p class="account-banner-text">Faça parte do nosso clube de vantagens. Ofertas exclusivas, histórico de pedidos e acompanhamento de entregas diretamente da sua conta.</p>
      </div>
    </div>

    <div class="account-form-area">
      <div class="account-tabs">
        <div class="account-tab active" data-tab="tab-login">Entrar</div>
        <div class="account-tab" data-tab="tab-register">Cadastrar</div>
      </div>

      <!-- LOGIN -->
      <div class="account-panel active" id="tab-login">
        <h2 class="account-form-title">Fazer login</h2>
        <p class="account-form-subtitle">Compre mais rápido e acompanhe seus pedidos.</p>

        <form id="loginForm">
          <div class="account-form-group">
            <label for="loginEmail">E-mail ou CPF</label>
            <input type="text" id="loginEmail" placeholder="ex: seu@email.com" required>
          </div>
          
          <div class="account-form-group">
            <label for="loginPassword">Senha</label>
            <div class="input-wrapper">
              <input type="password" id="loginPassword" placeholder="Digite sua senha" required>
              <div class="input-toggle-password">
                <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
            </div>
            <a href="#" class="account-forgot-link">Esqueceu sua senha?</a>
          </div>

          <button type="submit" class="btn-account-submit">Entrar</button>
        </form>

        <div class="account-divider">ou</div>

        <button class="btn-social-login">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google">
          Entrar com Google
        </button>
      </div>

      <!-- REGISTER -->
      <div class="account-panel" id="tab-register">
        <h2 class="account-form-title">Novo cadastro</h2>
        <p class="account-form-subtitle">Enviaremos um código de acesso para o e-mail cadastrado.</p>

        <form id="registerForm">
          <div class="account-form-group">
            <label for="registerName">Nome Completo</label>
            <input type="text" id="registerName" placeholder="Como devemos chamar você?" required>
          </div>

          <div class="account-form-group">
            <label for="registerEmail">E-mail</label>
            <input type="email" id="registerEmail" placeholder="ex: seu@email.com" required>
          </div>

          <div class="account-form-group">
            <label for="registerPhone">WhatsApp</label>
            <input type="tel" id="registerPhone" placeholder="(85) 99999-9999" required>
          </div>

          <button type="submit" class="btn-account-submit">Enviar Código</button>
        </form>
      </div>
    </div>
  </div>
</main>
"""

html_account = head.replace("{TITLE}", "Minha Conta") + '\n<body>\n' + top_nav + mobile_nav + account_html + footer + '<script src="pages.js"></script>\n' + end
with open(os.path.join(base_dir, "minha-conta.html"), "w", encoding="utf-8") as f:
    f.write(html_account)

print("Geradas todas as páginas com sucesso!")
