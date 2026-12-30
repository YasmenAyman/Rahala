document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  const sections = document.querySelectorAll("section[id]");
  const collapseEl = document.getElementById("mainNav");

  // Close mobile nav after clicking a link
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (collapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl);
        bsCollapse.hide();
      }
    });
  });

  // Highlight active nav link on scroll
  function setActiveLink() {
    let currentId = sections[0] ? sections[0].id : "";
    sections.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      const href = link.getAttribute("href").replace("#", "");
      if (href === currentId) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActiveLink);
  setActiveLink();
});

/* ===================== MARQUEE DRAG TO SCROLL ===================== */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".marquee-track").forEach(function (track) {
    let isDown = false;
    let startX = 0;
    let translateX = 0;
    let currentX = 0;
    let animationOffset = 0;

    function getComputedTranslateX(el) {
      const style = window.getComputedStyle(el);
      const matrix = new DOMMatrixReadOnly(style.transform);
      return matrix.m41;
    }

    track.addEventListener("mousedown", function (e) {
      isDown = true;
      track.classList.add("is-dragging");
      animationOffset = getComputedTranslateX(track);
      track.style.transform = "translateX(" + animationOffset + "px)";
      startX = e.clientX - animationOffset;
    });

    track.addEventListener("touchstart", function (e) {
      isDown = true;
      track.classList.add("is-dragging");
      animationOffset = getComputedTranslateX(track);
      track.style.transform = "translateX(" + animationOffset + "px)";
      startX = e.touches[0].clientX - animationOffset;
    }, { passive: true });

    document.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      currentX = e.clientX - startX;
      track.style.transform = "translateX(" + currentX + "px)";
    });

    document.addEventListener("touchmove", function (e) {
      if (!isDown) return;
      currentX = e.touches[0].clientX - startX;
      track.style.transform = "translateX(" + currentX + "px)";
    }, { passive: true });

    document.addEventListener("mouseup", function () {
      if (!isDown) return;
      isDown = false;
      track.classList.remove("is-dragging");
    });

    document.addEventListener("touchend", function () {
      if (!isDown) return;
      isDown = false;
      track.classList.remove("is-dragging");
    });
  });
});

/* ===================== SCROLL REVEAL ===================== */
document.addEventListener("DOMContentLoaded", function () {
  var revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  if (!revealEls.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
});

/* ===================== NAVBAR SCROLL SHADOW ===================== */
document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  if (!header) return;
  window.addEventListener(
    "scroll",
    function () {
      header.classList.toggle("scrolled", window.scrollY > 30);
    },
    { passive: true }
  );
});