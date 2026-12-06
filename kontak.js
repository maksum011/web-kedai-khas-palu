
// GANTI DENGAN NOMOR WHATSAPP RESMI KEDAI
// Gunakan kode negara 62 tanpa tanda + atau angka 0 di depan.
const NOMOR_KEDAI = "6281244914446";

// Link WhatsApp pada kartu informasi
const whatsappLink = document.getElementById("whatsappLink");

if (whatsappLink) {
    whatsappLink.href = `https://wa.me/${NOMOR_KEDAI}`;
}

// Formulir kontak
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if (name.length < 3) {
        alert("Nama minimal terdiri dari 3 karakter.");
        return;
    }

    if (!name || !phone || !subject || !message) {
        alert("Mohon lengkapi semua data terlebih dahulu.");
        return;
    }

    if (NOMOR_KEDAI.includes("X")) {
        alert("Nomor WhatsApp kedai belum diatur. Silakan isi nomor WhatsApp resmi pada kontak.js.");
        return;
    }

    const text =
`Halo Kedai Khas Palu!

Saya ingin menghubungi pihak kedai.

Nama: ${name}
Nomor Telepon: ${phone}
Keperluan: ${subject}

Pesan:
${message}

Terima kasih.`;

    const url = `https://wa.me/${NOMOR_KEDAI}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
});
