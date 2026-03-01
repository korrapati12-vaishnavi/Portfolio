// MENU TOGGLE
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
});

// DOWNLOAD CV
document.getElementById("download-cv").addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = "assets/Korrapati_Vaishnavi_CV.pdf";
  a.download = "Korrapati_Vaishnavi_CV.pdf";
  a.click();
});

// PROGRESS BARS
document.querySelectorAll(".about__progressbar").forEach((bar) => {
  const progress = bar.dataset.progress;
  bar.querySelector("span").style.width = progress + "%";
});

// SCROLL REVEAL
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__container h1", scrollRevealOption);
ScrollReveal().reveal(".section__description", {
  ...scrollRevealOption,
  delay: 300,
});
ScrollReveal().reveal(".panel__card", {
  ...scrollRevealOption,
  interval: 200,
});