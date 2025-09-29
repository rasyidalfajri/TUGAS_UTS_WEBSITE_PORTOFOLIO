// Smooth scroll (optional biar keren saat klik menu)
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.hash !== "") {
      e.preventDefault();
      const hash = this.hash;
      document.querySelector(hash).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const loveMenu = document.getElementById("loveMenu");
  const loveSection = document.getElementById("love");

  loveMenu.addEventListener("click", (e) => {
    e.preventDefault();
    // kalau masih hidden, tampilkan
    if (loveSection.style.display === "none") {
      loveSection.style.display = "block";
      loveSection.scrollIntoView({ behavior: "smooth" });
    } else {
      // kalau sudah muncul, sembunyikan lagi
      loveSection.style.display = "none";
    }
  });
});
