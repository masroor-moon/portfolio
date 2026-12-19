const themeButton = document.getElementById("theme-toggle");

function setTheme(dark) {
  if (dark) {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark-mode");
    themeButton.textContent = "Dark mode";
  }

  themeButton.setAttribute("aria-pressed", String(dark));
}

function loadTheme() {
  try {
    setTheme(localStorage.getItem("portfolio-theme") === "dark");
  } catch (error) {
    setTheme(false);
  }
}

themeButton.addEventListener("click", function () {
  let dark = !document.body.classList.contains("dark-mode");

  setTheme(dark);

  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch (error) {
    console.log("Browser storage is unavailable.");
  }
});

document.body.classList.add("js-enabled");
document.getElementById("header-controls").hidden = false;
document.getElementById("menu-toggle").hidden = false;
// Mobile Navigation

const nav = document.getElementById("site-navigation");
const menuButton = document.getElementById("menu-toggle");
const header = document.getElementById("site-header");
const navLinks = nav.getElementsByTagName("a");

let menuOpen = false;

function updateMenu() {
  if (window.innerWidth < 1024) {
    nav.hidden = !menuOpen;

    menuButton.textContent = menuOpen ? "Close menu" : "Menu";

    menuButton.setAttribute("aria-expanded", String(menuOpen));
  } else {
    nav.hidden = false;
    menuOpen = false;

    menuButton.textContent = "Menu";

    menuButton.setAttribute("aria-expanded", "false");
  }
}

function toggleMenu() {
  menuOpen = !menuOpen;
  updateMenu();
}

menuButton.addEventListener("click", toggleMenu);

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    if (window.innerWidth < 1024) {
      menuOpen = false;
      updateMenu();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menuOpen) {
    menuOpen = false;
    updateMenu();
    menuButton.focus();
  }
});

window.addEventListener("resize", updateMenu);

updateMenu();

loadTheme();