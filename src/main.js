document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function setMobileMenu(isOpen) {
    mobileMenu.classList.toggle("hidden", !isOpen);
    iconOpen.classList.toggle("hidden", isOpen);
    iconClose.classList.toggle("hidden", !isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  }

  mobileMenuBtn?.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");
    setMobileMenu(isHidden);
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  // 2. Portfolio Category Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove("bg-accent", "text-white");
        b.classList.add("bg-bg-card", "text-gray-300", "border", "border-white/10");
      });

      btn.classList.add("bg-accent", "text-white");
      btn.classList.remove("bg-bg-card", "text-gray-300", "border", "border-white/10");

      portfolioCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // 3. Project Detail Modal
  const projectsData = {
    mirevelle: {
      category: "Company Profile & Landing Page",
      title: "Mirévelle Derma Clinic Web",
      description:
        "Modern frontend architecture for an aesthetic clinic profile featuring responsive design and an intuitive appointment booking flow.",
      highlights: [
        "Tech Stack: Next.js, React, Modern CSS",
        "Key Features: Service catalog & appointment booking flow",
        "Deployment: Continuous delivery via Netlify",
      ],
      links: [
        { label: "Live Demo", url: "https://mirevelle-derma.netlify.app", primary: true },
        { label: "GitHub Repo", url: "https://github.com/veydayen07/Clinic-Profile", primary: false },
      ],
    },
    wirawarga: {
      category: "MSME E-Commerce Platform",
      title: "WiraWarga — MSME E-Commerce",
      description:
        "An e-commerce web application designed for local MSMEs (UMKM), enabling small businesses to showcase products, manage orders, and connect directly with customers.",
      highlights: [
        "Frontend: Built with Vue.js for a fast, reactive shopping experience",
        "Backend & Database: Powered by Supabase (Auth, PostgreSQL, Storage)",
        "Key Features: Product catalog, cart flow, and merchant order management",
      ],
      links: [
        { label: "Live Demo", url: "https://wirawarga.netlify.app/", primary: true },
        { label: "Admin Login", url: "https://wirawarga.netlify.app/admin/login", primary: false },
      ],
    },
    humify: {
      category: "Enterprise System (Web & Mobile Demo)",
      title: "Humify — Attendance & HRIS Management Platform",
      description:
        "Integrated Laravel HRIS ecosystem for workforce administration, leave workflows, and mobile self-service check-ins.",
      highlights: [
        "Admin Portal: Real-time attendance tracking & review queue",
        "Mobile App: Self-service check-in & leave management",
        "Backend: Laravel REST API deployed on Railway",
      ],
      links: [
        { label: "Live Demo", url: "https://hris-humify-webapp-production.up.railway.app", primary: true },
        { label: "GitHub Repo", url: "https://github.com/veydayen07/Hris-Humify", primary: false },
      ],
    },
    humifymobile: {
      category: "Mobile Application (Humify Companion)",
      title: "Humify Mobile — Attendance & HRIS App",
      description:
        "Mobile companion application for the Humify HRIS ecosystem, enabling employees to perform face-verified and geolocation-bounded attendance check-ins and manage leave requests.",
      highlights: [
        "Face Reference & Camera Check-in: Biometric face registration and selfie attendance",
        "Geolocation Validation: Office radius verification (100m boundary check)",
        "Self-Service HRIS: Attendance history, leave/permission submission, and office location view",
      ],
      links: [
        { label: "GitHub Repo", url: "https://github.com/veydayen07/humify-mobile", primary: true },
      ],
    },
    network: {
      category: "Network & Fiber Optic Infrastructure",
      title: "Wi-Fi Router Deployment & Optical ONU Maintenance",
      description:
        "Field operations covering wireless access point deployment, IP allocation, and fiber optic rack maintenance.",
      highlights: [
        "TP-Link Router Setup & Configuration for seamless coverage",
        "Fiber optic patch cord inspection & switch port diagnostics",
        "Uplink stability verification & ISP WAN device maintenance",
      ],
      links: [],
    },
    controlroom: {
      category: "Building Automation & Physical Security",
      title: "Control Room Operations & Field CCTV Installation",
      description:
        "24/7 centralized building monitoring and on-site surveillance hardware deployment at The Pakubuwono Spring.",
      highlights: [
        "Centralized monitoring of CCTV, BAS, MCFA fire alarms, and door access",
        "On-site CCTV camera mounting and conduit cabling",
        "Field-of-view angle calibration and server diagnostics",
      ],
      links: [],
    },
    pabx: {
      category: "Endpoint Hardware & Enterprise Telephony",
      title: "Workstation Storage Upgrade & IP PABX Provisioning",
      description:
        "End-to-end desktop hardware recovery and enterprise VoIP telephony administration.",
      highlights: [
        "On-site desktop chassis disassembly & component diagnostics",
        "Storage drive replacement, SATA/power cabling & OS restoration",
        "Grandstream UCM6300 IP PABX SIP extension & outbound route setup",
      ],
      links: [],
    },
  };

  const modal = document.getElementById("project-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalLinks = document.getElementById("modal-links");

  function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalHighlights.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalLinks.innerHTML = "";
    project.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.label;
      a.className = link.primary
        ? "px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-semibold transition-all"
        : "px-5 py-2.5 rounded-full border border-white/15 hover:border-accent text-white text-xs font-semibold transition-all";
      modalLinks.appendChild(a);
    });

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeProjectModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
  });

  closeModalBtn?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeProjectModal();
    }
  });

  // 4. Copy Email to Clipboard
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = "veydayen.fatzla18@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Email Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });

  // 5. Scroll Reveal Animation
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 6. Active Navbar Link on Scroll (Scrollspy)
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", isActive);
    });

    mobileNavLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === "#contact") return;
      const isActive = href === `#${sectionId}`;
      link.classList.toggle("text-accent", isActive);
      link.classList.toggle("text-gray-300", !isActive);
    });
  }

  function updateActiveSection() {
    if (!sections.length) return;

    const navbarHeight = navbar ? navbar.offsetHeight : 80;
    const scrollPos = window.scrollY + navbarHeight + 60;
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;

    let currentId = sections[0].id;

    if (atBottom) {
      currentId = sections[sections.length - 1].id;
    } else {
      sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) {
          currentId = section.id;
        }
      });
    }

    setActiveNavLink(currentId);
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.slice(1);
      if (targetId) setActiveNavLink(targetId);
    });
  });

  updateActiveSection();
});
