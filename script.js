// Highlight active link while scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 70;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "#ffd700";
    } else {
      link.style.color = "#fff";
    }
  });
});

// Show alert when contact form is submitted
const form = document.getElementById("contactForm");
form.addEventListener("submit", () => {
  alert("Thanks for reaching out! Your email app will now open.");
});