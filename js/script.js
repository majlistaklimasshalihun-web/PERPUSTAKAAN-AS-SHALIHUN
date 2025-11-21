// Inisialisasi
AOS.init({ duration: 800, once: true });
const booksPerPage = 12;
let currentPage = 1;
let cart = JSON.parse(localStorage.getItem('asShalihunCart') || '[]');
const waNumber = '6281234567890'; // Nomor WA Admin

// Data Buku
const books = [
  {id:1,title:"Tafsir Ibnu Katsir (10 Jilid)",author:"Ibnu Katsir",price:45000,cover:"https://i.imgur.com/9L9a9Xj.jpg",category:"Tafsir"},
  {id:2,title:"Fiqih Sunnah (3 Jilid)",author:"Sayyid Sabiq",price:50000,cover:"https://i.imgur.com/5KjK8pL.jpg",category:"Fiqih"},
  {id:3,title:"Shahih al-Bukhari (9 Jilid)",author:"Imam Bukhari",price:55000,cover:"https://i.imgur.com/8Qz3vXw.jpg",category:"Hadits"},
  {id:4,title:"Riyadhus Shalihin",author:"Imam Nawawi",price:25000,cover:"https://i.imgur.com/kL2mNpR.jpg",category:"Hadits"},
  {id:5,title:"Bulughul Maram",author:"Ibnu Hajar Al-Asqalani",price:28000,cover:"https://i.imgur.com/XyZ9kLm.jpg",category:"Hadits"},
  {id:6,title:"Tazkiyatun Nufus",author:"Syaikh Ahmad Farid",price:18000,cover:"https://i.imgur.com/7Gh5vXp.jpg",category:"Tazkiyah"},
  {id:7,title:"Aqidah Ahlus Sunnah wal Jama'ah",author:"Syaikh Ibnu Utsaimin",price:22000,cover:"https://i.imgur.com/P0m0w3R.jpg",category:"Aqidah"},
  {id:8,title:"Sirah Nabawiyah",author:"Syaikh Shafiyyurrahman Al-Mubarakfuri",price:35000,cover:"https://i.imgur.com/FjK2v7A.jpg",category:"Sejarah"},
  {id:9,title:"Durusul Lughah Al-Arabiyyah (3 Jilid)",author:"Dr. V. Abdur Rahim",price:40000,cover:"https://i.imgur.com/A6gH7oR.jpg",category:"Bahasa Arab"},
  {id:10,title:"Tafsir Al-Jalalain",author:"Al-Mahalli & As-Suyuthi",price:38000,cover:"https://i.imgur.com/o1Q8z2P.jpg",category:"Tafsir"},
  {id:11,title:"Shahih Muslim (5 Jilid)",author:"Imam Muslim",price:52000,cover:"https://i.imgur.com/E9z4fXg.jpg",category:"Hadits"},
  {id:12,title:"Ringkasan Fiqih Islam",author:"Syaikh Shalih Al-Fauzan",price:20000,cover:"https://i.imgur.com/W2d4gCq.jpg",category:"Fiqih"},
  {id:13,title:"Kitab Tauhid",author:"Syaikh Muhammad At-Tamimi",price:15000,cover:"https://i.imgur.com/XyZ9kLm.jpg",category:"Aqidah"},
  {id:14,title:"Syarah Shahih Muslim",author:"Imam Nawawi",price:48000,cover:"https://i.imgur.com/9L9a9Xj.jpg",category:"Hadits"},
  {id:15,title:"Tafsir Al-Qur'an Al-Azhim",author:"Ibnu Katsir",price:46000,cover:"https://i.imgur.com/o1Q8z2P.jpg",category:"Tafsir"},
  {id:16,title:"Al-Wajiz fi Fiqhis Sunnah",author:"Abdul Azhim Al-Badawi",price:30000,cover:"https://i.imgur.com/W2d4gCq.jpg",category:"Fiqih"},
  {id:17,title:"Jami' Bayan Al-'Ilmi",author:"Ibnu Abdil Barr",price:33000,cover:"https://i.imgur.com/8Qz3vXw.jpg",category:"Hadits"},
  {id:18,title:"Ruhul Ma'ani (Tafsir)",author:"Al-Alusi",price:42000,cover:"https://i.imgur.com/9L9a9Xj.jpg",category:"Tafsir"},
  {id:19,title:"Al-Adabul Mufrad",author:"Imam Bukhari",price:21000,cover:"https://i.imgur.com/kL2mNpR.jpg",category:"Hadits"},
  {id:20,title:"Fathul Bari (Syarah Bukhari)",author:"Ibnu Hajar Al-Asqalani",price:58000,cover:"https://i.imgur.com/E9z4fXg.jpg",category:"Hadits"},
  {id:21,title:"Matan Ajurumiyah",author:"Ibnu Ajurrum",price:10000,cover:"https://i.imgur.com/A6gH7oR.jpg",category:"Bahasa Arab"},
  {id:22,title:"Mishkatul Mashabih",author:"Al-Tabrizi",price:37000,cover:"https://i.imgur.com/FjK2v7A.jpg",category:"Hadits"},
];


// --- RENDER & FILTER BUKU ---

function filterBooks() {
  const search = document.getElementById('searchBook').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;
  
  const filtered = books.filter(book => {
    const titleMatch = book.title.toLowerCase().includes(search);
    const authorMatch = book.author.toLowerCase().includes(search);
    const categoryMatch = !category || book.category === category;
    
    return (titleMatch || authorMatch) && categoryMatch;
  });
  
  currentPage = 1; // Reset pagination
  renderBooks(filtered);
}

function renderBooks(data = books) {
  const grid = document.getElementById('booksGrid');
  const loadMoreBtn = document.getElementById('loadMore');
  const start = 0;
  const end = currentPage * booksPerPage;
  const paginated = data.slice(start, end);
  
  if (currentPage === 1) grid.innerHTML = '';
  
  paginated.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.setAttribute('data-aos', 'fade-up');
    card.innerHTML = `
      <img src="${book.cover}" alt="${book.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/240x300/042D23/C0A15B?text=Kitab+Premium'">
      <div class="book-info">
        <h3>${book.title}</h3>
        <p>Penulis: ${book.author} | Kategori: ${book.category}</p>
        <div class="price">Rp ${book.price.toLocaleString('id-ID')}</div>
        <button class="btn-buy btn-secondary" onclick="addToCart(${book.id})"><i class="ri-shopping-cart-line"></i> Keranjang</button>
        <button class="btn-buy btn-primary" onclick="openModal(${book.id})"><i class="ri-send-plane-line"></i> Beli Langsung</button>
      </div>
    `;
    grid.appendChild(card);
  });
  
  loadMoreBtn.style.display = end >= data.length ? 'none' : 'block';
  loadMoreBtn.onclick = () => {
    currentPage++;
    renderBooks(data);
  };
  AOS.refresh();
}

// --- MICRO-INTERACTIONS (Toast & Cart Open) ---

function showToast(message, type = 'info') {
    let toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="ri-check-line"></i> ${message}`;
    
    const container = document.getElementById('toast-container');
    if (!container) { 
        // fallback if container not found
        console.warn('Toast container not found. Using body fallback.'); 
        document.body.appendChild(toast);
    } else {
        container.appendChild(toast);
    }

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 10);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        toast.addEventListener('transitionend', () => toast.remove());
    }, 3000);
}

function openCartTemporarily() {
    const sidebar = document.getElementById('cartSidebar');
    if (sidebar.style.right !== '0px') {
        toggleCart();
        setTimeout(() => {
            // Close after 4s only if it's still open
            if (sidebar.style.right === '0px') {
                toggleCart();
            }
        }, 4000);
    }
}

// --- CART SYSTEM ---

function addToCart(id) {
  const book = books.find(b => b.id === id);
  const existing = cart.find(item => item.id === id);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({...book, qty: 1});
  }
  
  localStorage.setItem('asShalihunCart', JSON.stringify(cart));
  updateCartUI();
  
  showToast(`"${book.title}" ditambahkan!`, 'success');
  openCartTemporarily();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem('asShalihunCart', JSON.stringify(cart));
  updateCartUI();
  showToast('Item dihapus dari keranjang', 'info');
}

function updateCartUI() {
  const count = cart.reduce((a,c) => a + c.qty, 0);
  const total = cart.reduce((a,c) => a + (c.price * c.qty), 0);
  
  document.querySelector('.cart-count').textContent = count;
  document.getElementById('cartTotalItems').textContent = count;
  document.getElementById('cartTotalPrice').textContent = `Rp ${total.toLocaleString('id-ID')}`;
  
  const itemsDiv = document.getElementById('cartItems');
  itemsDiv.innerHTML = '';
  if (cart.length === 0) {
    itemsDiv.innerHTML = '<p style="text-align:center; padding:30px 0; color:#999;">Keranjang masih kosong.</p>';
    document.querySelector('.cart-footer button').disabled = true;
  } else {
    document.querySelector('.cart-footer button').disabled = false;
    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div class="cart-item-info">
          <span>${item.title}</span>
          <small>${item.qty} × Rp ${item.price.toLocaleString('id-ID')}</small>
        </div>
        <div class="cart-item-actions">
          <strong>Rp ${(item.price * item.qty).toLocaleString('id-ID')}</strong>
          <button onclick="removeFromCart(${item.id})" title="Hapus"><i class="ri-delete-bin-line"></i></button>
        </div>
      `;
      itemsDiv.appendChild(div);
    });
  }
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar.style.right === '0px') {
    sidebar.style.right = '-400px';
    setTimeout(() => sidebar.style.display = 'none', 400);
  } else {
    sidebar.style.display = 'block';
    setTimeout(() => sidebar.style.right = '0px', 10);
  }
  updateCartUI();
}

function checkoutCart() {
  if (cart.length === 0) return showToast('Keranjang kosong!', 'danger');
  
  let text = "Assalamu'alaikum wr. wb.\nSaya ingin membeli kitab digital:\n\n";
  let total = 0;
  cart.forEach(item => {
    text += `• ${item.title} (${item.qty} pcs) = Rp ${(item.price * item.qty).toLocaleString('id-ID')}\n`;
    total += item.price * item.qty;
  });
  text += `\n*Total Belanja: Rp ${total.toLocaleString('id-ID')}*\n\nMohon petunjuk untuk proses pembayaran. Terima kasih.`;
  
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  
  // Kosongkan keranjang setelah checkout
  cart = [];
  localStorage.removeItem('asShalihunCart');
  updateCartUI();
  toggleCart();
}

// --- MODAL & PEMBAYARAN LANGSUNG ---

let currentBook = null;
function openModal(id) {
  currentBook = books.find(b => b.id === id);
  document.getElementById('bookTitle').textContent = currentBook.title;
  document.getElementById('bookPrice').textContent = `Harga: Rp ${currentBook.price.toLocaleString('id-ID')}`;
  document.getElementById('paymentModal').style.display = 'flex';
  document.querySelector('.modal-content').setAttribute('data-aos', 'zoom-in');
  AOS.refresh();
}

function sendToWhatsApp() {
  const name = document.getElementById('buyerName').value.trim();
  const wa = document.getElementById('buyerWA').value.trim();
  const proofImage = document.getElementById('proofImage').files;
  
  if (!name || !wa) return showToast('Mohon lengkapi Nama Lengkap dan Nomor WhatsApp Anda!', 'danger');
  
  const proofStatus = proofImage.length > 0 ? 'Terlampir (Silakan kirimkan juga gambar bukti transfer di WhatsApp)' : 'Belum Terlampir';
  
  const text = `Assalamu'alaikum, Admin.\nSaya ingin konfirmasi pembelian kitab:\n\n*${currentBook.title}*\n\nHarga: Rp ${currentBook.price.toLocaleString('id-ID')}\nNama Lengkap: ${name}\nNomor WA: ${wa}\nBukti Transfer: ${proofStatus}\n\nMohon diproses, syukran.`;
  
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  document.getElementById('paymentModal').style.display = 'none';
  
  // Reset form
  document.getElementById('buyerName').value = '';
  document.getElementById('buyerWA').value = '';
  document.getElementById('proofImage').value = '';
  showToast('Konfirmasi terkirim! Silakan cek WhatsApp Anda.', 'success');
}

// --- TESTIMONIAL SWIPER ---

const testimonials = [
  {name:"Ust. Ahmad S.", text:"Kitab digital sangat jernih, harganya murah, dan admin ramah. Barakallahulak! Ilmu yang bermanfaat."},
  {name:"Siti Aisyah", text:"Alhamdulillah, akhirnya bisa punya koleksi Tafsir Ibnu Katsir lengkap dengan harga yang sangat terjangkau. Pelayanan cepat."},
  {name:"Fulan bin Fulan", text:"Proses cepat, link download langsung dikirim. Sangat direkomendasikan untuk pencari ilmu digital!"},
  {name:"Dr. Ibrahim", text:"Koleksi fiqihnya lengkap! Kualitas PDF-nya premium, tidak seperti yang beredar di luaran. Majelis yang berkah."},
];

function initTestimonials() {
  const slider = document.querySelector('#testimonialSlider');
  testimonials.forEach(t => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `<p>“${t.text}”</p><strong>— ${t.name}</strong>`;
    slider.appendChild(slide);
  });
  
  new Swiper('.testimonialSwiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 40 },
      1024: { slidesPerView: 3, spaceBetween: 50 },
    }
  });
}

// --- UTILITY: COUNTDOWN, AUDIO, DARK MODE ---

function startCountdown() {
  const countdownEl = document.getElementById('countdown');
  // Target: 48 jam dari waktu load pertama kali
  const DURATION_MS = 48 * 60 * 60 * 1000;
  let targetTime = localStorage.getItem('asShalihunPromoEnd');
  
  if (!targetTime || targetTime < new Date().getTime()) {
      targetTime = new Date().getTime() + DURATION_MS;
      localStorage.setItem('asShalihunPromoEnd', targetTime);
  } else {
      targetTime = parseInt(targetTime);
  }

  const update = setInterval(() => {
    const distance = targetTime - new Date().getTime();

    if (distance < 0) {
      clearInterval(update);
      countdownEl.textContent = "Promo Berakhir!";
      document.querySelector('.promo-floating').style.opacity = 0;
      return;
    }

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const format = (n) => (n < 10 ? "0" + n : n);
    countdownEl.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
  }, 1000);
}

function toggleAudio() {
  const audio = document.getElementById('murottal');
  const icon = document.getElementById('audioIcon');
  if (audio.paused) {
    audio.play().catch(e => console.error("Autoplay prevented:", e));
    icon.className = 'ri-volume-up-fill';
    showToast('Murottal diputar (volume rendah)', 'info');
  } else {
    audio.pause();
    icon.className = 'ri-volume-mute-fill';
    showToast('Murottal dijeda', 'info');
  }
}

function initDarkMode() {
  const themeSwitch = document.getElementById('themeSwitch');
  const savedTheme = localStorage.getItem('asShalihunTheme');
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeSwitch.checked = true;
  }

  themeSwitch.addEventListener('change', () => {
    if (themeSwitch.checked) {
      document.body.classList.add('dark');
      localStorage.setItem('asShalihunTheme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('asShalihunTheme', 'light');
    }
    AOS.refresh();
  });
}

// --- EVENT HANDLERS ---

document.querySelectorAll('.cat-item').forEach(item => {
    item.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        document.getElementById('categoryFilter').value = category;
        filterBooks();
        document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
    });
});

// Close modal/cart when clicking outside
window.onclick = e => {
  const modal = document.getElementById('paymentModal');
  if (e.target === modal) modal.style.display = 'none';
};


// --- JALANKAN SAAT LOAD ---

window.onload = () => {
  // Preloader Logic
  setTimeout(() => {
    document.getElementById('preloader').style.opacity = '0';
    setTimeout(() => document.getElementById('preloader').style.display = 'none', 600);
  }, 2000);
  
  // Initialization
  initDarkMode();
  initTestimonials();
  renderBooks();
  updateCartUI();
  startCountdown();
};

document.addEventListener("DOMContentLoaded", () => {
  // Progress Donasi
  let target = 10000000; // target donasi
  let current = 6500000; // donasi terkumpul
  let percent = (current / target) * 100;
  document.getElementById("donasiBar").style.width = percent + "%";

  // Impact Counter
  function animateCounter(id, target) {
    let el = document.getElementById(id);
    let count = 0;
    let step = Math.ceil(target / 100);
    let interval = setInterval(() => {
      count += step;
      if(count >= target) { count = target; clearInterval(interval); }
      el.textContent = count.toLocaleString();
    }, 30);
  }
  animateCounter("kitabCounter", 350);
  animateCounter("donaturCounter", 120);
});
