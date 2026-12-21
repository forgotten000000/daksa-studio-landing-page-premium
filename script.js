function bukaTab(btn, idKategori) {
  document.querySelectorAll('.tab-btn').forEach(function(b) {
    b.classList.remove('active');
  });
  document.querySelectorAll('.kat-panel').forEach(function(p) {
    p.classList.remove('active');
  });
  btn.classList.add('active');
  document.getElementById(idKategori).classList.add('active');
}