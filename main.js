window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    header.classList.toggle("scrolled", window.scrollY > 50);

});

// Menu hambúrguer (mobile)
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

function closeMenu() {
    navbar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
    const isOpen = navbar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
}

menuToggle.addEventListener("click", toggleMenu);

// Fecha o menu ao clicar em qualquer link (comportamento esperado em sites mobile)
navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Se a tela for redimensionada para desktop com o menu aberto, fecha o menu
window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 400;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {
        card.querySelector(".card-inner").classList.toggle("flip");
    });

});
