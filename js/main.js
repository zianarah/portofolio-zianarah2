// Navbar: beri garis bawah + bayangan setelah halaman di-scroll
const nav = document.getElementById('navbarMenu');

function updateNav() {
  nav.classList.toggle('is-scrolled', window.scrollY > 10);
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

// Menu mobile: tutup otomatis setelah salah satu tautan diklik
const menu = document.getElementById('menuCollapse');
menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
