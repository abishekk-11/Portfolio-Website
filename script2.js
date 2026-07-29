const skillsToggle = document.querySelector(".menu-toggle");
const skillsNavbar = document.querySelector(".navbar");

if (skillsToggle && skillsNavbar) {
    skillsToggle.addEventListener("click", () => {
        const isOpen = skillsNavbar.classList.toggle("open");
        document.body.classList.toggle("menu-open", isOpen);
        skillsToggle.setAttribute("aria-expanded", String(isOpen));
        skillsToggle.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
    });
}
