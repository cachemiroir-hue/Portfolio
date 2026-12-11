document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu mobile
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // 2. Filtrage des projets
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const categories = card.dataset.category.split(" ");
        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 3. Détails des projets (Modal)
  const projectDetails = {
    hibou: {
      tag: "Créateur • UI/UX • Full-Stack Web",
      title: "Écosystème Hibou-tech — HIBOU-STORE & Hiboulotto",
      desc: "Conception complète de l'identité visuelle, des interfaces utilisateurs et de l'architecture web en ligne.",
      bullets: [
        "Création du logo, des thèmes visuels et des écrans d'accueil personnalisés.",
        "Maquettage UI/UX épuré, sans surcharge visuelle, optimisé pour mobile et ordinateur.",
        "Développement PHP & MariaDB avec fonctionnalités Progressive Web App (PWA) et interfaces d'administration."
      ],
      url: "https://hibou-tech.alwaysdata.net"
    },
    gpcloto: {
      tag: "Collaborateur • UI/UX & Système Web",
      title: "GPC Loto & Système Loto",
      desc: "Collaboration technique et ergonomique sur des plateformes de gestion de loterie et interfaces opérateurs.",
      bullets: [
        "Amélioration de la lisibilité des écrans de saisie et des tableaux de bord opérationnels.",
        "Contribution à l'intégration front-end (HTML5, CSS3, JavaScript) et back-end (PHP, MySQL).",
        "Adaptation responsive et coordination technique en équipe."
      ]
    },
    fmsysteme: {
      tag: "Collaborateur • Conception & Développement",
      title: "FM Système",
      desc: "Participation collaborative au développement d'un système d'information et de gestion applicative.",
      bullets: [
        "Structuration d'interfaces claires facilitant la navigation et le traitement des données.",
        "Tests fonctionnels, optimisation de l'expérience utilisateur et travail d'équipe."
      ]
    },
    maranatha: {
      tag: "En cours • Graphic Design & Support IT",
      title: "Église Maranatha par la Foi & École Communautaire de Meyotte",
      desc: "Gestion de la communication visuelle, des présentations multimédias et du parc informatique.",
      bullets: [
        "Conception d'affiches, visuels d'événements et supports projetés en direct.",
        "Maintenance informatique, gestion bureautique et accompagnement numérique des équipes."
      ]
    },
    branding: {
      tag: "Freelance • Graphic Design",
      title: "Création de Logos & Identités Visuelles",
      desc: "Réalisations graphiques sur mesure pour clients, événements et marques.",
      bullets: [
        "Création de logos, chartes graphiques et supports réseaux sociaux sous Canva.",
        "Consultation client, suivi de projet et livraison de supports prêts à diffuser."
      ]
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalBullets = document.getElementById("modalBullets");
  const modalLinkWrap = document.getElementById("modalLinkWrap");

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = projectDetails[btn.dataset.open];
      if (!data) return;

      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join("");
      modalLinkWrap.innerHTML = data.url
        ? `<a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary">Ouvrir le site ↗</a>`
        : "";

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // 4. Formulaire de contact direct via client mail
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    const subject = encodeURIComponent(`Contact Portfolio — ${name}`);
    const body = encodeURIComponent(`Nom : ${name}\nE-mail : ${email}\n\nMessage :\n${message}`);
    window.location.href = `mailto:manelsonfarestil242@gmail.com?subject=${subject}&body=${body}`;
  });
});
