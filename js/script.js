window.addEventListener("scroll", function() {
  const mainNav = document.getElementById("mainNav");
  const stickyNav = document.getElementById("stickyNav");

  // Si le menu principal sort de l'écran -> afficher sticky nav
  if (window.scrollY > mainNav.offsetHeight) {
    stickyNav.classList.remove("d-none");
  } else {
    stickyNav.classList.add("d-none");
  }
});
