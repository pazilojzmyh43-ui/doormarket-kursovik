"use strict";

// ЛР 1 / практикум 4: мобильное меню общего шаблона.
const navigationToggle = document.querySelector("[data-nav-toggle]");
const navigationMenu = document.getElementById(navigationToggle.getAttribute("aria-controls"));
const compactNavigation = window.matchMedia("(max-width: 1199px)");

function setNavigationOpen(open) {
    navigationMenu.hidden = !open;
    navigationToggle.setAttribute("aria-expanded", String(open));
}

function updateNavigationLayout() {
    navigationToggle.hidden = !compactNavigation.matches;
    setNavigationOpen(!compactNavigation.matches);
}

navigationToggle.addEventListener("click", () => setNavigationOpen(navigationMenu.hidden));
compactNavigation.addEventListener("change", updateNavigationLayout);
updateNavigationLayout();

const adminDisclosure = navigationMenu.querySelector(".admin-links details");
if (adminDisclosure) {
    document.addEventListener("click", (event) => {
        if (!adminDisclosure.contains(event.target)) {
            adminDisclosure.open = false;
        }
    });
    adminDisclosure.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && adminDisclosure.open) {
            adminDisclosure.open = false;
            adminDisclosure.querySelector("summary").focus();
        }
    });
}
