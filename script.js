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

// Project Search and Filtering

const projects = document.getElementsByClassName("project-card");
const category = document.getElementById("project-category");
const search = document.getElementById("project-search");
const projectCount = document.getElementById("project-count");
const noProjects = document.getElementById("no-projects");
const resetButton = document.getElementById("reset-filters");

function filterProjects() {
  let selectedCategory = category.value;
  let keyword = search.value.trim().toLowerCase();
  let visibleCount = 0;

  for (let i = 0; i < projects.length; i++) {

    let projectCategory = projects[i].getAttribute("data-category");
    let projectText = projects[i].textContent.toLowerCase();

    let categoryMatches =
      selectedCategory === "all" ||
      selectedCategory === projectCategory;

    let keywordMatches = projectText.includes(keyword);

    if (categoryMatches && keywordMatches) {
      projects[i].hidden = false;
      visibleCount++;
    } else {
      projects[i].hidden = true;
    }
  }

  projectCount.textContent =
    "Showing " + visibleCount + " of " + projects.length + " projects.";

  noProjects.hidden = visibleCount !== 0;
}

function resetFilters() {
  category.value = "all";
  search.value = "";

  filterProjects();
}

category.addEventListener("change", filterProjects);
search.addEventListener("input", filterProjects);
resetButton.addEventListener("click", resetFilters);


// Reveal Linked Projects

function revealLinkedProject() {
  let target = window.location.hash.substring(1);

  for (let i = 0; i < projects.length; i++) {
    if (projects[i].id === target && projects[i].hidden) {
      resetFilters();
      projects[i].scrollIntoView();
      break;
    }
  }
}

window.addEventListener("hashchange", revealLinkedProject);

document.getElementById("project-filters").hidden = false;

filterProjects();
revealLinkedProject();