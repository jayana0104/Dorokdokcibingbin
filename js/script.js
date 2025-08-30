// ----- Include header & footer -----
function include(id, file){
  fetch(file)
    .then(r=>{
      if(!r.ok) throw new Error('Gagal memuat '+file); 
      return r.text()
    })
    .then(html=>{
      document.getElementById(id).innerHTML = html; 
      if(id==='header'){ postHeaderInit() }
    })
    .catch(console.error);
}
include('header','header.html');
include('footer','footer.html');

function postHeaderInit(){
  // aktifkan menu sesuai halaman
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__list a').forEach(a=>{
    if(a.getAttribute('href')===path){ 
      a.classList.add('active') 
    }
  });
}

// ----- Mobile nav -----
function toggleNav(){
  const list = document.getElementById('navList');
  const btn = document.querySelector('.nav__toggle');
  list.classList.toggle('show');
  const expanded = list.classList.contains('show');
  if(btn) btn.setAttribute('aria-expanded', expanded);
}
window.toggleNav = toggleNav;

// ----- Products: filter & quick view & wishlist -----
function filterProducts(){
  const q = (document.getElementById('q')?.value || '').toLowerCase();
  const rasa = (document.getElementById('filter-rasa')?.value || '').toLowerCase();
  document.querySelectorAll('#product-list .product-card').forEach(card=>{
    const name = (card.dataset.name||'').toLowerCase();
    const r = (card.dataset.rasa||'').toLowerCase();
    const show = name.includes(q) && (!rasa || r===rasa);
    card.style.display = show? 'block' : 'none';
  });
}
window.filterProducts = filterProducts;

let currentItem = null;
function openQuickView(btn){
  const card = btn.closest('.product-card');
  const name = card?.dataset.name || 'Produk';
  const price = parseInt(card?.dataset.price||'0',10);
  const desc = card?.querySelector('p')?.innerText || '';
  currentItem = {name, price, desc};
  document.getElementById('modal-title').innerText = name;
  document.getElementById('modal-desc').innerText = `${desc} — Harga: Rp ${price.toLocaleString()}`;
  const m = document.getElementById('modal'); 
  m.style.display='flex';
}
function closeModal(){ 
  document.getElementById('modal').style.display='none'; 
  currentItem=null; 
}
window.openQuickView = openQuickView; 
window.closeModal = closeModal;

const wishlist = [];
function addWishlist(){
  const qty = parseInt(document.getElementById('qty').value||'1',10);
  if(!currentItem) return;
  wishlist.push({...currentItem, qty});
  renderWishlist(); 
  closeModal();
}
function renderWishlist(){
  const box = document.getElementById('wishlist-items'); 
  if(!box) return;
  if(wishlist.length===0){ 
    box.innerHTML='Belum ada produk.'; 
    return 
  }
  let html = ''; 
  let total = 0;
  wishlist.forEach((it, i)=>{
    total += it.price*it.qty; 
    html += `<div><strong>${it.name}</strong> — ${it.qty} x Rp ${it.price.toLocaleString()} <button class="close" onclick="delWish(${i})">hapus</button></div>`; 
  });
  html += `<div style="margin-top:8px;font-weight:700">Perkiraan total: Rp ${total.toLocaleString()}</div>`;
  box.innerHTML = html;
}
function delWish(i){ 
  wishlist.splice(i,1); 
  renderWishlist(); 
}
window.addWishlist = addWishlist; 
window.delWish = delWish;

// ----- Download Catalog (dummy PDF via print) -----
function downloadCatalog(){
  alert('Untuk saat ini, gunakan fitur Print (Ctrl/Cmd+P) pada halaman menu untuk menyimpan sebagai PDF.');
}
window.downloadCatalog = downloadCatalog;

// ----- Gallery Lightbox -----
(function(){
  const g = document.getElementById('gallery');
  if(!g) return;
  const lb = document.getElementById('lightbox');
  const lbimg = document.getElementById('lightbox-img');
  g.querySelectorAll('img').forEach(img=> 
    img.addEventListener('click',()=>{
      lbimg.src = img.src; 
      lb.style.display='flex'; 
    })
  );
})();
function closeLightbox(){ 
  document.getElementById('lightbox').style.display='none'; 
}
window.closeLightbox = closeLightbox;

// ----- Contact form (langsung ke telp/sosmed) -----
function submitContact(e){
  e.preventDefault();
  const phone = "628123456789"; // ganti nomor telepon UMKM
  const ig = "https://instagram.com/umkm_dorokdok"; 
  const fb = "https://facebook.com/umkm_dorokdok";
  alert(`Hubungi kami langsung:\n📞 Telp/WA: ${phone}\n📷 Instagram: ${ig}\n📘 Facebook: ${fb}`);
  document.getElementById('contact-form').reset();
}
window.submitContact = submitContact;

// ----- Smooth scroll untuk anchor link -----
document.addEventListener('click', (e)=>{
  const a = e.target.closest('a[href^="#"]'); 
  if(!a) return;
  const id = a.getAttribute('href').slice(1);
  const el = document.getElementById(id);
  if(el){ 
    e.preventDefault(); 
    el.scrollIntoView({behavior:'smooth',block:'start'}); 
  }
});

let currentIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

// Ganti gambar setiap 3 detik
setInterval(nextSlide, 3000);


