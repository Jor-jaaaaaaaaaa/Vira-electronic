// ============================================================
// Vira Electronic - Client Storefront
// Shares localStorage data with admin panel
// ============================================================

// ===== DATA STORE =====
const DB = {
    get(key) {
        try { return JSON.parse(localStorage.getItem('vira_' + key)) || []; }
        catch { return []; }
    },
    set(key, data) { localStorage.setItem('vira_' + key, JSON.stringify(data)); },
    nextId(key) {
        const items = this.get(key);
        return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
    }
};

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('vira_cart') || '[]');
let loggedInMember = JSON.parse(localStorage.getItem('vira_client_user') || 'null');
let currentCategory = '';
let currentSearch = '';
let currentDetailProduct = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderHomePage();
    initHeroSlider();
    restoreSession();
});

// ===== UTILITY =====
function formatCurrency(n) {
    return '฿' + Number(n).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
}

function showToast(msg, type = 'info') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = 'toast toast-' + type + ' show';
    setTimeout(() => t.classList.remove('show'), 3000);
}

function getProductIcon(category) {
    const icons = {
        'เครื่องใช้ไฟฟ้า': 'fa-plug',
        'อุปกรณ์อิเล็กทรอนิกส์': 'fa-microchip',
        'อุปกรณ์เสริม': 'fa-headphones',
        'สายไฟ/สายเคเบิล': 'fa-ethernet'
    };
    return icons[category] || 'fa-box';
}

function getStatusBadge(status) {
    const map = {
        'รอจัดส่ง': 'badge-pending',
        'จัดส่งแล้ว': 'badge-shipped',
        'เสร็จสิ้น': 'badge-success',
        'ยกเลิก': 'badge-cancelled'
    };
    return `<span class="badge ${map[status] || 'badge-pending'}">${status}</span>`;
}

function getMemberName(id) {
    const m = DB.get('members').find(m => m.id === id);
    return m ? m.firstName + ' ' + m.lastName : '-';
}

function getProductName(id) {
    const p = DB.get('products').find(p => p.id === id);
    return p ? p.name : '-';
}

// ===== PAGES =====
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + page);
    if (el) el.classList.add('active');
    window.scrollTo(0, 0);
    closeCategoryDropdown();
    closeAccountMenu();

    if (page === 'orders') renderMyOrders();
    if (page === 'cart') renderCart();
}

function goHome() {
    showPage('home');
    renderHomePage();
}

// ===== HERO SLIDER =====
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('heroDots');
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    });
    setInterval(() => {
        const active = document.querySelector('.hero-slide.active');
        const idx = Array.from(slides).indexOf(active);
        goToSlide((idx + 1) % slides.length);
    }, 5000);
}

function goToSlide(i) {
    document.querySelectorAll('.hero-slide').forEach((s, idx) => {
        s.classList.toggle('active', idx === i);
    });
    document.querySelectorAll('.hero-dot').forEach((d, idx) => {
        d.classList.toggle('active', idx === i);
    });
}

// ===== CATEGORY DROPDOWN =====
function toggleCategoryDropdown() {
    document.getElementById('categoryDropdown').classList.toggle('show');
}
function closeCategoryDropdown() {
    document.getElementById('categoryDropdown').classList.remove('show');
}
document.addEventListener('click', e => {
    if (!e.target.closest('.nav-category-btn') && !e.target.closest('.nav-category-dropdown')) {
        closeCategoryDropdown();
    }
    if (!e.target.closest('#accountBtn') && !e.target.closest('.account-dropdown')) {
        closeAccountMenu();
    }
});

// ===== ACCOUNT =====
function toggleAccountMenu() {
    document.getElementById('accountDropdown').classList.toggle('show');
}
function closeAccountMenu() {
    document.getElementById('accountDropdown').classList.remove('show');
}

function restoreSession() {
    if (loggedInMember) {
        showLoggedInState();
    }
}

function showLoggedInState() {
    document.getElementById('guestMenu').style.display = 'none';
    document.getElementById('memberMenu').style.display = 'block';
    document.getElementById('memberDisplayName').textContent = loggedInMember.firstName + ' ' + loggedInMember.lastName;
    document.getElementById('accountLabel').textContent = loggedInMember.firstName;
}

function handleClientLogin(e) {
    e.preventDefault();
    const username = document.getElementById('cLoginUser').value.trim();
    const password = document.getElementById('cLoginPass').value;
    const members = DB.get('members');
    const member = members.find(m => m.username === username && m.password === password && m.status === 'active');
    if (member) {
        loggedInMember = member;
        localStorage.setItem('vira_client_user', JSON.stringify(member));
        showLoggedInState();
        closeAccountMenu();
        showToast('ยินดีต้อนรับ, ' + member.firstName, 'success');
    } else {
        showToast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 'error');
    }
}

function clientLogout() {
    loggedInMember = null;
    localStorage.removeItem('vira_client_user');
    document.getElementById('guestMenu').style.display = 'block';
    document.getElementById('memberMenu').style.display = 'none';
    document.getElementById('accountLabel').textContent = 'เข้าสู่ระบบ';
    closeAccountMenu();
    showToast('ออกจากระบบแล้ว', 'info');
    document.getElementById('clientLoginForm').reset();
}

function openRegisterModal() {
    closeAccountMenu();
    document.getElementById('registerModal').classList.add('show');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

function handleClientRegister(e) {
    e.preventDefault();
    const members = DB.get('members');
    const username = document.getElementById('regUser').value.trim();

    const allUsers = [...DB.get('users'), ...members];
    if (allUsers.some(u => u.username === username)) {
        showToast('ชื่อผู้ใช้งานนี้ถูกใช้แล้ว', 'error');
        return;
    }

    const newMember = {
        id: DB.nextId('members'),
        firstName: document.getElementById('regFirst').value.trim(),
        lastName: document.getElementById('regLast').value.trim(),
        email: document.getElementById('regEmail').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        address: document.getElementById('regAddr').value.trim(),
        username: username,
        password: document.getElementById('regPass').value,
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0]
    };

    members.push(newMember);
    DB.set('members', members);
    closeModal('registerModal');
    showToast('ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ', 'success');
}

// ===== RENDER HOME PAGE =====
function renderHomePage() {
    const products = DB.get('products');

    // Featured - all products
    document.getElementById('featuredProducts').innerHTML = products.map(p => productCardHtml(p)).join('');

    // By category
    const electrical = products.filter(p => p.category === 'เครื่องใช้ไฟฟ้า');
    document.getElementById('catElectrical').innerHTML = electrical.map(p => productCardHtml(p)).join('')
        || '<p style="color:var(--gray-400)">ไม่มีสินค้าในหมวดหมู่นี้</p>';

    const electronics = products.filter(p => p.category === 'อุปกรณ์อิเล็กทรอนิกส์');
    document.getElementById('catElectronics').innerHTML = electronics.map(p => productCardHtml(p)).join('')
        || '<p style="color:var(--gray-400)">ไม่มีสินค้าในหมวดหมู่นี้</p>';
}

// ===== PRODUCT CARD HTML =====
function productCardHtml(p) {
    const discount = Math.round(((p.cost * 1.8 - p.price) / (p.cost * 1.8)) * 100);
    const fakeOriginal = Math.round(p.price * 1.15);
    const discountPct = Math.round(((fakeOriginal - p.price) / fakeOriginal) * 100);
    const isLowStock = p.stock <= p.reorderPoint;

    return `
    <div class="product-card" onclick="viewProduct(${p.id})">
        <div class="product-card-image">
            <i class="fas ${getProductIcon(p.category)} icon-${p.category}"></i>
            ${discountPct > 0 ? `<span class="discount-badge">-${discountPct}%</span>` : ''}
            <span class="stock-badge ${isLowStock ? 'stock-low' : 'stock-ok'}">
                ${isLowStock ? 'เหลือน้อย' : 'มีสินค้า'}
            </span>
        </div>
        <div class="product-card-body">
            <div class="product-card-category">${escapeHtml(p.category)}</div>
            <div class="product-card-name">${escapeHtml(p.name)}</div>
            <div class="product-card-specs">${escapeHtml(p.brand || '')} ${p.description ? '| ' + escapeHtml(p.description).substring(0, 40) : ''}</div>
            <div class="product-card-pricing">
                <span class="product-card-price">${formatCurrency(p.price)}</span>
                ${discountPct > 0 ? `<span class="product-card-original">${formatCurrency(fakeOriginal)}</span>` : ''}
            </div>
            <div class="product-card-actions" onclick="event.stopPropagation()">
                <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">
                    <i class="fas fa-cart-plus"></i> ตะกร้า
                </button>
                <button class="btn btn-accent btn-sm" onclick="quickBuy(${p.id})">
                    <i class="fas fa-bolt"></i> ซื้อเลย
                </button>
            </div>
        </div>
    </div>`;
}

// ===== PRODUCTS LISTING =====
function showAllProducts() {
    currentCategory = '';
    currentSearch = '';
    renderProductsPage();
    showPage('products');
    document.getElementById('breadcrumbCategory').textContent = 'สินค้าทั้งหมด';
    highlightSidebarCategory('');
}

function filterByCategory(cat) {
    currentCategory = cat;
    currentSearch = '';
    renderProductsPage();
    showPage('products');
    document.getElementById('breadcrumbCategory').textContent = cat || 'สินค้าทั้งหมด';
    highlightSidebarCategory(cat);
    closeCategoryDropdown();
}

function sidebarFilter(el, cat) {
    currentCategory = cat;
    renderProductsPage();
    document.getElementById('breadcrumbCategory').textContent = cat || 'สินค้าทั้งหมด';
    highlightSidebarCategory(cat);
}

function highlightSidebarCategory(cat) {
    document.querySelectorAll('.category-list a').forEach(a => {
        a.classList.toggle('active', a.dataset.cat === cat);
    });
}

function handleSearch(e) {
    if (e.key === 'Enter') {
        currentSearch = document.getElementById('searchInput').value.trim().toLowerCase();
        currentCategory = '';
        renderProductsPage();
        showPage('products');
        document.getElementById('breadcrumbCategory').textContent = 'ค้นหา: "' + currentSearch + '"';
    }
}

function applySort() {
    renderProductsPage();
}

function renderProductsPage() {
    let products = DB.get('products');

    // Filter
    if (currentCategory) {
        products = products.filter(p => p.category === currentCategory);
    }
    if (currentSearch) {
        products = products.filter(p =>
            p.name.toLowerCase().includes(currentSearch) ||
            p.code.toLowerCase().includes(currentSearch) ||
            (p.brand || '').toLowerCase().includes(currentSearch) ||
            (p.description || '').toLowerCase().includes(currentSearch)
        );
    }

    // Sort
    const sort = document.getElementById('sortSelect').value;
    switch (sort) {
        case 'price-asc': products.sort((a, b) => a.price - b.price); break;
        case 'price-desc': products.sort((a, b) => b.price - a.price); break;
        case 'name-asc': products.sort((a, b) => a.name.localeCompare(b.name, 'th')); break;
    }

    document.getElementById('productsCount').textContent = products.length + ' สินค้า';
    document.getElementById('productsGrid').innerHTML = products.map(p => productCardHtml(p)).join('');
    document.getElementById('noProducts').style.display = products.length ? 'none' : 'block';
    document.getElementById('productsGrid').style.display = products.length ? 'grid' : 'none';
}

// ===== PRODUCT DETAIL =====
function viewProduct(id) {
    const products = DB.get('products');
    const p = products.find(p => p.id === id);
    if (!p) return;

    currentDetailProduct = p;
    const fakeOriginal = Math.round(p.price * 1.15);
    const discountPct = Math.round(((fakeOriginal - p.price) / fakeOriginal) * 100);

    document.getElementById('detailBreadcrumb').textContent = p.name;
    document.getElementById('detailCategory').textContent = p.category;
    document.getElementById('detailName').textContent = p.name;
    document.getElementById('detailBrand').textContent = p.brand || '-';
    document.getElementById('detailCode').textContent = p.code;
    document.getElementById('detailPrice').textContent = formatCurrency(p.price);
    document.getElementById('detailDesc').textContent = p.description || 'ไม่มีรายละเอียดเพิ่มเติม';
    document.getElementById('detailQty').value = 1;

    // Original price & discount
    if (discountPct > 0) {
        document.getElementById('detailOriginal').textContent = formatCurrency(fakeOriginal);
        document.getElementById('detailDiscountTag').textContent = '-' + discountPct + '%';
        document.getElementById('detailDiscountTag').style.display = 'inline';
        document.getElementById('detailBadge').innerHTML = `<span class="discount-badge" style="background:var(--accent);color:#fff;padding:6px 14px;border-radius:6px;font-size:14px;font-weight:700">-${discountPct}%</span>`;
    } else {
        document.getElementById('detailOriginal').textContent = '';
        document.getElementById('detailDiscountTag').style.display = 'none';
        document.getElementById('detailBadge').innerHTML = '';
    }

    // Stock
    const isLow = p.stock <= p.reorderPoint;
    if (p.stock <= 0) {
        document.getElementById('detailStock').innerHTML = '<span class="badge badge-cancelled">สินค้าหมด</span>';
        document.getElementById('addToCartBtn').disabled = true;
        document.getElementById('buyNowBtn').disabled = true;
    } else {
        document.getElementById('detailStock').innerHTML = `<span class="badge ${isLow ? 'badge-pending' : 'badge-success'}">${isLow ? 'เหลือน้อย (' + p.stock + ' ชิ้น)' : 'มีสินค้า (' + p.stock + ' ชิ้น)'}</span>`;
        document.getElementById('addToCartBtn').disabled = false;
        document.getElementById('buyNowBtn').disabled = false;
    }

    // Image icon
    document.getElementById('detailImage').innerHTML = `<i class="fas ${getProductIcon(p.category)}" style="font-size:120px;color:var(--gray-300)"></i>`;

    showPage('detail');
}

function changeDetailQty(delta) {
    const input = document.getElementById('detailQty');
    let val = parseInt(input.value) || 1;
    val = Math.max(1, val + delta);
    if (currentDetailProduct) val = Math.min(val, currentDetailProduct.stock);
    input.value = val;
}

function addToCartFromDetail() {
    if (!currentDetailProduct) return;
    const qty = parseInt(document.getElementById('detailQty').value) || 1;
    addToCart(currentDetailProduct.id, qty);
}

function buyNow() {
    if (!currentDetailProduct) return;
    const qty = parseInt(document.getElementById('detailQty').value) || 1;
    addToCart(currentDetailProduct.id, qty);
    openCart();
}

// ===== CART =====
function addToCart(productId, qty = 1) {
    const products = DB.get('products');
    const p = products.find(p => p.id === productId);
    if (!p) return;

    if (p.stock <= 0) {
        showToast('สินค้าหมด', 'error');
        return;
    }

    const existing = cart.find(c => c.productId === productId);
    if (existing) {
        const newQty = existing.qty + qty;
        if (newQty > p.stock) {
            showToast('สต็อกไม่เพียงพอ (คงเหลือ: ' + p.stock + ')', 'error');
            return;
        }
        existing.qty = newQty;
    } else {
        if (qty > p.stock) {
            showToast('สต็อกไม่เพียงพอ (คงเหลือ: ' + p.stock + ')', 'error');
            return;
        }
        cart.push({ productId, qty, price: p.price });
    }

    saveCart();
    showToast('เพิ่ม "' + p.name + '" ในตะกร้าแล้ว', 'success');
}

function quickBuy(productId) {
    addToCart(productId, 1);
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(c => c.productId !== productId);
    saveCart();
    renderCart();
}

function updateCartQty(productId, newQty) {
    const products = DB.get('products');
    const p = products.find(p => p.id === productId);
    const item = cart.find(c => c.productId === productId);
    if (!item || !p) return;

    if (newQty <= 0) {
        removeFromCart(productId);
        return;
    }
    if (newQty > p.stock) {
        showToast('สต็อกไม่เพียงพอ', 'error');
        return;
    }
    item.qty = newQty;
    saveCart();
    renderCart();
}

function saveCart() {
    localStorage.setItem('vira_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const total = cart.reduce((s, c) => s + c.qty, 0);
    document.getElementById('cartCount').textContent = total;
}

function openCart() {
    renderCart();
    showPage('cart');
}

function renderCart() {
    const products = DB.get('products');
    const container = document.getElementById('cartItems');
    const summary = document.getElementById('cartSummary');
    const empty = document.getElementById('cartEmpty');

    if (cart.length === 0) {
        container.innerHTML = '';
        container.appendChild(createCartEmptyEl());
        summary.style.display = 'none';
        return;
    }

    let totalItems = 0;
    let subtotal = 0;

    let html = '';
    cart.forEach(item => {
        const p = products.find(p => p.id === item.productId);
        if (!p) return;
        const lineTotal = item.qty * p.price;
        totalItems += item.qty;
        subtotal += lineTotal;

        html += `
        <div class="cart-item">
            <div class="cart-item-image">
                <i class="fas ${getProductIcon(p.category)}"></i>
            </div>
            <div class="cart-item-info">
                <h4>${escapeHtml(p.name)}</h4>
                <small>${escapeHtml(p.code)} | ${escapeHtml(p.category)}</small>
                <div class="cart-item-price">${formatCurrency(lineTotal)}</div>
                <div class="cart-item-controls">
                    <div class="qty-control">
                        <button onclick="updateCartQty(${p.id}, ${item.qty - 1})"><i class="fas fa-minus"></i></button>
                        <input type="number" value="${item.qty}" min="1" max="${p.stock}" onchange="updateCartQty(${p.id}, parseInt(this.value))">
                        <button onclick="updateCartQty(${p.id}, ${item.qty + 1})"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${p.id})" title="ลบ">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </div>`;
    });

    container.innerHTML = html;

    const shipping = subtotal >= 1000 ? 0 : 50;
    const total = subtotal + shipping;

    document.getElementById('summaryItems').textContent = totalItems + ' ชิ้น';
    document.getElementById('summarySubtotal').textContent = formatCurrency(subtotal);
    document.getElementById('summaryShipping').textContent = shipping === 0 ? 'ฟรี' : formatCurrency(shipping);
    document.getElementById('summaryTotal').textContent = formatCurrency(total);
    summary.style.display = 'block';
}

function createCartEmptyEl() {
    const div = document.createElement('div');
    div.className = 'cart-empty';
    div.innerHTML = `
        <i class="fas fa-shopping-cart"></i>
        <p>ตะกร้าสินค้าว่างเปล่า</p>
        <button class="btn btn-primary" onclick="showAllProducts()">เลือกซื้อสินค้า</button>
    `;
    return div;
}

// ===== CHECKOUT =====
function proceedCheckout() {
    if (!loggedInMember) {
        showToast('กรุณาเข้าสู่ระบบก่อนสั่งซื้อ', 'error');
        toggleAccountMenu();
        return;
    }
    if (cart.length === 0) return;

    // Pre-fill form
    document.getElementById('coFirstName').value = loggedInMember.firstName || '';
    document.getElementById('coLastName').value = loggedInMember.lastName || '';
    document.getElementById('coEmail').value = loggedInMember.email || '';
    document.getElementById('coPhone').value = loggedInMember.phone || '';
    document.getElementById('coAddress').value = loggedInMember.address || '';

    // Render checkout items
    const products = DB.get('products');
    let total = 0;
    let itemsHtml = '';
    cart.forEach(item => {
        const p = products.find(p => p.id === item.productId);
        if (!p) return;
        const line = item.qty * p.price;
        total += line;
        itemsHtml += `
            <div class="checkout-item">
                <span>${escapeHtml(p.name)} x${item.qty}</span>
                <strong>${formatCurrency(line)}</strong>
            </div>`;
    });

    const shipping = total >= 1000 ? 0 : 50;
    total += shipping;

    document.getElementById('checkoutItemsList').innerHTML = itemsHtml +
        `<div class="checkout-item"><span>ค่าจัดส่ง</span><strong>${shipping === 0 ? 'ฟรี' : formatCurrency(shipping)}</strong></div>`;
    document.getElementById('checkoutTotal').textContent = formatCurrency(total);

    showPage('checkout');
}

function placeOrder(e) {
    e.preventDefault();
    if (!loggedInMember || cart.length === 0) return;

    const products = DB.get('products');
    const orders = DB.get('orders');

    // Build items & deduct stock
    const orderItems = [];
    let total = 0;

    for (const item of cart) {
        const pIdx = products.findIndex(p => p.id === item.productId);
        if (pIdx === -1) continue;
        const p = products[pIdx];

        if (item.qty > p.stock) {
            showToast(`สินค้า "${p.name}" สต็อกไม่เพียงพอ (คงเหลือ: ${p.stock})`, 'error');
            return;
        }

        orderItems.push({ productId: p.id, qty: item.qty, price: p.price });
        total += item.qty * p.price;
        products[pIdx].stock -= item.qty;
    }

    const shipping = total >= 1000 ? 0 : 50;
    total += shipping;

    DB.set('products', products);

    const orderNo = 'ORD-' + new Date().getFullYear() + '-' + String(DB.nextId('orders')).padStart(3, '0');

    const newOrder = {
        id: DB.nextId('orders'),
        orderNo: orderNo,
        memberId: loggedInMember.id,
        date: new Date().toISOString().split('T')[0],
        address: document.getElementById('coAddress').value.trim(),
        items: orderItems,
        total: total,
        status: 'รอจัดส่ง',
        courier: '',
        tracking: '',
        shipDate: '',
        notes: ''
    };

    orders.push(newOrder);
    DB.set('orders', orders);

    // Clear cart
    cart = [];
    saveCart();

    // Show success
    document.getElementById('successOrderNo').textContent = orderNo;
    showPage('success');
    showToast('สั่งซื้อสำเร็จ! เลขที่ ' + orderNo, 'success');
}

// ===== MY ORDERS =====
function renderMyOrders() {
    if (!loggedInMember) {
        document.getElementById('myOrdersList').innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-lock"></i>
                <p>กรุณาเข้าสู่ระบบเพื่อดูคำสั่งซื้อ</p>
            </div>`;
        return;
    }

    const search = (document.getElementById('myOrderSearch')?.value || '').toLowerCase();
    const orders = DB.get('orders')
        .filter(o => o.memberId === loggedInMember.id)
        .filter(o => !search || o.orderNo.toLowerCase().includes(search))
        .sort((a, b) => b.id - a.id);

    if (orders.length === 0) {
        document.getElementById('myOrdersList').innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-box-open"></i>
                <p>ยังไม่มีคำสั่งซื้อ</p>
                <button class="btn btn-primary" onclick="showAllProducts()">เลือกซื้อสินค้า</button>
            </div>`;
        return;
    }

    document.getElementById('myOrdersList').innerHTML = orders.map(o => {
        const itemNames = o.items.map(i => getProductName(i.productId) + ' x' + i.qty).join(', ');
        return `
        <div class="order-card">
            <div class="order-card-header">
                <strong><i class="fas fa-receipt"></i> ${escapeHtml(o.orderNo)}</strong>
                <span>${o.date}</span>
                ${getStatusBadge(o.status)}
            </div>
            <div class="order-card-body">
                <div class="order-card-items">${escapeHtml(itemNames)}</div>
                ${o.tracking ? `<div style="font-size:13px;color:var(--info)"><i class="fas fa-truck"></i> ${escapeHtml(o.courier)} - ${escapeHtml(o.tracking)}</div>` : ''}
            </div>
            <div class="order-card-footer">
                <span class="order-total">${formatCurrency(o.total)}</span>
                <span style="font-size:13px;color:var(--gray-500)">${o.items.length} รายการ</span>
            </div>
        </div>`;
    }).join('');
}
