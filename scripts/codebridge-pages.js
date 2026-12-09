const menuButton = document.querySelector(".cb-menu-toggle");
const navigation = document.querySelector("#site-nav");
const desktopLayout = window.matchMedia("(min-width: 48rem)");

if (menuButton && navigation) {
  function setMobileMenu(isOpen) {
    navigation.hidden = !isOpen;
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
  }

  function updateNavigation() {
    menuButton.hidden = desktopLayout.matches;
    setMobileMenu(false);

    if (desktopLayout.matches) {
      navigation.hidden = false;
    }
  }

  menuButton.addEventListener("click", function () {
    setMobileMenu(navigation.hidden);
  });

  document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMobileMenu(false);
      menuButton.focus();
    }
  });

  desktopLayout.addEventListener("change", updateNavigation);
  updateNavigation();
}

const comparisonButton = document.querySelector("#comparison-button");
const comparison = document.querySelector("#program-comparison");

if (comparisonButton && comparison) {
  comparisonButton.hidden = false;
  comparisonButton.setAttribute("aria-expanded", String(!comparison.hidden));

  comparisonButton.addEventListener("click", function () {
    comparison.hidden = !comparison.hidden;
    comparisonButton.setAttribute("aria-expanded", String(!comparison.hidden));
    comparisonButton.textContent = comparison.hidden
        ? "Show comparison"
        : "Hide comparison";
  });
}

const footerSitemap = document.querySelector(".cb-footer-sitemap");
const footerSitemapSummary = footerSitemap
    ? footerSitemap.querySelector("summary")
    : null;

function syncFooterSitemap() {
  if (!footerSitemap) {
    return;
  }

  const isDesktop = desktopLayout.matches;
  footerSitemap.open = isDesktop;

  if (footerSitemapSummary) {
    footerSitemapSummary.setAttribute("aria-disabled", String(isDesktop));
    footerSitemapSummary.tabIndex = isDesktop ? -1 : 0;
  }
}

desktopLayout.addEventListener("change", syncFooterSitemap);
syncFooterSitemap();