/* =========================================
   MUHAMMAD SYAKIR ADAM
   PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     1. NAVIGATION
  ========================================== */

  const navbar = document.querySelector(".navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navMobile = document.getElementById("nav-mobile");

  const mobileLinks = document.querySelectorAll(".nav-mobile a");
  const navLinks = document.querySelectorAll(".nav-link");

  const sections = document.querySelectorAll("main section[id]");

  function updateNavbar() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
  }

  // Change the icon by class (do NOT replace the element, or the
  // outside-click check below would think the click was outside).
  function setMenuIcon(isOpen) {
    const icon = navToggle ? navToggle.querySelector("i") : null;
    if (icon) icon.className = isOpen ? "bx bx-x" : "bx bx-menu";
  }

  function closeMobileMenu() {
    if (!navMobile || !navToggle) return;

    navMobile.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    setMenuIcon(false);
  }

  if (navToggle && navMobile) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMobile.classList.toggle("open");

      navToggle.setAttribute("aria-expanded", String(isOpen));

      setMenuIcon(isOpen);
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", event => {
    if (
      navMobile &&
      navToggle &&
      !navMobile.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });


  /* Highlight active navigation link */

  function updateActiveNavigation() {
    let currentSection = "home";

    sections.forEach(section => {
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY - 150;

      if (window.scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      const isActive =
        link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);
    });
  }

  window.addEventListener("scroll", updateNavbar);
  window.addEventListener("scroll", updateActiveNavigation);

  updateNavbar();
  updateActiveNavigation();


  /* =========================================
     2. TYPING EFFECT
  ========================================== */

  const typingElement = document.getElementById("typing-text");

  if (typingElement) {
    const roles = [
      "Data Analyst",
      "Data Scientist",
      "Web Developer",
      "Programmer"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        characterIndex++;

        typingElement.textContent =
          currentRole.substring(0, characterIndex);

        if (characterIndex >= currentRole.length) {
          deleting = true;
          setTimeout(typeEffect, 1500);
          return;
        }

      } else {
        characterIndex--;

        typingElement.textContent =
          currentRole.substring(0, characterIndex);

        if (characterIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(typeEffect, deleting ? 45 : 85);
    }

    typeEffect();
  }


  /* =========================================
     3. SCROLL REVEAL ANIMATION
  ========================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

    /* =========================================
     6B. EXPERIENCE DETAILS POPUP MODAL
  ========================================== */

  const experiences = {

    mitsubishi: {
      title: "Data Analyst Intern",
      category: "INTERNSHIP",
      company: "Mitsubishi Motors Malaysia",
      period: "AUG 2024 — JAN 2025",
      type: "Internship",

      intro:
        "Digitalization Department — supporting customer data platform activities, data preparation, SQL queries, Power BI dashboards and business reporting.",

      overview: [
        "During my internship at Mitsubishi Motors Malaysia, I worked in the Digitalization Department as a Data Analyst Intern, supporting customer data and business reporting activities.",

        "My main focus was the Customer Data Platform (CDP), where customer data from different sources was prepared, checked and distributed to support the sales and marketing teams.",

        "I also developed Power BI dashboards and supported process automation, which gave me hands-on experience of how data is used to support real business decisions."
      ],

      responsibilities: [
        "Supported the implementation and day-to-day activities of the Customer Data Platform (CDP).",
        "Extracted, validated and prepared data using SQL queries.",
        "Developed and maintained Power BI dashboards for business reporting.",
        "Monitored data distribution and supported process automation with Power Automate.",
        "Prepared documentation and reporting materials for stakeholders."
      ],

      achievements: [
        "Contributed to the CDP implementation as part of the Digitalization team.",
        "Delivered Power BI dashboards that business users could use to track information and reports.",
        "Helped reduce repetitive manual work through process automation.",
        "Produced clear documentation that supported the team and stakeholders."
      ],

      learned: [
        "Working with real business data and handling it responsibly.",
        "Turning raw data into reports that non-technical users can understand.",
        "Communicating progress and results to stakeholders."
      ],

      tools: [
        "Treasure Data",
        "SQL",
        "Power BI",
        "Power Automate",
        "Microsoft Excel"
      ],

      /* Replace with your real work pictures (blur any sensitive data) */
      images: [
        "image/mitsubishicert.jpeg",
        "image/mitsubishiapp.jpeg",
        "image/project1d.png",
        "image/project2a.png",
        "image/project7c.png"
      ],

      captions: [
        "Completion of Internshi Certification",
        "Internship Appreciation Letter",
        "Customer data workflow",
        "Power BI dashboard",
        "Reporting and documentation"
      ]
    },

    freelance: {
      title: "Freelance IT & Data Services",
      category: "PROFESSIONAL EXPERIENCE",
      company: "Freelance (Self-employed)",
      period: "NOV 2025 — NOW",
      type: "Freelance",

      intro:
        "Providing web development, IT support, data analytics and programming services based on client requirements.",

      overview: [
        "As a freelancer, I provide technical services to clients, including website development, data analytics, programming and basic IT support.",

        "Each job starts from the client's requirements, so I plan, build and deliver solutions that fit what they actually need.",

        "This work lets me use my data and web development skills in practical, real-world situations while managing my own projects and deadlines."
      ],

      responsibilities: [
        "Designed and developed websites and personal portfolios.",
        "Created interactive Power BI dashboards for data visualization and business reporting.",
        "Performed web scraping to collect and organize relevant data.",
        "Reviewed, debugged and checked code to find and fix programming errors.",
        "Provided hardware cleaning, maintenance and basic repair services."
      ],

      achievements: [
        "Delivered websites and portfolios tailored to each client's requirements.",
        "Built dashboards that turned client data into clear, interactive reports.",
        "Resolved code errors so client projects ran correctly.",
        "Managed client work independently from request to delivery."
      ],

      learned: [
        "Understanding client needs and turning them into working solutions.",
        "Planning my own time and delivering on deadlines.",
        "Combining web, data and IT skills in one service."
      ],

      tools: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "SQL",
        "Power BI"
      ],

      images: [
        "image/freelance1.png",
        "image/freelance2.png",
        "image/freelance3.png",
        "image/freelance4.jpeg",
        "image/freelance5.jpeg",
        "image/freelance6.jpeg",
        "image/freelance7.jpeg",
        "image/freelance8.jpeg"
      ],

      captions: [
        "Website Portfolio",
        "Website Portfolio",
        "Website project",
        "Hardware maintenance",
        "Hardware maintenance",
        "Hardware maintenance",
        "Hardware maintenance",
        "Hardware maintenance"
      ]
    }

  };


  const experienceModal =
    document.getElementById("experience-modal");

  const experienceModalClose =
    document.getElementById("experience-modal-close");

  const experienceModalContent = experienceModal
    ? experienceModal.querySelector(".project-modal-content")
    : null;

  const expCategory = document.getElementById("exp-category");
  const expTitle = document.getElementById("exp-title");
  const expIntro = document.getElementById("exp-intro");
  const expCompany = document.getElementById("exp-company");
  const expPeriod = document.getElementById("exp-period");
  const expType = document.getElementById("exp-type");

  const expImage = document.getElementById("exp-image");
  const expImageCaption = document.getElementById("exp-image-caption");
  const expGalleryPrev = document.getElementById("exp-gallery-prev");
  const expGalleryNext = document.getElementById("exp-gallery-next");
  const expGalleryCounter = document.getElementById("exp-gallery-counter");

  const expPage = document.getElementById("exp-page");
  const expPrev = document.getElementById("exp-prev");
  const expNext = document.getElementById("exp-next");
  const expPageNumber = document.getElementById("exp-page-count");

  const expTabs = experienceModal
    ? experienceModal.querySelectorAll(".detail-tab")
    : [];

  const EXP_TOTAL_PAGES = 4;

  let currentExperience = null;
  let expCurrentPage = 0;
  let expCurrentImage = 0;
  let expLastFocused = null;


  /* -----------------------------------------
     CREATE EXPERIENCE PAGE CONTENT
  ------------------------------------------ */

  function getExperiencePageHTML(exp, pageIndex) {

    if (pageIndex === 0) {
      return `
        <h3>Role Overview</h3>

        ${exp.overview.map(paragraph => `
          <p>${paragraph}</p>
        `).join("")}
      `;
    }


    if (pageIndex === 1) {
      return `
        <h3>What I Did</h3>

        <ul>
          ${exp.responsibilities.map(item => `
            <li>${item}</li>
          `).join("")}
        </ul>
      `;
    }


    if (pageIndex === 2) {
      return `
        <h3>Achievements & Impact</h3>

        <ul>
          ${exp.achievements.map(item => `
            <li>${item}</li>
          `).join("")}
        </ul>

        <h3 class="detail-subheading">What I Learned</h3>

        <ul>
          ${exp.learned.map(item => `
            <li>${item}</li>
          `).join("")}
        </ul>
      `;
    }


    if (pageIndex === 3) {
      return `
        <h3>Technologies & Tools</h3>

        <p>
          The following technologies and tools were used in this role.
        </p>

        <div class="project-tool-list">

          ${exp.tools.map(tool => {
            const logo = getToolLogo(tool);

            return `
              <span class="project-tool-chip">
                ${
                  logo
                    ? `<img src="${logo}" alt="" class="tool-logo">`
                    : `<i class="bx bx-check-circle"></i>`
                }
                ${tool}
              </span>
            `;
          }).join("")}

        </div>
      `;
    }

    return "";
  }


  /* -----------------------------------------
     UPDATE EXPERIENCE IMAGE
  ------------------------------------------ */

  function updateExperienceImage() {

    if (!currentExperience || !expImage) return;

    const images = currentExperience.images || [];
    const captions = currentExperience.captions || [];

    if (images.length === 0) {
      expImage.removeAttribute("src");
      expImage.alt = "No work image available";

      if (expGalleryCounter) expGalleryCounter.textContent = "00 / 00";
      if (expImageCaption) expImageCaption.textContent = "No work image available";

      return;
    }

    expCurrentImage = Math.max(
      0,
      Math.min(expCurrentImage, images.length - 1)
    );

    expImage.onerror = () => {
      expImage.onerror = null;
      expImage.alt = "Work image could not be loaded";
      expImage.removeAttribute("src");
    };

    expImage.src = images[expCurrentImage];

    expImage.alt =
      `${currentExperience.title} - ${captions[expCurrentImage] || "Work preview"}`;

    if (expGalleryCounter) {
      expGalleryCounter.textContent =
        `${String(expCurrentImage + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
    }

    if (expImageCaption) {
      expImageCaption.textContent =
        captions[expCurrentImage] || "Work Preview";
    }

    const multipleImages = images.length > 1;

    if (expGalleryPrev) expGalleryPrev.disabled = !multipleImages;
    if (expGalleryNext) expGalleryNext.disabled = !multipleImages;
  }


  /* -----------------------------------------
     UPDATE EXPERIENCE PAGE
  ------------------------------------------ */

  function updateExperiencePage() {

    if (!currentExperience || !expPage) return;

    expCurrentPage = Math.max(
      0,
      Math.min(expCurrentPage, EXP_TOTAL_PAGES - 1)
    );

    expPage.innerHTML =
      getExperiencePageHTML(currentExperience, expCurrentPage);

    // Restart page animation
    expPage.classList.remove("page-refresh");
    void expPage.offsetWidth;
    expPage.classList.add("page-refresh");

    expTabs.forEach(tab => {
      const isActive = Number(tab.dataset.page) === expCurrentPage;

      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (expPageNumber) {
      expPageNumber.textContent =
        `PAGE ${String(expCurrentPage + 1).padStart(2, "0")} / ${String(EXP_TOTAL_PAGES).padStart(2, "0")}`;
    }

    if (expPrev) expPrev.disabled = expCurrentPage === 0;
    if (expNext) expNext.disabled = expCurrentPage === EXP_TOTAL_PAGES - 1;

    updateExperienceImage();
  }


  /* -----------------------------------------
     OPEN / CLOSE EXPERIENCE
  ------------------------------------------ */

  function openExperience(experienceId, triggerButton) {

    const exp = experiences[experienceId];

    if (!exp) {
      console.error("Experience not found:", experienceId);
      return;
    }

    if (!experienceModal) {
      console.error("Experience modal element is missing.");
      return;
    }

    currentExperience = exp;
    expCurrentPage = 0;
    expCurrentImage = 0;
    expLastFocused = triggerButton || null;

    if (expCategory) expCategory.textContent = exp.category;
    if (expTitle) expTitle.textContent = exp.title;
    if (expIntro) expIntro.textContent = exp.intro;
    if (expCompany) expCompany.textContent = exp.company;
    if (expPeriod) expPeriod.textContent = exp.period;
    if (expType) expType.textContent = exp.type;

    updateExperiencePage();

    closeMobileMenu();

    experienceModal.classList.add("is-open");
    experienceModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (experienceModalContent) experienceModalContent.scrollTop = 0;
    if (experienceModalClose) experienceModalClose.focus();
  }


  function closeExperience() {

    if (!experienceModal) return;

    experienceModal.classList.remove("is-open");
    experienceModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    currentExperience = null;
    expCurrentPage = 0;
    expCurrentImage = 0;

    if (expLastFocused) {
      expLastFocused.focus();
      expLastFocused = null;
    }
  }


  /* Let the lightbox read and control the experience gallery */
  window.experienceGallery = {
    get: () => currentExperience
      ? {
          title: currentExperience.title,
          images: currentExperience.images || [],
          captions: currentExperience.captions || [],
          index: expCurrentImage
        }
      : null,

    goTo: index => {
      if (!currentExperience) return;
      expCurrentImage = index;
      updateExperienceImage();
    }
  };


  // If a tool logo fails to load, show the check icon instead
  if (expPage) {
    expPage.addEventListener("error", event => {
      const brokenLogo = event.target;

      if (brokenLogo.classList && brokenLogo.classList.contains("tool-logo")) {
        const icon = document.createElement("i");
        icon.className = "bx bx-check-circle";
        brokenLogo.replaceWith(icon);
      }
    }, true);
  }


  /* -----------------------------------------
     EXPERIENCE EVENTS
  ------------------------------------------ */

  document.querySelectorAll(".experience-view-btn").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      openExperience(button.dataset.experience, button);
    });
  });

  if (experienceModalClose) {
    experienceModalClose.addEventListener("click", closeExperience);
  }

  if (experienceModal) {
    experienceModal.addEventListener("click", event => {
      if (event.target === experienceModal) closeExperience();
    });
  }

  expTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      if (!currentExperience) return;

      expCurrentPage = Number(tab.dataset.page);
      updateExperiencePage();
    });
  });

  if (expPrev) {
    expPrev.addEventListener("click", () => {
      if (currentExperience && expCurrentPage > 0) {
        expCurrentPage--;
        updateExperiencePage();
      }
    });
  }

  if (expNext) {
    expNext.addEventListener("click", () => {
      if (currentExperience && expCurrentPage < EXP_TOTAL_PAGES - 1) {
        expCurrentPage++;
        updateExperiencePage();
      }
    });
  }

  if (expGalleryPrev) {
    expGalleryPrev.addEventListener("click", () => {
      if (!currentExperience) return;

      const images = currentExperience.images || [];
      if (images.length <= 1) return;

      expCurrentImage =
        (expCurrentImage - 1 + images.length) % images.length;

      updateExperienceImage();
    });
  }

  if (expGalleryNext) {
    expGalleryNext.addEventListener("click", () => {
      if (!currentExperience) return;

      const images = currentExperience.images || [];
      if (images.length <= 1) return;

      expCurrentImage = (expCurrentImage + 1) % images.length;

      updateExperienceImage();
    });
  }

  // Keyboard: Esc closes, ← → change page
  document.addEventListener("keydown", event => {

    if (!experienceModal || !experienceModal.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeExperience();
      return;
    }

    if (event.key === "ArrowRight" && expCurrentPage < EXP_TOTAL_PAGES - 1) {
      expCurrentPage++;
      updateExperiencePage();
    }

    if (event.key === "ArrowLeft" && expCurrentPage > 0) {
      expCurrentPage--;
      updateExperiencePage();
    }

  });



/* =========================================
   4. SKILLS TABS
========================================== */

const skillTabs = document.querySelectorAll(".skill-tab");

const skillList = document.getElementById("skill-list");

const skillHeading =
  document.querySelector(".skill-category-heading h3");

const skillDescription =
  document.querySelector(".skill-category-heading p");

const skillIcon =
  document.querySelector(".skill-category-icon i");


const skillData = {

  programming: {
    title: "Programming Languages",

    description:
      "Languages used for programming and problem solving.",

    icon: "bx-code-alt",

    items: [
      { name: "Python", image: "image/python.png" },
      { name: "Java", image: "image/java.png" },
      { name: "SQL", image: "image/sql.png" },
      { name: "JavaScript", image: "image/javascript.png" },
      { name: "PHP", image: "image/php.png" },
      { name: "R", image: "image/r.png" },
      { name: "C++", image: "image/cpp.png" },
      { name: "C", image: "image/csharp.png" }
    ]
  },

  analytics: {
    title: "Data & Analytics",

    description:
      "Tools and platforms for data analysis and business intelligence.",

    icon: "bx-bar-chart-alt-2",

    items: [
      { name: "Power BI", image: "image/powerbi.png" },
      { name: "Tableau", image: "image/tableu.png" },
      { name: "Treasure Data", image: "image/treasuredata.png" },
      { name: "Power Automate", image: "image/automate.png" },
      { name: "Hadoop", image: "image/hadoop.png" },
      { name: "Hive", image: "image/hive.png" },
      { name: "Apache Pig", image: "image/pig.png" }
    ]
  },

  web: {
    title: "Web Development",

    description:
      "Technologies and frameworks for building web applications.",

    icon: "bx-globe",

    items: [
      { name: "HTML", image: "image/html.png" },
      { name: "CSS", image: "image/css.png" },
      { name: "jQuery", image: "image/jquery.png" },
      { name: "Bootstrap", image: "image/bootstrap.png" },
      { name: "Django", image: "image/django.png" },
      { name: "Flask", image: "image/flask.png" },
      { name: "XAMPP", image: "image/xampp.png" },
      { name: "phpMyAdmin", image: "image/phpmyadmin.png" }
    ]
  },

  tools: {
    title: "Tools & Platforms",

    description:
      "Development environments and software platforms.",

    icon: "bx-wrench",

    items: [
      { name: "Git", image: "image/git.png" },
      { name: "Linux", image: "image/linux.png" },
      { name: "VS Code", image: "image/vscode.png" },
      { name: "Jupyter Notebook", image: "image/jupyter.png" },
      { name: "Google Colab", image: "image/colab.png" },
      { name: "VMware", image: "image/vm.png" },
      { name: "Filezilla", image: "image/filezilla.png" }
    ]
  },

  editing: {
    title: "Edit & Design",

    description:
      "Editing and designing the raw materials.",

    icon: "bx-wrench",

    items: [
      { name: "Figma", image: "image/figma.png" },
      { name: "Canva", image: "image/canva.png" },
      { name: "Photoshop", image: "image/photoshop.png" }
    ]
  },

  operational: {
    title: "Operational",

    description:
      "Additional professional and technical capabilities.",

    icon: "bx-bulb",

    items: [
      { name: "Excels", image: "image/excel.png" },
      { name: "Words", image: "image/word.png" },
      { name: "PowerPoint", image: "image/powerpoint.png" },
      { name: "Access", image: "image/access.png" },
      { name: "Outlook", image: "image/outlook.png" },
      { name: "Sheets", image: "image/sheets.png" }
    ]
  },

  language: {
    title: "Languages",

    description:
      "Professional languages spoken.",

    icon: "bx-bulb",

    items: [
      { name: "Malay", image: "image/malaysia.png" },
      { name: "English", image: "image/english.png" }
    ]
  }

};

function showSkills(category) {

  const data = skillData[category];

  if (!data || !skillList) return;

  // Update active tab
  skillTabs.forEach(tab => {

    const isActive = tab.dataset.skill === category;

    tab.classList.toggle("active", isActive);

    tab.setAttribute(
      "aria-selected",
      String(isActive)
    );

  });

  // Update heading
  if (skillHeading) {
    skillHeading.textContent = data.title;
  }

  // Update description
  if (skillDescription) {
    skillDescription.textContent = data.description;
  }

  // Update category icon
  if (skillIcon) {
    skillIcon.className = `bx ${data.icon}`;
  }

  // Generate skill cards with logos
  skillList.innerHTML = "";

  data.items.forEach(item => {

    const skill = document.createElement("div");

    skill.className = "skill-item";

    const image = document.createElement("img");

    image.src = item.image;
    image.alt = item.name;
    image.loading = "lazy";

    const name = document.createElement("span");

    name.textContent = item.name;

    skill.appendChild(image);
    skill.appendChild(name);

    skillList.appendChild(skill);

  });

}


// Tab click events
skillTabs.forEach(tab => {

  tab.addEventListener("click", () => {

    showSkills(tab.dataset.skill);

  });

});


// Display Programming category by default
showSkills("programming");



  /* =========================================
     5. PROJECT INFORMATION DATABASE
  ========================================== */

  const projects = {

    /* PROJECT 01 */

    cdp: {
      title: "Customer Data Platform",

      category: "INTERNSHIP PROJECT",

      intro:
        "Customer data integration, distribution and tracking initiative during the Data Analyst internship at Mitsubishi Motors Malaysia.",

      description: [
        "The Customer Data Platform (CDP) project involved supporting the integration and management of customer data from multiple business sources.",

        "The initiative aimed to provide a more unified customer data environment and support the distribution of relevant customer leads to dealership outlets.",

        "The work also involved data preparation, SQL query activities, distribution monitoring and reporting to support the sales and marketing teams."
      ],

      features: [
        "Integration of customer information from multiple data sources.",
        "Customer data processing and preparation for distribution.",
        "Support for lead distribution to dealership outlets.",
        "Monitoring and tracking of customer lead distribution.",
        "Reporting and dashboard support for business users."
      ],

      tools: [
        "Treasure Data",
        "SQL",
        "Power BI",
        "Microsoft Excel",
        "Power Automate"
      ],

      images: [
        "image/project1a.png",
        "image/project1b.png",
        "image/project1c.png",
        "image/project1d.png",
        "image/project1e.png"
      ],

      captions: [
        "Customer Data Platform Project Overview"
      ]
    },


    /* PROJECT 02 */

    powerbi: {
      title: "Power BI Dashboard",

      category: "BUSINESS INTELLIGENCE",

      intro:
        "Interactive dashboard development for monitoring business information and presenting data insights.",

      description: [
        "This project focuses on using Microsoft Power BI to transform data into interactive and understandable visual reports.",

        "The dashboards provide users with a structured way to explore business information, monitor performance and identify relevant trends.",

        "The dashboard design focuses on clear data presentation, useful filtering and accessible reporting."
      ],

      features: [
        "Interactive visual reports and dashboard layouts.",
        "Data filtering and exploration.",
        "Presentation of key performance indicators.",
        "Business trend monitoring.",
        "Structured reporting for easier interpretation."
      ],

      tools: [
        "Power BI",
        "SQL",
        "Excel",
        "Power Automate"
      ],

      images: [
        "image/project2a.png",
        "image/project2b.png",
        "image/project2c.png"
      ],

      captions: [
        "Power BI Dashboard Preview"
      ]
    },


    /* PROJECT 03 */

    fyp: {
      title:
        "Sentiment Analysis and Reviews Classification for Sports Equipment Product Using LSTM",

      category: "FINAL YEAR PROJECT",

      intro:
        "A machine learning project that classifies sports equipment product reviews into positive, negative and neutral sentiments.",

      description: [
        "SportGear Insight Hub is a sentiment analysis project developed to analyse customer reviews for sports equipment products.",

        "The project applies Natural Language Processing (NLP) and Long Short-Term Memory (LSTM) techniques to classify textual reviews into positive, negative and neutral categories.",

        "The system uses a dataset combining collected and publicly available reviews. It also provides a web-based interface for users to explore product review sentiment."
      ],

      features: [
        "Collection and preparation of sports equipment product reviews.",
        "Text preprocessing for sentiment analysis.",
        "Classification into positive, negative and neutral sentiments.",
        "LSTM-based sentiment classification.",
        "Web-based interface for interacting with the system.",
        "Presentation of sentiment analysis results."
      ],

      tools: [
        "Python",
        "HTML",
        "Colab",
        "CSS",
        "JQuery",
        "Flask",
        "PHP",
        "SQL",
        "Bootstrap",
        "Javascript",
        "PHPMyAdmin",
        "Xampp",
        "Excel",
        "Filezilla"
      ],

      images: [
        "image/project3a.png",
        "image/project3b.png",
        "image/project3c.png",
        "image/project3d.png",
        "image/project3e.png",
        "image/project3f.png",
        "image/project3g.png",
        "image/project3h.png"
      ],

      captions: [
        "SportGear Insight Hub Project Preview"
      ]
    },


    /* PROJECT 04 */

    hadoop: {
      title: "Airlines On-Time Performance Analysis",

      category: "BIG DATA ANALYTICS",

      intro:
        "A data analysis project exploring airline on-time performance and flight delay information.",

      description: [
        "This project focuses on analysing airline performance data to explore flight punctuality and delay-related information.",

        "The project applies big data processing and analytical techniques to organise and examine a large dataset.",

        "The analysis aims to identify useful patterns and present findings that help users understand airline operational performance."
      ],

      features: [
        "Exploration of airline performance datasets.",
        "Data processing and preparation.",
        "Analysis of flight punctuality and delay information.",
        "Use of big data tools for data querying and processing.",
        "Interpretation of analytical findings."
      ],

      tools: [
        "Hadoop",
        "Hive",
        "Apache Pig",
        "SQL",
        "Linux"
      ],

      images: [
        "image/project4a.png",
        "image/project4b.png",
        "image/project4c.png",
        "image/project4d.png",
        "image/project4e.png",
        "image/project4f.png"
      ],

      captions: [
        "Airlines On-Time Performance Analysis"
      ]
    },


    /* PROJECT 05 */

    webdev: {
      title: "RugbyShop Web-Based System",

      category: "WEB DEVELOPMENT",

      intro:
        "A web-based shopping system concept designed for browsing and managing rugby-related products.",

      description: [
        "RugbyShop is a web development project focused on creating an online shopping platform for rugby-related products.",

        "The system provides a web interface for users to explore product information and interact with the shopping system.",

        "The project demonstrates the use of front-end and back-end technologies to develop a database-driven web application."
      ],

      features: [
        "Product browsing and presentation.",
        "Structured product information.",
        "Web-based user interface.",
        "Database integration.",
        "Shopping-related system functionality."
      ],

      tools: [
        "HTML",
        "CSS",
        "JavaScript",
        "PHP",
        "SQL",
        "Bootstrap",
        "XAMPP",
        "JQuery"
      ],

      images: [
        "image/project5a.png",
        "image/project5b.png",
        "image/project5c.png",
        "image/project5d.png",
        "image/project5e.png"
      ],

      captions: [
        "RugbyShop Web-Based System"
      ]
    },


    /* PROJECT 06 */

    sentiment: {
      title: "Sentiment Analysis for Tweet Dataset",

      category: "TEXT ANALYTICS",

      intro:
        "A text analytics project exploring sentiment classification from a collection of tweet data.",

      description: [
        "This project focuses on analysing textual information from a tweet dataset to understand the sentiment expressed in social media content.",

        "The project applies text processing and sentiment analysis concepts to prepare and examine textual data.",

        "The analysis provides an opportunity to explore how natural language processing can be used to interpret opinions and sentiment in short-form text."
      ],

      features: [
        "Tweet dataset preparation and exploration.",
        "Text cleaning and preprocessing.",
        "Sentiment analysis of textual information.",
        "Classification and interpretation of sentiment results.",
        "Exploration of patterns in social media text."
      ],

      tools: [
        "Python",
        "Excel",
        "Colab"
      ],

      images: [
        "image/project6a.png",
        "image/project6b.png",
        "image/project6c.png",
        "image/project6d.png"
      ],

      captions: [
        "Tweet Sentiment Analysis Project"
      ]
    },


    /* PROJECT 07 */

    scraping: {
      title: "Vehicle Price Comparison Data Scraping",

      category: "DATA SCRAPING",

      intro:
        "A data collection project focused on gathering vehicle price information from online marketplaces.",

      description: [
        "This project focuses on collecting vehicle listing information from online marketplaces to support price comparison activities.",

        "The collected information can be organised into a structured dataset to make it easier to review vehicle listings and compare advertised prices.",

        "The project demonstrates the use of data collection and preparation techniques for extracting useful information from online sources."
      ],

      features: [
        "Collection of vehicle listing information.",
        "Extraction of relevant vehicle details and prices.",
        "Organisation of collected information into structured data.",
        "Preparation of data for comparison.",
        "Support for reviewing vehicle price information across sources."
      ],

      tools: [
        "Python",
        "Colab",
        "Excel"
      ],

      images: [
        "image/project7a.png",
        "image/project7b.png",
        "image/project7c.png",
        "image/project7d.png",
        "image/project7e.png",
        "image/project7f.png"
      ],

      captions: [
        "Vehicle Price Comparison Project"
      ]
    },


    /* PROJECT 08 */

    apps: {
      title: "RugbyShop Application",

      category: "DESKTOP APPLICATION",

      intro:
        "A desktop application project concept for supporting rugby shop-related operations.",

      description: [
        "The RugbyShop Application is a desktop application project developed around a rugby retail management concept.",

        "The application focuses on providing a structured interface for users to interact with shop-related information and application functions.",

        "The project demonstrates desktop application development and the organisation of application data."
      ],

      features: [
        "Desktop-based application interface.",
        "Structured application navigation.",
        "Shop-related information management.",
        "Organised data presentation.",
        "User interaction with application functions."
      ],

      tools: [
        "Access",
        "VS Code",
        "SQL"
      ],

      images: [
        "image/project8a.png",
        "image/project8b.png",
        "image/project8c.png",
        "image/project8d.png",
        "image/project8e.png"
      ],

      captions: [
        "RugbyShop Desktop Application"
      ]
    },


    /* PROJECT 09 */

    web: {
      title: "Personal Portfolio Website",

      category: "WEB DESIGN & DEVELOPMENT",

      intro:
        "A personal portfolio website designed to showcase professional background, technical skills and completed projects.",

      description: [
        "This personal portfolio website is designed to present academic background, professional experience, technical capabilities and project work in one place.",

        "The website uses a modern dark interface with cyan highlights, animated background elements and responsive layouts.",

        "It also includes an interactive project viewer that allows visitors to explore project descriptions, key features and tools used without leaving the homepage."
      ],

      features: [
        "Responsive website layout for desktop and mobile devices.",
        "Dedicated sections for background, skills and projects.",
        "Interactive project detail pages within the homepage.",
        "Animated particle network background.",
        "Smooth navigation and scroll animations.",
        "Modern dark navy and cyan visual theme."
      ],

      tools: [
        "HTML",
        "CSS",
        "JavaScript",
        "VS Code",
        "Bootstrap"
      ],

      images: [
        "image/project9a.png",
        "image/project9b.png",
        "image/project9c.png",
        "image/project9d.png",
        "image/project9e.png",
        "image/project9f.png"
      ],

      captions: [
        "Personal Portfolio Website Preview"
      ]
    }

  };


  /* =========================================
     6. PROJECT DETAILS POPUP MODAL
  ========================================== */

  const projectModal =
    document.getElementById("project-modal");

  const projectModalClose =
    document.getElementById("project-modal-close");

  const projectModalContent =
    document.querySelector(".project-modal-content");

  let lastFocusedButton = null;

  const detailCategory =
    document.getElementById("detail-category");

  const detailTitle =
    document.getElementById("detail-title");

  const detailIntro =
    document.getElementById("detail-intro");

  const detailImage =
    document.getElementById("detail-image");

  const detailPage =
    document.getElementById("detail-page");

  const detailTabs =
    projectModal.querySelectorAll(".detail-tab");

  const detailPrev =
    document.getElementById("detail-prev");

  const detailNext =
    document.getElementById("detail-next");

  const detailPageCount =
    document.getElementById("detail-page-count");

  const galleryPrev =
    document.getElementById("gallery-prev");

  const galleryNext =
    document.getElementById("gallery-next");

  const galleryCounter =
    document.getElementById("gallery-counter");

  const imageCaption =
    document.getElementById("image-caption");


  let currentProject = null;
  let currentProjectId = null;

  let currentPage = 0;
  let currentImage = 0;


  const pageNames = [
    "Description",
    "Key Features",
    "Tools Used"
  ];

    /* -----------------------------------------
     TOOL LOGOS
     key = tool name in lowercase, with no
     spaces or symbols
  ------------------------------------------ */

  const toolLogos = {
    python: "image/python.png",
    java: "image/java.png",
    sql: "image/sql.png",
    javascript: "image/javascript.png",
    php: "image/php.png",
    r: "image/r.png",
    cpp: "image/cpp.png",

    powerbi: "image/powerbi.png",
    tableau: "image/tableu.png",
    treasuredata: "image/treasuredata.png",
    powerautomate: "image/automate.png",
    hadoop: "image/hadoop.png",
    hive: "image/hive.png",
    apachepig: "image/pig.png",
    pig: "image/pig.png",

    html: "image/html.png",
    css: "image/css.png",
    jquery: "image/jquery.png",
    bootstrap: "image/bootstrap.png",
    django: "image/django.png",
    flask: "image/flask.png",
    xampp: "image/xampp.png",
    phpmyadmin: "image/phpmyadmin.png",

    git: "image/git.png",
    linux: "image/linux.png",
    vscode: "image/vscode.png",
    jupyternotebook: "image/jupyter.png",
    googlecolab: "image/colab.png",
    colab: "image/colab.png",
    vmware: "image/vm.png",
    filezilla: "image/filezilla.png",

    figma: "image/figma.png",
    canva: "image/canva.png",
    photoshop: "image/photoshop.png",

    excel: "image/excel.png",
    microsoftexcel: "image/excel.png",
    word: "image/word.png",
    powerpoint: "image/powerpoint.png",
    access: "image/access.png",
    outlook: "image/outlook.png",
    sheets: "image/sheets.png"
  };

  // "Power BI" -> "powerbi", "VS Code" -> "vscode"
  function getToolLogo(toolName) {
    const key = toolName.toLowerCase().replace(/[^a-z0-9]/g, "");
    return toolLogos[key] || null;
  }


  /* -----------------------------------------
     CREATE PROJECT PAGE CONTENT
  ------------------------------------------ */

  function getProjectPageHTML(project, pageIndex) {

    if (pageIndex === 0) {
      return `
        <h3>Project Overview</h3>

        ${project.description.map(paragraph => `
          <p>${paragraph}</p>
        `).join("")}
      `;
    }


    if (pageIndex === 1) {
      return `
        <h3>Key Features & Objectives</h3>

        <ul>
          ${project.features.map(feature => `
            <li>${feature}</li>
          `).join("")}
        </ul>
      `;
    }


    if (pageIndex === 2) {
      return `
        <h3>Technologies & Tools</h3>

        <p>
          The following technologies and tools are associated
          with this project.
        </p>

        <div class="project-tool-list">

          ${project.tools.map(tool => {
            const logo = getToolLogo(tool);

            return `
              <span class="project-tool-chip">
                ${
                  logo
                    ? `<img src="${logo}" alt="" class="tool-logo">`
                    : `<i class="bx bx-check-circle"></i>`
                }
                ${tool}
              </span>
            `;
          }).join("")}

        </div>
      `;
    }

    return "";
  }


  /* -----------------------------------------
     UPDATE PROJECT IMAGE
  ------------------------------------------ */

  function updateProjectImage() {

    if (!currentProject || !detailImage) return;

    const images = currentProject.images || [];
    const captions = currentProject.captions || [];

    if (images.length === 0) {
      detailImage.removeAttribute("src");
      detailImage.alt = "No project image available";

      if (galleryCounter) {
        galleryCounter.textContent = "00 / 00";
      }

      if (imageCaption) {
        imageCaption.textContent = "No project image available";
      }

      return;
    }


    currentImage = Math.max(
      0,
      Math.min(currentImage, images.length - 1)
    );

    const imagePath = images[currentImage];


    // Prevent a broken image from repeatedly triggering errors.
    detailImage.onerror = () => {
      detailImage.onerror = null;
      detailImage.alt = "Project image could not be loaded";
      detailImage.removeAttribute("src");
    };


    detailImage.src = imagePath;

    detailImage.alt =
      `${currentProject.title} - ${captions[currentImage] || "Project preview"}`;


    if (galleryCounter) {
      galleryCounter.textContent =
        `${String(currentImage + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
    }

    if (imageCaption) {
      imageCaption.textContent =
        captions[currentImage] || "Project Preview";
    }


    const multipleImages = images.length > 1;

    if (galleryPrev) {
      galleryPrev.disabled = !multipleImages;
    }

    if (galleryNext) {
      galleryNext.disabled = !multipleImages;
    }
  }


  /* -----------------------------------------
     UPDATE PROJECT PAGINATION
  ------------------------------------------ */

  function updateProjectPage() {

    if (!currentProject || !detailPage) return;

    // Keep the selected page within the valid range.
    currentPage = Math.max(
      0,
      Math.min(currentPage, pageNames.length - 1)
    );


    // Update project page content.
    detailPage.innerHTML = getProjectPageHTML(
      currentProject,
      currentPage
    );


    // Restart page animation.
    detailPage.classList.remove("page-refresh");

    void detailPage.offsetWidth;

    detailPage.classList.add("page-refresh");


    // Update active tab.
    detailTabs.forEach(tab => {

      const tabPage = Number(tab.dataset.page);

      const isActive = tabPage === currentPage;

      tab.classList.toggle("active", isActive);

      tab.setAttribute(
        "aria-selected",
        String(isActive)
      );

    });


    // Update page counter.
    if (detailPageCount) {
      detailPageCount.textContent =
        `PAGE ${String(currentPage + 1).padStart(2, "0")} / 03`;
    }


    // Disable Previous on the first page.
    if (detailPrev) {
      detailPrev.disabled = currentPage === 0;
    }


    // Disable Next on the final page.
    if (detailNext) {
      detailNext.disabled = currentPage === 2;
    }


    updateProjectImage();
  }

  // If a logo file is missing or broken, show the check icon instead
  if (detailPage) {
    detailPage.addEventListener("error", event => {
      const brokenLogo = event.target;

      if (brokenLogo.classList && brokenLogo.classList.contains("tool-logo")) {
        const icon = document.createElement("i");
        icon.className = "bx bx-check-circle";
        brokenLogo.replaceWith(icon);
      }
    }, true);
  }


  /* -----------------------------------------
     OPEN PROJECT (POPUP MODAL)
  ------------------------------------------ */

  function openProject(projectId, triggerButton) {

    const project = projects[projectId];

    if (!project) {
      console.error("Project not found:", projectId);
      return;
    }

    if (!projectModal) {
      console.error("Project modal element is missing.");
      return;
    }

    currentProject = project;
    currentProjectId = projectId;

    currentPage = 0;
    currentImage = 0;
    lastFocusedButton = triggerButton || null;

    if (detailCategory) detailCategory.textContent = project.category;
    if (detailTitle) detailTitle.textContent = project.title;
    if (detailIntro) detailIntro.textContent = project.intro;

    updateProjectPage();

    closeMobileMenu();

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (projectModalContent) projectModalContent.scrollTop = 0;
    if (projectModalClose) projectModalClose.focus();
  }


  /* -----------------------------------------
     CLOSE PROJECT (POPUP MODAL)
  ------------------------------------------ */

  function closeProject() {

    if (!projectModal) return;

    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    currentProject = null;
    currentProjectId = null;
    currentPage = 0;
    currentImage = 0;

    if (lastFocusedButton) {
      lastFocusedButton.focus();
      lastFocusedButton = null;
    }
  }

  /* Let the lightbox read and control the project gallery */
  window.projectGallery = {
    get: () => currentProject
      ? {
          title: currentProject.title,
          images: currentProject.images || [],
          captions: currentProject.captions || [],
          index: currentImage
        }
      : null,

    goTo: index => {
      if (!currentProject) return;
      currentImage = index;
      updateProjectImage();
    }
  };


  /* -----------------------------------------
     VIEW DETAILS BUTTONS
  ------------------------------------------ */

  document.querySelectorAll(".project-view-btn").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      openProject(button.dataset.project, button);
    });
  });

  // Close with the X button
  if (projectModalClose) {
    projectModalClose.addEventListener("click", closeProject);
  }

  // Close by clicking the dark backdrop
  if (projectModal) {
    projectModal.addEventListener("click", event => {
      if (event.target === projectModal) closeProject();
    });
  }


  /* -----------------------------------------
     DETAIL PAGE TABS
  ------------------------------------------ */

  detailTabs.forEach(tab => {

    tab.addEventListener("click", event => {

      event.preventDefault();

      if (!currentProject) return;

      const selectedPage = Number(tab.dataset.page);

      if (
        Number.isNaN(selectedPage) ||
        selectedPage < 0 ||
        selectedPage > 2
      ) {
        return;
      }

      currentPage = selectedPage;

      updateProjectPage();

    });

  });


  /* -----------------------------------------
     PREVIOUS PAGE
  ------------------------------------------ */

  if (detailPrev) {

    detailPrev.addEventListener("click", event => {

      event.preventDefault();

      if (!currentProject) return;

      if (currentPage > 0) {
        currentPage--;
        updateProjectPage();
      }

    });

  }


  /* -----------------------------------------
     NEXT PAGE
  ------------------------------------------ */

  if (detailNext) {

    detailNext.addEventListener("click", event => {

      event.preventDefault();

      if (!currentProject) return;

      if (currentPage < 2) {
        currentPage++;
        updateProjectPage();
      }

    });

  }


  /* -----------------------------------------
     PREVIOUS GALLERY IMAGE
  ------------------------------------------ */

  if (galleryPrev) {

    galleryPrev.addEventListener("click", event => {

      event.preventDefault();

      if (!currentProject) return;

      const images = currentProject.images || [];

      if (images.length <= 1) return;

      currentImage =
        (currentImage - 1 + images.length) % images.length;

      updateProjectImage();

    });

  }


  /* -----------------------------------------
     NEXT GALLERY IMAGE
  ------------------------------------------ */

  if (galleryNext) {

    galleryNext.addEventListener("click", event => {

      event.preventDefault();

      if (!currentProject) return;

      const images = currentProject.images || [];

      if (images.length <= 1) return;

      currentImage =
        (currentImage + 1) % images.length;

      updateProjectImage();

    });

  }


  /* -----------------------------------------
     KEYBOARD NAVIGATION
  ------------------------------------------ */

  document.addEventListener("keydown", event => {

    if (!projectModal || !projectModal.classList.contains("is-open")) return;

    // Escape closes the project popup.
    if (event.key === "Escape") {
      closeProject();
      return;
    }

    // Avoid interfering with keyboard interaction in form controls.
    const activeTag = document.activeElement?.tagName;

    if (
      activeTag === "INPUT" ||
      activeTag === "TEXTAREA" ||
      activeTag === "SELECT"
    ) {
      return;
    }


    // Arrow Right moves to the next page.
    if (event.key === "ArrowRight") {

      if (currentPage < 2) {
        currentPage++;
        updateProjectPage();
      }

    }


    // Arrow Left moves to the previous page.
    if (event.key === "ArrowLeft") {

      if (currentPage > 0) {
        currentPage--;
        updateProjectPage();
      }

    }

  });


  /* =========================================
     7. PARTICLE NETWORK BACKGROUND
  ========================================== */

  const canvas = document.getElementById("network-canvas");

  const ctx = canvas
    ? canvas.getContext("2d")
    : null;


  if (canvas && ctx) {

    let width = 0;
    let height = 0;

    let particles = [];

    let animationFrame = null;


    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


    const connectionDistance = 135;


    function getParticleCount() {

      if (window.innerWidth < 600) {
        return 30;
      }

      if (window.innerWidth < 1000) {
        return 45;
      }

      return 65;
    }


    /* -----------------------------------------
       CREATE PARTICLES
    ------------------------------------------ */

    function createParticles() {

      particles = [];

      const particleCount = getParticleCount();

      for (let i = 0; i < particleCount; i++) {

        particles.push({

          x: Math.random() * width,

          y: Math.random() * height,

          vx: (Math.random() - 0.5) * 0.45,

          vy: (Math.random() - 0.5) * 0.45,

          radius: Math.random() * 1.5 + 0.6

        });

      }

    }


    /* -----------------------------------------
       RESIZE CANVAS
    ------------------------------------------ */

    function resizeCanvas() {

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
      );

      createParticles();

      drawParticles();
    }


    /* -----------------------------------------
       DRAW PARTICLES
    ------------------------------------------ */

    function drawParticles() {

      ctx.clearRect(0, 0, width, height);


      // Draw particle points.
      particles.forEach(particle => {

        if (!reducedMotion) {

          particle.x += particle.vx;
          particle.y += particle.vy;

        }


        // Horizontal boundary.
        if (
          particle.x < 0 ||
          particle.x > width
        ) {
          particle.vx *= -1;
        }


        // Vertical boundary.
        if (
          particle.y < 0 ||
          particle.y > height
        ) {
          particle.vy *= -1;
        }


        // Particle point.
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(${window.particleRGB || "57, 197, 244"}, 0.65)`;

        ctx.fill();

      });


      // Draw connecting lines.
      for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

          const dx = particles[i].x - particles[j].x;

          const dy = particles[i].y - particles[j].y;

          const distance = Math.sqrt(
            dx * dx + dy * dy
          );


          if (distance < connectionDistance) {

            const opacity =
              (1 - distance / connectionDistance) * 0.18;


            ctx.beginPath();

            ctx.moveTo(
              particles[i].x,
              particles[i].y
            );

            ctx.lineTo(
              particles[j].x,
              particles[j].y
            );

            ctx.strokeStyle =
              `rgba(${window.particleRGB || "57, 197, 244"}, ${opacity})`;

            ctx.lineWidth = 0.7;

            ctx.stroke();

          }

        }

      }


      // Continue animation.
      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(drawParticles);
      }

    }


    // Start particle background.
    resizeCanvas();


    // Resize when browser dimensions change.
    window.addEventListener("resize", () => {

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      resizeCanvas();

    });

  }


  /* =========================================
     8. FOOTER YEAR
  ========================================== */

  const currentYear =
    document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* =========================================
     9. INITIAL PROJECT MODAL STATE
  ========================================== */

  // Modal starts closed (handled by CSS), nothing else needed.


  console.log("Portfolio JavaScript loaded successfully.");

});

const certificateModal = document.getElementById("certificateModal");
const viewCertificatesButton = document.getElementById("viewCertificates");
const closeCertificatesButton = document.getElementById("closeCertificates");

const certificateSlides = Array.from(
  document.querySelectorAll(".certificate-slide")
);

const previousCertificateButton =
  document.getElementById("previousCertificate");

const nextCertificateButton =
  document.getElementById("nextCertificate");

const certificatePage = document.getElementById("certificatePage");

let currentCertificate = 0;

function showCertificate(index) {
  certificateSlides.forEach((slide, i) => {
    slide.classList.toggle("is-active", i === index);
  });

  currentCertificate = index;

  certificatePage.textContent =
    `${currentCertificate + 1} / ${certificateSlides.length}`;

  previousCertificateButton.disabled = currentCertificate === 0;
  nextCertificateButton.disabled =
    currentCertificate === certificateSlides.length - 1;
}

function openCertificates() {
  if (certificateSlides.length === 0) return;

  showCertificate(0);
  certificateModal.classList.add("is-open");
  certificateModal.setAttribute("aria-hidden", "false");
}

function closeCertificates() {
  certificateModal.classList.remove("is-open");
  certificateModal.setAttribute("aria-hidden", "true");
  viewCertificatesButton.focus();
}

viewCertificatesButton.addEventListener("click", openCertificates);
closeCertificatesButton.addEventListener("click", closeCertificates);

previousCertificateButton.addEventListener("click", () => {
  if (currentCertificate > 0) {
    showCertificate(currentCertificate - 1);
  }
});

nextCertificateButton.addEventListener("click", () => {
  if (currentCertificate < certificateSlides.length - 1) {
    showCertificate(currentCertificate + 1);
  }
});

certificateModal.addEventListener("click", (event) => {
  if (event.target === certificateModal) {
    closeCertificates();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    certificateModal.classList.contains("is-open")
  ) {
    closeCertificates();
  }
});

// Set the initial slide and button states
if (certificateSlides.length > 0) {
  showCertificate(0);
}

/* =========================================
   IMAGE LIGHTBOX (with next / previous)
========================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxCounter = document.getElementById("lightbox-counter");

let lightboxItems = [];
let lightboxIndex = 0;
let lightboxSource = null; // "project" or "certificate"

function isLightboxOpen() {
  return lightbox && lightbox.classList.contains("is-open");
}

function showLightboxItem(index) {
  if (lightboxItems.length === 0) return;

  // Wrap around at both ends
  lightboxIndex =
    (index + lightboxItems.length) % lightboxItems.length;

  const item = lightboxItems[lightboxIndex];

  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt || "Enlarged image";

  lightboxCounter.textContent =
    `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(lightboxItems.length).padStart(2, "0")}`;

  // Keep the popup underneath showing the same image
  if (lightboxSource === "project" && window.projectGallery) {
    window.projectGallery.goTo(lightboxIndex);
  }

  if (lightboxSource === "certificate") {
    showCertificate(lightboxIndex);
  }

  if (lightboxSource === "experience" && window.experienceGallery) {
    window.experienceGallery.goTo(lightboxIndex);
  }
}

function openLightbox(items, index, source) {
  if (!lightbox || !items || items.length === 0) return;

  lightboxItems = items;
  lightboxSource = source;

  lightbox.classList.toggle("single", items.length <= 1);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");

  showLightboxItem(index);
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxImage.removeAttribute("src");

  lightboxItems = [];
  lightboxSource = null;
}

// Click an image to enlarge it
document.addEventListener("click", event => {
  const image = event.target.closest(
    ".certificate-image img, .detail-image-frame img"
  );

  if (!image || !image.getAttribute("src")) return;

  // Experience gallery image
  if (image.closest("#experience-modal")) {
    const gallery = window.experienceGallery && window.experienceGallery.get();

    if (!gallery || gallery.images.length === 0) return;

    const items = gallery.images.map((src, i) => ({
      src,
      alt: `${gallery.title} - image ${i + 1}`
    }));

    openLightbox(items, gallery.index, "experience");
    return;
  }

  // Project gallery image
  if (image.closest(".detail-image-frame")) {
    const gallery = window.projectGallery && window.projectGallery.get();

    if (!gallery || gallery.images.length === 0) return;

    const items = gallery.images.map((src, i) => ({
      src,
      alt: `${gallery.title} - image ${i + 1}`
    }));

    openLightbox(items, gallery.index, "project");
    return;
  }

  // Certificate image
  const slide = image.closest(".certificate-slide");
  const index = certificateSlides.indexOf(slide);

  const items = certificateSlides.map(certificateSlide => {
    const certificateImage = certificateSlide.querySelector("img");

    return {
      src: certificateImage.getAttribute("src"),
      alt: certificateImage.alt
    };
  });

  openLightbox(items, Math.max(index, 0), "certificate");
});

// Arrow buttons
if (lightboxPrev) {
  lightboxPrev.addEventListener("click", event => {
    event.stopPropagation();
    showLightboxItem(lightboxIndex - 1);
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener("click", event => {
    event.stopPropagation();
    showLightboxItem(lightboxIndex + 1);
  });
}

// Close with the X button
if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

// Close by clicking the dark area (but not the image or buttons)
if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
}

// Keyboard: Esc closes, ← → change image.
// The capture phase keeps these keys from reaching the popup underneath.
document.addEventListener(
  "keydown",
  event => {
    if (!isLightboxOpen()) return;

    if (event.key === "Escape") {
      event.stopImmediatePropagation();
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      event.stopImmediatePropagation();
      showLightboxItem(lightboxIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.stopImmediatePropagation();
      showLightboxItem(lightboxIndex - 1);
    }
  },
  true
);

// Swipe left / right on phones
let touchStartX = 0;

if (lightbox) {
  lightbox.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener("touchend", event => {
    const distance = event.changedTouches[0].clientX - touchStartX;

    if (Math.abs(distance) > 50) {
      showLightboxItem(
        distance < 0 ? lightboxIndex + 1 : lightboxIndex - 1
      );
    }
  }, { passive: true });
}

/* =========================================
   HOVER EFFECTS (hero tilt)
   Load AFTER scripts.js
========================================= */

(() => {
  const canHover = window.matchMedia("(hover: hover)").matches;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!canHover) return;

  /* ---------- Hero card 3D tilt ---------- */
  const heroCard = document.querySelector(".hero-card");

  if (heroCard && !reduceMotion) {
    const maxTilt = 8; // degrees

    heroCard.addEventListener("pointermove", event => {
      const rect = heroCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      heroCard.style.transform =
        `perspective(900px) rotateX(${(-y * maxTilt).toFixed(2)}deg) ` +
        `rotateY(${(x * maxTilt).toFixed(2)}deg) translateY(-4px)`;
    });

    heroCard.addEventListener("pointerleave", () => {
      heroCard.style.transform = "";
    });
  }
})();


/* =========================================
   THEME TOGGLE (dark / light)
========================================= */

(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    // colour used by the animated particle background
    window.particleRGB = theme === "light" ? "10, 132, 181" : "57, 197, 244";

    if (button) {
      const next = theme === "light" ? "dark" : "light";
      button.setAttribute("aria-label", `Switch to ${next} mode`);
      button.setAttribute("title", `Switch to ${next} mode`);
    }
  }

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  if (button) {
    button.addEventListener("click", () => {
      const next =
        root.getAttribute("data-theme") === "light" ? "dark" : "light";

      // enable smooth colour fade for a moment
      root.classList.add("theme-transition");
      applyTheme(next);

      try {
        localStorage.setItem("theme", next);
      } catch (e) {}

      setTimeout(() => root.classList.remove("theme-transition"), 400);
    });
  }
})();


/* =========================================
   FLOATING DATA-SCIENCE ICONS (background)
========================================= */

(() => {
  const canvas = document.getElementById("network-canvas");
  if (!canvas) return;

  // Boxicons classes (icons) and short code/tool labels (text)
  const items = [
    { icon: "bxl-python" },
    { icon: "bx-data" },
    { icon: "bx-bar-chart-alt-2" },
    { icon: "bx-line-chart" },
    { icon: "bx-pie-chart-alt-2" },
    { icon: "bx-code-alt" },
    { icon: "bx-terminal" },
    { icon: "bx-table" },
    { icon: "bx-network-chart" },
    { icon: "bx-chip" },
    { icon: "bx-cloud" },
    { icon: "bx-analyse" },
    { icon: "bxl-javascript" },
    { icon: "bxl-github" },
    { text: "SQL" },
    { text: "Py" },
    { text: "R" },
    { text: "BI" },
    { text: "AI" },
    { text: "ML" },
    { text: "CSV" },
    { text: "{ }" },
    { text: "</>" },
    { text: "SELECT *" }
  ];

  const small = window.innerWidth < 700;
  const count = small ? 12 : 20;

  const container = document.createElement("div");
  container.className = "floating-icons";
  container.setAttribute("aria-hidden", "true");

  // fixed shuffle so every load looks varied but evenly spread
  const pool = items
    .map(item => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(entry => entry.item);

  for (let i = 0; i < count; i++) {
    const item = pool[i % pool.length];
    const near = Math.random() > 0.55;

    const el = document.createElement("span");
    el.className = `bg-float ${near ? "near" : "far"}`;

    const size = near
      ? 34 + Math.random() * 20
      : 18 + Math.random() * 12;

    const duration = near
      ? 24 + Math.random() * 16
      : 36 + Math.random() * 22;

    el.style.setProperty("--left", `${((i + Math.random() * 0.8) / count) * 100}%`);
    el.style.setProperty("--dur", `${duration.toFixed(1)}s`);
    // negative delay = already mid-flight when the page loads
    el.style.setProperty("--delay", `${(-Math.random() * duration).toFixed(1)}s`);
    el.style.setProperty("--drift", `${(Math.random() * 120 - 60).toFixed(0)}px`);
    el.style.setProperty("--rot", `${(Math.random() * 50 - 25).toFixed(0)}deg`);
    el.style.setProperty("--static-top", `${(10 + Math.random() * 80).toFixed(0)}%`);
    el.style.fontSize = `${size.toFixed(0)}px`;

    if (item.icon) {
      const icon = document.createElement("i");
      icon.className = `bx ${item.icon}`;
      el.appendChild(icon);
    } else {
      el.textContent = item.text;
    }

    container.appendChild(el);
  }

  canvas.insertAdjacentElement("afterend", container);
})();