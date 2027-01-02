document.querySelectorAll(".navigation").forEach((navigation) => {
    const navBar = navigation.querySelector(".nav-bar");
    if (!navBar) return;

    let menuButton = navBar.querySelector(".menu-humberger");
    navigation.classList.remove("open");
    if (menuButton && menuButton.tagName !== "BUTTON") {
        menuButton.setAttribute("role", "button");
        menuButton.setAttribute("tabindex", "0");
    }
    if (menuButton) {
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");
    }
    if (!menuButton) {
        menuButton = document.createElement("button");
        menuButton.className = "menu-humberger";
        menuButton.type = "button";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24" fill="#000"><path d="M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z"/></svg>';
        navBar.insertBefore(menuButton, navBar.querySelector("ul"));
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    menuButton.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            menuButton.click();
        }
    });

    navigation.querySelectorAll("ul a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
});
