// Data & State
let activeCategory = 'all';
let searchQuery = '';
let cart = JSON.parse(localStorage.getItem('tacshop_cart') || '[]');

// Helper Format Rupiah
function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);
}

function saveCart() {
  localStorage.setItem('tacshop_cart', JSON.stringify(cart));
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getCategoryName(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  return cat ? cat.name : id;
}

//Render Tombol Filter Kategori
function renderFilters() {
  const wrap = document.getElementById('filterPills');
  const allBtn = `<button type="button" class="pill ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">Semua (${PRODUCTS.length})</button>`;
  const catBtns = CATEGORIES.map((c) => {
    const count = PRODUCTS.filter((p) => p.category === c.id).length;
    return `<button type="button" class="pill ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name} (${count})</button>`;
  }).join('');

  wrap.innerHTML = allBtn + catBtns;

  wrap.querySelectorAll('.pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderProducts();
    });
  });
}

//Render Katalog Produk (dengan Pencarian & Filter)
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const info = document.getElementById('resultsCount');
  const q = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.shortSpec.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  info.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS.length} produk`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">Produk tidak ditemukan. Coba kata kunci lain.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => `
    <article class="product-card">
      <img src="${encodeURI(p.image)}" alt="${p.name}" class="product-img" loading="lazy" />
      <div class="product-body">
        <div class="product-meta">
          <span>${getCategoryName(p.category)}</span>
          <span>${p.sku}</span>
        </div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-spec">${p.shortSpec}</p>
        <div class="product-footer">
          <span class="product-price">${formatRupiah(p.priceIDR)}</span>
          <button type="button" class="btn btn-olive" data-add="${p.id}">+ Keranjang</button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

//Logika Keranjang Belanja
function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  openDrawer();
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = getProduct(item.id);
    return sum + (p ? p.priceIDR * item.qty : 0);
  }, 0);
}

function renderCart() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;

  const container = document.getElementById('cartItems');
  const totalPrice = getCartTotal();
  document.getElementById('cartTotal').textContent = formatRupiah(totalPrice);
  document.getElementById('checkoutTotal').textContent = formatRupiah(totalPrice);

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#9da095;margin-top:24px;">Keranjang masih kosong.</p>`;
    return;
  }

  container.innerHTML = cart.map((item) => {
    const p = getProduct(item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${encodeURI(p.image)}" alt="${p.name}" />
        <div class="cart-info">
          <h4>${p.name}</h4>
          <div class="cart-price">${formatRupiah(p.priceIDR * item.qty)}</div>
          <div class="cart-actions">
            <div class="qty-box">
              <button type="button" data-dec="${p.id}">-</button>
              <span>${item.qty}</span>
              <button type="button" data-inc="${p.id}">+</button>
            </div>
            <button type="button" class="remove-btn" data-del="${p.id}">Hapus</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-dec]').forEach((b) => b.onclick = () => updateQty(b.dataset.dec, -1));
  container.querySelectorAll('[data-inc]').forEach((b) => b.onclick = () => updateQty(b.dataset.inc, 1));
  container.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => removeItem(b.dataset.del));
}

//Drawer & Modal Checkout + Validasi
const backdrop = document.getElementById('backdrop');
const cartDrawer = document.getElementById('cartDrawer');
const checkoutModal = document.getElementById('checkoutModal');

function openDrawer() {
  backdrop.classList.add('open');
  cartDrawer.classList.add('open');
}

function closeAll() {
  backdrop.classList.remove('open');
  cartDrawer.classList.remove('open');
  checkoutModal.classList.remove('open');
}

document.getElementById('openCartBtn').onclick = openDrawer;
document.getElementById('closeCartBtn').onclick = closeAll;
document.getElementById('closeCheckoutBtn').onclick = closeAll;
document.getElementById('doneOrderBtn').onclick = closeAll;
backdrop.onclick = closeAll;

document.getElementById('openCheckoutBtn').onclick = () => {
  if (cart.length === 0) {
    alert('Keranjang masih kosong. Tambahkan produk terlebih dahulu.');
    return;
  }

  // Render ringkasan pesanan di modal checkout
  const summaryList = document.getElementById('orderSummary');
  summaryList.innerHTML = cart.map((item) => {
    const p = getProduct(item.id);
    if (!p) return '';
    return `
      <li>
        <span>${p.name} (x${item.qty})</span>
        <strong>${formatRupiah(p.priceIDR * item.qty)}</strong>
      </li>
    `;
  }).join('');

  cartDrawer.classList.remove('open');
  document.getElementById('checkoutForm').hidden = false;
  document.getElementById('orderSuccess').hidden = true;
  checkoutModal.classList.add('open');
};

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('buyerName').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();
  const address = document.getElementById('buyerAddress').value.trim();

  const errName = document.getElementById('errName');
  const errPhone = document.getElementById('errPhone');
  const errAddress = document.getElementById('errAddress');

  let valid = true;

  // Reset pesan error sebelum validasi ulang
  errName.textContent = '';
  errPhone.textContent = '';
  errAddress.textContent = '';

  //Validasi Nama Lengkap
  if (name === '') {
    errName.textContent = 'Nama lengkap wajib diisi.';
    valid = false;
  } else if (name.length < 3) {
    errName.textContent = 'Nama lengkap minimal 3 karakter.';
    valid = false;
  }

  //Validasi No. HP / WhatsApp (hanya angka, 10-14 digit)
  const phoneRegex = /^[0-9]{10,14}$/;
  if (phone === '') {
    errPhone.textContent = 'Nomor HP / WhatsApp wajib diisi.';
    valid = false;
  } else if (!phoneRegex.test(phone)) {
    errPhone.textContent = 'Masukkan nomor HP yang valid (10–14 digit angka tanpa spasi).';
    valid = false;
  }

  //Validasi Alamat Pengiriman
  if (address === '') {
    errAddress.textContent = 'Alamat pengiriman wajib diisi.';
    valid = false;
  } else if (address.length < 10) {
    errAddress.textContent = 'Alamat terlalu singkat, mohon lengkapi (minimal 10 karakter).';
    valid = false;
  }

  // Hentikan proses jika ada data yang tidak valid
  if (!valid) return;

  const totalText = formatRupiah(getCartTotal());
  cart = [];
  saveCart();
  renderCart();

  e.target.reset();
  closeAll(); // Menutup form modal checkout

  // Menampilkan pesan berhasil sebagai pop-up
  alert(`Terima kasih, ${name}. Pesanan demo Anda senilai ${totalText} telah dicatat.`);
});

// Event Pencarian
document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Inisialisasi Awal
renderFilters();
renderProducts();
renderCart();