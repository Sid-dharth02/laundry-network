/* ============================================
   LAUNDRY CONNECT — SHARED UTILITIES
   ============================================ */

// ── AUTH ──
const Auth = {
  login(name, email, role) {
    localStorage.setItem('lc_user', JSON.stringify({ name, email, role, loggedIn: true }));
  },
  logout() {
    localStorage.removeItem('lc_user');
    window.location.href = 'login.html';
  },
  getUser() {
    try { return JSON.parse(localStorage.getItem('lc_user')); } catch { return null; }
  },
  isLoggedIn() { return !!this.getUser()?.loggedIn; },
  requireAuth(redirectTo = 'login.html') {
    if (!this.isLoggedIn()) { window.location.href = redirectTo; return null; }
    return this.getUser();
  },
  requireRole(role) {
    const user = this.requireAuth();
    if (user && user.role !== role) {
      window.location.href = user.role === 'customer' ? 'customer.html' : 'owner.html';
      return null;
    }
    return user;
  }
};

// ── TOAST ──
const Toast = {
  container: null,
  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(message, type = 'success', duration = 3500) {
    this.init();
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 350);
    }, duration);
  }
};

// ── LOADING ──
const Loader = {
  show(text = 'Loading...') {
    let el = document.getElementById('globalLoader');
    if (!el) {
      el = document.createElement('div');
      el.id = 'globalLoader';
      el.className = 'loading-overlay';
      el.innerHTML = `<div class="loader-ring"></div><div class="loader-text">${text}</div>`;
      document.body.appendChild(el);
    }
    el.querySelector('.loader-text').textContent = text;
    el.classList.add('show');
  },
  hide() {
    const el = document.getElementById('globalLoader');
    if (el) el.classList.remove('show');
  }
};

// ── MODAL ──
const Modal = {
  show({ icon = '✅', title = '', desc = '', btnText = 'Close', onClose = null } = {}) {
    let backdrop = document.getElementById('globalModal');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'globalModal';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `<div class="modal"><div class="modal-icon" id="mIcon"></div><div class="modal-title" id="mTitle"></div><div class="modal-desc" id="mDesc"></div><button class="btn btn-primary btn-lg" id="mBtn" style="width:100%"></button></div>`;
      document.body.appendChild(backdrop);
    }
    document.getElementById('mIcon').textContent = icon;
    document.getElementById('mTitle').textContent = title;
    document.getElementById('mDesc').textContent = desc;
    const btn = document.getElementById('mBtn');
    btn.textContent = btnText;
    btn.onclick = () => { this.hide(); if (onClose) onClose(); };
    backdrop.classList.add('show');
  },
  hide() {
    const el = document.getElementById('globalModal');
    if (el) el.classList.remove('show');
  }
};

// ── NAVBAR INIT ──
function initNavbar() {
  const user = Auth.getUser();
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  // User info
  const nameEl = document.getElementById('navUserName');
  const avatarEl = document.getElementById('navAvatar');
  if (nameEl && user) nameEl.textContent = user.name?.split(' ')[0] || 'User';
  if (avatarEl && user) avatarEl.textContent = (user.name?.[0] || 'U').toUpperCase();

  // Active link
  const current = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a[data-page]').forEach(a => {
    if (a.dataset.page === current) a.classList.add('active');
  });

  // Role-based visibility
  if (user) {
    document.querySelectorAll('[data-role]').forEach(el => {
      const roles = el.dataset.role.split(',');
      if (!roles.includes(user.role)) el.style.display = 'none';
    });
  }

  // Hamburger
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', () => menu.classList.toggle('open'));
  }
}

// ── DUMMY DATA ──
const DummyData = {
  laundries: [
    { id:1, name:'SparkWash Pro', distance:'0.4 km', rating:4.9, reviews:312, price:'₹60/kg', tags:['Express','Dry Clean'], color:'#4f8ef7', open:true },
    { id:2, name:'FreshPress Studio', distance:'0.9 km', rating:4.7, reviews:198, price:'₹50/kg', tags:['Folding','Iron'], color:'#8b5cf6', open:true },
    { id:3, name:'CleanCycle Hub', distance:'1.2 km', rating:4.6, reviews:145, price:'₹45/kg', tags:['Pickup','Delivery'], color:'#06b6d4', open:true },
    { id:4, name:'WhiteWave Laundry', distance:'1.8 km', rating:4.5, reviews:87, price:'₹55/kg', tags:['Eco-Friendly'], color:'#10b981', open:false },
    { id:5, name:'BrightSpin Cleaners', distance:'2.1 km', rating:4.8, reviews:231, price:'₹65/kg', tags:['Premium','Stain Removal'], color:'#ec4899', open:true },
    { id:6, name:'QuickFold Express', distance:'2.6 km', rating:4.4, reviews:64, price:'₹40/kg', tags:['Budget','Fast'], color:'#f59e0b', open:true },
  ],
  orders: [
    { id:'LC-2841', customer:'Rahul Sharma', address:'42 MG Road, Bengaluru', clothes:'Casuals + Formals', weight:'3.5 kg', time:'Today, 2:00 PM', status:'pending', phone:'+91 98765 43210' },
    { id:'LC-2842', customer:'Priya Mehta', address:'7 Koramangala, Bengaluru', clothes:'Delicates + Woolens', weight:'2.0 kg', time:'Today, 3:30 PM', status:'pending', phone:'+91 87654 32109' },
    { id:'LC-2843', customer:'Amit Patel', address:'15 Indiranagar, Bengaluru', clothes:'Dry Clean Only', weight:'1.5 kg', time:'Today, 4:00 PM', status:'accepted', phone:'+91 76543 21098' },
    { id:'LC-2844', customer:'Sneha Kumar', address:'88 HSR Layout, Bengaluru', clothes:'Casuals', weight:'4.0 kg', time:'Yesterday, 11:00 AM', status:'picked', phone:'+91 65432 10987' },
    { id:'LC-2845', customer:'Vikram Singh', address:'3 Whitefield, Bengaluru', clothes:'Bedsheets + Towels', weight:'5.5 kg', time:'Yesterday, 9:00 AM', status:'washing', phone:'+91 54321 09876' },
    { id:'LC-2846', customer:'Anjali Nair', address:'22 Jayanagar, Bengaluru', clothes:'Formals + Shirts', weight:'2.5 kg', time:'2 days ago', status:'delivered', phone:'+91 43210 98765' },
  ],
  tracking: {
    id: 'LC-2841',
    laundry: 'SparkWash Pro',
    status: 'picked',
    steps: [
      { key:'pending',  label:'Order Placed',  desc:'Your order has been placed successfully.',   icon:'📋', time:'Today, 1:45 PM' },
      { key:'accepted', label:'Accepted',       desc:'SparkWash Pro has accepted your order.',     icon:'✅', time:'Today, 2:10 PM' },
      { key:'picked',   label:'Picked Up',      desc:'Your clothes have been picked up.',          icon:'🚗', time:'Today, 2:45 PM' },
      { key:'washing',  label:'Washing',        desc:'Your clothes are being washed.',             icon:'🫧', time:'—' },
      { key:'delivered',label:'Delivered',      desc:'Your clothes have been delivered.',          icon:'🎉', time:'—' },
    ]
  }
};

// Make globally available
window.Auth = Auth;
window.Toast = Toast;
window.Loader = Loader;
window.Modal = Modal;
window.DummyData = DummyData;
window.initNavbar = initNavbar;
