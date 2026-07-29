document.documentElement.classList.add("js-enabled");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navbar");
const navLinks = [...document.querySelectorAll(".navbar a")];

function closeMenu() {
    navigation?.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.innerHTML = '<i class="bx bx-menu"></i>';
}

menuButton?.addEventListener("click", () => {
    const isOpen = navigation?.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
revealItems.forEach((item) => revealObserver.observe(item));

const sections = [...document.querySelectorAll("main > section[id]")];
const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
}, { rootMargin: "-28% 0px -62% 0px", threshold: 0 });
sections.forEach((section) => navObserver.observe(section));

document.querySelector("#year").textContent = new Date().getFullYear();
