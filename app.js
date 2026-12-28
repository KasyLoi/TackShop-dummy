'use strict';

// Konstanta & State
const CART_STORAGE_KEY = 'tacshop_cart';
let activeCategory = 'all';
let searchQuery = '';
let cart = loadCart();
let toastTimer = null;

// Elemen DOM utama
const backdrop = document.getElementById('backdrop');
const cartDrawer = document.getElementById('cartDrawer');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const orderSuccess = document.getElementById('orderSuccess');
const mainNav = document.getElementById('mainNav');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const searchInput = document.getElementById('searchInput');
const toastEl = document.getElementById('toast');

const buyerNameInput = document.getElementById('buyerName');
const buyerPhoneInput = document.getElementById('buyerPhone');
const buyerAddressInput = document.getElementById('buyerAddress');

const errName = document.getElementById('errName');
const errPhone = document.getElementById('errPhone');
const errAddress = document.getElementById('errAddress');

// Helper keamanan teks & URL gambar
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeImageUrl(path) {
  return String(path)
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

// Helper format Rupiah
function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);
}

// Helper baca & simpan keranjang secara aman
function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getCategoryName(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  return cat ? cat.name : id;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => (
      item &&
      typeof item.id === 'string' &&
      Number.isInteger(item.qty) &&
      item.qty > 0 &&
      Boolean(getProduct(item.id))
    ));
  } catch (err) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    // Abaikan jika penyimpanan browser dinonaktifkan
  }
}

function getTotalQty() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = getProduct(item.id);
    return sum + (p ? p.priceIDR * item.qty : 0);
  }, 0);
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2600);
}

// Helper fallback saat gambar produk gagal dimuat
function bindImageFallbacks(scope) {
  scope.querySelectorAll('img[data-fallback]').forEach((img) => {
    const markFallback = () => {
      const wrap = img.closest('.product-img-wrap');
      if (wrap) {
        wrap.classList.add('is-fallback');
      } else {
        img.src = safeImageUrl(TACSHOP_LOGO);
      }
    };
    img.addEventListener('error', markFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      markFallback();
    }
  });
}

// Render tombol filter kategori
function renderFilters() {
  const wrap = document.getElementById('filterPills');
  const allBtn = `
    <button
      type="button"
      class="pill ${activeCategory === 'all' ? 'active' : ''}"
      data-cat="all"
      aria-pressed="${activeCategory === 'all'}"
    >Semua (${PRODUCTS.length})</button>`;

  const catBtns = CATEGORIES.map((c) => {
    const count = PRODUCTS.filter((p) => p.category === c.id).length;
    const isActive = activeCategory === c.id;
    return `
      <button
        type="button"
        class="pill ${isActive ? 'active' : ''}"
        data-cat="${escapeHtml(c.id)}"
        aria-pressed="${isActive}"
      >${escapeHtml(c.name)} (${count})</button>`;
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

// Render katalog produk (pencarian & filter)
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const info = document.getElementById('resultsCount');
  const q = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const catName = getCategoryName(p.category).toLowerCase();
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.shortSpec.toLowerCase().includes(q) ||
      catName.includes(q);
    return matchCat && matchSearch;
  });

  info.textContent = `Menampilkan ${filtered.length} dari ${PRODUCTS.length} produk`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p>Produk tidak ditemukan untuk pencarian saat ini.</p>
        <button type="button" class="btn btn-olive" id="resetFilterBtn" style="width:auto;">
          Reset Pencarian & Filter
        </button>
      </div>
    `;
    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        searchQuery = '';
        searchInput.value = '';
        renderFilters();
        renderProducts();
        searchInput.focus();
      });
    }
    return;
  }

  grid.innerHTML = filtered.map((p, index) => {
    const catLabel = getCategoryName(p.category);
    const loadMode = index < 8 ? 'eager' : 'lazy';
    const priority = index < 4 ? ' fetchpriority="high"' : '';
    return `
      <article class="product-card">
        <div class="product-img-wrap">
          <img
            src="${safeImageUrl(p.image)}"
            alt="${escapeHtml(p.name)}"
            class="product-img"
            loading="${loadMode}"${priority}
            decoding="async"
            data-fallback="card"
          />
          <div class="img-fallback" aria-hidden="true">
            <span class="fallback-cat">${escapeHtml(catLabel)}</span>
            <span class="fallback-sku">${escapeHtml(p.sku)}</span>
            <span class="fallback-note">Gambar sedang tidak tersedia</span>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>${escapeHtml(catLabel)}</span>
            <span>${escapeHtml(p.sku)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="product-spec">${escapeHtml(p.shortSpec)}</p>
          <div class="product-footer">
            <span class="product-price">${formatRupiah(p.priceIDR)}</span>
            <button type="button" class="btn btn-olive" data-add="${escapeHtml(p.id)}">+ Keranjang</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  bindImageFallbacks(grid);

  grid.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

// Logika keranjang belanja
function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  openDrawer();
  showToast(`${product.name} ditambahkan ke keranjang.`);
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
  const product = getProduct(id);
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
  if (product) {
    showToast(`${product.name} dihapus dari keranjang.`);
  }
}

function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  saveCart();
  renderCart();
  showToast('Keranjang belanja dikosongkan.');
}

function renderCart() {
  const totalQty = getTotalQty();
  const totalPrice = getCartTotal();

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('cartItemCount').textContent = `${totalQty} item`;
  document.getElementById('cartTotal').textContent = formatRupiah(totalPrice);
  document.getElementById('checkoutTotal').textContent = formatRupiah(totalPrice);

  const openCheckoutBtn = document.getElementById('openCheckoutBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');
  openCheckoutBtn.disabled = cart.length === 0;
  clearCartBtn.disabled = cart.length === 0;

  const container = document.getElementById('cartItems');

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Keranjang masih kosong. Tambahkan produk dari katalog terlebih dahulu.</p>';
    return;
  }

  container.innerHTML = cart.map((item) => {
    const p = getProduct(item.id);
    if (!p) return '';
    const subtotal = p.priceIDR * item.qty;
    return `
      <div class="cart-item">
        <img src="${safeImageUrl(p.image)}" alt="${escapeHtml(p.name)}" data-fallback="thumb" />
        <div class="cart-info">
          <h4>${escapeHtml(p.name)}</h4>
          <div class="cart-unit">${formatRupiah(p.priceIDR)} × ${item.qty}</div>
          <div class="cart-price">Subtotal: ${formatRupiah(subtotal)}</div>
          <div class="cart-actions">
            <div class="qty-box">
              <button type="button" data-dec="${escapeHtml(p.id)}" aria-label="Kurangi jumlah ${escapeHtml(p.name)}">-</button>
              <span>${item.qty}</span>
              <button type="button" data-inc="${escapeHtml(p.id)}" aria-label="Tambah jumlah ${escapeHtml(p.name)}">+</button>
            </div>
            <button type="button" class="remove-btn" data-del="${escapeHtml(p.id)}">Hapus</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  bindImageFallbacks(container);

  container.querySelectorAll('[data-dec]').forEach((b) => {
    b.addEventListener('click', () => updateQty(b.dataset.dec, -1));
  });
  container.querySelectorAll('[data-inc]').forEach((b) => {
    b.addEventListener('click', () => updateQty(b.dataset.inc, 1));
  });
  container.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => removeItem(b.dataset.del));
  });
}

// Navigasi mobile
function closeMobileNav() {
  mainNav.classList.remove('open');
  menuToggleBtn.classList.remove('open');
  menuToggleBtn.setAttribute('aria-expanded', 'false');
}

menuToggleBtn.addEventListener('click', () => {
  const willOpen = !mainNav.classList.contains('open');
  mainNav.classList.toggle('open', willOpen);
  menuToggleBtn.classList.toggle('open', willOpen);
  menuToggleBtn.setAttribute('aria-expanded', String(willOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeMobileNav();
  }
});

// Kontrol Drawer & Modal
function syncOverlayState() {
  const anyOpen = cartDrawer.classList.contains('open') || checkoutModal.classList.contains('open');
  backdrop.classList.toggle('open', anyOpen);
  backdrop.setAttribute('aria-hidden', String(!anyOpen));
  cartDrawer.setAttribute('aria-hidden', String(!cartDrawer.classList.contains('open')));
  checkoutModal.setAttribute('aria-hidden', String(!checkoutModal.classList.contains('open')));
  document.body.classList.toggle('no-scroll', anyOpen);
}

function openDrawer() {
  closeMobileNav();
  checkoutModal.classList.remove('open');
  cartDrawer.classList.add('open');
  syncOverlayState();
}

function closeAll() {
  cartDrawer.classList.remove('open');
  checkoutModal.classList.remove('open');
  syncOverlayState();
}

function clearCheckoutErrors() {
  errName.textContent = '';
  errPhone.textContent = '';
  errAddress.textContent = '';
  buyerNameInput.classList.remove('input-error');
  buyerPhoneInput.classList.remove('input-error');
  buyerAddressInput.classList.remove('input-error');
  buyerNameInput.removeAttribute('aria-invalid');
  buyerPhoneInput.removeAttribute('aria-invalid');
  buyerAddressInput.removeAttribute('aria-invalid');
}

function setFieldError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle('input-error', Boolean(message));
  if (message) {
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.removeAttribute('aria-invalid');
  }
}

function generateOrderCode() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `TS-${y}${m}${d}-${rand}`;
}

// Event tombol overlay
document.getElementById('openCartBtn').addEventListener('click', openDrawer);
document.getElementById('closeCartBtn').addEventListener('click', closeAll);
document.getElementById('closeCheckoutBtn').addEventListener('click', closeAll);
document.getElementById('doneOrderBtn').addEventListener('click', closeAll);
document.getElementById('clearCartBtn').addEventListener('click', clearCart);
backdrop.addEventListener('click', closeAll);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAll();
    closeMobileNav();
  }
});

// Buka Modal Checkout
document.getElementById('openCheckoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Keranjang masih kosong. Tambahkan produk terlebih dahulu.');
    return;
  }

  const summaryList = document.getElementById('orderSummary');
  summaryList.innerHTML = cart.map((item) => {
    const p = getProduct(item.id);
    if (!p) return '';
    return `
      <li>
        <span>${escapeHtml(p.name)} (×${item.qty})</span>
        <strong>${formatRupiah(p.priceIDR * item.qty)}</strong>
      </li>
    `;
  }).join('');

  document.getElementById('summaryCount').textContent = `${getTotalQty()} item`;
  clearCheckoutErrors();
  checkoutForm.hidden = false;
  orderSuccess.hidden = true;
  cartDrawer.classList.remove('open');
  checkoutModal.classList.add('open');
  syncOverlayState();
  buyerNameInput.focus();
});

// Bersihkan pesan error saat pengguna mengetik ulang
buyerNameInput.addEventListener('input', () => setFieldError(buyerNameInput, errName, ''));
buyerPhoneInput.addEventListener('input', () => setFieldError(buyerPhoneInput, errPhone, ''));
buyerAddressInput.addEventListener('input', () => setFieldError(buyerAddressInput, errAddress, ''));

// Validasi & submit checkout (menampilkan layar konfirmasi #orderSuccess)
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = buyerNameInput.value.trim();
  const rawPhone = buyerPhoneInput.value.trim();
  const normalizedPhone = rawPhone.replace(/[\s-]/g, '').replace(/^\+62/, '0');
  const address = buyerAddressInput.value.trim();

  clearCheckoutErrors();
  let valid = true;

  if (name === '') {
    setFieldError(buyerNameInput, errName, 'Nama lengkap wajib diisi.');
    valid = false;
  } else if (name.length < 3) {
    setFieldError(buyerNameInput, errName, 'Nama lengkap minimal 3 karakter.');
    valid = false;
  }

  const phoneRegex = /^[0-9]{10,14}$/;
  if (rawPhone === '') {
    setFieldError(buyerPhoneInput, errPhone, 'Nomor HP / WhatsApp wajib diisi.');
    valid = false;
  } else if (!phoneRegex.test(normalizedPhone)) {
    setFieldError(buyerPhoneInput, errPhone, 'Masukkan nomor HP yang valid (10–14 digit angka, contoh: 081234567890).');
    valid = false;
  }

  if (address === '') {
    setFieldError(buyerAddressInput, errAddress, 'Alamat pengiriman wajib diisi.');
    valid = false;
  } else if (address.length < 10) {
    setFieldError(buyerAddressInput, errAddress, 'Alamat terlalu singkat, mohon lengkapi (minimal 10 karakter).');
    valid = false;
  }

  if (!valid) {
    const firstInvalid = checkoutForm.querySelector('.input-error');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const orderCode = generateOrderCode();
  const totalQty = getTotalQty();
  const totalText = formatRupiah(getCartTotal());

  document.getElementById('orderCode').textContent = orderCode;
  document.getElementById('orderSuccessText').textContent =
    `Terima kasih, ${name}. Pesanan simulasi Anda telah dicatat tanpa transaksi pembayaran nyata.`;

  document.getElementById('orderReceipt').innerHTML = `
    <div><span>Nama Penerima</span><strong>${escapeHtml(name)}</strong></div>
    <div><span>No. HP / WhatsApp</span><strong>${escapeHtml(rawPhone)}</strong></div>
    <div><span>Alamat</span><strong>${escapeHtml(address)}</strong></div>
    <div><span>Jumlah Barang</span><strong>${totalQty} item</strong></div>
    <div><span>Total Pembayaran</span><strong>${totalText}</strong></div>
  `;

  cart = [];
  saveCart();
  renderCart();
  checkoutForm.reset();

  checkoutForm.hidden = true;
  orderSuccess.hidden = false;
  showToast(`Pesanan ${orderCode} berhasil dicatat.`);
});

// Event pencarian produk
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Inisialisasi awal
renderFilters();
renderProducts();
renderCart();