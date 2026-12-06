
/* ==========================================
   KEDAI KHAS PALU
   MENU, KERANJANG DAN WHATSAPP
========================================== */

// GANTI DENGAN NOMOR WHATSAPP KEDAI
const NOMOR_WA = "6281244914446";

// PENYIMPANAN KERANJANG
const STORAGE_KEY = "kedaiCart";


// ==========================================
// DATA MENU
// ID HARUS SAMA DENGAN TOMBOL addToCart()
// ==========================================

const daftarMenu = [

    // MAKANAN

    { id: 1, nama: "Kaledo", harga: 45000, kategori: "makanan" },

    { id: 2, nama: "Binte", harga: 10000, kategori: "makanan" },

    { id: 3, nama: "Mie Goreng", harga: 12000, kategori: "makanan" },

    { id: 4, nama: "Nasi Goreng Biasa", harga: 12000, kategori: "makanan" },

    { id: 5, nama: "Mie Bakso", harga: 10000, kategori: "makanan" },

    { id: 6, nama: "Gado-Gado", harga: 12000, kategori: "makanan" },

    { id: 7, nama: "Mie Titi", harga: 13000, kategori: "makanan" },

    { id: 8, nama: "Ayam Lalapan", harga: 25000, kategori: "makanan" },

    { id: 9, nama: "Soto Ayam", harga: 10000, kategori: "makanan" },

    { id: 10, nama: "Sop Ubi", harga: 10000, kategori: "makanan" },


    // MINUMAN

    { id: 11, nama: "Coklat Milk", harga: 10000, kategori: "minuman" },

    { id: 12, nama: "Coklat Ori", harga: 10000, kategori: "minuman" },

    { id: 13, nama: "Coklat Oreo", harga: 10000, kategori: "minuman" },

    { id: 14, nama: "Vanilla", harga: 10000, kategori: "minuman" },

    { id: 15, nama: "Taro", harga: 10000, kategori: "minuman" },

    { id: 16, nama: "Green Tea", harga: 10000, kategori: "minuman" }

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
// AMBIL DATA KERANJANG
// ==========================================

let keranjang = [];

try {

    const data = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (Array.isArray(data)) {

        keranjang = data
            .filter(item => {
                return daftarMenu.some(
                    menu => menu.id === Number(item.id)
                );
            })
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
// FILTER KATEGORI
// ==========================================

const categoryButtons =
    document.querySelectorAll(".category-btn");

const productCards =
    document.querySelectorAll(".product-card");

const searchInput =
    document.getElementById("searchMenu");

const noMenu =
    document.getElementById("noMenu");

let kategoriAktif = "semua";


function filterMenu() {

    const keyword =
        searchInput.value.toLowerCase().trim();

    let jumlahTampil = 0;

    productCards.forEach(card => {

        const nama =
            (card.dataset.name || "").toLowerCase();

        const kategori =
            (card.dataset.category || "").toLowerCase();

        const cocokNama =
            nama.includes(keyword);

        const cocokKategori =
            kategoriAktif === "semua" ||
            kategori === kategoriAktif;

        if (cocokNama && cocokKategori) {

            card.style.display = "";

            jumlahTampil++;

        } else {

            card.style.display = "none";

        }

    });


    // TAMPILKAN PESAN JIKA TIDAK DITEMUKAN

    noMenu.style.display =
        jumlahTampil === 0 ? "block" : "none";


    // UPDATE JUMLAH MENU

    const menuCount =
        document.getElementById("menuCount");

    if (menuCount) {

        menuCount.textContent =
            jumlahTampil + " Menu";

    }


    // UPDATE JUDUL KATEGORI

    const categoryTitle =
        document.getElementById("categoryTitle");

    if (categoryTitle) {

        if (kategoriAktif === "makanan") {

            categoryTitle.textContent = "Menu Makanan";

        } else if (kategoriAktif === "minuman") {

            categoryTitle.textContent = "Menu Minuman";

        } else {

            categoryTitle.textContent = "Semua Menu";

        }

    }

}


// TOMBOL KATEGORI

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        kategoriAktif = button.dataset.category;

        filterMenu();

    });

});


// PENCARIAN MENU

searchInput.addEventListener("input", filterMenu);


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
// TAMBAH MENU KE KERANJANG
// ==========================================

function addToCart(id) {

    const menu = daftarMenu.find(
        item => item.id === Number(id)
    );

    if (!menu) {

        alert("Menu tidak ditemukan!");

        return;

    }

    const itemAda = keranjang.find(
        item => item.id === Number(id)
    );

    if (itemAda) {

        itemAda.jumlah++;

    } else {

        keranjang.push({
            ...menu,
            jumlah: 1
        });

    }

    updateCart();

    bukaKeranjang();

}


// ==========================================
// TAMBAH JUMLAH PESANAN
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
// KURANGI JUMLAH PESANAN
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
// HITUNG TOTAL PESANAN
// ==========================================

function hitungTotal() {

    return keranjang.reduce(
        (total, item) => {

            return total + (
                item.harga * item.jumlah
            );

        },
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


    // TAMPILKAN DAFTAR PESANAN

    cartItems.innerHTML = keranjang.map(item => `

        <div class="cart-item">

            <div class="cart-item-info">

                <h4>${item.nama}</h4>

                <p>${formatRupiah(item.harga)}</p>

            </div>

            <div class="quantity">

                <button
                    type="button"
                    onclick="kurangiJumlah(${item.id})">
                    −
                </button>

                <strong>${item.jumlah}</strong>

                <button
                    type="button"
                    onclick="tambahJumlah(${item.id})">
                    +
                </button>

            </div>

            <button
                type="button"
                class="remove-item"
                onclick="hapusItem(${item.id})"
                aria-label="Hapus ${item.nama}">
                🗑️
            </button>

        </div>

    `).join("");


    simpanKeranjang();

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


// TOMBOL BUKA

document.getElementById("openCart")
    .addEventListener("click", bukaKeranjang);


// TOMBOL TUTUP

document.getElementById("closeCart")
    .addEventListener("click", tutupKeranjang);


// KLIK DI LUAR KERANJANG

cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {

        tutupKeranjang();

    }

});


// TOMBOL ESCAPE

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        tutupKeranjang();

    }

});


// ==========================================
// PESAN VIA WHATSAPP
// ==========================================

document.getElementById("checkout")
    .addEventListener("click", () => {


        // CEK KERANJANG

        if (keranjang.length === 0) {

            alert("Keranjang masih kosong!");

            return;

        }


        // AMBIL DATA PEMESAN

        const nama =
            document.getElementById("customerName")
            .value.trim();

        const catatan =
            document.getElementById("orderNote")
            .value.trim();

        const metode =
            document.getElementById("orderMethod")
            .value;


        // VALIDASI NAMA

        if (!nama) {

            alert("Silakan masukkan nama pemesan!");

            document.getElementById("customerName").focus();

            return;

        }


        // VALIDASI NOMOR WA

        if (
            !/^62\d{8,13}$/.test(NOMOR_WA) ||
            NOMOR_WA === "6280000000000"
        ) {

            alert(
                "Periksa kembali nomor WhatsApp di menu.js!"
            );

            return;

        }


        // SUSUN RINCIAN PESANAN

        const daftarPesanan = keranjang.map(
            (item, index) => {

                return (
                    `${index + 1}. ${item.nama}\n` +
                    `   Jumlah: ${item.jumlah}\n` +
                    `   Harga: ${formatRupiah(item.harga)}\n` +
                    `   Subtotal: ${formatRupiah(item.harga * item.jumlah)}`
                );

            }
        ).join("\n\n");


        // FORMAT PESAN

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


        // BUKA WHATSAPP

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


if (menuToggle && navigation) {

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

}


// ==========================================
// JALANKAN HALAMAN
// ==========================================

filterMenu();

updateCart();
