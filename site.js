document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[data-include="site-header"]').forEach((target) => {
    const root = target.dataset.root || ".";

    fetch(`${root}/header.html`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unable to load header: ${response.status}`);
        }

        return response.text();
      })
      .then((html) => {
        target.innerHTML = html.replaceAll("{{root}}", root);
        markCurrentNav(target);
        initializeMenus(target);
      })
      .catch(() => {
        target.innerHTML = `
          <header class="site-header">
            <div class="site-header-inner">
              <a class="site-brand" href="${root}/index.html">Kyle Everson</a>
            </div>
          </header>
        `;
      });
  });
});

function markCurrentNav(target) {
  const currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
  const currentHash = window.location.hash;

  target.querySelectorAll(".site-nav a").forEach((link) => {
    const url = new URL(link.href, window.location.href);
    const linkPath = url.pathname.replace(/\/index\.html$/, "/");

    if (linkPath !== currentPath) {
      return;
    }

    if (!url.hash || url.hash === currentHash) {
      link.setAttribute("aria-current", "page");
      link.closest(".site-menu")?.querySelector(".site-menu-button")?.setAttribute("aria-current", "page");
    }
  });
}

function initializeMenus(target) {
  target.querySelectorAll(".site-menu").forEach((menu) => {
    const button = menu.querySelector(".site-menu-button");
    const panel = menu.querySelector(".site-menu-panel");

    if (!button || !panel) {
      return;
    }

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      closeMenus(target);
      setMenuOpen(button, !isOpen);
    });

    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(button, false);
        button.focus();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!target.contains(event.target)) {
      closeMenus(target);
    }
  });
}

function closeMenus(target) {
  target.querySelectorAll(".site-menu-button").forEach((button) => {
    setMenuOpen(button, false);
  });
}

function setMenuOpen(button, isOpen) {
  button.setAttribute("aria-expanded", String(isOpen));
}
