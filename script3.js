const experienceToggle = document.querySelector(".menu-toggle");
const experienceNavbar = document.querySelector(".navbar");

if (experienceToggle && experienceNavbar) {
    experienceToggle.addEventListener("click", () => {
        const isOpen = experienceNavbar.classList.toggle("open");
        document.body.classList.toggle("menu-open", isOpen);
        experienceToggle.setAttribute("aria-expanded", String(isOpen));
        experienceToggle.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
    });
}
