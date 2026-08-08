(() => {
  const SCRAMBLE_CHARS = '~`!@#$%^&*()_-+=[]{}|?/.,><;:"';

  let typedHome = null;
  let typedWhoami = null;
  let typedCat = null;
  let currentPage = 0;
  let socialsRevealed = false;
  let bioRevealed = false;
  let homeInitialised = false;
  let whoamiInitialised = false;
  let catInitialised = false;

  /* ── Text-scramble effect on "boro" ── */
  function scrambleEffect() {
    const el = document.getElementById("effect");
    if (!el) return;
    let iteration = 0;
    const target = el.dataset.value;
    const interval = setInterval(() => {
      el.innerText = el.innerText
        .split("")
        .map((ch, i) =>
          i < iteration
            ? target[i]
            : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        )
        .join("");
      if (iteration >= target.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 75);
  }

  /* ── Typed.js instances ── */
  function initHome() {
    if (homeInitialised) return;
    homeInitialised = true;
    setTimeout(() => {
      if (typedHome) typedHome.destroy();
      typedHome = new Typed("#type", {
        strings: ["DevOps", "Cybersecurity", "Networking", "Programming"],
        typeSpeed: 100,
        loop: true,
        smartBackspace: true,
        backSpeed: 100,
        showCursor: false,
      });
    }, 100);
  }

  function initWhoami() {
    if (whoamiInitialised) return;
    whoamiInitialised = true;
    bioRevealed = false;
    setTimeout(() => {
      if (typedWhoami) typedWhoami.destroy();
      typedWhoami = new Typed("#whoami", {
        strings: ["/usr/bin/whoami"],
        typeSpeed: 70,
        loop: false,
        showCursor: false,
        onComplete: () => {
          bioRevealed = true;
          document.getElementById("bio").classList.add("active");
        },
      });
    }, 100);
  }

  function initSocials() {
    if (catInitialised) return;
    catInitialised = true;
    socialsRevealed = false;
    setTimeout(() => {
      if (typedCat) typedCat.destroy();
      typedCat = new Typed("#cat", {
        strings: ["cat ~/socials.txt"],
        typeSpeed: 55,
        loop: false,
        showCursor: false,
        onComplete: () => {
          socialsRevealed = true;
          document.getElementById("socials-col").classList.add("active");
        },
      });
    }, 100);
  }

  /* ── Navigation ── */
  function navigateTo(page) {
    const target = document.getElementById("page" + page);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    currentPage = page;
    switch (page) {
      case 0: initHome(); break;
      case 1: initWhoami(); break;
      case 2: initSocials(); break;
    }
  }

  /* ── Social link clicks ── */
  function openLink(url) {
    window.open(url, "_blank");
  }

  /* ── DOM ready ── */
  document.addEventListener("DOMContentLoaded", () => {
    homeInitialised = false;
    whoamiInitialised = false;
    catInitialised = false;

    scrambleEffect();
    initHome();

    // IntersectionObserver to trigger animations on scroll
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          switch (entry.target.id) {
            case "page0": currentPage = 0; initHome(); break;
            case "page1": currentPage = 1; initWhoami(); break;
            case "page2": currentPage = 2; initSocials(); break;
          }
        }
      },
      { root: null, threshold: 0.6 }
    );

    observer.observe(document.getElementById("page0"));
    observer.observe(document.getElementById("page1"));
    observer.observe(document.getElementById("page2"));

    // Nav click handlers
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => {
        navigateTo(parseInt(el.dataset.nav, 10));
      });
    });

    // Social link click handlers
    document.querySelectorAll("[data-url]").forEach((el) => {
      el.addEventListener("click", () => {
        openLink(el.dataset.url);
      });
    });
  });

  // Repeat scramble effect more often
  setInterval(scrambleEffect, 1750);
})();
