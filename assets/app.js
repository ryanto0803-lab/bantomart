// Pengganti PHP + MySQL: data disimpan di localStorage browser
const SEED = {
  users: [{id:1, username:'admin', password:'admin123', role:'admin'}],
  products: [
    ['Jaket Gunung','Jaket',250000,'jaket-gunung.jpg'],
    ['Jaket Hoodie Hitam','Jaket',185000,'jaket-hoodie.jpg'],
    ['Jaket Puffer','Jaket',220000,'jaket-puffer.jpg'],
    ['Celana Kotak','Celana',120000,'celana-kotak.jpg'],
    ['Celana Corduroy','Celana',150000,'celana-corduroy.webp'],
    ['Celana Jeans','Celana',175000,'celana-jeans.jpg'],
    ['Kaos Merah Marun','Baju',95000,'kaos-merah.jpg']
  ].map(([name,category,price,image],i)=>({id:i+1,name,category,price,image})),
  cart: [], orders: []
};
let db;
try { db = JSON.parse(localStorage.getItem('bantomart')); } catch (e) {}
db = db || structuredClone(SEED);

const save = () => { try { localStorage.setItem('bantomart', JSON.stringify(db)); return true; } catch (e) { alert('Penyimpanan browser penuh atau diblokir.'); return false; } };
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rp = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const img = p => p.image.startsWith('data:') ? p.image : '../img/' + p.image;
const go = url => location.href = url;
const nextId = list => Math.max(0, ...list.map(x => x.id)) + 1;
const product = id => db.products.find(p => p.id === id);
let me = null;
try { me = db.users.find(u => u.id === Number(localStorage.getItem('bantomart_user'))); } catch (e) {}
const myCart = () => db.cart.filter(c => c.user === me.id && product(c.product));
const total = rows => rows.reduce((t, c) => t + product(c.product).price * c.qty, 0);
function logout() { localStorage.removeItem('bantomart_user'); go('../auth/login.html'); }

// pengganti navbar.php, navbar_admin.php, dan pengecekan session
function guard(role) {
  if (!me || me.role !== role) { go('../auth/login.html'); throw new Error('Belum login'); }
  const btn = 'text-white px-3 py-1 rounded-lg ';
  const menu = role === 'admin'
    ? `<button onclick="openForm()" class="${btn}bg-green-500">+ Tambah Produk</button>`
    : `<a href="cart.html" class="${btn}bg-green-500">🛒 Keranjang</a><a href="dashboard.html" class="${btn}bg-green-400">Home</a><a href="orders.html" class="${btn}bg-blue-400">Riwayat Pemesanan</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<nav class="bg-green-200 shadow-md sticky top-0 z-40"><div class="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-3 justify-between items-center"><h1 class="text-xl font-bold text-green-800">${role === 'admin' ? '⚙️ Admin Panel' : '🛒'} Banto Mart</h1><div class="flex flex-wrap items-center gap-3"><span class="text-green-800 font-medium">👤 ${esc(me.username)}</span>${menu}<button onclick="logout()" class="${btn}bg-red-400">Logout</button></div></div></nav>`);
}
