const htmlEl = document.documentElement;
// theme change code
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");
const applyTheme = theme => {
  if (theme === "light") {
    htmlEl.classList.add("light-theme");
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    htmlEl.classList.remove("light-theme");
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
};
const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.classList.contains("light-theme") ? "light" : "dark";
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  });
}
// nav-bar active class add
//  scroll krte krte header pr active class add krni hai
const nav = document.querySelector("#navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const navToggle = document.querySelector("#navToggle");
const scrollToSection = targetId => {
  const target = document.querySelector(targetId);
  if (!target) return;
  const header = document.querySelector(".header");
  const headerHeight = header ? header.offsetHeight : 0;
  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const offset = targetTop - headerHeight + 4;
  window.scrollTo({
    top: offset,
    behavior: "smooth"
  });
};
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const href = link.getAttribute("href");
    if (href) {
      scrollToSection(href);
    }
  });
});
const handleActiveLink = () => {
  const scrollY = window.scrollY;
  const header = document.querySelector(".header");
  const headerHeight = header ? header.offsetHeight : 0;
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute("href"));
    if (!section) return;
    const sectionTop = section.offsetTop - headerHeight - 40;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
};
window.addEventListener("scroll", () => {
  handleActiveLink();
  animateSkillBarsOnScroll();
});
// LINK TOGGLE
const profileMenu = document.querySelector(".profile-menu");
const profileToggle = document.querySelector(".profile-toggle");
if (profileMenu && profileToggle) {
  profileToggle.addEventListener("click", () => {
    profileMenu.classList.toggle("open");
  });
  document.addEventListener("click", e => {
    if (!profileMenu.contains(e.target) && e.target !== profileToggle) {
      profileMenu.classList.remove("open");
    }
  });
}
// life motive model add
const logo = document.querySelector(".logo");
const logoModal = document.getElementById("logoModal");
const logoModalClose = document.querySelector(".logo-modal-close");
let logoModalTimer = null;
const openLogoModal = () => {
  if (!logoModal) return;
  logoModal.classList.add("is-open");
  if (logoModalTimer) clearTimeout(logoModalTimer);
  logoModalTimer = setTimeout(() => {
    closeLogoModal();
  }, 10000);
};
const closeLogoModal = () => {
  if (!logoModal) return;
  logoModal.classList.remove("is-open");
};
if (logo) {
  logo.addEventListener("click", e => {
    e.preventDefault();
    openLogoModal();
  });
}
if (logoModalClose) {
  logoModalClose.addEventListener("click", closeLogoModal);
}
if (logoModal) {
  logoModal.addEventListener("click", e => {
    if (e.target === logoModal) closeLogoModal();
  });
}
// reviwes Object bnake usko inner html me dikhana hai 
const reviewsTrack = document.querySelector("#reviewsTrack");
const reviewsPrev = document.querySelector("#reviewsPrev");
const reviewsNext = document.querySelector("#reviewsNext");
const reviewDotsWrap = document.querySelector("#reviewDots");
const reviews = [
  {
    name: "Priyanshu",
    initials: "PS",
    text:
      "Clean UI and fast delivery. Really liked the way he handled feedback.",
    stars: 5
  },
  {
    name: "Lokendra",
    initials: "LS",
    text:
      "Helped me turn a rough idea into a proper responsive website.",
    stars: 5
  },
  {
    name: "Ankit",
    initials: "AS",
    text:
      "Good communication and solid JavaScript skills for front‑end tasks.",
    stars: 5
  }
];
let currentReview = 0;
const updateReviewSlider = () => {
  const cards = reviewsTrack
    ? reviewsTrack.querySelectorAll(".review-card")
    : [];
  const dots = reviewDotsWrap
    ? reviewDotsWrap.querySelectorAll(".dot")
    : [];

  cards.forEach((card, index) => {
    card.style.display = index === currentReview ? "flex" : "none";
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentReview);
  });
};
const renderReviews = () => {
  if (!reviewsTrack || !reviewDotsWrap) return;
  reviewsTrack.innerHTML = "";
  reviewDotsWrap.innerHTML = "";
  reviews.forEach((review, index) => {
    const card = document.createElement("article");
    card.className = "review-card";
    card.dataset.index = index;
    card.innerHTML = `
      <div>
        <div class="review-header">
          <div class="review-avatar">${review.initials}</div>
          <div>
            <div class="review-name">${review.name}</div>
          </div>
        </div>
        <p class="review-text">${review.text}</p>
      </div>
    `;
    reviewsTrack.appendChild(card);
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.dataset.index = index;
    reviewDotsWrap.appendChild(dot);
  });
  updateReviewSlider();
};
const goToReview = direction => {
  if (direction === "next") {
    currentReview = (currentReview + 1) % reviews.length;
  } else {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
  }
  updateReviewSlider();
};
if (reviewsNext && reviewsPrev) {
  reviewsNext.addEventListener("click", () => goToReview("next"));
  reviewsPrev.addEventListener("click", () => goToReview("prev"));
}
if (reviewDotsWrap) {
  reviewDotsWrap.addEventListener("click", e => {
    const dot = e.target.closest(".dot");
    if (!dot) return;
    const index = Number(dot.dataset.index);
    if (!Number.isNaN(index)) {
      currentReview = index;
      updateReviewSlider();
    }
  });
}


let reviewTimer = null;
const startReviewAutoPlay = () => {
  if (reviewTimer) clearInterval(reviewTimer);
  reviewTimer = setInterval(() => goToReview("next"), 8000);
};
renderReviews();
startReviewAutoPlay();
// FAQ TOGGLE KE SATH
const faqList = document.querySelector("#faqList");
const faqs = [
  {
    question: "Which technologies do you use the most?",
    answer:
      "I work mainly with HTML5, modern CSS (Flexbox, Grid) and JavaScript (ES6+). I’m also learning React."
  },
  {
    question: "Can you build projects from a design or idea?",
    answer:
      "Yes. I can take a simple idea or Figma‑style layout and turn it into a responsive, working website."
  },
  {
    question: "Do you focus on performance and responsiveness?",
    answer:
      "I build mobile‑first layouts, avoid unnecessary heavy code and test on different screen sizes."
  },
  {
    question: "Are you comfortable with APIs and JavaScript logic?",
    answer:
      "Yes. I’ve built apps with movie, weather and translation APIs, handling loading states and errors."
  }
];
const renderFaqs = () => {
  if (!faqList) return;
  faqList.innerHTML = "";
  faqs.forEach(item => {
    const faq = document.createElement("article");
    faq.className = "faq-item";
    faq.innerHTML = `
      <button class="faq-question" type="button" aria-expanded="false">
        <span>${item.question}</span>
        <span class="faq-icon"><i class="fa-solid fa-chevron-down"></i></span>
      </button>
      <div class="faq-answer">
        <p>${item.answer}</p>
      </div>
    `;
    faqList.appendChild(faq);
  });
  const questions = faqList.querySelectorAll(".faq-question");
  questions.forEach(btn => {
    btn.addEventListener("click", () => {
      const faqItem = btn.closest(".faq-item");
      const isOpen = faqItem.classList.contains("open");
      faqList.querySelectorAll(".faq-item").forEach(item => {
        item.classList.remove("open");
        const q = item.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        faqItem.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
};
renderFaqs();
// SKILLS BAR PERCENTAGE SHOW
const skillBars = document.querySelectorAll(".bar-fill");
let skillsAnimated = false;
const animateSkillBarsOnScroll = () => {
  if (skillsAnimated) return;
  const skillsSection = document.querySelector("#education");
  if (!skillsSection) return;
  const rect = skillsSection.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  if (rect.top < windowHeight - 120) {
    skillsAnimated = true;
    skillBars.forEach(bar => {
      const percent = Number(bar.dataset.percent) || 0;
      setTimeout(() => {
        bar.style.width = percent + "%";
      }, 120);
    });
  }
};
animateSkillBarsOnScroll();
// FORM SECTION OF CONTACT
const form = document.querySelector("#contactForm");
const showError = (fieldName, message) => {
  const errorEl = document.querySelector(
    `.field-error[data-error-for="${fieldName}"]`
  );
  if (errorEl) errorEl.textContent = message;
};
const clearErrors = () => {
  document.querySelectorAll(".field-error").forEach(el => (el.textContent = ""));
};
const validateEmail = email => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
};
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    clearErrors();
    document.querySelector("#formSuccess").textContent = "";
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();
    let isValid = true;

    if (!name) {
      showError("name", "Please enter your name.");
      isValid = false;
    }
    if (!email) {
      showError("email", "Please enter your email.");
      isValid = false;
    } else if (!validateEmail(email)) {
      showError("email", "Please enter a valid email address.");
      isValid = false;
    }
    if (!message) {
      showError("message", "Please write a short message.");
      isValid = false;
    }
    if (!isValid) return;
    document.querySelector("#formSuccess").textContent =
      "Thanks! Your message has been sent.";
    form.reset();
    setTimeout(() => {
      document.querySelector("#formSuccess").textContent = "";
    }, 4000);
  });
}
// DATE AND TIME FUNCTION
const footerYear = document.querySelector("#footerYear");
const footerDate = document.querySelector("#footerDate");
const footerTime = document.querySelector("#footerTime");
const updateDateTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const date = now.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  const time = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  if (footerYear) footerYear.textContent = year;
  if (footerDate) footerDate.textContent = date;
  if (footerTime) footerTime.textContent = time;
};
updateDateTime();
setInterval(updateDateTime, 1000);
// CERTIFICATE SLIDE
const certTrack = document.querySelector("#certTrack");
const certPrev = document.querySelector(".cert-arrow-left");
const certNext = document.querySelector(".cert-arrow-right");
const certCards = certTrack ? certTrack.querySelectorAll(".cert-card") : [];
let currentCert = 0;
const updateCertSlider = () => {
  if (!certCards.length) return;
  certCards.forEach((card, index) => {
    card.style.display = index === currentCert ? "block" : "none";
  });
};
if (certCards.length > 0) {
  updateCertSlider();
  if (certNext) {
    certNext.addEventListener("click", () => {
      currentCert = (currentCert + 1) % certCards.length;
      updateCertSlider();
    });
  }
  if (certPrev) {
    certPrev.addEventListener("click", () => {
      currentCert = (currentCert - 1 + certCards.length) % certCards.length;
      updateCertSlider();
    });
  }
}
// CERTIFICATE MODAL
const certLightbox = document.getElementById("certLightbox");
const certLightboxImg = document.getElementById("certLightboxImg");
const certLightboxClose = document.querySelector(".cert-lightbox-close");
const openCertLightbox = src => {
  if (!certLightbox || !certLightboxImg) return;
  certLightboxImg.src = src;
  certLightbox.classList.add("is-open");
};
const closeCertLightbox = () => {
  if (!certLightbox) return;
  certLightbox.classList.remove("is-open");
  if (certLightboxImg) certLightboxImg.src = "";
};
if (certTrack) {
  certTrack.addEventListener("click", e => {
    const clickedImg = e.target.closest(".cert-card img");
    if (!clickedImg) return;
    openCertLightbox(clickedImg.src);
  });
}
if (certLightboxClose) {
  certLightboxClose.addEventListener("click", closeCertLightbox);
}
if (certLightbox) {
  certLightbox.addEventListener("click", e => {
    if (e.target === certLightbox) {
      closeCertLightbox();
    }
  });
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeCertLightbox();
  }
});
//  PROJECT SHOW KRNA 3-3 KE CARD ME 
const projectsTrack = document.getElementById("projectsTrack");
const projectPrev = document.querySelector(".project-arrow-left");
const projectNext = document.querySelector(".project-arrow-right");
const projects = [
  {
    title: "Movie Search App",
    img: "img/movie.png",
    tech: "HTML · CSS · JavaScript · TMDB API",
    desc: "Search movies, view posters and details using data from a public movie API.",
    link: "https://apifetch2movie.netlify.app/movie"
  },
  {
    title: "Myntra Clone",
    img: "img/myntra.png",
    tech: "HTML · CSS · JavaScript",
    desc: "Product grid, filters and basic cart‑like UI inspired by Myntra.",
    link: "https://dishant-ecommerce.netlify.app/"
  },
  {
    title: "FAQ Portfolio Section",
    img: "img/tab.png",
    tech: "HTML · CSS · JavaScript",
    desc: "Interactive FAQ accordion with smooth toggle animations.",
    link: "https://tabsection.netlify.app/"
  },
  {
    title: "Hackathon Portfolio",
    img: "img/beauty.png",
    tech: "HTML · CSS",
    desc: "Beauty and Salon .",
    link: "https://hackathon-prt.netlify.app/"
  },
  {
    title: "Figma to Bootstrap",
    img: "img/figma.png",
    tech: "HTML · CSS · Bootstrap",
    desc: "Converted a Figma landing page into a responsive Bootstrap site.",
    link: "https://figma-boot-strap.netlify.app/"
  },
  {
    title: "Weather & Translation Tools",
    img: "img/weather.png",
    tech: "HTML · CSS · JavaScript · APIs",
    desc: "Weather app + translation app using public REST APIs.",
    link: "https://apifetch2movie.netlify.app/"
  },
  {
    title: "E-Commerce",
    img: "img/product.png",
    tech: "HTML · CSS · JavaScript · APIs",
    desc: "E-Commerce WebPage using public REST APIs.",
    link: "https://pro-duct-api.netlify.app/"
  },
  {
    title: "Recipie-Store",
    img: "img/recipie.png",
    tech: "HTML · CSS · JavaScript · APIs",
    desc: "Recipie-Hub WebPage using public REST APIs.",
    link: "https://recipie-api.netlify.app/"
  },
  {
    title: "To-Do-App",
    img: "img/to-do.png",
    tech: "HTML · CSS · JavaScript",
    desc: "To-do-App with Local storage.",
    link: "https://notes2to-do.netlify.app/"
  },
  {
    title: "Age & Time Dashboard",
    img: "img/age.png",
    tech: "HTML · CSS · JavaScript",
    desc: "Calculate your exact age and see the live digital clock with highlighted weekday.",
    link: "https://age-calc-timer.netlify.app/"
  }
];
let projectIndex = 0;
const PROJECTS_PER_VIEW = 3;
const renderProjects = () => {
  if (!projectsTrack) return;
  projectsTrack.innerHTML = "";
  const total = projects.length;
  for (let i = 0; i < PROJECTS_PER_VIEW; i++) {
    const idx = (projectIndex + i) % total;
    const p = projects[idx];
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.index = idx; // important: original array index
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title} screenshot" class="project-img" />
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-tech">${p.tech}</p>
        <p class="project-desc">${p.desc}</p>
        <a href="${p.link}" class="project-btn" target="_blank" rel="noopener noreferrer">
         Live Demo
        </a>
      </div>
    `;
    projectsTrack.appendChild(card);
  }
};
const goToProjectSlide = direction => {
  const total = projects.length;
  if (direction === "next") {
    projectIndex = (projectIndex + PROJECTS_PER_VIEW) % total;
  } else {
    projectIndex = (projectIndex - PROJECTS_PER_VIEW + total) % total;
  }
  renderProjects();
};
if (projectsTrack) {
  renderProjects();
  if (projectNext) {
    projectNext.addEventListener("click", () => goToProjectSlide("next"));
  }
  if (projectPrev) {
    projectPrev.addEventListener("click", () => goToProjectSlide("prev"));
  }
  setInterval(() => goToProjectSlide("next"), 5000);
}
/* PROJECT LIGHTBOX */
const projectLightbox = document.getElementById("projectLightbox");
const projectLightboxImg = document.getElementById("projectLightboxImg");
const projectLightboxTitle = document.getElementById("projectLightboxTitle");
const projectLightboxTech = document.getElementById("projectLightboxTech");
const projectLightboxDesc = document.getElementById("projectLightboxDesc");
const projectLightboxLink = document.getElementById("projectLightboxLink");
const projectLightboxClose = document.querySelector(".project-lightbox-close");
const openProjectLightbox = project => {
  if (!projectLightbox) return;
  if (projectLightboxImg) {
    projectLightboxImg.src = project.img;
    projectLightboxImg.alt = project.title + " screenshot";
  }
  if (projectLightboxTitle) {
    projectLightboxTitle.textContent = project.title;
  }
  if (projectLightboxTech) {
    projectLightboxTech.textContent = project.tech;
  }
  if (projectLightboxDesc) {
    projectLightboxDesc.textContent = project.desc;
  }
  if (projectLightboxLink) {
    projectLightboxLink.href = project.link;
  }
  projectLightbox.classList.add("is-open");
};
const closeProjectLightbox = () => {
  if (!projectLightbox) return;
  projectLightbox.classList.remove("is-open");
  if (projectLightboxImg) {
    projectLightboxImg.src = "";
  }
};
// project pop-up
if (projectsTrack) {
  projectsTrack.addEventListener("click", e => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    const idx = Number(card.dataset.index);
    if (Number.isNaN(idx)) return;
    const project = projects[idx];
    if (!project) return;

    openProjectLightbox(project);
  });
}
// close button
if (projectLightboxClose) {
  projectLightboxClose.addEventListener("click", closeProjectLightbox);
}
// JS BAR 90% LEKE JANA HAI CLICK PR
const jsBar = document.getElementById("jsBar");
const jsPercentLabel = document.getElementById("jsPercentLabel");
const JS_TARGET_PERCENT = 90;
const boostJsSkill = () => {
  if (!jsBar || !jsPercentLabel) return;
  const current = Number(jsBar.dataset.percent) || 0;
  if (current >= JS_TARGET_PERCENT) return; 
  let value = current;
  const step = () => {
    value += 1;
    if (value > JS_TARGET_PERCENT) value = JS_TARGET_PERCENT;
    jsBar.style.width = value + "%";
    jsPercentLabel.textContent = value + "%";
    if (value < JS_TARGET_PERCENT) {
      requestAnimationFrame(step);
    } else {
      jsBar.dataset.percent = String(JS_TARGET_PERCENT);
    }
  };
  requestAnimationFrame(step);
};
if (jsBar && jsPercentLabel) {
  jsBar.parentElement.addEventListener("click", boostJsSkill);
  jsPercentLabel.addEventListener("click", boostJsSkill);
}