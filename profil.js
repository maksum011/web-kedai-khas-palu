
/* ==========================================
   KEDAI KHAS PALU - PROFIL
   KERANJANG DAN WHATSAPP
========================================== */

// NOMOR WHATSAPP KEDAI
const NOMOR_WA = "6281244914446";

// PENYIMPANAN KERANJANG
const STORAGE_KEY = "kedaiCart";


// ==========================================
// DATA MENU DAN HARGA
// HARUS SAMA DENGAN menu.js
// ==========================================

const daftarMenu = [

    { id: 1, nama: "Kaledo", harga: 45000 },

    { id: 2, nama: "Binte", harga: 10000 },

    { id: 3, nama: "Mie Goreng", harga: 12000 },

    { id: 4, nama: "Nasi Goreng Biasa", harga: 12000 },

    { id: 5, nama: "Mie Bakso", harga: 10000 },

    { id: 6, nama: "Gado-Gado", harga: 12000 },

    { id: 7, nama: "Mie Titi", harga: 13000 },

    { id: 8, nama: "Ayam Lalapan", harga: 23000 },

    { id: 9, nama: "Soto Ayam", harga: 10000 },

    { id: 10, nama: "Sop Ubi", harga: 10000 },

    { id: 11, nama: "Coklat Milk", harga: 10000 },

    { id: 12, nama: "Coklat Ori", harga: 10000 },

    { id: 13, nama: "Coklat Oreo", harga: 10000 },

    { id: 14, nama: "Vanilla", harga: 10000 },

    { id: 15, nama: "Taro", harga: 10000 },

    { id: 16, nama: "Green Tea", harga: 10000 }

];


// ==========================================
// FORMAT RUPIAH
// ==========================================

function formatRupiah(angka) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);

}


// ==========================================
// AMBIL KERANJANG
// ==========================================

let keranjang = [];

try {

    const data = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (Array.isArray(data)) {

        keranjang = data
            .filter(item => daftarMenu.some(
                menu => menu.id === Number(item.id)
            ))
            .map(item => {

                const menu = daftarMenu.find(
                    menu => menu.id === Number(item.id)
                );

                return {
                    ...menu,
                    jumlah: Math.max(
                        1,
                        parseInt(item.jumlah, 10) || 1
                    )
                };

            });

    }

} catch (error) {

    keranjang = [];

}


// ==========================================
// SIMPAN KERANJANG
// ==========================================

function simpanKeranjang() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(keranjang)
    );

}


// ==========================================
// HITUNG TOTAL
// ==========================================

function hitungTotal() {

    return keranjang.reduce(
        (total, item) =>
            total + item.harga * item.jumlah,
        0
    );

}


// ==========================================
// UPDATE TAMPILAN KERANJANG
// ==========================================

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");


    // JUMLAH ITEM

    const jumlahSemua = keranjang.reduce(
        (total, item) => total + item.jumlah,
        0
    );

    cartCount.textContent = jumlahSemua;


    // TOTAL HARGA

    cartTotal.textContent =
        formatRupiah(hitungTotal());


    // KERANJANG KOSONG

    if (keranjang.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Keranjang masih kosong.
                <br><br>
                Silakan pilih makanan atau minuman favorit Anda.
            </p>
        `;

        simpanKeranjang();

        return;

    }


    // DAFTAR PESANAN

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
                onclick="hapusItem(${item.id})">
                🗑️
            </button>

        </div>

    `).join("");


    simpanKeranjang();

}


// ==========================================
// TAMBAH JUMLAH
// ==========================================

function tambahJumlah(id) {

    const item = keranjang.find(
        item => item.id === Number(id)
    );

    if (item) {

        item.jumlah++;

    }

    updateCart();

}


// ==========================================
// KURANGI JUMLAH
// ==========================================

function kurangiJumlah(id) {

    const item = keranjang.find(
        item => item.id === Number(id)
    );

    if (!item) return;

    item.jumlah--;

    if (item.jumlah <= 0) {

        keranjang = keranjang.filter(
            item => item.id !== Number(id)
        );

    }

    updateCart();

}


// ==========================================
// HAPUS ITEM
// ==========================================

function hapusItem(id) {

    keranjang = keranjang.filter(
        item => item.id !== Number(id)
    );

    updateCart();

}


// ==========================================
// BUKA DAN TUTUP KERANJANG
// ==========================================

const cartOverlay =
    document.getElementById("cartOverlay");


function bukaKeranjang() {

    cartOverlay.classList.add("show");

    document.body.style.overflow = "hidden";

}


function tutupKeranjang() {

    cartOverlay.classList.remove("show");

    document.body.style.overflow = "";

}


document.getElementById("openCart")
    .addEventListener("click", bukaKeranjang);


document.getElementById("closeCart")
    .addEventListener("click", tutupKeranjang);


cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {

        tutupKeranjang();

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        tutupKeranjang();

    }

});


// ==========================================
// CHECKOUT WHATSAPP
// ==========================================

document.getElementById("checkout")
    .addEventListener("click", () => {

        if (keranjang.length === 0) {

            alert("Keranjang masih kosong!");

            return;

        }

        const nama = document
            .getElementById("customerName")
            .value.trim();

        const catatan = document
            .getElementById("orderNote")
            .value.trim();

        const metode = document
            .getElementById("orderMethod")
            .value;


        if (!nama) {

            alert("Silakan masukkan nama pemesan!");

            document
                .getElementById("customerName")
                .focus();

            return;

        }


        if (
            !/^62\d{8,13}$/.test(NOMOR_WA) ||
            NOMOR_WA === "6280000000000"
        ) {

            alert("Silakan atur nomor WhatsApp kedai terlebih dahulu!");

            return;

        }


        const daftarPesanan = keranjang.map(
            (item, index) => {

                return (
                    `${index + 1}. ${item.nama}\n` +
                    `Jumlah: ${item.jumlah}\n` +
                    `Harga: ${formatRupiah(item.harga)}\n` +
                    `Subtotal: ${formatRupiah(item.harga * item.jumlah)}`
                );

            }
        ).join("\n\n");


        const pesan = `
HALO KEDAI KHAS PALU!

Saya ingin memesan makanan/minuman.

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


        const url =
            "https://wa.me/" +
            NOMOR_WA +
            "?text=" +
            encodeURIComponent(pesan);

        window.open(url, "_blank");

    });


// ==========================================
// NAVIGASI MOBILE
// ==========================================

const menuToggle =
    document.getElementById("menuToggle");

const navigation =
    document.getElementById("navigation");


menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("open");

    menuToggle.textContent =
        navigation.classList.contains("open")
            ? "✕"
            : "☰";

});


navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuToggle.textContent = "☰";

    });

});


// ==========================================
// JALANKAN HALAMAN
// ==========================================

updateCart();
