/* Theme: the stored choice wins, otherwise follow the OS preference */

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

const setTheme = (dark) => {
  if (dark) {
    document.documentElement.dataset.theme = "dark";
  } else {
    delete document.documentElement.dataset.theme;
  }
};

const storedTheme = localStorage.getItem("theme");
setTheme(storedTheme ? storedTheme === "dark" : prefersDark.matches);

prefersDark.addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) setTheme(e.matches);
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  localStorage.setItem("theme", dark ? "dark" : "light");
  // cross-fades from one theme to the other where the browser supports it
  if (document.startViewTransition) {
    document.startViewTransition(() => setTheme(dark));
  } else {
    setTheme(dark);
  }
});

/* Masthead: a hairline once the page has scrolled beneath it */

const masthead = document.querySelector(".masthead");
const markStuck = () => masthead.classList.toggle("is-stuck", window.scrollY > 0);

markStuck();
window.addEventListener("scroll", markStuck, { passive: true });

/* BibTeX: toggle the citation block and copy it to the clipboard */

document.addEventListener("click", async (e) => {
  const toggle = e.target.closest("[data-bibtex-toggle]");
  if (toggle) {
    const block = document.getElementById(toggle.dataset.bibtexToggle);
    toggle.setAttribute("aria-expanded", block.classList.toggle("is-open"));
    return;
  }

  const copy = e.target.closest("[data-bibtex-copy]");
  if (copy) {
    const block = document.getElementById(copy.dataset.bibtexCopy);
    await navigator.clipboard.writeText(block.querySelector(".bibtex__text").textContent);
    copy.textContent = "Copied";
    setTimeout(() => { copy.textContent = "Copy"; }, 2000);
  }
});
