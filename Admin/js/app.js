// ============================================================
// Vira Electronic - ระบบจัดการร้านค้าอิเล็กทรอนิกส์
// ============================================================

// ===== DATA STORE (localStorage-backed) =====
const DB = {
    get(key) {
        try {
            return JSON.parse(localStorage.getItem('vira_' + key)) || [];
        } catch { return []; }
    },
    set(key, data) {
        localStorage.setItem('vira_' + key, JSON.stringify(data));
    },
    nextId(key) {
        const items = this.get(key);
        return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
    }
};

// ===== SEED DATA =====
function seedData() {
    if (localStorage.getItem('vira_seeded')) return;

    DB.set('users', [
        { id: 1, username: 'admin', password: 'admin123', firstName: 'ผู้ดูแล', lastName: 'ระบบ', email: 'admin@vira.com', role: 'admin', status: 'active' },
        { id: 2, username: 'staff1', password: 'staff123', firstName: 'สมชาย', lastName: 'ใจดี', email: 'somchai@vira.com', role: 'staff', status: 'active' }
    ]);

    DB.set('products', [
        { id: 1, code: 'EL001', name: 'พัดลมตั้งพื้น 16 นิ้ว', category: 'เครื่องใช้ไฟฟ้า', brand: 'Hatari', description: 'พัดลมตั้งพื้น 3 ใบพัด', cost: 450, price: 690, stock: 25, reorderPoint: 5 },
        { id: 2, code: 'EL002', name: 'หม้อหุงข้าวไฟฟ้า 1.8L', category: 'เครื่องใช้ไฟฟ้า', brand: 'Sharp', description: 'หม้อหุงข้าว ความจุ 1.8 ลิตร', cost: 650, price: 990, stock: 15, reorderPoint: 3 },
        { id: 3, code: 'EC001', name: 'สายชาร์จ USB-C 1m', category: 'อุปกรณ์เสริม', brand: 'Anker', description: 'สายชาร์จเร็ว USB-C', cost: 80, price: 199, stock: 50, reorderPoint: 10 },
        { id: 4, code: 'EC002', name: 'หูฟังบลูทูธ TWS', category: 'อุปกรณ์อิเล็กทรอนิกส์', brand: 'JBL', description: 'หูฟังไร้สาย Bluetooth 5.0', cost: 890, price: 1490, stock: 8, reorderPoint: 5 },
        { id: 5, code: 'CB001', name: 'สายไฟ VCT 2x1.5 (100m)', category: 'สายไฟ/สายเคเบิล', brand: 'Thai Yazaki', description: 'สายไฟ VCT ขนาด 2x1.5 ตร.มม.', cost: 1200, price: 1890, stock: 3, reorderPoint: 5 },
        { id: 6, code: 'EL003', name: 'เตารีดไอน้ำ', category: 'เครื่องใช้ไฟฟ้า', brand: 'Philips', description: 'เตารีดไอน้ำ 2400W', cost: 550, price: 890, stock: 12, reorderPoint: 3 }
    ]);

    DB.set('members', [
        { id: 1, firstName: 'วิภา', lastName: 'สุขใจ', email: 'wipa@email.com', phone: '081-234-5678', address: '123 ถ.สุขุมวิท กรุงเทพฯ 10110', username: 'wipa', password: 'member123', status: 'active', joinDate: '2025-12-01' },
        { id: 2, firstName: 'ธนา', lastName: 'รวยดี', email: 'thana@email.com', phone: '089-876-5432', address: '456 ถ.เพชรบุรี กรุงเทพฯ 10400', username: 'thana', password: 'member123', status: 'active', joinDate: '2026-01-15' },
        { id: 3, firstName: 'มณี', lastName: 'แก้วใส', email: 'manee@email.com', phone: '092-111-2233', address: '789 ถ.รัชดา กรุงเทพฯ 10310', username: 'manee', password: 'member123', status: 'active', joinDate: '2026-02-20' }
    ]);

    DB.set('inbounds', [
        { id: 1, po: 'PO-2026-001', supplier: 'Hatari Co., Ltd.', date: '2026-02-01', items: [{ productId: 1, qty: 20, cost: 450 }], status: 'received' },
        { id: 2, po: 'PO-2026-002', supplier: 'JBL Thailand', date: '2026-02-15', items: [{ productId: 4, qty: 10, cost: 890 }], status: 'received' }
    ]);

    DB.set('orders', [
        { id: 1, orderNo: 'ORD-2026-001', memberId: 1, date: '2026-03-01', address: '123 ถ.สุขุมวิท กรุงเทพฯ 10110', items: [{ productId: 1, qty: 1, price: 690 }, { productId: 3, qty: 2, price: 199 }], total: 1088, status: 'จัดส่งแล้ว', courier: 'Kerry Express', tracking: 'TH20260301001', shipDate: '2026-03-02', notes: '' },
        { id: 2, orderNo: 'ORD-2026-002', memberId: 2, date: '2026-03-10', address: '456 ถ.เพชรบุรี กรุงเทพฯ 10400', items: [{ productId: 2, qty: 1, price: 990 }], total: 990, status: 'รอจัดส่ง', courier: '', tracking: '', shipDate: '', notes: '' },
        { id: 3, orderNo: 'ORD-2026-003', memberId: 3, date: '2026-03-15', address: '789 ถ.รัชดา กรุงเทพฯ 10310', items: [{ productId: 4, qty: 1, price: 1490 }, { productId: 6, qty: 1, price: 890 }], total: 2380, status: 'รอจัดส่ง', courier: '', tracking: '', shipDate: '', notes: '' }
    ]);

    localStorage.setItem('vira_seeded', 'true');
}

// ===== APP STATE =====
let currentUser = null;
let currentRole = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    seedData();
    setupEventListeners();
});

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Login
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('showRegister').addEventListener('click', e => {
        e.preventDefault();
        openModal('registerModal');
    });
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Sidebar toggle (mobile)
    document.getElementById('sidebarToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', e => {
            e.preventDefault();
            const page = item.dataset.page;
            navigateTo(page);
        });
    });

    // Forms
    document.getElementById('userForm').addEventListener('submit', handleUserSave);
    document.getElementById('productForm').addEventListener('submit', handleProductSave);
    document.getElementById('memberForm').addEventListener('submit', handleMemberSave);
    document.getElementById('inboundForm').addEventListener('submit', handleInboundSave);
    document.getElementById('salesForm').addEventListener('submit', handleSalesSave);
    document.getElementById('fulfillmentForm').addEventListener('submit', handleFulfillmentSave);

    // Search inputs
    document.getElementById('userSearch').addEventListener('input', renderUsersTable);
    document.getElementById('productSearch').addEventListener('input', renderProductsTable);
    document.getElementById('productCategoryFilter').addEventListener('change', renderProductsTable);
    document.getElementById('memberSearch').addEventListener('input', renderMembersTable);
    document.getElementById('inboundSearch').addEventListener('input', renderInboundTable);
    document.getElementById('salesSearch').addEventListener('input', renderSalesTable);
    document.getElementById('salesStatusFilter').addEventListener('change', renderSalesTable);
    document.getElementById('fulfillmentSearch').addEventListener('input', renderFulfillmentTable);
}

// ===== AUTH =====
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Check in users table (admin/staff)
    const users = DB.get('users');
    const user = users.find(u => u.username === username && u.password === password && u.status === 'active');
    if (user) {
        currentUser = user.firstName + ' ' + user.lastName;
        currentRole = user.role;
        showApp();
        return;
    }

    // Check in members table
    const members = DB.get('members');
    const member = members.find(m => m.username === username && m.password === password && m.status === 'active');
    if (member) {
        currentUser = member.firstName + ' ' + member.lastName;
        currentRole = 'member';
        showApp();
        return;
    }

    showToast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 'error');
}

function handleRegister(e) {
    e.preventDefault();
    const members = DB.get('members');
    const username = document.getElementById('regUsername').value.trim();

    // Check duplicate username
    const allUsers = [...DB.get('users'), ...members];
    if (allUsers.some(u => u.username === username)) {
        showToast('ชื่อผู้ใช้งานนี้ถูกใช้แล้ว', 'error');
        return;
    }

    const newMember = {
        id: DB.nextId('members'),
        firstName: document.getElementById('regFirstName').value.trim(),
        lastName: document.getElementById('regLastName').value.trim(),
        email: document.getElementById('regEmail').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        address: document.getElementById('regAddress').value.trim(),
        username: username,
        password: document.getElementById('regPassword').value,
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0]
    };

    members.push(newMember);
    DB.set('members', members);
    closeModal('registerModal');
    document.getElementById('registerForm').reset();
    showToast('ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ', 'success');
}

function handleLogout() {
    currentUser = null;
    currentRole = null;
    document.getElementById('app').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('loginForm').reset();
}

function showApp() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    document.getElementById('currentUser').textContent = currentUser;
    document.getElementById('currentRole').textContent = currentRole;

    // Show/hide nav items based on role
    document.querySelectorAll('.nav-item[data-roles]').forEach(item => {
        const roles = item.dataset.roles.split(',');
        item.style.display = roles.includes(currentRole) ? 'flex' : 'none';
    });

    navigateTo('dashboard');
    showToast('ยินดีต้อนรับ, ' + currentUser, 'success');
}

// ===== NAVIGATION =====
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    // Show target page
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (navItem) navItem.classList.add('active');

    // Close sidebar on mobile
    document.getElementById('sidebar').classList.remove('open');

    // Render page data
    switch (page) {
        case 'dashboard': renderDashboard(); break;
        case 'users': renderUsersTable(); break;
        case 'products': renderProductsTable(); break;
        case 'members': renderMembersTable(); break;
        case 'inbound': renderInboundTable(); break;
        case 'sales': renderSalesTable(); break;
        case 'fulfillment': renderFulfillmentTable(); break;
        case 'history': renderHistoryTable(); break;
        case 'reports': break;
    }
}

// ===== MODAL HELPERS =====
function openModal(modalId, mode) {
    document.getElementById(modalId).style.display = 'flex';
    if (mode === 'add') {
        const form = document.getElementById(modalId).querySelector('form');
        if (form) form.reset();
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal on overlay click
document.addEventListener('click', e => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.style.display = 'none';
    }
});

// ===== TOAST =====
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast toast-' + type + ' show';
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== UTILITY =====
function formatCurrency(n) {
    return '฿' + Number(n).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getMemberName(memberId) {
    const members = DB.get('members');
    const m = members.find(m => m.id === memberId);
    return m ? m.firstName + ' ' + m.lastName : 'ไม่ทราบ';
}

function getProductName(productId) {
    const products = DB.get('products');
    const p = products.find(p => p.id === productId);
    return p ? p.name : 'ไม่ทราบ';
}

function getStatusBadge(status) {
    const map = {
        'active': 'badge-active',
        'inactive': 'badge-inactive',
        'suspended': 'badge-suspended',
        'รอจัดส่ง': 'badge-pending',
        'จัดส่งแล้ว': 'badge-shipped',
        'เสร็จสิ้น': 'badge-success',
        'ยกเลิก': 'badge-cancelled',
        'received': 'badge-received'
    };
    const cls = map[status] || 'badge-pending';
    return `<span class="badge ${cls}">${status}</span>`;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== 4.0 DASHBOARD =====
function renderDashboard() {
    const products = DB.get('products');
    const members = DB.get('members');
    const orders = DB.get('orders');

    document.getElementById('statProducts').textContent = products.length;
    document.getElementById('statMembers').textContent = members.filter(m => m.status === 'active').length;
    document.getElementById('statOrders').textContent = orders.length;
    document.getElementById('statLowStock').textContent = products.filter(p => p.stock <= p.reorderPoint).length;

    // Recent orders
    const recent = [...orders].sort((a, b) => b.id - a.id).slice(0, 5);
    document.getElementById('dashRecentOrders').innerHTML = recent.map(o => `
        <tr>
            <td>${escapeHtml(o.orderNo)}</td>
            <td>${escapeHtml(getMemberName(o.memberId))}</td>
            <td>${formatCurrency(o.total)}</td>
            <td>${getStatusBadge(o.status)}</td>
        </tr>
    `).join('');

    // Low stock
    const lowStock = products.filter(p => p.stock <= p.reorderPoint);
    document.getElementById('dashLowStock').innerHTML = lowStock.map(p => `
        <tr>
            <td>${escapeHtml(p.code)}</td>
            <td>${escapeHtml(p.name)}</td>
            <td><strong style="color:var(--danger)">${p.stock}</strong></td>
            <td>${p.reorderPoint}</td>
        </tr>
    `).join('') || '<tr><td colspan="4" style="text-align:center;color:var(--gray-400)">ไม่มีสินค้าใกล้หมดสต็อก</td></tr>';
}

// ===== 4.1 USER ACCOUNTS =====
function renderUsersTable() {
    const users = DB.get('users');
    const search = document.getElementById('userSearch').value.toLowerCase();
    const filtered = users.filter(u =>
        u.username.toLowerCase().includes(search) ||
        (u.firstName + ' ' + u.lastName).toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search)
    );

    document.getElementById('usersTableBody').innerHTML = filtered.map(u => `
        <tr>
            <td>${u.id}</td>
            <td>${escapeHtml(u.username)}</td>
            <td>${escapeHtml(u.firstName)} ${escapeHtml(u.lastName)}</td>
            <td>${escapeHtml(u.email)}</td>
            <td><span class="role-badge">${u.role}</span></td>
            <td>${getStatusBadge(u.status)}</td>
            <td class="actions">
                <button class="btn btn-sm btn-primary btn-icon" onclick="editUser(${u.id})" title="แก้ไข"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-danger btn-icon" onclick="deleteUser(${u.id})" title="ลบ"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

function editUser(id) {
    const users = DB.get('users');
    const u = users.find(u => u.id === id);
    if (!u) return;
    document.getElementById('userId').value = u.id;
    document.getElementById('userUsername').value = u.username;
    document.getElementById('userPassword').value = '';
    document.getElementById('userFirstName').value = u.firstName;
    document.getElementById('userLastName').value = u.lastName;
    document.getElementById('userEmail').value = u.email;
    document.getElementById('userRole').value = u.role;
    document.getElementById('userStatus').value = u.status;
    document.getElementById('userModalTitle').innerHTML = '<i class="fas fa-user-edit"></i> แก้ไขผู้ใช้งาน';
    openModal('userModal');
}

function handleUserSave(e) {
    e.preventDefault();
    const users = DB.get('users');
    const id = document.getElementById('userId').value;

    const data = {
        username: document.getElementById('userUsername').value.trim(),
        firstName: document.getElementById('userFirstName').value.trim(),
        lastName: document.getElementById('userLastName').value.trim(),
        email: document.getElementById('userEmail').value.trim(),
        role: document.getElementById('userRole').value,
        status: document.getElementById('userStatus').value
    };

    if (id) {
        // Edit
        const idx = users.findIndex(u => u.id === parseInt(id));
        if (idx !== -1) {
            Object.assign(users[idx], data);
            const pw = document.getElementById('userPassword').value;
            if (pw) users[idx].password = pw;
        }
        showToast('แก้ไขผู้ใช้งานสำเร็จ', 'success');
    } else {
        // Add
        const pw = document.getElementById('userPassword').value;
        if (!pw) { showToast('กรุณากรอกรหัสผ่าน', 'error'); return; }

        if (users.some(u => u.username === data.username)) {
            showToast('ชื่อผู้ใช้งานนี้ถูกใช้แล้ว', 'error');
            return;
        }

        data.id = DB.nextId('users');
        data.password = pw;
        users.push(data);
        showToast('เพิ่มผู้ใช้งานสำเร็จ', 'success');
    }

    DB.set('users', users);
    closeModal('userModal');
    renderUsersTable();
}

function deleteUser(id) {
    if (!confirm('ต้องการลบผู้ใช้งานนี้?')) return;
    const users = DB.get('users').filter(u => u.id !== id);
    DB.set('users', users);
    renderUsersTable();
    showToast('ลบผู้ใช้งานสำเร็จ', 'success');
}

// ===== 4.2 PRODUCT CATALOG =====
function renderProductsTable() {
    const products = DB.get('products');
    const search = document.getElementById('productSearch').value.toLowerCase();
    const catFilter = document.getElementById('productCategoryFilter').value;

    const filtered = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search) || p.code.toLowerCase().includes(search);
        const matchCat = !catFilter || p.category === catFilter;
        return matchSearch && matchCat;
    });

    document.getElementById('productsTableBody').innerHTML = filtered.map(p => {
        const stockStatus = p.stock <= p.reorderPoint
            ? '<span class="badge badge-low">ใกล้หมด</span>'
            : '<span class="badge badge-ok">ปกติ</span>';
        return `
        <tr>
            <td>${escapeHtml(p.code)}</td>
            <td>${escapeHtml(p.name)}</td>
            <td>${escapeHtml(p.category)}</td>
            <td>${formatCurrency(p.price)}</td>
            <td><strong>${p.stock}</strong></td>
            <td>${p.reorderPoint}</td>
            <td>${stockStatus}</td>
            <td class="actions">
                <button class="btn btn-sm btn-primary btn-icon" onclick="editProduct(${p.id})" title="แก้ไข"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-danger btn-icon" onclick="deleteProduct(${p.id})" title="ลบ"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`;
    }).join('') || '<tr><td colspan="8" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

function editProduct(id) {
    const products = DB.get('products');
    const p = products.find(p => p.id === id);
    if (!p) return;
    document.getElementById('productId').value = p.id;
    document.getElementById('productCode').value = p.code;
    document.getElementById('productName').value = p.name;
    document.getElementById('productCategory').value = p.category;
    document.getElementById('productBrand').value = p.brand || '';
    document.getElementById('productDescription').value = p.description || '';
    document.getElementById('productCost').value = p.cost;
    document.getElementById('productPrice').value = p.price;
    document.getElementById('productStock').value = p.stock;
    document.getElementById('productReorder').value = p.reorderPoint;
    document.getElementById('productModalTitle').innerHTML = '<i class="fas fa-box"></i> แก้ไขสินค้า';
    openModal('productModal');
}

function handleProductSave(e) {
    e.preventDefault();
    const products = DB.get('products');
    const id = document.getElementById('productId').value;

    const data = {
        code: document.getElementById('productCode').value.trim(),
        name: document.getElementById('productName').value.trim(),
        category: document.getElementById('productCategory').value,
        brand: document.getElementById('productBrand').value.trim(),
        description: document.getElementById('productDescription').value.trim(),
        cost: parseFloat(document.getElementById('productCost').value) || 0,
        price: parseFloat(document.getElementById('productPrice').value) || 0,
        stock: parseInt(document.getElementById('productStock').value) || 0,
        reorderPoint: parseInt(document.getElementById('productReorder').value) || 0
    };

    if (id) {
        const idx = products.findIndex(p => p.id === parseInt(id));
        if (idx !== -1) Object.assign(products[idx], data);
        showToast('แก้ไขสินค้าสำเร็จ', 'success');
    } else {
        data.id = DB.nextId('products');
        products.push(data);
        showToast('เพิ่มสินค้าสำเร็จ', 'success');
    }

    DB.set('products', products);
    closeModal('productModal');
    renderProductsTable();
}

function deleteProduct(id) {
    if (!confirm('ต้องการลบสินค้านี้?')) return;
    const products = DB.get('products').filter(p => p.id !== id);
    DB.set('products', products);
    renderProductsTable();
    showToast('ลบสินค้าสำเร็จ', 'success');
}

// ===== 4.3 MEMBERS =====
function renderMembersTable() {
    const members = DB.get('members');
    const search = document.getElementById('memberSearch').value.toLowerCase();

    const filtered = members.filter(m =>
        (m.firstName + ' ' + m.lastName).toLowerCase().includes(search) ||
        m.email.toLowerCase().includes(search) ||
        m.phone.includes(search)
    );

    document.getElementById('membersTableBody').innerHTML = filtered.map(m => `
        <tr>
            <td>M${String(m.id).padStart(4, '0')}</td>
            <td>${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</td>
            <td>${escapeHtml(m.email)}</td>
            <td>${escapeHtml(m.phone)}</td>
            <td>${m.joinDate}</td>
            <td>${getStatusBadge(m.status)}</td>
            <td class="actions">
                <button class="btn btn-sm btn-primary btn-icon" onclick="editMember(${m.id})" title="แก้ไข"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-warning btn-icon" onclick="toggleMemberStatus(${m.id})" title="ระงับ/เปิดใช้งาน"><i class="fas fa-ban"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

function editMember(id) {
    const members = DB.get('members');
    const m = members.find(m => m.id === id);
    if (!m) return;
    document.getElementById('memberId').value = m.id;
    document.getElementById('memberFirstName').value = m.firstName;
    document.getElementById('memberLastName').value = m.lastName;
    document.getElementById('memberEmail').value = m.email;
    document.getElementById('memberPhone').value = m.phone;
    document.getElementById('memberAddress').value = m.address || '';
    document.getElementById('memberStatus').value = m.status;
    document.getElementById('memberModalTitle').innerHTML = '<i class="fas fa-user-edit"></i> แก้ไขสมาชิก';
    openModal('memberModal');
}

function handleMemberSave(e) {
    e.preventDefault();
    const members = DB.get('members');
    const id = document.getElementById('memberId').value;

    const data = {
        firstName: document.getElementById('memberFirstName').value.trim(),
        lastName: document.getElementById('memberLastName').value.trim(),
        email: document.getElementById('memberEmail').value.trim(),
        phone: document.getElementById('memberPhone').value.trim(),
        address: document.getElementById('memberAddress').value.trim(),
        status: document.getElementById('memberStatus').value
    };

    if (id) {
        const idx = members.findIndex(m => m.id === parseInt(id));
        if (idx !== -1) Object.assign(members[idx], data);
        showToast('แก้ไขข้อมูลสมาชิกสำเร็จ', 'success');
    } else {
        data.id = DB.nextId('members');
        data.joinDate = new Date().toISOString().split('T')[0];
        data.username = 'member' + data.id;
        data.password = 'member123';
        members.push(data);
        showToast('เพิ่มสมาชิกสำเร็จ', 'success');
    }

    DB.set('members', members);
    closeModal('memberModal');
    renderMembersTable();
}

function toggleMemberStatus(id) {
    const members = DB.get('members');
    const m = members.find(m => m.id === id);
    if (!m) return;
    m.status = m.status === 'active' ? 'suspended' : 'active';
    DB.set('members', members);
    renderMembersTable();
    showToast(`สถานะสมาชิกเปลี่ยนเป็น "${m.status === 'active' ? 'ใช้งาน' : 'ระงับ'}"`, 'info');
}

// ===== 4.4 INBOUND ORDERS / RESTOCKING =====
function renderInboundTable() {
    const inbounds = DB.get('inbounds');
    const search = document.getElementById('inboundSearch').value.toLowerCase();

    const filtered = inbounds.filter(i =>
        i.po.toLowerCase().includes(search) ||
        i.supplier.toLowerCase().includes(search)
    );

    document.getElementById('inboundTableBody').innerHTML = filtered.map(i => {
        const totalItems = i.items.reduce((s, item) => s + item.qty, 0);
        const totalCost = i.items.reduce((s, item) => s + (item.qty * item.cost), 0);
        return `
        <tr>
            <td>${escapeHtml(i.po)}</td>
            <td>${escapeHtml(i.supplier)}</td>
            <td>${i.date}</td>
            <td>${totalItems} รายการ</td>
            <td>${formatCurrency(totalCost)}</td>
            <td>${getStatusBadge(i.status)}</td>
            <td class="actions">
                <button class="btn btn-sm btn-primary btn-icon" onclick="viewInbound(${i.id})" title="ดูรายละเอียด"><i class="fas fa-eye"></i></button>
            </td>
        </tr>`;
    }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

function addInboundRow() {
    const products = DB.get('products');
    const options = products.map(p => `<option value="${p.id}">${escapeHtml(p.code)} - ${escapeHtml(p.name)}</option>`).join('');
    const row = document.createElement('div');
    row.className = 'item-row';
    row.innerHTML = `
        <select class="inbound-product" required><option value="">-- เลือกสินค้า --</option>${options}</select>
        <input type="number" class="inbound-qty" placeholder="จำนวน" min="1" required>
        <input type="number" class="inbound-cost" placeholder="ราคาต่อหน่วย" min="0" step="0.01" required>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeItemRow(this)"><i class="fas fa-trash"></i></button>
    `;
    document.getElementById('inboundItems').appendChild(row);
}

function removeItemRow(btn) {
    const list = btn.closest('.items-list');
    if (list.querySelectorAll('.item-row').length > 1) {
        btn.closest('.item-row').remove();
    } else {
        showToast('ต้องมีอย่างน้อย 1 รายการ', 'error');
    }
}

function handleInboundSave(e) {
    e.preventDefault();
    const inbounds = DB.get('inbounds');
    const products = DB.get('products');

    const rows = document.querySelectorAll('#inboundItems .item-row');
    const items = [];
    for (const row of rows) {
        const productId = parseInt(row.querySelector('.inbound-product').value);
        const qty = parseInt(row.querySelector('.inbound-qty').value);
        const cost = parseFloat(row.querySelector('.inbound-cost').value);
        if (!productId || !qty) { showToast('กรุณากรอกข้อมูลให้ครบ', 'error'); return; }
        items.push({ productId, qty, cost });
    }

    const newInbound = {
        id: DB.nextId('inbounds'),
        po: document.getElementById('inboundPO').value.trim(),
        supplier: document.getElementById('inboundSupplier').value.trim(),
        date: document.getElementById('inboundDate').value,
        items: items,
        status: 'received'
    };

    inbounds.push(newInbound);
    DB.set('inbounds', inbounds);

    // Auto-increase inventory
    items.forEach(item => {
        const pIdx = products.findIndex(p => p.id === item.productId);
        if (pIdx !== -1) {
            products[pIdx].stock += item.qty;
        }
    });
    DB.set('products', products);

    closeModal('inboundModal');
    renderInboundTable();
    showToast('บันทึกการสั่งซื้อสำเร็จ - สต็อกถูกอัปเดตแล้ว', 'success');
}

function viewInbound(id) {
    const inbounds = DB.get('inbounds');
    const i = inbounds.find(i => i.id === id);
    if (!i) return;

    let itemsHtml = i.items.map(item => `
        <tr>
            <td>${escapeHtml(getProductName(item.productId))}</td>
            <td>${item.qty}</td>
            <td>${formatCurrency(item.cost)}</td>
            <td>${formatCurrency(item.qty * item.cost)}</td>
        </tr>
    `).join('');

    const total = i.items.reduce((s, item) => s + (item.qty * item.cost), 0);

    document.getElementById('salesDetailContent').innerHTML = `
        <h3>ใบสั่งซื้อ: ${escapeHtml(i.po)}</h3>
        <p><strong>ผู้จัดจำหน่าย:</strong> ${escapeHtml(i.supplier)}</p>
        <p><strong>วันที่:</strong> ${i.date}</p>
        <p><strong>สถานะ:</strong> ${getStatusBadge(i.status)}</p>
        <hr style="margin:12px 0">
        <table class="table">
            <thead><tr><th>สินค้า</th><th>จำนวน</th><th>ราคา/หน่วย</th><th>รวม</th></tr></thead>
            <tbody>${itemsHtml}</tbody>
            <tfoot><tr><td colspan="3" style="text-align:right;font-weight:700">ยอดรวม:</td><td><strong>${formatCurrency(total)}</strong></td></tr></tfoot>
        </table>
    `;
    openModal('salesDetailModal');
}

// Populate product options in inbound modal when opened
const origOpenModal = openModal;
openModal = function(modalId, mode) {
    origOpenModal(modalId, mode);
    if (modalId === 'inboundModal' && mode === 'add') {
        document.getElementById('inboundModalTitle').innerHTML = '<i class="fas fa-truck-loading"></i> บันทึกการสั่งซื้อสินค้า';
        document.getElementById('inboundId').value = '';
        populateInboundProducts();
    }
    if (modalId === 'salesModal' && mode === 'add') {
        document.getElementById('salesModalTitle').innerHTML = '<i class="fas fa-shopping-cart"></i> สร้างคำสั่งซื้อ';
        document.getElementById('salesId').value = '';
        populateSalesDropdowns();
    }
    if (modalId === 'userModal' && mode === 'add') {
        document.getElementById('userModalTitle').innerHTML = '<i class="fas fa-user-plus"></i> เพิ่มผู้ใช้งาน';
        document.getElementById('userId').value = '';
    }
    if (modalId === 'memberModal' && mode === 'add') {
        document.getElementById('memberModalTitle').innerHTML = '<i class="fas fa-user-plus"></i> เพิ่มสมาชิก';
        document.getElementById('memberId').value = '';
    }
    if (modalId === 'productModal' && mode === 'add') {
        document.getElementById('productModalTitle').innerHTML = '<i class="fas fa-box"></i> เพิ่มสินค้า';
        document.getElementById('productId').value = '';
    }
};

function populateInboundProducts() {
    const products = DB.get('products');
    const options = '<option value="">-- เลือกสินค้า --</option>' + products.map(p =>
        `<option value="${p.id}">${escapeHtml(p.code)} - ${escapeHtml(p.name)}</option>`
    ).join('');
    document.querySelectorAll('#inboundItems .inbound-product').forEach(sel => sel.innerHTML = options);
}

// ===== 4.5 SALES / CUSTOMER ORDERS =====
function renderSalesTable() {
    const orders = DB.get('orders');
    const search = document.getElementById('salesSearch').value.toLowerCase();
    const statusFilter = document.getElementById('salesStatusFilter').value;

    const filtered = orders.filter(o => {
        const matchSearch = o.orderNo.toLowerCase().includes(search) || getMemberName(o.memberId).toLowerCase().includes(search);
        const matchStatus = !statusFilter || o.status === statusFilter;
        return matchSearch && matchStatus;
    });

    document.getElementById('salesTableBody').innerHTML = filtered.map(o => `
        <tr>
            <td>${escapeHtml(o.orderNo)}</td>
            <td>${escapeHtml(getMemberName(o.memberId))}</td>
            <td>${o.date}</td>
            <td>${o.items.length} รายการ</td>
            <td>${formatCurrency(o.total)}</td>
            <td>${getStatusBadge(o.status)}</td>
            <td class="actions">
                <button class="btn btn-sm btn-primary btn-icon" onclick="viewOrder(${o.id})" title="ดูรายละเอียด"><i class="fas fa-eye"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

function populateSalesDropdowns() {
    const members = DB.get('members').filter(m => m.status === 'active');
    const products = DB.get('products');

    const memberOptions = '<option value="">-- เลือกลูกค้า --</option>' + members.map(m =>
        `<option value="${m.id}">${escapeHtml(m.firstName)} ${escapeHtml(m.lastName)}</option>`
    ).join('');
    document.getElementById('salesMember').innerHTML = memberOptions;

    const productOptions = '<option value="">-- เลือกสินค้า --</option>' + products.map(p =>
        `<option value="${p.id}" data-price="${p.price}">${escapeHtml(p.code)} - ${escapeHtml(p.name)} (คงเหลือ: ${p.stock})</option>`
    ).join('');
    document.querySelectorAll('#salesItems .sales-product').forEach(sel => sel.innerHTML = productOptions);
}

function addSalesRow() {
    const products = DB.get('products');
    const options = '<option value="">-- เลือกสินค้า --</option>' + products.map(p =>
        `<option value="${p.id}" data-price="${p.price}">${escapeHtml(p.code)} - ${escapeHtml(p.name)} (คงเหลือ: ${p.stock})</option>`
    ).join('');

    const row = document.createElement('div');
    row.className = 'item-row';
    row.innerHTML = `
        <select class="sales-product" required>${options}</select>
        <input type="number" class="sales-qty" placeholder="จำนวน" min="1" required>
        <span class="sales-price">฿0.00</span>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeItemRow(this)"><i class="fas fa-trash"></i></button>
    `;
    document.getElementById('salesItems').appendChild(row);
    attachSalesRowEvents(row);
}

function attachSalesRowEvents(row) {
    const sel = row.querySelector('.sales-product');
    const qty = row.querySelector('.sales-qty');
    const priceSpan = row.querySelector('.sales-price');

    const updatePrice = () => {
        const option = sel.options[sel.selectedIndex];
        const price = parseFloat(option?.dataset?.price) || 0;
        const q = parseInt(qty.value) || 0;
        priceSpan.textContent = formatCurrency(price * q);
        updateSalesTotal();
    };

    sel.addEventListener('change', updatePrice);
    qty.addEventListener('input', updatePrice);
}

// Attach events to initial row
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#salesItems .item-row').forEach(attachSalesRowEvents);
});

function updateSalesTotal() {
    let total = 0;
    document.querySelectorAll('#salesItems .item-row').forEach(row => {
        const sel = row.querySelector('.sales-product');
        const qty = parseInt(row.querySelector('.sales-qty').value) || 0;
        const price = parseFloat(sel.options[sel.selectedIndex]?.dataset?.price) || 0;
        total += price * qty;
    });
    document.getElementById('salesTotal').textContent = formatCurrency(total);
}

function handleSalesSave(e) {
    e.preventDefault();
    const orders = DB.get('orders');
    const products = DB.get('products');
    const memberId = parseInt(document.getElementById('salesMember').value);

    if (!memberId) { showToast('กรุณาเลือกลูกค้า', 'error'); return; }

    const rows = document.querySelectorAll('#salesItems .item-row');
    const items = [];
    let total = 0;

    for (const row of rows) {
        const sel = row.querySelector('.sales-product');
        const productId = parseInt(sel.value);
        const qty = parseInt(row.querySelector('.sales-qty').value);
        const price = parseFloat(sel.options[sel.selectedIndex]?.dataset?.price) || 0;

        if (!productId || !qty) { showToast('กรุณากรอกข้อมูลสินค้าให้ครบ', 'error'); return; }

        // Check stock
        const product = products.find(p => p.id === productId);
        if (product && qty > product.stock) {
            showToast(`สินค้า "${product.name}" มีสต็อกไม่เพียงพอ (คงเหลือ: ${product.stock})`, 'error');
            return;
        }

        items.push({ productId, qty, price });
        total += price * qty;
    }

    // Deduct inventory
    items.forEach(item => {
        const pIdx = products.findIndex(p => p.id === item.productId);
        if (pIdx !== -1) products[pIdx].stock -= item.qty;
    });
    DB.set('products', products);

    // Generate order number
    const orderNo = 'ORD-' + new Date().getFullYear() + '-' + String(DB.nextId('orders')).padStart(3, '0');

    const member = DB.get('members').find(m => m.id === memberId);

    const newOrder = {
        id: DB.nextId('orders'),
        orderNo: orderNo,
        memberId: memberId,
        date: document.getElementById('salesDate').value || new Date().toISOString().split('T')[0],
        address: document.getElementById('salesAddress').value.trim() || (member ? member.address : ''),
        items: items,
        total: total,
        status: 'รอจัดส่ง',
        courier: '',
        tracking: '',
        shipDate: '',
        notes: ''
    };

    orders.push(newOrder);
    DB.set('orders', orders);

    closeModal('salesModal');
    renderSalesTable();
    showToast(`คำสั่งซื้อ ${orderNo} บันทึกสำเร็จ - สถานะ: รอจัดส่ง`, 'success');
}

function viewOrder(id) {
    const orders = DB.get('orders');
    const o = orders.find(o => o.id === id);
    if (!o) return;

    let itemsHtml = o.items.map(item => `
        <tr>
            <td>${escapeHtml(getProductName(item.productId))}</td>
            <td>${item.qty}</td>
            <td>${formatCurrency(item.price)}</td>
            <td>${formatCurrency(item.qty * item.price)}</td>
        </tr>
    `).join('');

    document.getElementById('salesDetailContent').innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
            <div>
                <h3 style="margin-bottom:8px">${escapeHtml(o.orderNo)}</h3>
                <p><strong>ลูกค้า:</strong> ${escapeHtml(getMemberName(o.memberId))}</p>
                <p><strong>วันที่สั่ง:</strong> ${o.date}</p>
                <p><strong>ที่อยู่จัดส่ง:</strong> ${escapeHtml(o.address || '-')}</p>
            </div>
            <div>
                <p><strong>สถานะ:</strong> ${getStatusBadge(o.status)}</p>
                ${o.courier ? `<p><strong>ขนส่ง:</strong> ${escapeHtml(o.courier)}</p>` : ''}
                ${o.tracking ? `<p><strong>Tracking:</strong> ${escapeHtml(o.tracking)}</p>` : ''}
                ${o.shipDate ? `<p><strong>วันที่จัดส่ง:</strong> ${o.shipDate}</p>` : ''}
            </div>
        </div>
        <table class="table">
            <thead><tr><th>สินค้า</th><th>จำนวน</th><th>ราคา/หน่วย</th><th>รวม</th></tr></thead>
            <tbody>${itemsHtml}</tbody>
            <tfoot><tr><td colspan="3" style="text-align:right;font-weight:700">ยอดรวม:</td><td><strong>${formatCurrency(o.total)}</strong></td></tr></tfoot>
        </table>
    `;
    openModal('salesDetailModal');
}

// ===== 4.6 ORDER FULFILLMENT =====
function renderFulfillmentTable() {
    const orders = DB.get('orders');
    const search = document.getElementById('fulfillmentSearch').value.toLowerCase();

    const filtered = orders.filter(o => {
        return o.orderNo.toLowerCase().includes(search) || getMemberName(o.memberId).toLowerCase().includes(search);
    });

    document.getElementById('fulfillmentTableBody').innerHTML = filtered.map(o => {
        const canShip = o.status === 'รอจัดส่ง';
        return `
        <tr>
            <td>${escapeHtml(o.orderNo)}</td>
            <td>${escapeHtml(getMemberName(o.memberId))}</td>
            <td>${o.date}</td>
            <td>${formatCurrency(o.total)}</td>
            <td>${getStatusBadge(o.status)}</td>
            <td>${o.tracking ? escapeHtml(o.tracking) : '-'}</td>
            <td class="actions">
                ${canShip ? `<button class="btn btn-sm btn-success" onclick="openFulfillment(${o.id})"><i class="fas fa-truck"></i> จัดส่ง</button>` : ''}
                <button class="btn btn-sm btn-primary btn-icon" onclick="viewOrder(${o.id})" title="ดูรายละเอียด"><i class="fas fa-eye"></i></button>
            </td>
        </tr>`;
    }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

function openFulfillment(orderId) {
    document.getElementById('fulfillmentOrderId').value = orderId;
    document.getElementById('fulfillmentForm').reset();
    document.getElementById('fulfillmentOrderId').value = orderId;
    openModal('fulfillmentModal');
}

function handleFulfillmentSave(e) {
    e.preventDefault();
    const orders = DB.get('orders');
    const orderId = parseInt(document.getElementById('fulfillmentOrderId').value);
    const idx = orders.findIndex(o => o.id === orderId);

    if (idx === -1) { showToast('ไม่พบคำสั่งซื้อ', 'error'); return; }

    orders[idx].courier = document.getElementById('fulfillmentCourier').value;
    orders[idx].tracking = document.getElementById('fulfillmentTracking').value.trim();
    orders[idx].shipDate = document.getElementById('fulfillmentShipDate').value;
    orders[idx].notes = document.getElementById('fulfillmentNotes').value.trim();
    orders[idx].status = 'จัดส่งแล้ว';

    DB.set('orders', orders);
    closeModal('fulfillmentModal');
    renderFulfillmentTable();
    showToast(`คำสั่งซื้อ ${orders[idx].orderNo} อัปเดตเป็น "จัดส่งแล้ว"`, 'success');
}

// ===== 4.7 ORDER HISTORY =====
function renderHistoryTable() {
    const orders = DB.get('orders');
    document.getElementById('historyTableBody').innerHTML = renderHistoryRows(orders);
}

function searchHistory() {
    const orders = DB.get('orders');
    const search = document.getElementById('historySearch').value.toLowerCase();
    const dateFrom = document.getElementById('historyDateFrom').value;
    const dateTo = document.getElementById('historyDateTo').value;
    const statusFilter = document.getElementById('historyStatusFilter').value;

    const filtered = orders.filter(o => {
        const matchSearch = !search ||
            o.orderNo.toLowerCase().includes(search) ||
            getMemberName(o.memberId).toLowerCase().includes(search);
        const matchDateFrom = !dateFrom || o.date >= dateFrom;
        const matchDateTo = !dateTo || o.date <= dateTo;
        const matchStatus = !statusFilter || o.status === statusFilter;
        return matchSearch && matchDateFrom && matchDateTo && matchStatus;
    });

    document.getElementById('historyTableBody').innerHTML = renderHistoryRows(filtered);
    showToast(`พบ ${filtered.length} รายการ`, 'info');
}

function renderHistoryRows(orders) {
    return orders.map(o => `
        <tr>
            <td>${escapeHtml(o.orderNo)}</td>
            <td>${escapeHtml(getMemberName(o.memberId))}</td>
            <td>${o.date}</td>
            <td>${o.items.length} รายการ</td>
            <td>${formatCurrency(o.total)}</td>
            <td>${getStatusBadge(o.status)}</td>
            <td>${o.tracking ? escapeHtml(o.tracking) : '-'}</td>
            <td>
                <button class="btn btn-sm btn-primary btn-icon" onclick="viewOrder(${o.id})" title="ดูรายละเอียด"><i class="fas fa-eye"></i></button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="8" style="text-align:center;color:var(--gray-400)">ไม่พบข้อมูล</td></tr>';
}

// ===== 4.8 REPORTS =====
function generateReport() {
    const type = document.getElementById('reportType').value;
    const dateFrom = document.getElementById('reportDateFrom').value;
    const dateTo = document.getElementById('reportDateTo').value;

    // Hide all reports
    document.querySelectorAll('.report-output').forEach(r => r.style.display = 'none');

    if (type === 'monthly-sales') {
        generateMonthlySalesReport(dateFrom, dateTo);
    } else if (type === 'inventory') {
        generateInventoryReport();
    }
}

function generateMonthlySalesReport(dateFrom, dateTo) {
    const orders = DB.get('orders');
    const products = DB.get('products');

    // Filter orders by date
    const filtered = orders.filter(o => {
        if (o.status === 'ยกเลิก') return false;
        if (dateFrom && o.date < dateFrom) return false;
        if (dateTo && o.date > dateTo) return false;
        return true;
    });

    // Group by month
    const monthly = {};
    filtered.forEach(o => {
        const month = o.date.substring(0, 7); // YYYY-MM
        if (!monthly[month]) monthly[month] = { orders: 0, revenue: 0, cost: 0 };
        monthly[month].orders++;
        monthly[month].revenue += o.total;

        // Calculate cost
        o.items.forEach(item => {
            const product = products.find(p => p.id === item.productId);
            if (product) monthly[month].cost += product.cost * item.qty;
        });
    });

    // Summary
    const totalOrders = filtered.length;
    const totalRevenue = filtered.reduce((s, o) => s + o.total, 0);
    const avgOrder = totalOrders ? totalRevenue / totalOrders : 0;

    // Top product
    const productSales = {};
    filtered.forEach(o => o.items.forEach(item => {
        productSales[item.productId] = (productSales[item.productId] || 0) + item.qty;
    }));
    const topProductId = Object.entries(productSales).sort((a, b) => b[1] - a[1])[0];
    const topProduct = topProductId ? getProductName(parseInt(topProductId[0])) : '-';

    document.getElementById('rptTotalOrders').textContent = totalOrders;
    document.getElementById('rptTotalRevenue').textContent = formatCurrency(totalRevenue);
    document.getElementById('rptAvgOrder').textContent = formatCurrency(avgOrder);
    document.getElementById('rptTopProduct').textContent = topProduct;

    // Monthly table
    const months = Object.keys(monthly).sort();
    document.getElementById('reportSalesBody').innerHTML = months.map(m => {
        const d = monthly[m];
        const profit = d.revenue - d.cost;
        return `
        <tr>
            <td>${m}</td>
            <td>${d.orders}</td>
            <td>${formatCurrency(d.revenue)}</td>
            <td>${formatCurrency(d.cost)}</td>
            <td style="color:${profit >= 0 ? 'var(--success)' : 'var(--danger)'};font-weight:600">${formatCurrency(profit)}</td>
        </tr>`;
    }).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--gray-400)">ไม่มีข้อมูลในช่วงเวลาที่เลือก</td></tr>';

    document.getElementById('reportMonthlySales').style.display = 'block';
    showToast('สร้างรายงานสรุปยอดขายสำเร็จ', 'success');
}

function generateInventoryReport() {
    const products = DB.get('products');

    document.getElementById('reportInventoryBody').innerHTML = products.map(p => {
        const isLow = p.stock <= p.reorderPoint;
        const status = isLow ? '<span class="badge badge-low">ต่ำกว่า Reorder Point</span>' : '<span class="badge badge-ok">ปกติ</span>';
        const recommend = isLow ? Math.max(p.reorderPoint * 2 - p.stock, 0) : 0;
        return `
        <tr style="${isLow ? 'background:var(--danger-light)' : ''}">
            <td>${escapeHtml(p.code)}</td>
            <td>${escapeHtml(p.name)}</td>
            <td>${escapeHtml(p.category)}</td>
            <td><strong>${p.stock}</strong></td>
            <td>${p.reorderPoint}</td>
            <td>${status}</td>
            <td>${recommend > 0 ? `<strong style="color:var(--danger)">${recommend} ชิ้น</strong>` : '-'}</td>
        </tr>`;
    }).join('');

    document.getElementById('reportInventory').style.display = 'block';
    showToast('สร้างรายงานสินค้าคงคลังสำเร็จ', 'success');
}

function printReport() {
    window.print();
}
