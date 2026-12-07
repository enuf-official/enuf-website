const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const destinations = Array.from(document.querySelectorAll('nav a[href^="#"]'), (link) => ({
  link,
  section: document.getElementById(link.hash.slice(1))
})).filter(({ section }) => section);

let currentLink;

function updateNavigation() {
  const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  // The last section can be shorter than the viewport and never reach the top.
  const destination = atBottom
    ? destinations.find(({ link, section }) => link.hash === window.location.hash && section.getBoundingClientRect().bottom > 0) ?? destinations.at(-1)
    : destinations.findLast(({ section }) => section.getBoundingClientRect().top <= 32) ?? destinations[0];
  if (destination?.link === currentLink) return;

  currentLink?.removeAttribute("aria-current");
  currentLink = destination?.link;
  currentLink?.setAttribute("aria-current", "location");
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
updateNavigation();
