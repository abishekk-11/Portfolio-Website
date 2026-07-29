const aboutToggle = document.querySelector(".menu-toggle");
const aboutNavbar = document.querySelector(".navbar");

if (aboutToggle && aboutNavbar) {
    aboutToggle.addEventListener("click", () => {
        const isOpen = aboutNavbar.classList.toggle("open");
        document.body.classList.toggle("menu-open", isOpen);
        aboutToggle.setAttribute("aria-expanded", String(isOpen));
        aboutToggle.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
    });
}

if (window.Typed && document.querySelector(".words")) {
    new Typed(".words", {
        strings: ["Abishekk", "Kailashram", "Krishna"],
        typeSpeed: 80,
        backSpeed: 55,
        backDelay: 1200,
        loop: true
    });
}
