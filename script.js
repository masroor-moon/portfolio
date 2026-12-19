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

// Contact Form Validation and Submission

const form = document.getElementById("contact-form");
const submitButton = document.getElementById("contact-submit");
const feedback = document.getElementById("form-feedback");

const fields = [
  {
    id: "name",
    message: "Please enter your name."
  },
  {
    id: "email",
    message: "Please enter your email address."
  },
  {
    id: "subject",
    message: "Please enter a subject."
  },
  {
    id: "message",
    message: "Please enter a message."
  }
];

function showFieldError(input, message) {
  let error = document.getElementById(input.id + "-error");

  error.textContent = message;
  error.hidden = message === "";

  if (message === "") {
    input.removeAttribute("aria-invalid");
  } else {
    input.setAttribute("aria-invalid", "true");
  }
}

function validateField(field) {
  let input = document.getElementById(field.id);
  let message = "";

  if (input.value.trim() === "") {
    message = field.message;
  } else if (
    field.id === "email" &&
    input.validity.typeMismatch
  ) {
    message = "Please enter a valid email address.";
  }

  showFieldError(input, message);

  return message === "";
}

async function validateForm(event) {
  event.preventDefault();

  if (submitButton.disabled) {
    return;
  }

  let firstInvalidField = null;

  for (let i = 0; i < fields.length; i++) {
    if (!validateField(fields[i]) && firstInvalidField === null) {
      firstInvalidField = document.getElementById(fields[i].id);
    }
  }

  feedback.hidden = false;

  if (firstInvalidField !== null) {
    feedback.className = "form-error";
    feedback.textContent = "Please correct the highlighted fields.";
    firstInvalidField.focus();
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  feedback.hidden = true;

  try {
    const formData = new FormData(form);

    const response = await fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams(formData).toString()
    });

    if (!response.ok) {
      throw new Error("Submission failed.");
    }

    feedback.className = "form-success";
    feedback.textContent =
      "Thank you! Your message has been submitted successfully.";

    feedback.hidden = false;

    form.reset();

  } catch (error) {

    feedback.className = "form-error";
    feedback.textContent =
      "Unable to send your message. Please try again.";

    feedback.hidden = false;

  } finally {

    submitButton.disabled = false;
    submitButton.textContent = "Submit";

  }
}

form.addEventListener("submit", validateForm);

for (let i = 0; i < fields.length; i++) {
  let field = fields[i];
  let input = document.getElementById(field.id);

  input.addEventListener("input", function () {
    if (input.getAttribute("aria-invalid") === "true") {
      validateField(field);
    }

    feedback.hidden = true;
  });
}

form.noValidate = true;
submitButton.type = "submit";
submitButton.disabled = false;
const sections = document.getElementsByTagName("section");
const backToTop = document.getElementById("back-to-top");

function updateActiveNavigation() {

  let currentSection = sections[0].id;
  let position = header.offsetHeight + 160;

  for (let i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top <= position) {
      currentSection = sections[i].id;
    }
  }

  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 5
  ) {
    currentSection = sections[sections.length - 1].id;
  }

  for (let i = 0; i < navLinks.length; i++) {

    if (navLinks[i].getAttribute("href") === "#" + currentSection) {

      navLinks[i].classList.add("active-link");
      navLinks[i].setAttribute("aria-current", "location");

    } else {

      navLinks[i].classList.remove("active-link");
      navLinks[i].removeAttribute("aria-current");

    }
  }

  backToTop.hidden = window.scrollY < 400;
}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();