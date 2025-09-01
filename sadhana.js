const products = [
  { id:1, name:'Selin Jam Cotton Kurta Set', price:995, fabric:'Jam Cotton', desc:'Lightweight jam cotton kurta with printed motifs.', img:'🧵', suggestion:'Pair with cotton leggings.' },
  { id:2, name:'Arisa Lawn Cotton Dress', price:1195, fabric:'Lawn Cotton', desc:'Breathable lawn fabric with digital print.', img:'🌿', suggestion:'Use chiffon dupatta for elegance.' },
  { id:3, name:'Larisa Muslin Silk Suit', price:1295, fabric:'Muslin Silk', desc:'Soft muslin-silk blend with embroidery.', img:'✨', suggestion:'Light jewellery suits well.' },
  { id:4, name:'Pashmina Viscose Salwar Suit', price:1499, fabric:'Viscose', desc:'Flowy viscose for semi-formal wear.', img:'🧣', suggestion:'Pair with a matching stole.' },
  { id:5, name:'Daily Cotton Printed Kurti', price:795, fabric:'Cotton', desc:'Affordable printed kurti for everyday wear.', img:'☀️', suggestion:'Add denim jacket for a casual look.' },
  { id:6, name:'Premium Chanderi Dress', price:2599, fabric:'Chanderi', desc:'Rich festive texture and sheen.', img:'🎉', suggestion:'Gold-tone jewellery works best.' }
];

let state = { cart: [] };

const productGrid = document.getElementById('productGrid');
const showCount = document.getElementById('showCount');
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const searchInput = document.getElementById('search');
const priceFilter = document.getElementById('priceFilter');
const clearFilters = document.getElementById('clearFilters');

function formatRupee(n){ return n.toLocaleString('en-IN'); }

function renderProducts(items){
  productGrid.innerHTML = '';
  items.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="thumb" data-id="${p.id}">${p.img}</div>
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div style="font-weight:700">${p.name}</div>
          <div class="price">₹${formatRupee(p.price)}</div>
        </div>
        <div class="fabric">${p.fabric}</div>
        <div class="muted" style="font-size:13px">${p.desc}</div>
        <div class="actions" style="margin-top:8px">
          <button class="btn" data-add="${p.id}">Add</button>
          <button class="btn ghost" data-view="${p.id}">Quick view</button>
        </div>
      </div>
    `;
    productGrid.appendChild(card);
  });
  showCount.textContent = items.length;

  // attach listeners
  productGrid.querySelectorAll('[data-add]').forEach(btn =>
    btn.addEventListener('click', e=>{
      addToCart(Number(e.currentTarget.dataset.add));
    })
  );
  productGrid.querySelectorAll('[data-view]').forEach(btn =>
    btn.addEventListener('click', e=>{
      openModal(Number(e.currentTarget.dataset.view));
    })
  );
  productGrid.querySelectorAll('.thumb').forEach(t =>
    t.addEventListener('click', e=>{
      openModal(Number(e.currentTarget.dataset.id));
    })
  );
}

function addToCart(id){
  const prod = products.find(p=>p.id===id);
  const existing = state.cart.find(c=>c.id===id);
  if(existing) existing.qty++;
  else state.cart.push({ ...prod, qty:1 });
  renderCart();
}

function renderCart(){
  if(state.cart.length===0){
    cartList.innerHTML = '<div class="muted">Your cart is empty — add some beautiful fabrics!</div>';
    cartTotal.textContent='0';
    cartCount.textContent='0';
    return;
  }
  cartList.innerHTML = '';
  let total=0;
  state.cart.forEach(item=>{
    total += item.price * item.qty;
    const el = document.createElement('div');
    el.className='cart-item';
    el.innerHTML = `
      <div class="cart-thumb">🧵</div>
      <div style="flex:1">
        <div style="font-weight:700">${item.name}</div>
        <div class="muted">₹${formatRupee(item.price)} × ${item.qty}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <div style="font-weight:700">₹${formatRupee(item.price*item.qty)}</div>
        <div style="display:flex;gap:6px">
          <button class="btn ghost" data-dec="${item.id}">-</button>
          <button class="btn" data-inc="${item.id}">+</button>
        </div>
      </div>
    `;
    cartList.appendChild(el);
  });
  cartTotal.textContent=formatRupee(total);
  cartCount.textContent=state.cart.reduce((s,i)=>s+i.qty,0);

  cartList.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click', e=>{
    const id = Number(e.currentTarget.dataset.inc);
    const it = state.cart.find(x=>x.id===id);
    if(it) it.qty++;
    renderCart();
  }));
  cartList.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click', e=>{
    const id = Number(e.currentTarget.dataset.dec);
    const idx = state.cart.findIndex(x=>x.id===id);
    if(idx>-1){
      state.cart[idx].qty--;
      if(state.cart[idx].qty<=0) state.cart.splice(idx,1);
      renderCart();
    }
  }));
}

function openModal(id){
  const p = products.find(x=>x.id===id);
  const tpl = document.getElementById('modalTpl');
  const node = tpl.content.cloneNode(true);
  node.querySelector('#modalName').textContent = p.name;
  node.querySelector('#modalPrice').textContent = p.price;
  node.querySelector('#modalDesc').textContent = `${p.desc} Suggestion: ${p.suggestion}`;
  node.querySelector('#modalFabric').textContent = p.fabric;
  node.querySelector('#modalThumb').textContent = p.img;
  const backdrop = node.querySelector('.modal-backdrop');
  document.body.appendChild(backdrop);
  backdrop.querySelector('#modalClose').addEventListener('click', ()=>backdrop.remove());
  backdrop.querySelector('#modalClose2').addEventListener('click', ()=>backdrop.remove());
  backdrop.querySelector('#modalAdd').addEventListener('click', ()=>{
    addToCart(p.id);
    backdrop.remove();
  });
}

function applyFilters(){
  const q = searchInput.value.toLowerCase().trim();
  const pf = priceFilter.value;
  let res = products.filter(p=> p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q) );
  if(pf!=='all'){
    const [min,max] = pf.split('-').map(Number);
    res = res.filter(p=> p.price >= min && p.price <= max);
  }
  renderProducts(res);
}

searchInput.addEventListener('input', applyFilters);
priceFilter.addEventListener('change', applyFilters);
clearFilters.addEventListener('click', ()=>{
  searchInput.value='';
  priceFilter.value='all';
  applyFilters();
});
document.getElementById('clearCart').addEventListener('click', ()=>{ state.cart=[]; renderCart(); });
document.getElementById('checkout').addEventListener('click', ()=>{
  if(state.cart.length===0) return alert('Your cart is empty');
  alert('Checkout is a prototype — integrate Stripe or Paytm here.');
});
document.getElementById('cartBtn').addEventListener('click', ()=>{
  document.querySelector('aside.panel').scrollIntoView({behavior:'smooth'});
});

renderProducts(products);
renderCart();

document.getElementById('suggestions').textContent = 
  'Budget picks: Daily Cotton Kurti (₹795), Selin Jam Cotton (₹995). Mid-range: Arisa Lawn (₹1,195). Festive: Chanderi Dress (₹2,599).';
