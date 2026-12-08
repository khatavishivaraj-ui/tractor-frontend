/* ---- Cart (saved in the browser, shared by all pages) ---- */
function getCart(){ try{ return JSON.parse(localStorage.getItem('cart')) || []; }catch(e){ return []; } }
function saveCart(c){ try{ localStorage.setItem('cart', JSON.stringify(c)); }catch(e){} }
function addToCart(name, price){
  const cart = getCart();
  const item = cart.find(i => i.name === name);
  if(item) item.qty++; else cart.push({name, price, qty:1});
  saveCart(cart);
  updateBadge();
  alert(name + ' added to cart');
}
function cartCount(){ return getCart().reduce((s,i)=>s+i.qty,0); }
function updateBadge(){
  const b = document.getElementById('badge');
  if(!b) return;
  b.textContent = cartCount();
  b.style.display = cartCount() ? 'grid' : 'none';
}

/* ---- Bottom navigation (same bar on every page) ---- */
function buildNav(){
  const current = document.body.dataset.page;
  const items = [
    ['home','home.html','Home','<svg viewBox="0 0 24 24"><path d="M12 2.5 1.8 11.5H5V21h5.2v-6h3.6v6H19v-9.5h3.2z" fill="currentColor"/></svg>'],
    ['help','help.html','Help','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.5a2.9 2.9 0 1 1 4.3 2.5c-1 .6-1.5 1.1-1.5 2.2"/><circle cx="12" cy="17.4" r=".6" fill="currentColor"/></svg>'],
    ['cart','cart.html','Cart','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 3h3.2l2.6 11.5h11l2.2-8.5H6"/><circle cx="9.5" cy="19.5" r="1.6" fill="currentColor"/><circle cx="17" cy="19.5" r="1.6" fill="currentColor"/></svg>'],
    ['track','track.html','Track','<svg viewBox="0 0 24 24"><path d="M12 1.8a6.4 6.4 0 0 0-6.4 6.4c0 4.4 6.4 10.6 6.4 10.6s6.4-6.2 6.4-10.6A6.4 6.4 0 0 0 12 1.8zm0 8.9a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/><ellipse cx="12" cy="20.6" rx="6.5" ry="1.7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'],
    ['account','account.html','Account','<svg viewBox="0 0 24 24"><circle cx="12" cy="7.3" r="4.6" fill="currentColor"/><path d="M3 21.5c0-4.6 3.8-7.2 9-7.2s9 2.6 9 7.2z" fill="currentColor"/></svg>']
  ];
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.innerHTML = items.map(([id,href,label,icon]) =>
    `<a class="nav-btn ${id===current?'active':''}" href="${href}">${icon}<span>${label}</span>${id==='cart'?'<b class="badge" id="badge">0</b>':''}</a>`
  ).join('');
  document.body.appendChild(nav);
  updateBadge();
}
document.addEventListener('DOMContentLoaded', buildNav);

/* ---- Cart page ---- */
function renderCart(){
  const list = document.getElementById('cartList');
  if(!list) return;
  const cart = getCart();
  document.getElementById('cartFooter').hidden = !cart.length;
  if(!cart.length){ list.innerHTML = '<div class="empty">Your cart is empty.<br>Add items from Home.</div>'; return; }
  list.innerHTML = cart.map((it,i)=>`
    <div class="card cart-item">
      <div><h4>${it.name}</h4>
        <div class="qty"><button onclick="changeQty(${i},-1)">−</button><span>${it.qty}</span><button onclick="changeQty(${i},1)">+</button></div>
      </div>
      <div class="price">₹${(it.price*it.qty).toLocaleString('en-IN')}</div>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = '₹' + cart.reduce((s,i)=>s+i.price*i.qty,0).toLocaleString('en-IN');
}
function changeQty(i,d){
  const cart = getCart();
  cart[i].qty += d;
  if(cart[i].qty <= 0) cart.splice(i,1);
  saveCart(cart); renderCart(); updateBadge();
}

/* ---- Track page ---- */
function trackNow(){
  const v = document.getElementById('tid').value.trim();
  if(!v){ alert('Enter your order or job card number'); return; }
  document.getElementById('trackTitle').textContent = 'Order ' + v;
  document.getElementById('trackResult').hidden = false;
}

/* ---- Help page ---- */
function sendMsg(){
  const m = document.getElementById('msg');
  if(!m.value.trim()){ alert('Please write your message'); return; }
  alert('Message sent. The garage will contact you soon.'); m.value = '';
}