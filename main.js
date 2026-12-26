const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const portrait = document.querySelector(".portrait-image");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});

portrait?.addEventListener("error", () => portrait.remove());

const updateHomepageNav = () => {
  const aboutSection = document.querySelector("#about");
  const publicationsSection = document.querySelector("#publications");
  if (!aboutSection || !publicationsSection || !navigation) return;

  const activationLine = 140;
  const publicationsTop = publicationsSection.getBoundingClientRect().top;
  const aboutTop = aboutSection.getBoundingClientRect().top;

  let activeHref = "index.html";
  if (publicationsTop <= activationLine) {
    activeHref = "#publications";
  } else if (aboutTop <= activationLine) {
    activeHref = "#about";
  }

  navigation.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.getAttribute("href") === activeHref;
    link.classList.toggle("is-current", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

window.addEventListener("scroll", updateHomepageNav, { passive: true });
window.addEventListener("resize", updateHomepageNav);
updateHomepageNav();

document.querySelector("#year").textContent = new Date().getFullYear();