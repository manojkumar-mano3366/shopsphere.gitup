// ShopSphere - All-category demo product catalogue
const products = [
{id:1,name:'5G Smartphone',category:'Mobiles',price:18999,oldPrice:21999,emoji:'📱'},
{id:2,name:'Premium Smartphone',category:'Mobiles',price:32999,oldPrice:36999,emoji:'📲'},
{id:3,name:'Everyday Laptop',category:'Laptops',price:42999,oldPrice:48999,emoji:'💻'},
{id:4,name:'Performance Laptop',category:'Laptops',price:58999,oldPrice:64999,emoji:'💻'},
{id:5,name:'Android Tablet',category:'Tablets',price:15999,oldPrice:18999,emoji:'📟'},
{id:6,name:'Smart LED TV',category:'Televisions',price:24999,oldPrice:28999,emoji:'📺'},
{id:7,name:'Wireless Earbuds',category:'Audio',price:1499,oldPrice:1999,emoji:'🎧'},
{id:8,name:'Bluetooth Speaker',category:'Audio',price:1999,oldPrice:2499,emoji:'🔊'},
{id:9,name:'Digital Camera',category:'Cameras',price:24999,oldPrice:28999,emoji:'📷'},
{id:10,name:'Smart Watch',category:'Accessories',price:2499,oldPrice:3499,emoji:'⌚'},
{id:11,name:'Men Casual Shirt',category:"Men's Fashion",price:999,oldPrice:1499,emoji:'👔'},
{id:12,name:'Men Denim Jeans',category:"Men's Fashion",price:1499,oldPrice:1999,emoji:'👖'},
{id:13,name:'Women Casual Dress',category:"Women's Fashion",price:1299,oldPrice:1799,emoji:'👗'},
{id:14,name:'Women Handbag',category:"Women's Fashion",price:1799,oldPrice:2299,emoji:'👜'},
{id:15,name:'Everyday Sneakers',category:'Shoes',price:1999,oldPrice:2599,emoji:'👟'},
{id:16,name:'Classic Wrist Watch',category:'Watches',price:1499,oldPrice:1999,emoji:'⌚'},
{id:17,name:'Washing Machine',category:'Home Appliances',price:18999,oldPrice:21999,emoji:'🧺'},
{id:18,name:'Air Conditioner',category:'Home Appliances',price:32999,oldPrice:36999,emoji:'❄️'},
{id:19,name:'Mixer Grinder',category:'Kitchen',price:2499,oldPrice:3199,emoji:'🥣'},
{id:20,name:'Cookware Set',category:'Kitchen',price:1999,oldPrice:2599,emoji:'🍳'},
{id:21,name:'Study Table',category:'Furniture',price:4999,oldPrice:5999,emoji:'🪑'},
{id:22,name:'Comfort Chair',category:'Furniture',price:3499,oldPrice:4299,emoji:'🛋️'},
{id:23,name:'Skincare Essentials',category:'Beauty',price:799,oldPrice:999,emoji:'🧴'},
{id:24,name:'Hair Dryer',category:'Personal Care',price:1299,oldPrice:1699,emoji:'💨'},
{id:25,name:'Sports Football',category:'Sports',price:699,oldPrice:899,emoji:'⚽'},
{id:26,name:'Yoga Mat',category:'Fitness',price:599,oldPrice:799,emoji:'🧘'},
{id:27,name:'Popular Fiction Book',category:'Books',price:399,oldPrice:499,emoji:'📚'},
{id:28,name:'Building Blocks Toy',category:'Toys',price:999,oldPrice:1299,emoji:'🧸'}
];
const cart = new Set();
const wishlist = new Set();
const grid = document.getElementById('product-grid');
const search = document.getElementById('product-search');
const category = document.getElementById('category-filter');
const sort = document.getElementById('sort-products');
const money = value => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);
function renderProducts(){
 const term=search.value.trim().toLowerCase();
 let shown=products.filter(p=>(category.value==='all'||p.category===category.value)&&(p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term)));
 if(sort.value==='low-high')shown.sort((a,b)=>a.price-b.price);
 if(sort.value==='high-low')shown.sort((a,b)=>b.price-a.price);
 grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image"><span class="product-badge">Featured</span>${p.emoji}</div><div class="product-info"><div class="product-category">${p.category}</div><h3>${p.name}</h3><div class="product-rating">★★★★☆</div><div><span class="product-price">${money(p.price)}</span><span class="product-old-price">${money(p.oldPrice)}</span></div><div class="product-actions"><button class="add-cart" data-cart="${p.id}" type="button">${cart.has(p.id)?'Added ✓':'Add to cart'}</button><button class="wish-button" data-wish="${p.id}" type="button" aria-label="Wishlist">${wishlist.has(p.id)?'♥':'♡'}</button></div></div></article>`).join('');
 document.getElementById('empty-products').hidden=shown.length!==0;
 document.getElementById('cart-count').textContent=cart.size;
 document.getElementById('wishlist-count').textContent=wishlist.size;
}
search.addEventListener('input',renderProducts);category.addEventListener('change',renderProducts);sort.addEventListener('change',renderProducts);
grid.addEventListener('click',e=>{const c=e.target.closest('[data-cart]'),w=e.target.closest('[data-wish]');if(c){const id=+c.dataset.cart;cart.has(id)?cart.delete(id):cart.add(id);renderProducts();}if(w){const id=+w.dataset.wish;wishlist.has(id)?wishlist.delete(id):wishlist.add(id);renderProducts();}});
document.querySelectorAll('.category-card').forEach(card=>card.addEventListener('click',()=>{category.value=card.dataset.category;renderProducts();}));
document.getElementById('cart-button').addEventListener('click',()=>alert(`Items in demo cart: ${cart.size}. Checkout requires a backend.`));
document.getElementById('wishlist-button').addEventListener('click',()=>alert(`Items in demo wishlist: ${wishlist.size}`));
document.querySelector('.login-link').addEventListener('click',e=>{e.preventDefault();alert('Login demo only. User accounts require a backend.');});
renderProducts();
