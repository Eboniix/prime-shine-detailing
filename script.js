const siteConfig = {
  businessName: "Prime Shine Detailing",
  slogan: "Luxury auto detailing with precise correction, refined interiors, and protection that lasts.",
  phoneDisplay: "(918) 555-0184",
  phoneHref: "+19185550184",
  email: "schedule@primeshinedetailing.com",
  location: "4812 S Peoria Avenue, Tulsa, OK 74105",
  hours: "Mon-Fri, 8:00 AM - 6:00 PM; Sat, 9:00 AM - 4:00 PM",
  bookingLink: "#contact",
  colors: {
    background: "#f6f5f0",
    surface: "#ece7dc",
    ink: "#13171c",
    primary: "#0a5158",
    primaryDark: "#08383d",
    accent: "#c99a42"
  },
  about:
    "Prime Shine Detailing helps Tulsa drivers protect their investment and enjoy a vehicle that feels fresh again. Every appointment starts with a careful inspection, a clear service plan, and professional products matched to your paint, interior, and schedule.",
  footerText:
    "Luxury auto detailing in Tulsa, Oklahoma for daily drivers, weekend vehicles, and professional fleets.",
  services: [
    {
      icon: "01",
      title: "Exterior Detail",
      description:
        "A refined exterior service with foam wash, wheel cleaning, paint-safe decontamination, gloss enhancement, and dressed tires."
    },
    {
      icon: "02",
      title: "Interior Reset",
      description:
        "A cabin refresh with deep vacuuming, steam cleaning, trim care, glass cleaning, and odor treatment."
    },
    {
      icon: "03",
      title: "Paint Correction",
      description:
        "Machine polishing that reduces light swirls, restores depth, and brings crisp reflections back to your paint."
    },
    {
      icon: "04",
      title: "Ceramic Protection",
      description:
        "Premium paint protection that adds slickness, water beading, UV resistance, and easier maintenance washes."
    },
    {
      icon: "05",
      title: "Fleet Cleaning",
      description:
        "Scheduled cleaning for work trucks, service vans, sales vehicles, and local business fleets."
    },
    {
      icon: "06",
      title: "Mobile Service",
      description:
        "Professional detailing at your home or workplace with appointment windows that fit around your day."
    }
  ],
  packages: [
    {
      name: "Express Refresh",
      price: "$99+",
      time: "Great for maintenance",
      description: "A polished maintenance service for vehicles that need a clean weekly or monthly reset.",
      features: ["Hand wash", "Wheel and tire cleaning", "Interior vacuum", "Glass cleaning"]
    },
    {
      name: "Signature Detail",
      price: "$229+",
      time: "Most popular",
      description: "A complete inside-and-out detail for drivers who want the vehicle to feel new again.",
      featured: true,
      features: [
        "Foam wash and wheel detail",
        "Interior steam cleaning",
        "Paint gloss enhancer",
        "Door jambs and trim"
      ]
    },
    {
      name: "Showroom Package",
      price: "$499+",
      time: "Best for premium results",
      description: "A premium service for vehicles that deserve restored gloss, deeper cleaning, and durable protection.",
      features: [
        "One-step polish",
        "Paint decontamination",
        "Ceramic sealant",
        "Full interior detail"
      ]
    }
  ],
  reviews: [
    {
      name: "Marcus T.",
      text:
        "My truck looked better than it has in years. The booking was easy, the price was clear, and the interior was spotless."
    },
    {
      name: "Jenna R.",
      text:
        "They removed stains I thought were permanent and brought real depth back to the paint. The whole car felt brand new."
    },
    {
      name: "Caleb M.",
      text:
        "Fast replies, professional work, and a really smooth appointment. You can tell they care about the small details."
    }
  ],
  faqs: [
    {
      question: "How long does a detail take?",
      answer:
        "Most maintenance details take 1.5 to 3 hours. Larger vehicles, heavy interiors, and paint correction appointments can take longer."
    },
    {
      question: "Do you need access to water or power?",
      answer:
        "For mobile appointments, access to water and power is preferred. If that is not available, let us know when booking and we will confirm the best option."
    },
    {
      question: "Can you remove every stain or scratch?",
      answer:
        "Many stains and paint defects can be improved, but results depend on the material, age, and depth of the damage."
    },
    {
      question: "How do I book?",
      answer:
        "Call, email, or submit the appointment form. We will confirm the best package, quote range, and next available appointment times."
    }
  ]
};

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
}

function setLink(selector, href, label) {
  document.querySelectorAll(selector).forEach((element) => {
    element.href = href;
    if (label) {
      element.textContent = label;
    }
  });
}

function applyColors(colors) {
  const root = document.documentElement;
  root.style.setProperty("--bg", colors.background);
  root.style.setProperty("--surface", colors.surface);
  root.style.setProperty("--ink", colors.ink);
  root.style.setProperty("--primary", colors.primary);
  root.style.setProperty("--primary-dark", colors.primaryDark);
  root.style.setProperty("--accent", colors.accent);
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function renderServices(services) {
  const container = document.querySelector("[data-services]");
  container.innerHTML = services
    .map(
      (service) => `
        <article class="service-card">
          <span class="service-icon">${service.icon}</span>
          <h3>${service.title}</h3>
          <p>${service.description}</p>
        </article>
      `
    )
    .join("");
}

function renderPackages(packages) {
  const container = document.querySelector("[data-packages]");
  container.innerHTML = packages
    .map(
      (item) => `
        <article class="price-card ${item.featured ? "featured" : ""}">
          ${item.featured ? '<span class="badge">Most Booked</span>' : ""}
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <strong class="price">${item.price}</strong>
          <span class="price-time">${item.time}</span>
          <ul>
            ${item.features.map((feature) => `<li>${feature}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderReviews(reviews) {
  const container = document.querySelector("[data-reviews]");
  container.innerHTML = reviews
    .map(
      (review) => `
        <article class="review-card">
          <div class="stars" aria-label="5 star review">5.0 rating</div>
          <p>"${review.text}"</p>
          <strong class="review-author">${review.name}</strong>
        </article>
      `
    )
    .join("");
}

function renderFaqs(faqs) {
  const container = document.querySelector("[data-faqs]");
  container.innerHTML = faqs
    .map(
      (faq) => `
        <details class="faq-item">
          <summary>${faq.question}</summary>
          <p>${faq.answer}</p>
        </details>
      `
    )
    .join("");
}

function initSite(config) {
  document.title = config.businessName;
  applyColors(config.colors);
  setText("[data-business-name]", config.businessName);
  setText("[data-brand-initials]", getInitials(config.businessName));
  setText("[data-slogan]", config.slogan);
  setText("[data-phone]", config.phoneDisplay);
  setText("[data-email]", config.email);
  setText("[data-location]", config.location);
  setText("[data-hours]", config.hours);
  setText("[data-about]", config.about);
  setText("[data-footer-text]", config.footerText);
  setLink("[data-phone-link]", `tel:${config.phoneHref}`);
  setLink(".hero-actions [data-phone-link]", `tel:${config.phoneHref}`, `Call ${config.phoneDisplay}`);
  setLink("[data-email-link]", `mailto:${config.email}`);
  setLink("[data-booking-link]", config.bookingLink);
  setupContactForm(config);
  renderServices(config.services);
  renderPackages(config.packages);
  renderReviews(config.reviews);
  renderFaqs(config.faqs);
  setupBookingScroll();
}

function setupContactForm(config) {
  const form = document.querySelector(".contact-form");
  if (!form) {
    return;
  }
  form.action = `mailto:${config.email}`;
  form.addEventListener("submit", () => {
    const button = form.querySelector("button[type='submit']");
    if (button) {
      button.textContent = "Opening Email";
    }
  });
}

function setupBookingScroll() {
  document.querySelectorAll("[data-booking-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector("#contact");
      if (!target) {
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstField = target.querySelector("input[name='name']");
      window.setTimeout(() => firstField?.focus({ preventScroll: true }), 450);
      history.replaceState(null, "", "#contact");
    });
  });
}

initSite(siteConfig);
