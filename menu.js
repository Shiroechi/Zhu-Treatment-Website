// Setelah mengubah file ini, jalankan ./build.sh untuk memperbarui menu.min.js

function setMenu(open) {
  document.getElementById('mobileMenu').classList.toggle('active', open);
  document.body.style.overflow = open ? 'hidden' : '';
  document.querySelector('.icon-hamburger').style.display = open ? 'none' : '';
  document.querySelector('.icon-close').style.display = open ? 'block' : '';
}

function toggleMenu() {
  setMenu(!document.getElementById('mobileMenu').classList.contains('active'));
}

// Tutup menu mobile saat layar melebar ke tampilan desktop.
// Batas 992px harus sama dengan breakpoint navbar di style.css.
window.matchMedia('(max-width: 992px)').addEventListener('change', event => {
  if (!event.matches) setMenu(false);
});
