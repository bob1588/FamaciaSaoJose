import os

base_dir = r'c:\Users\pcbob\Documents\sites\FamaciaSaoJose'
fpath = os.path.join(base_dir, 'index.html')

with open(fpath, 'r', encoding='utf-8') as f:
    text = f.read()

# Update topbar
text = text.replace('href="#destaques" class="topbar-link"', 'href="ofertas.html" class="topbar-link"')

# Update header actions
text = text.replace('href="#contato" class="header-action"', 'href="minha-conta.html" class="header-action"')
text = text.replace('id="cartBtn"', 'id="cartBtn" onclick="window.location.href=\'carrinho.html\'" style="cursor:pointer;"')

# Update catnav
text = text.replace('href="#destaques" class="catnav-link highlight"', 'href="ofertas.html" class="catnav-link highlight"')
text = text.replace('href="#departamentos" class="catnav-link">Medicamentos', 'href="medicamentos.html" class="catnav-link">Medicamentos')
text = text.replace('href="#departamentos" class="catnav-link">Cosméticos', 'href="cosmeticos.html" class="catnav-link">Cosméticos')
text = text.replace('href="#departamentos" class="catnav-link">Higiene', 'href="higiene.html" class="catnav-link">Higiene')
text = text.replace('href="#departamentos" class="catnav-link">Prod', 'href="ortopedicos.html" class="catnav-link">Prod')
text = text.replace('href="#departamentos" class="catnav-link">Alimentos', 'href="alimentos.html" class="catnav-link">Alimentos')
text = text.replace('href="#departamentos" class="catnav-link">Vida', 'href="vida-saudavel.html" class="catnav-link">Vida')

# Update mobile nav
text = text.replace('href="#destaques" class="nav-mobile-link"', 'href="ofertas.html" class="nav-mobile-link"')

# Update Hero btn
text = text.replace('href="#destaques" class="hero-banner-btn"', 'href="ofertas.html" class="hero-banner-btn"')

# Update Dept grid
text = text.replace('href="#destaques"', 'href="ofertas.html"')

# Update footer links
text = text.replace('href="#departamentos" class="footer-link">Medicamentos', 'href="medicamentos.html" class="footer-link">Medicamentos')
text = text.replace('href="#departamentos" class="footer-link">Cosméticos', 'href="cosmeticos.html" class="footer-link">Cosméticos')
text = text.replace('href="#departamentos" class="footer-link">Higiene', 'href="higiene.html" class="footer-link">Higiene')
text = text.replace('href="#departamentos" class="footer-link">Prod', 'href="ortopedicos.html" class="footer-link">Prod')
text = text.replace('href="#departamentos" class="footer-link">Alimentos', 'href="alimentos.html" class="footer-link">Alimentos')

with open(fpath, 'w', encoding='utf-8') as f:
    f.write(text)
print('index.html updated')
