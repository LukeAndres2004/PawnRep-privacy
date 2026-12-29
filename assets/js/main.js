/* ==========================================================================
   Pawn Rep — legal site
   Progressive enhancement only:
     • highlight the current section in the table of contents
     • show the "back to top" button after scrolling
     • collapse the mobile table of contents after a link is chosen
   ========================================================================== */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var main = document.getElementById("main");
  var backToTop = document.querySelector("[data-back-to-top]");
  var mobileToc = document.querySelector("[data-toc-mobile]");
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll("[data-toc-link]")
  );

  var prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  /* ---------------------------------------------------------------- header */

  function headerOffset() {
    var height = header ? header.getBoundingClientRect().height : 64;
    return height + 24;
  }

  /* ------------------------------------------------- table of contents */

  var sections = [];
  tocLinks.forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (href.charAt(0) !== "#") {
      return;
    }
    var section = document.getElementById(href.slice(1));
    if (section && sections.indexOf(section) === -1) {
      sections.push(section);
    }
  });

  sections.sort(function (a, b) {
    return a.offsetTop - b.offsetTop;
  });

  var activeId = null;

  function setActive(id) {
    if (id === activeId) {
      return;
    }
    activeId = id;
    tocLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSection() {
    if (!sections.length) {
      return;
    }
    var offset = headerOffset();
    var current = sections[0].id;
    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top - offset <= 1) {
        current = sections[i].id;
      } else {
        break;
      }
    }
    setActive(current);
  }

  /* ------------------------------------------------------- back to top */

  function updateBackToTop() {
    if (!backToTop) {
      return;
    }
    backToTop.classList.toggle("is-visible", window.scrollY > 640);
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth"
    });
    if (main) {
      // Keep keyboard focus in a sensible place once the button fades out.
      main.focus({ preventScroll: true });
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", scrollToTop);
  }

  /* -------------------------------------------- mobile contents panel */

  if (mobileToc) {
    mobileToc.addEventListener("click", function (event) {
      var target = event.target;
      var link = target && target.closest ? target.closest("a") : null;
      if (link && (link.getAttribute("href") || "").charAt(0) === "#") {
        mobileToc.open = false;
      }
    });
  }

  /* ----------------------------------------------------------- scroll */

  var ticking = false;

  function onScroll() {
    if (ticking) {
      return;
    }
    ticking = true;
    window.requestAnimationFrame(function () {
      updateActiveSection();
      updateBackToTop();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("hashchange", onScroll);

  updateActiveSection();
  updateBackToTop();
})();
