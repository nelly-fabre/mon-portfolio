// ── Burger menu ──────────────────────────────────────────
const burger = document.getElementById("navBurger");
const navMenu = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  burger.setAttribute("aria-expanded", isOpen);
});

// Ferme le menu quand on clique sur un lien (mobile)
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// ── Tabs Value (Je propose / Je recherche) ────────────────
const valueContent = {
  propose: {
    text: "Un projet à développer ou une mission freelance ? Discutons de vos besoins.",
    title: "Créons ensemble",
    btn: "Prendre contact",
    href: "#contact",
  },
  recherche: {
    text: "Je suis à la recherche d'un stage en developpement web pour appliquer mes connaissances en frontend et backend dans un environnement professionnel du 21/09 au 27/11.",
    title: "Travaillons ensemble",
    btn: "Me contacter",
    href: "#contact",
  },
};

const valueText = document.getElementById("value-text");
const valueTitle = document.getElementById("value-title");
const valueBtn = document.getElementById("value-btn");

document.querySelectorAll(".tabs-band .tab-band-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Bouton actif
    document
      .querySelectorAll(".tabs-band .tab-band-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Récupère le contenu correspondant
    const content = valueContent[btn.dataset.value];

    // Transition douce : fondu sortant
    valueText.style.opacity = "0";
    valueTitle.style.opacity = "0";
    valueBtn.style.opacity = "0";

    setTimeout(() => {
      // Mise à jour du texte
      valueText.textContent = content.text;
      valueTitle.textContent = content.title;
      valueBtn.innerHTML = `${content.btn} <i class="bi bi-arrow-right" aria-hidden="true"></i>`;
      valueBtn.href = content.href;

      // Fondu entrant
      valueText.style.opacity = "1";
      valueTitle.style.opacity = "1";
      valueBtn.style.opacity = "1";
    }, 250);
  });
});

// ── Scroll animations (fade-up + timeline) ───────────────
const animatedEls = document.querySelectorAll(".fade-up, .tl-item");

const scrollObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Délai échelonné par rapport aux frères
        const siblings = [
          ...entry.target.parentElement.querySelectorAll(".fade-up, .tl-item"),
        ];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add("visible"), idx * 110);
      } else {
        // Retire la classe → rejoue à chaque passage
        entry.target.classList.remove("visible");
      }
    });
  },
  { threshold: 0.15 },
);

animatedEls.forEach((el) => scrollObs.observe(el));

// ── Tabs Compétences — switch stacks / soft skills ────────
const tabBtns = document.querySelectorAll(".tabs-row-light .tab-light-btn");
const panels = {
  stacks: document.getElementById("panel-stacks"),
  softskills: document.getElementById("panel-softskills"),
};

function showPanel(targetKey) {
  // Cache tous les panneaux
  Object.values(panels).forEach((p) => p.setAttribute("hidden", ""));

  // Affiche le bon
  panels[targetKey].removeAttribute("hidden");

  // Relance les animations
  const items = panels[targetKey].querySelectorAll(".skill-item");
  items.forEach((el) => el.classList.remove("visible"));
  setTimeout(() => {
    items.forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 100);
    });
  }, 20);
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    showPanel(btn.dataset.tab);
  });
});

// Animation initiale au chargement
setTimeout(() => {
  document.querySelectorAll("#panel-stacks .skill-item").forEach((el, i) => {
    setTimeout(() => el.classList.add("visible"), i * 100);
  });
}, 300);

// ── Navbar : fond opaque après 60px de scroll ─────────────
const nav = document.getElementById("mainNav");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  },
  { passive: true },
);
