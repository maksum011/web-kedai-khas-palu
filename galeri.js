
// ==============================
// FILTER GALERI
// ==============================

const filterButtons = document.querySelectorAll(".gallery-filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        galleryCards.forEach(card => {
            const category = card.dataset.category;

            card.style.display =
                selectedCategory === "semua" ||
                category === selectedCategory
                    ? "block"
                    : "none";
        });
    });
});


// ==============================
// LIGHTBOX GALERI
// ==============================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");

let currentImageIndex = 0;

function getVisibleImages() {
    return [...galleryCards]
        .filter(card => card.style.display !== "none")
        .map(card => card.querySelector("img"));
}

function showImage(index) {
    const images = getVisibleImages();

    if (images.length === 0) return;

    currentImageIndex = (index + images.length) % images.length;

    lightboxImage.src = images[currentImageIndex].src;
    lightboxImage.alt = images[currentImageIndex].alt;

    lightbox.classList.add("show");
}

galleryCards.forEach(card => {
    card.addEventListener("click", () => {
        const images = getVisibleImages();
        const clickedImage = card.querySelector("img");

        const index = images.indexOf(clickedImage);
        showImage(index);
    });
});

closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

prevImage.addEventListener("click", () => {
    showImage(currentImageIndex - 1);
});

nextImage.addEventListener("click", () => {
    showImage(currentImageIndex + 1);
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }
});


// ==============================
// MENU NAVIGASI MOBILE
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("show");
    });
}


// ==============================
// KERANJANG BELANJA
// ==============================
// Menggunakan penyimpanan yang sama dengan menu
// dan profil: localStorage "kedaiCart".

const NOMOR_WA = "6280000000000";
const STORAGE_KEY = "kedaiCart";

const menuData = [
    { id: 1, name: "Kaledo", price: 45000 },
    { id: 2, name: "Binte", price: 10000 },
    { id: 3, name: "Mie Goreng", price: 12000 },
    { id: 4, name: "Nasi Goreng Biasa", price: 12000 },
    { id: 5, name: "Mie Bakso", price: 10000 },
    { id: 6, name: "Gado-Gado", price: 12000 },
    { id: 7, name: "Mie Titi", price: 13000 },
    { id: 8, name: "Ayam Lalapan", price: 23000 },
    { id: 9, name: "Soto Ayam", price: 10000 },
    { id: 10, name: "Sop Ubi", price: 10000 },
    { id: 11, name: "Coklat Milk", price: 10000 },
    { id: 12, name: "Coklat Ori", price: 10000 },
    { id: 13, name: "Coklat Oreo", price: 10000 },
    { id: 14, name: "Vanilla", price: 10000 },
    { id: 15, name: "Taro", price: 10000 },
    { id: 16, name: "Green Tea", price: 10000 }
];

let keranjang = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function simpanKeranjang() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(keranjang));
}

function updateCart() {
    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;
    let jumlah = 0;

    keranjang.forEach(item => {
        const produk = menuData.find(menu => menu.id === item.id);
        if (!produk) return;

        const subtotal = produk.price * item.quantity;

        total += subtotal;
        jumlah += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${produk.name}</h4>
                    <p>${formatRupiah(produk.price)}</p>
                </div>

                <div class="cart-item-actions">
                    <button onclick="kurangiJumlah(${produk.id})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="tambahJumlah(${produk.id})">+</button>
                    <button onclick="hapusItem(${produk.id})">×</button>
                </div>
            </div>
        `;
    });

    if (keranjang.length === 0) {
        cartItems.innerHTML = "<p>Keranjang masih kosong.</p>";
    }

    cartCount.textContent = jumlah;
    cartTotal.textContent = formatRupiah(total);
}

function tambahJumlah(id) {
    const item = keranjang.find(item => item.id === id);

    if (item) {
        item.quantity++;
    } else {
        keranjang.push({ id, quantity: 1 });
    }

    simpanKeranjang();
    updateCart();
}

function kurangiJumlah(id) {
    const item = keranjang.find(item => item.id === id);

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {
        keranjang = keranjang.filter(item => item.id !== id);
    }

    simpanKeranjang();
    updateCart();
}

function hapusItem(id) {
    keranjang = keranjang.filter(item => item.id !== id);
    simpanKeranjang();
    updateCart();
}

openCart.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }
});


// CHECKOUT WHATSAPP

document.getElementById("checkout").addEventListener("click", () => {
    const nama = document.getElementById("customerName").value.trim();
    const catatan = document.getElementById("orderNote").value.trim();
    const metode = document.getElementById("orderMethod").value;

    if (!nama) {
        alert("Silakan masukkan nama pemesan.");
        return;
    }

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong.");
        return;
    }

    let total = 0;
    let pesan = `Halo Kedai Khas Palu, saya ingin memesan.\n\n`;
    pesan += `Nama: ${nama}\n`;
    pesan += `Metode: ${metode}\n\n`;
    pesan += `Daftar Pesanan:\n`;

    keranjang.forEach(item => {
        const produk = menuData.find(menu => menu.id === item.id);
        if (!produk) return;

        const subtotal = produk.price * item.quantity;
        total += subtotal;

        pesan += `- ${produk.name} x${item.quantity} = ${formatRupiah(subtotal)}\n`;
    });

    pesan += `\nTotal: ${formatRupiah(total)}`;
    pesan += `\nCatatan: ${catatan || "-"}`;

    window.open(
        `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`,
        "_blank"
    );
});


// TAMPILKAN KERANJANG SAAT HALAMAN DIBUKA

updateCart();
