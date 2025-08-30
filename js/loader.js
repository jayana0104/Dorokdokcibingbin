// js/loader.js

// Fungsi load partial (header/footer)
function loadPartial(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    })
    .catch(err => console.error("Gagal memuat " + file, err));
}

// Panggil header & footer
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("header-placeholder")) {
    loadPartial("header-placeholder", "header.html");
  }
  if (document.getElementById("footer-placeholder")) {
    loadPartial("footer-placeholder", "footer.html");
  }
});
