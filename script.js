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
document.getElementById("menu-toggle").hidden = true;

loadTheme();