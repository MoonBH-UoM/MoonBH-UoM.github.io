const content = window.siteContent;

const byId = (id) => document.getElementById(id);

const createNode = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text) {
    node.textContent = text;
  }
  return node;
};

const createLink = (label, href, className = "") => {
  const link = createNode("a", className, label);
  link.href = href;
  if (href.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  return link;
};

const hideIfEmpty = (element, shouldHide) => {
  if (element && shouldHide) {
    element.style.display = "none";
  }
};

const renderHero = () => {
  byId("hero-tagline").textContent = content.profile.tagline;
  byId("hero-name").textContent = content.profile.name;
  byId("hero-role").textContent = content.profile.role;
  byId("hero-summary").textContent = content.profile.summary;

  const currentFocus = byId("current-focus");
  const portraitNote = currentFocus?.closest(".portrait-note");
  if (content.profile.currentFocus) {
    currentFocus.textContent = content.profile.currentFocus;
  } else {
    hideIfEmpty(portraitNote, true);
  }

  const links = [
    { label: "Email", href: `mailto:${content.profile.email}` },
    { label: "GitHub", href: content.profile.github },
    { label: "LinkedIn", href: content.profile.linkedin },
    { label: "CV", href: content.profile.cv }
  ];

  const heroLinks = byId("hero-links");
  links.forEach(({ label, href }) => {
    heroLinks.appendChild(createLink(label, href, "button-link"));
  });

  const pillList = byId("hero-pills");
  if (Array.isArray(content.heroPills) && content.heroPills.length > 0) {
    content.heroPills.forEach((pill) => {
      pillList.appendChild(createNode("li", "hero-pill", pill));
    });
  } else {
    hideIfEmpty(pillList, true);
  }
};

const renderCustomMessage = () => {
  const banner = byId("custom-message");
  const heading = createNode("h2", "", content.customMessage.heading);
  const body = createNode("p", "", content.customMessage.body);
  banner.append(heading, body);
};

const renderAbout = () => {
  const about = byId("about-content");
  content.about.forEach((paragraph) => {
    about.appendChild(createNode("p", "", paragraph));
  });

  const interests = byId("research-interests");
  content.interests.forEach((item) => {
    interests.appendChild(createNode("span", "interest-pill", item));
  });
};

const renderResearch = () => {
  const wrapper = byId("research-highlights");
  content.researchHighlights.forEach((item) => {
    const card = createNode("article", "info-card");
    card.append(
      createNode("h3", "", item.title),
      createNode("p", "", item.text)
    );
    wrapper.appendChild(card);
  });
};

const renderExperience = () => {
  const wrapper = byId("experience-list");
  content.experience.forEach((item) => {
    const entry = createNode("article", "timeline-item");
    const top = createNode("div", "timeline-top");
    top.append(
      createNode("h3", "", item.title),
      createNode("span", "timeline-date", item.date)
    );

    entry.append(
      top,
      createNode("p", "timeline-place", item.place),
      createNode("p", "", item.details)
    );

    wrapper.appendChild(entry);
  });
};

const renderPublications = () => {
  const wrapper = byId("publication-list");
  content.publications.forEach((item) => {
    const row = createNode("article", "publication-item");
    row.appendChild(createNode("p", "", item));
    wrapper.appendChild(row);
  });
};

const renderNews = () => {
  const wrapper = byId("news-list");
  content.news.forEach((item) => {
    const row = createNode("article", "news-item");
    row.append(
      createNode("span", "news-date", item.date),
      createNode("p", "", item.text)
    );
    wrapper.appendChild(row);
  });
};

const renderEducation = () => {
  const wrapper = byId("education-list");
  content.education.forEach((item) => {
    const row = createNode("article", "mini-item");
    row.append(
      createNode("h3", "", item.degree),
      createNode("p", "mini-item-subtitle", item.school),
      createNode("p", "mini-item-date", item.date)
    );

    if (item.extra) {
      row.appendChild(createNode("p", "mini-item-extra", item.extra));
    }

    wrapper.appendChild(row);
  });
};

const renderSkills = () => {
  const wrapper = byId("skills-groups");
  if (!Array.isArray(content.skills) || content.skills.length === 0) {
    hideIfEmpty(wrapper?.closest(".panel"), true);
    return;
  }

  content.skills.forEach((group) => {
    const section = createNode("section", "skills-group");
    section.appendChild(createNode("h3", "", group.label));

    const list = createNode("div", "skill-pill-list");
    group.items.forEach((item) => {
      list.appendChild(createNode("span", "skill-pill", item));
    });

    section.appendChild(list);
    wrapper.appendChild(section);
  });
};

const renderContact = () => {
  const wrapper = byId("contact-block");
  content.contact.forEach((item) => {
    const row = createNode("div", "contact-row");
    row.appendChild(createNode("span", "contact-label", item.label));

    if (item.href) {
      row.appendChild(createLink(item.value, item.href, "contact-link"));
    } else {
      row.appendChild(createNode("span", "contact-value", item.value));
    }

    wrapper.appendChild(row);
  });
};

const setupRevealAnimation = () => {
  const items = document.querySelectorAll(
    ".hero-copy, .portrait-card, .feature-banner, .panel, .info-card, .timeline-item, .publication-item, .news-item, .mini-item, .skills-group"
  );

  items.forEach((item, index) => {
    item.dataset.reveal = "true";
    item.style.setProperty("--reveal-delay", `${Math.min(index * 60, 320)}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
};

renderHero();
renderCustomMessage();
renderAbout();
renderResearch();
renderExperience();
renderPublications();
renderNews();
renderEducation();
renderSkills();
renderContact();
setupRevealAnimation();
