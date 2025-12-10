import { formatPesan } from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formKontak");

  if (form) {
    form.addEventListener("submit", (e) => {
      // Cek apakah validasi dari script.js sudah lolos
      const errorNama = document.getElementById("errorNama").textContent;
      const errorEmail = document.getElementById("errorEmail").textContent;
      const errorKategori = document.getElementById("errorKategori").textContent;
      const errorPesan = document.getElementById("errorPesan").textContent;

      // Jika ada error, jangan proses
      if (errorNama || errorEmail || errorKategori || errorPesan) {
        return;
      }

      e.preventDefault();

      const nama = document.getElementById("nama").value;
      const kategori = document.getElementById("kategori").value;
      const pesan = document.getElementById("pesan").value;

      const hasil = formatPesan(nama, kategori, pesan);
      alert(hasil);
      
      // Reset form setelah berhasil
      form.reset();
    });
  }
});