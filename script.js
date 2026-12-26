let currency='USD',filter='All',cart=0;
// Approximate editable display rates. Refresh these values before publishing/live pricing.
const rates={USD:1,GBP:0.79,EUR:0.92,PKR:280};
const symbols={USD:'$',GBP:'£',EUR:'€',PKR:'Rs. '};
function money(n){return symbols[currency]+(n*rates[currency]).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}
function render(){const el=document.getElementById('products');el.innerHTML=PRODUCTS.filter(p=>filter==='All'||p.category===filter).map((p,i)=>`<article class="product"><div class="product-image">AURVANO LEATHER<br><small>PRODUCT PHOTO TO BE ADDED</small></div><div class="product-info"><span class="category">${p.category.toUpperCase()} · LEATHER</span><h3>${p.name}</h3><div class="price">${money(p.price)}</div><div class="product-actions"><a href="${p.etsy}" target="_blank" rel="noopener">VIEW / ORDER</a><button onclick="addCart()">ADD TO BAG</button></div></div></article>`).join('')}
function addCart(){cart++;document.getElementById('cart-count').textContent=cart;alert('Your bag count has been updated. Orders are currently directed to Etsy.')}
document.getElementById('currency').addEventListener('change',e=>{currency=e.target.value;render()});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');b.classList.add('active');filter=b.dataset.filter;render()}));
document.getElementById('year').textContent=new Date().getFullYear();render();