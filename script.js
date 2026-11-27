const namaSiswa = document.getElementById("namaSiswa");
const inputNama = document.getElementById("inputNama");
const tombolSimpanNama = document.getElementById("tombolSimpanNama");
const tombolSalam = document.getElementById("tombolSalam");
const pesan = document.getElementById("pesan");

const namaTersimpan = localStorage.getItem("namaSiswa");
if (namaTersimpan) {
  namaSiswa.textContent = namaTersimpan;
}

tombolSimpanNama.addEventListener("click", function () {
  const namaBaru = inputNama.value.trim();
  if (namaBaru === "") {
    pesan.textContent = "Silakan ketik nama terlebih dahulu.";
    return;
  }

  namaSiswa.textContent = namaBaru;
  localStorage.setItem("namaSiswa", namaBaru);
  inputNama.value = "";
  pesan.textContent = "Nama berhasil diubah menjadi " + namaBaru + ".";
});

tombolSalam.addEventListener("click", function () {
  pesan.textContent = "Halo " + namaSiswa.textContent + "! Saya sedang belajar Git dan GitHub.";
});