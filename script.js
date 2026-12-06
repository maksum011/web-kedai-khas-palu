
/* =====================================
   KEDAI KHAS PALU
   SLIDER + KERANJANG + WHATSAPP
===================================== */

// GANTI DENGAN NOMOR WHATSAPP KEDAI
// Contoh: 6281234567890
const NOMOR_WA = "6281244914446";


// DATA MENU
const daftarMenu = [
    {
        id: 1,
        nama: "Kaledo",
        harga: 45000
    },
    {
        id: 2,
        nama: "Binte",
        harga: 10000
    },
    {
        id: 3,
        nama: "Ayam Lalapan",
        harga: 25000
    }
];


// DATA KERANJANG
let keranjang = [];


// FORMAT RUPIAH
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}


// =====================================
// SLIDER FOTO OTOMATIS
// =====================================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let slideSekarang = 0;
let timerSlider;

function tampilkanSlide(index) {

    slideSekarang = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === slideSekarang);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === slideSekarang);
    });

}

function slideBerikutnya() {
    tampilkanSlide(slideSekarang + 1);
}

function slideSebelumnya() {
    tampilkanSlide(slideSekarang - 1);
}

function mulaiSlider() {

    clearInterval(timerSlider);

    timerSlider = setInterval(() => {
        slideBerikutnya();
    }, 5000);

}

document.getElementById("nextSlide").onclick = () => {
    slideBerikutnya();
    mulaiSlider();
};

document.getElementById("prevSlide").onclick = () => {
    slideSebelumnya();
    mulaiSlider();
};

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        tampilkanSlide(index);
        mulaiSlider();
    });

});

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        clearInterval(timerSlider);
    } else {
        mulaiSlider();
    }
});

mulaiSlider();


// =====================================
// TAMBAH MENU KE KERANJANG
// =====================================

function addToCart(id) {

    const menu = daftarMenu.find(item => item.id === id);

    if (!menu) return;

    const itemAda = keranjang.find(item => item.id === id);

    if (itemAda) {
        itemAda.jumlah++;
    } else {
        keranjang.push({
            ...menu,
            jumlah: 1
        });
    }

    updateCart();

    // Buka keranjang setelah menambahkan menu
    bukaKeranjang();

}


// =====================================
// TAMBAH JUMLAH
// =====================================

function tambahJumlah(id) {

    const item = keranjang.find(item => item.id === id);

    if (item) {
        item.jumlah++;
    }

    updateCart();

}


// =====================================
// KURANGI JUMLAH
// =====================================

function kurangiJumlah(id) {

    const item = keranjang.find(item => item.id === id);

    if (!item) return;

    item.jumlah--;

    if (item.jumlah <= 0) {
        keranjang = keranjang.filter(
            item => item.id !== id
        );
    }

    updateCart();

}


// =====================================
// HAPUS MENU DARI KERANJANG
// =====================================

function hapusItem(id) {

    keranjang = keranjang.filter(
        item => item.id !== id
    );

    updateCart();

}


// =====================================
// HITUNG TOTAL PESANAN
// =====================================

function hitungTotal() {

    return keranjang.reduce((total, item) => {
        return total + (item.harga * item.jumlah);
    }, 0);

}


// =====================================
// UPDATE TAMPILAN KERANJANG
// =====================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    // Jumlah seluruh makanan
    const jumlahSemua = keranjang.reduce(
        (total, item) => total + item.jumlah,
        0
    );

    cartCount.textContent = jumlahSemua;

    // Total harga
    cartTotal.textContent = formatRupiah(hitungTotal());

    // Jika keranjang kosong
    if (keranjang.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Keranjang masih kosong.
                <br><br>
                Silakan pilih menu favorit Anda.
            </p>
        `;

        return;
    }

    // Tampilkan daftar pesanan
    cartItems.innerHTML = keranjang.map(item => `

        <div class="cart-item">

            <div class="cart-item-info">

                <h4>${item.nama}</h4>

                <p>${formatRupiah(item.harga)}</p>

            </div>

            <div class="quantity">

                <button
                    onclick="kurangiJumlah(${item.id})">
                    −
                </button>

                <strong>${item.jumlah}</strong>

                <button
                    onclick="tambahJumlah(${item.id})">
                    +
                </button>

            </div>

            <button
                class="remove-item"
                onclick="hapusItem(${item.id})"
                aria-label="Hapus ${item.nama}">
                🗑️
            </button>

        </div>

    `).join("");

}


// =====================================
// BUKA DAN TUTUP KERANJANG
// =====================================

const cartOverlay = document.getElementById("cartOverlay");

function bukaKeranjang() {
    cartOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function tutupKeranjang() {
    cartOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("openCart").onclick = bukaKeranjang;

document.getElementById("closeCart").onclick = tutupKeranjang;

document.getElementById("heroOrder").onclick = bukaKeranjang;


// Klik bagian luar keranjang untuk menutup
cartOverlay.addEventListener("click", (event) => {

    if (event.target === cartOverlay) {
        tutupKeranjang();
    }

});


// =====================================
// CHECKOUT WHATSAPP
// =====================================

document.getElementById("checkout").onclick = function () {

    // Cek keranjang kosong
    if (keranjang.length === 0) {

        alert("Keranjang masih kosong. Silakan pilih makanan terlebih dahulu.");

        return;
    }

    const nama = document.getElementById("customerName").value.trim();

    const catatan = document.getElementById("orderNote").value.trim();

    const metode = document.getElementById("orderMethod").value;

    // Validasi nama
    if (!nama) {

        alert("Silakan masukkan nama pemesan.");

        document.getElementById("customerName").focus();

        return;
    }

    // Susun daftar pesanan
    let daftarPesanan = "";

    keranjang.forEach((item, index) => {

        const subtotal = item.harga * item.jumlah;

        daftarPesanan +=
            `${index + 1}. ${item.nama}\n` +
            `   Jumlah: ${item.jumlah}\n` +
            `   Harga: ${formatRupiah(item.harga)}\n` +
            `   Subtotal: ${formatRupiah(subtotal)}\n\n`;

    });

    // Susun pesan WhatsApp
    const pesan =

`HALO KEDAI KHAS PALU!

Saya ingin memesan makanan.

Nama Pemesan: ${nama}

DAFTAR PESANAN:
${daftarPesanan}
--------------------------------
TOTAL PESANAN: ${formatRupiah(hitungTotal())}

Metode Pesanan: ${metode}

Catatan:
${catatan || "-"}

Mohon konfirmasi pesanan saya.

Terima kasih.
`;

    // Buat URL WhatsApp
    const urlWhatsApp =
        `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;

    // Buka WhatsApp
    window.open(urlWhatsApp, "_blank");

};


// =====================================
// NAVIGASI MOBILE
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("open");

    menuToggle.textContent =
        navigation.classList.contains("open") ? "✕" : "☰";

});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuToggle.textContent = "☰";

    });

});
