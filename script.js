// Alert selamat datang
alert('Selamat datang di website Profil UMKM anda!');

// Variabel UMKM
const namaUMKM = 'Kopi Nusantara';
console.log('Nama UMKM: ', namaUMKM);

let produk = 3;
console.log('Jumlah produk yang tersedia: ', produk);
produk += 2;
console.log('Setelah penambahan: ', produk);

// Script untuk layanan list
let Layanan = ["Gratis ongkir", "Bayar di tempat", "Garansi 30 hari"];
Layanan.forEach(function(item) {
  let li = document.createElement("li");
  li.textContent = item;
  document.getElementById("layanan-list").appendChild(li);
});

// Script untuk form pemesanan
document.addEventListener('DOMContentLoaded', function() {
  const formPemesanan = document.getElementById("formPemesanan");
  
  if (formPemesanan) {
    formPemesanan.addEventListener("submit", function(event) {
      event.preventDefault();
      
      let nama = document.getElementById("namaProduk").value;
      let jumlah = document.getElementById("jumlah").value;
      
      if (nama === "" || jumlah === "") {
        alert("Semua kolom wajib diisi.");
        return false;
      }
      
      if (jumlah <= 0) {
        alert("Jumlah harus lebih dari 0");
        return false;
      }
      
      alert("Pemesanan berhasil dikirim!");
      formPemesanan.reset();
      return true;
    });
  }

  // Validasi untuk form kontak (formKontak)
  const formKontak = document.getElementById("formKontak");
  
  if (formKontak) {
    formKontak.addEventListener("submit", function(event) {
      let valid = true;

      // Validasi Nama
      const nama = document.getElementById("nama");
      const errorNama = document.getElementById("errorNama");
      if (nama.value.trim() === "") {
        errorNama.textContent = "Nama wajib diisi.";
        valid = false;
      } else {
        errorNama.textContent = "";
      }

      // Email harus valid dan domain harus @gmail.com
      const email = document.getElementById("email");
      const errorEmail = document.getElementById("errorEmail");
      const emailPattern = /^[^ ]+@gmail\.com$/i;
      if (!emailPattern.test(email.value)) {
        errorEmail.textContent = "Email harus @gmail.com dan format benar.";
        valid = false;
      } else {
        errorEmail.textContent = "";
      }

      // Kategori harus dipilih
      const kategori = document.getElementById("kategori");
      const errorKategori = document.getElementById("errorKategori");
      if (kategori.value === "") {
        errorKategori.textContent = "Pilih salah satu kategori.";
        valid = false;
      } else {
        errorKategori.textContent = "";
      }

      // Pesan minimal 10 karakter
      const pesan = document.getElementById("pesan");
      const errorPesan = document.getElementById("errorPesan");
      if (pesan.value.trim().length < 10) {
        errorPesan.textContent = "Pesan minimal 10 karakter.";
        valid = false;
      } else {
        errorPesan.textContent = "";
      }

      if (!valid) {
        event.preventDefault(); // Gagalkan submit
      }
      // Jangan reset form di sini, biarkan form.js yang menangani
    });

    // Real-time validation untuk nama
    document.getElementById("nama").addEventListener("blur", function () {
      const errorNama = document.getElementById("errorNama");
      if (this.value.trim() === "") {
        errorNama.textContent = "Nama wajib diisi.";
      } else {
        errorNama.textContent = "";
      }
    });

    // Real-time validation untuk pesan
    document.getElementById("pesan").addEventListener("input", function () {
      const errorPesan = document.getElementById("errorPesan");
      if (this.value.trim().length < 10) {
        errorPesan.textContent = "Pesan minimal 10 karakter.";
      } else {
        errorPesan.textContent = "";
      }
    });
  }
});