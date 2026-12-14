"use strict";

(function () {
  const content = window.AHK_CONTENT;
  const SVG = "http://www.w3.org/2000/svg";
  const state = {
    lang: document.documentElement.lang === "en" ? "en" : "ar",
    inquiry: null,
    showcaseTrigger: null
  };
  const nav = document.getElementById("site-nav");
  const SITE_ORIGIN = "https://ahk-yemen.github.io/";

  const ICON_PATHS = {
    facebook: ["M14 7h3V4h-3c-2 0-3.2 1.3-3.2 3.2V9H8v3h2.8v8h3v-8H17l.5-3h-3.7V7.6c0-.4.3-.6.7-.6z"],
    x: ["M5 5l14 14", "M19 5 5 19"],
    linkedin: ["M6 10v8", "M6 6.5v.2", "M11 18v-5.2c0-1.6 2.2-1.8 2.2 0V18", "M11 10v8", "M16.2 18v-4.2c0-2 2.6-2.2 2.6.2V18"],
    tiktok: ["M10 16.5a2.2 2.2 0 1 0 2.2 2.2V7.2l6.2-1.5v5.2", "M18.4 13.2a2.2 2.2 0 1 0 2.2 2.2V6"],
    threads: ["M12 4.8a7.2 7.2 0 1 0 0 14.4 7.2 7.2 0 0 0 0-14.4z", "M9.4 12.2c.3-1.5 1.3-2.5 2.8-2.5 1.7 0 2.6 1.1 2.6 2.6 0 2.2-1.5 3.4-3.5 3.4-.8 0-1.5-.2-2.1-.6"],
    techline: ["M4.5 16.5 12 6.5l7.5 10", "M8.2 16.5h7.6"],
    store: [
      "M4 6h2.2l1.5 9.2h9.8l1.8-6.4H8",
      "M9.2 19.2a1.1 1.1 0 1 0 0.02 0",
      "M16.4 19.2a1.1 1.1 0 1 0 0.02 0"
    ],
    services: ["M4 7h16", "M4 12h16", "M4 17h10"],
    products: ["M7 4h10v16H7z", "M10 8h4", "M10 12h4"],
    command: ["M4 7h16v10H4z", "M8 7V5.8A1.8 1.8 0 0 1 9.8 4h4.4A1.8 1.8 0 0 1 16 5.8V7", "M9 12h6", "M9 15h4"],
    launch: ["M12 19V9", "M8.5 12.5 12 9l3.5 3.5", "M6 19h12", "M7.5 7.5c2-3 7-3 9 0"],
    portfolio: ["M5 8h14v11H5z", "M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8", "M5 12h14"],
    web: ["M4 7h16v11H4z", "M4 10h16", "M8 7v3", "M12 13h4"],
    automation: ["M5 12h3l2-5 3 10 2-5h4", "M5 18h14"],
    ai: ["M12 4.5v2", "M12 17.5v2", "M4.5 12h2", "M17.5 12h2", "M7 7l1.4 1.4", "M15.6 15.6 17 17", "M17 7l-1.4 1.4", "M8.4 15.6 7 17", "M12 9.2a2.8 2.8 0 1 0 0.02 0"],
    dashboard: ["M4 5h7v7H4z", "M13 5h7v4h-7z", "M13 11h7v8h-7z", "M4 14h7v5H4z"],
    tools: ["M14.5 5.5 18.5 9.5", "M8 15l-3 3", "M10.2 6.8a3.2 3.2 0 0 1 4.5 4.5L9 17H7v-2l5.7-5.7"]
  };

  function ui(path) {
    const parts = path.split(".");
    let node = content && content.ui ? content.ui[state.lang] : null;
    for (let i = 0; i < parts.length; i += 1) node = node ? node[parts[i]] : "";
    return typeof node === "string" ? node : "";
  }

  function text(value) {
    if (value == null) return "";
    if (typeof value === "string") return value.trim();
    const picked = value[state.lang] || value.ar || value.en || "";
    return typeof picked === "string" ? picked.trim() : "";
  }

  function safeUrl(value) {
    if (!value || typeof value !== "string") return "";
    const raw = value.trim();
    if (!raw || raw.length > 500 || raw.indexOf("//") === 0) return "";
    if (/^(assets|images)\//i.test(raw) && !/\\|\s|javascript:/i.test(raw)) return raw;
    try {
      const parsed = new URL(raw, window.location.href);
      if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:" || parsed.protocol === "tel:") {
        return raw;
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  function isWebLink(url) {
    return /^https?:/i.test(url);
  }

  function iconSvg(id) {
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("icon");
    (ICON_PATHS[id] || ICON_PATHS.techline).forEach(function (d) {
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.7");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
    });
    return svg;
  }

  function externalize(anchor) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    const hint = document.createElement("span");
    hint.className = "sr-only";
    hint.textContent = " (" + ui("external") + ")";
    anchor.append(hint);
  }

  function fillStaticText() {
    document.querySelectorAll("[data-t]").forEach(function (node) {
      const value = ui(node.getAttribute("data-t"));
      if (value) node.textContent = value;
    });
  }

  function renderEcosystem() {
    const eco = content.ecosystem || {};
    const headline = document.getElementById("ecosystem-headline");
    if (headline) headline.textContent = text(eco.headline) || ui("ecosystem.headline");
    const note = document.getElementById("marketing-note");
    if (note) {
      const noteText = text(eco.marketingNote);
      note.textContent = noteText;
      note.hidden = !noteText;
    }
    const root = document.getElementById("tracks-root");
    if (!root) return;
    root.replaceChildren();
    (eco.tracks || []).forEach(function (track) {
      const card = document.createElement("article");
      card.className = "card work-card track-card";
      const mark = document.createElement("div");
      mark.className = "track-icon";
      mark.setAttribute("aria-hidden", "true");
      mark.append(iconSvg(track.icon || "techline"));
      card.append(mark);
      const heading = document.createElement("h3");
      heading.textContent = text(track.title);
      if (/[A-Za-z]/.test(heading.textContent) && !/[\u0600-\u06FF]/.test(heading.textContent)) {
        heading.lang = "en";
        heading.dir = "ltr";
      }
      card.append(heading);
      const status = text(track.status);
      if (status) {
        const pill = document.createElement("p");
        pill.className = "pill";
        pill.textContent = status;
        card.append(pill);
      }
      const summary = text(track.summary);
      if (summary) {
        const body = document.createElement("p");
        body.textContent = summary;
        card.append(body);
      }
      const href = track.href || "";
      if (href && /^#[\w-]+$/.test(href)) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = ui("ecosystem.open");
        card.append(link);
      }
      root.append(card);
    });
  }

  function renderServices() {
    const notice = document.getElementById("services-notice");
    if (notice) {
      const note = content.services ? text(content.services.notice) : "";
      notice.textContent = note;
      notice.hidden = !note;
    }
    const root = document.getElementById("services-root");
    if (!root) return;
    root.replaceChildren();
    const items = content.services && content.services.items ? content.services.items : [];
    items.forEach(function (item) {
      root.append(serviceCard(item));
    });
  }

  function serviceCard(item) {
    const card = document.createElement("article");
    card.className = "card showcase-card service-card";
    const mark = document.createElement("div");
    mark.className = "showcase-icon";
    mark.setAttribute("aria-hidden", "true");
    mark.append(iconSvg(item.icon || "services"));
    const heading = document.createElement("h3");
    heading.textContent = text(item.title);
    markLatin(heading);
    const summary = document.createElement("p");
    summary.textContent = text(item.summary);
    const details = document.createElement("button");
    details.type = "button";
    details.className = "btn btn-line showcase-open";
    details.textContent = ui("services.details");
    details.addEventListener("click", function () {
      openShowcase("service", item, details);
    });
    card.append(mark, heading, summary, details);
    return card;
  }

  function productCard(item) {
    const card = document.createElement("article");
    const statusKey = item.statusKey === "published" ? "published" : "development";
    card.className = "card showcase-card product-card is-" + statusKey;
    const status = document.createElement("p");
    status.className = "status-bar status-" + statusKey;
    const dot = document.createElement("span");
    dot.className = "status-dot";
    dot.setAttribute("aria-hidden", "true");
    const statusText = document.createElement("span");
    statusText.textContent = ui("products.status." + statusKey);
    status.append(dot, statusText);
    const mark = document.createElement("div");
    mark.className = "showcase-icon";
    mark.setAttribute("aria-hidden", "true");
    mark.append(iconSvg(item.icon || "products"));
    const heading = document.createElement("h3");
    heading.textContent = text(item.title);
    markLatin(heading);
    const tagline = document.createElement("p");
    tagline.textContent = text(item.tagline) || text(item.summary);
    const actions = document.createElement("div");
    actions.className = "showcase-actions";
    const details = document.createElement("button");
    details.type = "button";
    details.className = "btn btn-line showcase-open";
    details.textContent = ui("products.details");
    details.addEventListener("click", function () {
      openShowcase("product", item, details);
    });
    actions.append(details);
    const href = safeUrl(item.url);
    if (href && statusKey === "published") {
      const visit = document.createElement("a");
      visit.className = "btn btn-solid";
      visit.href = href;
      visit.textContent = ui("products.visit");
      if (isWebLink(href)) externalize(visit);
      actions.append(visit);
    }
    card.append(status, mark, heading, tagline, actions);
    return card;
  }

  function appendDetailBlock(parent, label, bodyText) {
    if (!bodyText) return;
    const block = document.createElement("section");
    block.className = "showcase-block";
    const head = document.createElement("h3");
    head.textContent = label;
    const body = document.createElement("p");
    body.textContent = bodyText;
    block.append(head, body);
    parent.append(block);
  }

  function appendDetailList(parent, label, items, className) {
    const values = (items || []).map(function (entry) { return text(entry); }).filter(Boolean);
    if (!values.length) return;
    const block = document.createElement("section");
    block.className = "showcase-block" + (className ? " " + className : "");
    const head = document.createElement("h3");
    head.textContent = label;
    const list = document.createElement("ul");
    values.forEach(function (value) {
      const li = document.createElement("li");
      li.textContent = value;
      list.append(li);
    });
    block.append(head, list);
    parent.append(block);
  }

  function openShowcase(kind, item, trigger) {
    const dialog = document.getElementById("showcase-dialog");
    const title = document.getElementById("showcase-dialog-title");
    const note = document.getElementById("showcase-dialog-note");
    const body = document.getElementById("showcase-dialog-body");
    const actions = document.getElementById("showcase-dialog-actions");
    const closeBtn = document.getElementById("showcase-close");
    if (!dialog || !title || !body || !actions) return;
    state.showcaseTrigger = trigger || null;
    const isProduct = kind === "product";
    title.textContent = text(item.title);
    markLatin(title);
    if (closeBtn) closeBtn.textContent = ui(isProduct ? "products.close" : "services.close");
    if (note) note.textContent = ui(isProduct ? "products.dialogNote" : "services.dialogNote");
    body.replaceChildren();
    if (isProduct) {
      const statusKey = item.statusKey === "published" ? "published" : "development";
      const status = document.createElement("p");
      status.className = "status-bar status-" + statusKey;
      const dot = document.createElement("span");
      dot.className = "status-dot";
      dot.setAttribute("aria-hidden", "true");
      const statusText = document.createElement("span");
      statusText.textContent = ui("products.status." + statusKey);
      status.append(dot, statusText);
      body.append(status);
      appendDetailBlock(body, ui("products.problem"), text(item.problem));
      appendDetailBlock(body, ui("products.solution"), text(item.solution));
      appendDetailList(body, ui("products.features"), item.features, "is-current");
      appendDetailList(body, ui("products.planned"), item.planned, "is-planned");
      if (item.modules && item.modules.length) {
        const block = document.createElement("section");
        block.className = "showcase-block";
        const head = document.createElement("h3");
        head.textContent = ui("products.modules");
        block.append(head);
        item.modules.forEach(function (mod) {
          const sub = document.createElement("div");
          sub.className = "module-card";
          const modTitle = document.createElement("h4");
          modTitle.textContent = text(mod.title);
          markLatin(modTitle);
          const modDetail = document.createElement("p");
          modDetail.textContent = text(mod.detail);
          sub.append(modTitle, modDetail);
          block.append(sub);
        });
        body.append(block);
      }
      const imageSrc = safeUrl(item.image);
      if (imageSrc) {
        const figure = document.createElement("figure");
        figure.className = "showcase-figure";
        const img = document.createElement("img");
        img.src = imageSrc;
        img.alt = text(item.title);
        img.loading = "lazy";
        img.decoding = "async";
        figure.append(img);
        body.append(figure);
      }
    } else {
      const summary = text(item.summary);
      if (summary) {
        const intro = document.createElement("p");
        intro.className = "showcase-lead";
        intro.textContent = summary;
        body.append(intro);
      }
      appendDetailBlock(body, ui("services.problem"), text(item.problem));
      appendDetailList(body, ui("services.examples"), item.examples);
      appendDetailBlock(body, ui("services.value"), text(item.value));
    }
    actions.replaceChildren();
    const inquire = document.createElement("button");
    inquire.type = "button";
    inquire.className = "btn btn-solid";
    inquire.textContent = ui(isProduct ? "products.inquire" : "services.inquire");
    inquire.addEventListener("click", function () {
      setInquiry({
        kind: kind,
        id: item.id || "",
        label: text(item.title)
      });
      closeShowcase();
      setTimeout(function () {
        if (location.hash !== "#contact") location.hash = "#contact";
        else {
          const contact = document.getElementById("contact");
          if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 0);
    });
    actions.append(inquire);
    if (isProduct) {
      const href = safeUrl(item.url);
      if (href && item.statusKey === "published") {
        const visit = document.createElement("a");
        visit.className = "btn btn-line";
        visit.href = href;
        visit.textContent = ui("products.visit");
        if (isWebLink(href)) externalize(visit);
        actions.append(visit);
      }
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("dialog-open");
  }

  function closeShowcase() {
    const dialog = document.getElementById("showcase-dialog");
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  }

  function setInquiry(payload) {
    state.inquiry = payload && payload.label ? payload : null;
    renderInquiry();
  }

  function renderInquiry() {
    const banner = document.getElementById("inquiry-banner");
    if (!banner) return;
    banner.replaceChildren();
    if (!state.inquiry || !state.inquiry.label) {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;
    const label = document.createElement("p");
    const prefix = document.createElement("span");
    prefix.textContent = ui("inquiry.label") + ": ";
    const topic = document.createElement("strong");
    topic.textContent = state.inquiry.label;
    markLatin(topic);
    label.append(prefix, topic);
    const hint = document.createElement("p");
    hint.className = "inquiry-hint";
    hint.textContent = ui("inquiry.hint");
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "btn btn-line";
    clear.textContent = ui("inquiry.clear");
    clear.addEventListener("click", function () {
      setInquiry(null);
    });
    banner.append(label, hint, clear);
  }

  function openLightbox(src, alt) {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    if (!box || !img || !src) return;
    img.src = src;
    img.alt = alt || "";
    box.hidden = false;
    document.body.classList.add("lightbox-open");
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    if (!box) return;
    box.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (img) {
      img.removeAttribute("src");
      img.alt = "";
    }
  }

  function renderGallery() {
    const block = document.getElementById("gallery-block");
    const root = document.getElementById("gallery-root");
    const enabled = content.galleryEnabled === true;
    if (block) block.hidden = !enabled;
    if (!root) return;
    root.replaceChildren();
    if (!enabled) return;
    (content.gallery || []).forEach(function (item) {
      const card = document.createElement("article");
      card.className = "card work-card gallery-card";
      const imageSrc = safeUrl(item.image);
      if (imageSrc) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-thumb";
        button.setAttribute("aria-label", ui("gallery.zoom") + ": " + text(item.title));
        const img = document.createElement("img");
        img.src = imageSrc;
        img.alt = text(item.imageAlt) || text(item.title);
        img.loading = "lazy";
        img.decoding = "async";
        if (item.width) img.width = item.width;
        if (item.height) img.height = item.height;
        button.append(img);
        button.addEventListener("click", function () {
          openLightbox(imageSrc, img.alt);
        });
        card.append(button);
      }
      const heading = document.createElement("h3");
      heading.textContent = text(item.title);
      if (/[A-Za-z]/.test(heading.textContent) && !/[\u0600-\u06FF]/.test(heading.textContent)) {
        heading.lang = "en";
        heading.dir = "ltr";
      }
      card.append(heading);
      const status = text(item.status);
      if (status) {
        const pill = document.createElement("p");
        pill.className = "pill";
        pill.textContent = status;
        card.append(pill);
      }
      const summary = text(item.summary);
      if (summary) {
        const body = document.createElement("p");
        body.textContent = summary;
        card.append(body);
      }
      root.append(card);
    });
  }

  function renderProducts() {
    const root = document.getElementById("products-root");
    if (!root) return;
    root.replaceChildren();
    (content.products || []).forEach(function (item) {
      if (!text(item.title)) return;
      root.append(productCard(item));
    });
  }

  function setMeta() {
    document.title = ui("meta.title");
    const description = ui("meta.description");
    const desc = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const ogImage = document.querySelector('meta[property="og:image"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const imageUrl = SITE_ORIGIN + "assets/images/opt/profile.jpg";
    if (desc) desc.setAttribute("content", description);
    if (ogTitle) ogTitle.setAttribute("content", ui("meta.title"));
    if (ogDesc) ogDesc.setAttribute("content", description);
    if (ogLocale) ogLocale.setAttribute("content", state.lang === "ar" ? "ar_AR" : "en_US");
    if (ogUrl) ogUrl.setAttribute("content", SITE_ORIGIN);
    if (ogImage) ogImage.setAttribute("content", imageUrl);
    if (twitterTitle) twitterTitle.setAttribute("content", ui("meta.title"));
    if (twitterDesc) twitterDesc.setAttribute("content", description);
    if (twitterImage) twitterImage.setAttribute("content", imageUrl);
    if (themeColor) {
      themeColor.setAttribute("content", document.documentElement.dataset.theme === "dark" ? "#101010" : "#F5F1E8");
    }
    nav.setAttribute("aria-label", ui("nav.label"));
    document.getElementById("lang-switch").setAttribute("aria-label", ui("langGroup"));
    renderSchema(description, imageUrl);
  }

  function renderSchema(description, imageUrl) {
    const node = document.getElementById("schema-jsonld");
    if (!node || !content.profile) return;
    const profile = content.profile;
    const sameAs = (profile.social || []).map(function (entry) {
      return safeUrl(entry.url);
    }).filter(Boolean);
    const person = {
      "@type": "Person",
      "@id": SITE_ORIGIN + "#person",
      name: text(profile.name),
      alternateName: profile.signature || text(profile.identity),
      jobTitle: text(profile.title),
      image: imageUrl,
      url: SITE_ORIGIN,
      worksFor: {
        "@type": "Organization",
        name: text(profile.employer)
      }
    };
    if (sameAs.length) person.sameAs = sameAs;
    const website = {
      "@type": "WebSite",
      "@id": SITE_ORIGIN + "#website",
      name: "AHK Personal Portfolio",
      url: SITE_ORIGIN,
      description: description,
      inLanguage: ["ar", "en"],
      publisher: { "@id": SITE_ORIGIN + "#person" }
    };
    node.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [person, website]
    });
  }

  function renderIdentity() {
    const profile = content.profile;
    const primary = state.lang;
    const secondary = primary === "ar" ? "en" : "ar";
    const name = document.getElementById("person-name");
    const alt = document.getElementById("person-name-alt");
    name.textContent = profile.name[primary] || "";
    name.lang = primary;
    name.dir = primary === "ar" ? "rtl" : "ltr";
    alt.textContent = profile.name[secondary] || "";
    alt.lang = secondary;
    alt.dir = secondary === "ar" ? "rtl" : "ltr";
    const employer = document.getElementById("employer-line");
    if (employer) employer.textContent = text(profile.employer);
    const since = document.getElementById("career-since");
    if (since) since.textContent = text(profile.since);
    document.getElementById("person-title-ar").textContent = profile.title.ar;
    document.getElementById("person-title-en").textContent = profile.title.en;
    document.getElementById("hero-slogan").textContent = text(profile.headline);
    document.getElementById("hero-summary").textContent = text(profile.summary);
    const signature = text(profile.signature) || text(profile.identity);
    document.getElementById("brand-name").textContent = signature;
    document.getElementById("footer-name").textContent = signature;
    document.getElementById("year").textContent = String(new Date().getFullYear());
    const photo = document.getElementById("portrait-img");
    if (photo) photo.alt = text(profile.photoAlt) || text(profile.name);
  }

  function renderAbout() {
    const root = document.getElementById("about-prose");
    root.replaceChildren();
    const paragraphs = content.about && content.about.paragraphs ? content.about.paragraphs[state.lang] : [];
    (paragraphs || []).forEach(function (paragraph) {
      if (!paragraph) return;
      const p = document.createElement("p");
      p.textContent = paragraph;
      root.append(p);
    });
  }

  function renderFocus() {
    const root = document.getElementById("focus-root");
    root.replaceChildren();
    const grid = document.createElement("div");
    grid.className = "domain-grid";
    (content.focus || []).forEach(function (group) {
      const card = document.createElement("article");
      card.className = "domain";
      const head = document.createElement("div");
      head.className = "group-head";
      const title = document.createElement("h3");
      title.textContent = text(group.label);
      head.append(title);
      const kind = text(group.kind);
      if (kind) {
        const pill = document.createElement("p");
        pill.className = "pill";
        pill.textContent = kind;
        head.append(pill);
      }
      card.append(head);
      const list = document.createElement("ul");
      list.className = "chips";
      (group.items || []).forEach(function (item) {
        const label = text(item.title);
        if (!label) return;
        const li = document.createElement("li");
        li.textContent = label;
        list.append(li);
      });
      card.append(list);
      const note = text(group.note);
      if (note) {
        const paragraph = document.createElement("p");
        paragraph.className = "domain-note";
        paragraph.textContent = note;
        card.append(paragraph);
      }
      grid.append(card);
    });
    root.append(grid);
  }

  function renderCareer() {
    const root = document.getElementById("career-root");
    if (!root) return;
    root.replaceChildren();
    const list = document.createElement("ol");
    list.className = "timeline";
    (content.career || []).forEach(function (item) {
      const entry = document.createElement("li");
      if (item.current) entry.className = "is-current";
      const period = document.createElement("p");
      period.className = "meta";
      period.textContent = text(item.period);
      const heading = document.createElement("h3");
      heading.textContent = text(item.role);
      entry.append(period, heading);
      const organization = text(item.organization);
      if (organization) {
        const org = document.createElement("p");
        org.className = "org";
        org.textContent = organization;
        entry.append(org);
      }
      const status = text(item.status);
      if (status) {
        const pill = document.createElement("p");
        pill.className = "pill";
        pill.textContent = status;
        entry.append(pill);
      }
      const summary = text(item.summary);
      if (summary) {
        const body = document.createElement("p");
        body.textContent = summary;
        entry.append(body);
      }
      list.append(entry);
    });
    root.append(list);
  }

  function renderHighlights() {
    const root = document.getElementById("highlights-root");
    if (!root) return;
    root.replaceChildren();
    (content.highlights || []).forEach(function (item) {
      const card = document.createElement("article");
      card.className = "card work-card";
      const heading = document.createElement("h3");
      heading.textContent = text(item.title);
      const body = document.createElement("p");
      body.textContent = text(item.summary);
      card.append(heading, body);
      root.append(card);
    });
  }

  function renderEducation() {
    const root = document.getElementById("education-root");
    const languages = document.getElementById("language-root");
    const actions = document.getElementById("cv-actions");
    const jump = document.getElementById("cv-jump");
    if (root) {
      root.replaceChildren();
      const prior = (content.education || []).map(function (item) { return text(item.title); }).filter(Boolean);
      if (prior.length) {
        const card = document.createElement("article");
        card.className = "card prior-card";
        const heading = document.createElement("h3");
        heading.textContent = ui("credentials.priorTitle");
        const list = document.createElement("ul");
        list.className = "chips";
        prior.forEach(function (label) {
          const li = document.createElement("li");
          li.textContent = label;
          list.append(li);
        });
        const note = document.createElement("p");
        note.className = "domain-note";
        note.textContent = ui("credentials.priorNote");
        card.append(heading, list, note);
        root.append(card);
      }
    }
    if (languages) {
      languages.replaceChildren();
      (content.languages || []).forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = text(item.name) + ": " + text(item.level);
        languages.append(li);
      });
    }
    if (!actions) return;
    actions.replaceChildren();
    let count = 0;
    (content.documents || []).forEach(function (doc) {
      const href = safeUrl(doc.file);
      if (!href) return;
      count += 1;
      const view = document.createElement("a");
      view.className = "btn btn-line";
      view.href = href;
      view.target = "_blank";
      view.rel = "noopener noreferrer";
      view.textContent = text(doc.view);
      actions.append(view);
      const save = document.createElement("a");
      save.className = "btn btn-solid";
      save.href = href;
      save.setAttribute("download", doc.filename || "");
      save.textContent = text(doc.download);
      actions.append(save);
    });
    if (jump) jump.hidden = count === 0;
    const block = document.getElementById("cv");
    if (block) block.hidden = count === 0;
  }

  const CRED_GROUPS = [
    { id: "qualifications", types: ["academic", "program"] },
    { id: "development", types: ["course"] },
    { id: "participation", types: ["participation"] }
  ];
  const CRED_TYPES = ["academic", "program", "course", "participation"];
  state.credFilters = { type: "", field: "", year: "" };

  function formatUi(path, values) {
    return ui(path).replace(/\{(\w+)\}/g, function (match, key) {
      return values[key] != null ? String(values[key]) : match;
    });
  }

  function markLatin(node) {
    const value = node.textContent;
    if (/[A-Za-z]/.test(value) && !/[\u0600-\u06FF]/.test(value)) {
      node.lang = "en";
      node.dir = "ltr";
    }
  }

  function credYear(item) {
    return typeof item.date === "string" && /^\d{4}/.test(item.date) ? item.date.slice(0, 4) : "";
  }

  function credentialList() {
    return (content.credentials || []).filter(function (item) {
      return text(item.title) && CRED_TYPES.indexOf(item.type) !== -1;
    });
  }

  function byDateDesc(a, b) {
    return String(b.date || "").localeCompare(String(a.date || ""));
  }

  function credentialCard(item) {
    const card = document.createElement("article");
    card.className = "card cred-card";
    card.dataset.type = item.type;
    const pill = document.createElement("p");
    pill.className = "pill";
    pill.textContent = ui("credentials.types." + item.type);
    const heading = document.createElement("h4");
    heading.textContent = text(item.title);
    markLatin(heading);
    card.append(pill, heading);
    const issuerText = item.corporate ? ui("credentials.corporate") : text(item.issuer);
    if (issuerText) {
      const issuer = document.createElement("p");
      issuer.className = "cred-issuer";
      issuer.textContent = issuerText;
      card.append(issuer);
    }
    const bits = [text(item.period) || credYear(item), ui("credentials.fields." + item.field)];
    if (item.count > 1) bits.push(formatUi("credentials.levels", { n: item.count }));
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = bits.filter(Boolean).join(" · ");
    card.append(meta);
    const note = text(item.note);
    if (note) {
      const extra = document.createElement("p");
      extra.className = "domain-note";
      extra.textContent = note;
      card.append(extra);
    }
    const href = safeUrl(item.verify);
    if (href && isWebLink(href)) {
      const link = document.createElement("a");
      link.className = "cred-verify";
      link.href = href;
      link.textContent = ui("credentials.verify");
      externalize(link);
      card.append(link);
    }
    return card;
  }

  function fillSelect(select, options, key) {
    if (!select) return;
    const current = state.credFilters[key];
    select.replaceChildren();
    const all = document.createElement("option");
    all.value = "";
    all.textContent = ui("credentials.all");
    select.append(all);
    options.forEach(function (option) {
      const node = document.createElement("option");
      node.value = option.value;
      node.textContent = option.label;
      select.append(node);
    });
    const valid = options.some(function (option) { return option.value === current; });
    state.credFilters[key] = valid ? current : "";
    select.value = state.credFilters[key];
  }

  function fillCredentialFilters(list) {
    const types = CRED_TYPES.filter(function (type) {
      return list.some(function (item) { return item.type === type; });
    });
    fillSelect(document.getElementById("credentials-filter-type"), types.map(function (type) {
      return { value: type, label: ui("credentials.types." + type) };
    }), "type");
    const fieldOrder = Object.keys((content.ui[state.lang].credentials || {}).fields || {});
    const fields = fieldOrder.filter(function (field) {
      return list.some(function (item) { return item.field === field; });
    });
    fillSelect(document.getElementById("credentials-filter-field"), fields.map(function (field) {
      return { value: field, label: ui("credentials.fields." + field) };
    }), "field");
    const years = [];
    list.forEach(function (item) {
      const year = credYear(item);
      if (year && years.indexOf(year) === -1) years.push(year);
    });
    years.sort(function (a, b) { return b.localeCompare(a); });
    fillSelect(document.getElementById("credentials-filter-year"), years.map(function (year) {
      return { value: year, label: year };
    }), "year");
  }

  function renderCredentialResults() {
    const root = document.getElementById("credentials-results");
    if (!root) return;
    const list = credentialList();
    const filters = state.credFilters;
    const filtered = list.filter(function (item) {
      return (!filters.type || item.type === filters.type) &&
        (!filters.field || item.field === filters.field) &&
        (!filters.year || credYear(item) === filters.year);
    });
    const showing = document.getElementById("credentials-showing");
    if (showing) showing.textContent = formatUi("credentials.showing", { shown: filtered.length, total: list.length });
    root.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "cred-empty";
      empty.textContent = ui("credentials.empty");
      root.append(empty);
      return;
    }
    CRED_GROUPS.forEach(function (group) {
      const items = filtered.filter(function (item) { return group.types.indexOf(item.type) !== -1; }).sort(byDateDesc);
      if (!items.length) return;
      const section = document.createElement("section");
      section.className = "cred-group";
      const heading = document.createElement("h3");
      heading.textContent = ui("credentials.groups." + group.id) + " (" + items.length + ")";
      const grid = document.createElement("div");
      grid.className = "cards cred-modal-grid";
      items.forEach(function (item) { grid.append(credentialCard(item)); });
      section.append(heading, grid);
      root.append(section);
    });
  }

  function renderCredentials() {
    const list = credentialList();
    const featuredRoot = document.getElementById("credentials-featured");
    if (featuredRoot) {
      featuredRoot.replaceChildren();
      list.filter(function (item) { return item.featured > 0; })
        .sort(function (a, b) { return a.featured - b.featured; })
        .slice(0, 6)
        .forEach(function (item) { featuredRoot.append(credentialCard(item)); });
    }
    const certs = list.reduce(function (sum, item) { return sum + (item.count > 1 ? item.count : 1); }, 0);
    const summary = document.getElementById("credentials-summary");
    if (summary) summary.textContent = formatUi("credentials.summary", { cards: list.length, certs: certs });
    const bar = document.querySelector(".cred-bar");
    if (bar) bar.hidden = list.length === 0;
    fillCredentialFilters(list);
    renderCredentialResults();
  }

  function openCredentials() {
    const dialog = document.getElementById("credentials-dialog");
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("dialog-open");
  }

  function closeCredentials() {
    const dialog = document.getElementById("credentials-dialog");
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === "function") dialog.close();
    else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  }

  function renderExperience() {
    const root = document.getElementById("experience-root");
    root.replaceChildren();
    (content.experience || []).forEach(function (item) {
      const role = text(item.role);
      const organization = text(item.organization);
      const period = text(item.period);
      const summary = text(item.summary);
      if (!role && !organization && !summary) return;
      const card = document.createElement("article");
      card.className = "card";
      if (role) {
        const heading = document.createElement("h3");
        heading.textContent = role;
        card.append(heading);
      }
      const bits = [organization, period].filter(Boolean);
      if (bits.length) {
        const meta = document.createElement("p");
        meta.className = "meta";
        meta.textContent = bits.join(" — ");
        card.append(meta);
      }
      if (summary) {
        const body = document.createElement("p");
        body.textContent = summary;
        card.append(body);
      }
      root.append(card);
    });
  }

  function workCard(item, linkLabel) {
    const card = document.createElement("article");
    card.className = "card work-card";
    const heading = document.createElement("h3");
    heading.textContent = text(item.title);
    if (/[A-Za-z]/.test(heading.textContent) && !/[\u0600-\u06FF]/.test(heading.textContent)) {
      heading.lang = "en";
      heading.dir = "ltr";
    }
    card.append(heading);
    const status = text(item.status);
    if (status) {
      const pill = document.createElement("p");
      pill.className = "pill";
      pill.textContent = status;
      card.append(pill);
    }
    const summary = text(item.summary);
    if (summary) {
      const body = document.createElement("p");
      body.textContent = summary;
      card.append(body);
    }
    const href = safeUrl(item.url);
    if (href && linkLabel) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = linkLabel;
      if (isWebLink(href)) externalize(link);
      card.append(link);
    }
    return card;
  }

  function renderCollection(rootId, items, linkLabel) {
    const root = document.getElementById(rootId);
    if (!root) return 0;
    root.replaceChildren();
    const visible = (items || []).filter(function (item) {
      return text(item.title) || text(item.summary);
    });
    visible.forEach(function (item) { root.append(workCard(item, linkLabel)); });
    return visible.length;
  }

  function appendParagraphs(parent, paragraphs) {
    (paragraphs || []).forEach(function (paragraph) {
      if (!paragraph) return;
      const p = document.createElement("p");
      p.textContent = paragraph;
      parent.append(p);
    });
  }

  function appendPoints(parent, points) {
    if (!points || !points.length) return;
    const list = document.createElement("ul");
    points.forEach(function (point) {
      if (!point) return;
      const li = document.createElement("li");
      li.textContent = point;
      list.append(li);
    });
    if (list.childElementCount) parent.append(list);
  }

  function renderArticles() {
    const root = document.getElementById("writing-root");
    if (!root) return;
    root.replaceChildren();
    const lang = state.lang === "en" ? "en" : "ar";
    const dir = lang === "ar" ? "rtl" : "ltr";
    (content.articles || []).forEach(function (item) {
      const title = text(item.title);
      const sections = item.sections && item.sections[lang] ? item.sections[lang] : [];
      const paragraphs = item.body && item.body[lang] ? item.body[lang] : [];
      if (!title && !sections.length && !paragraphs.length) return;
      const card = document.createElement("article");
      card.className = "article-card";
      card.lang = lang;
      card.dir = dir;
      const slug = typeof item.id === "string" ? item.id.trim() : "";
      if (slug) card.id = "article-" + slug;
      const topic = text(item.topic);
      if (topic) {
        const kicker = document.createElement("p");
        kicker.className = "kicker";
        kicker.textContent = topic;
        card.append(kicker);
      }
      const heading = document.createElement("h3");
      if (slug) heading.id = "article-title-" + slug;
      heading.textContent = title;
      card.append(heading);
      if (slug) card.setAttribute("aria-labelledby", heading.id);
      const metaBits = [];
      const reading = text(item.reading);
      if (reading) metaBits.push(reading);
      if (typeof item.date === "string" && item.date.trim()) metaBits.push(item.date.trim());
      if (metaBits.length) {
        const time = document.createElement("p");
        time.className = "meta";
        time.textContent = metaBits.join(" · ");
        card.append(time);
      }
      const summaryText = text(item.summary);
      if (summaryText) {
        const summary = document.createElement("p");
        summary.className = "article-summary";
        summary.textContent = summaryText;
        card.append(summary);
      }
      if (!sections.length && !paragraphs.length) {
        root.append(card);
        return;
      }
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "article-toggle";
      const body = document.createElement("div");
      body.className = "article-body";
      body.hidden = true;
      const syncToggle = function () {
        const open = !body.hidden;
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.textContent = open ? ui("writing.hide") : ui("writing.read");
      };
      syncToggle();
      toggle.addEventListener("click", function () {
        body.hidden = !body.hidden;
        syncToggle();
      });
      if (sections.length) {
        sections.forEach(function (section) {
          const block = document.createElement("section");
          if (section.heading) {
            const subhead = document.createElement("h4");
            subhead.textContent = section.heading;
            block.append(subhead);
          }
          appendParagraphs(block, section.paragraphs);
          appendPoints(block, section.points);
          appendParagraphs(block, section.closing);
          if (block.childElementCount) body.append(block);
        });
      } else {
        appendParagraphs(body, paragraphs);
      }
      card.append(toggle);
      card.append(body);
      root.append(card);
    });
  }

  function renderVenture() {
    const venture = content.venture || {};
    document.getElementById("techline-title").textContent = venture.name || "TECHLINE YEMEN";
    document.getElementById("venture-status").textContent = text(venture.status);
    document.getElementById("venture-slogan").textContent = text(venture.slogan);
    const cover = document.getElementById("venture-cover");
    if (cover) cover.alt = text(venture.coverAlt) || venture.name || "";
    const body = document.getElementById("venture-body");
    body.replaceChildren();
    const summary = text(venture.summary);
    if (summary) {
      const paragraph = document.createElement("p");
      paragraph.textContent = summary;
      body.append(paragraph);
    }
    const notes = venture.notes && venture.notes[state.lang] ? venture.notes[state.lang] : [];
    if (notes.length) {
      const list = document.createElement("ul");
      list.className = "notes";
      notes.forEach(function (note) {
        if (!note) return;
        const li = document.createElement("li");
        li.textContent = note;
        list.append(li);
      });
      body.append(list);
    }
    const actions = document.getElementById("venture-actions");
    actions.replaceChildren();
    const href = safeUrl(venture.url);
    if (href) {
      const link = document.createElement("a");
      link.className = "btn btn-solid";
      link.href = href;
      link.textContent = ui("venture.visit");
      if (isWebLink(href)) externalize(link);
      actions.append(link);
    }
  }

  function validEmail(value) {
    return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function validPhone(value) {
    return typeof value === "string" && /^\+?[0-9][0-9\s()-]{5,}$/.test(value.trim());
  }

  function renderSocial(container, mode) {
    if (!container) return;
    if (mode !== "rows") container.replaceChildren();
    const list = document.createElement("ul");
    list.className = mode === "rows" ? "social-rows" : "social-list";
    if (mode !== "rows") list.setAttribute("aria-label", ui("footer.social"));
    (content.profile.social || []).forEach(function (entry) {
      const href = safeUrl(entry.url);
      if (!href || !entry.label) return;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = href;
      link.className = mode === "rows" ? "social-row" : "social-link";
      link.setAttribute("aria-label", entry.label);
      link.append(iconSvg(entry.id));
      const label = document.createElement("span");
      label.textContent = entry.label;
      link.append(label);
      if (isWebLink(href)) externalize(link);
      item.append(link);
      list.append(item);
    });
    if (list.childElementCount) container.append(list);
  }

  function renderContact() {
    const root = document.getElementById("contact-root");
    root.replaceChildren();
    const profile = content.profile;
    const extra = document.createElement("div");
    extra.className = "contact-extra";
    const note = text(profile.contactNote);
    if (note) {
      const paragraph = document.createElement("p");
      paragraph.textContent = note;
      extra.append(paragraph);
    }
    if (validEmail(profile.email)) {
      const link = document.createElement("a");
      link.href = "mailto:" + profile.email.trim();
      link.textContent = profile.email.trim();
      extra.append(link);
    }
    if (validPhone(profile.phone)) {
      const link = document.createElement("a");
      link.href = "tel:" + profile.phone.trim().replace(/[^\d+]/g, "");
      link.textContent = profile.phone.trim();
      extra.append(link);
    }
    if (validPhone(profile.whatsapp)) {
      const digits = profile.whatsapp.trim().replace(/\D/g, "");
      if (digits) {
        const link = document.createElement("a");
        link.href = "https://wa.me/" + digits;
        link.textContent = profile.whatsapp.trim();
        externalize(link);
        extra.append(link);
      }
    }
    if (extra.childElementCount) root.append(extra);
    renderSocial(root, "rows");
  }

  function syncControls() {
    document.querySelectorAll("#lang-switch [data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    const dark = document.documentElement.dataset.theme === "dark";
    document.getElementById("theme-toggle").setAttribute("aria-pressed", dark ? "true" : "false");
    document.getElementById("theme-label").textContent = dark ? ui("themeToLight") : ui("themeToDark");
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    fillStaticText();
    setMeta();
    renderIdentity();
    renderAbout();
    renderFocus();
    renderExperience();
    renderCareer();
    renderHighlights();
    renderEducation();
    renderCredentials();
    renderEcosystem();
    renderServices();
    renderGallery();
    renderProducts();
    renderVenture();
    renderArticles();
    renderSocial(document.getElementById("hero-social"), "icons");
    renderContact();
    renderInquiry();
    renderSocial(document.getElementById("footer-social"), "icons");
    syncControls();
  }

  function setLang(lang) {
    if (lang !== "ar" && lang !== "en") return;
    state.lang = lang;
    try { localStorage.setItem("ahk-lang", lang); } catch (error) {}
    render();
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("ahk-theme", theme); } catch (error) {}
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#101010" : "#F5F1E8");
    syncControls();
  }

  function bind() {
    document.getElementById("lang-switch").addEventListener("click", function (event) {
      const button = event.target.closest("[data-lang]");
      if (!button) return;
      setLang(button.getAttribute("data-lang"));
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      const showcase = document.getElementById("showcase-dialog");
      if (showcase && showcase.open) return;
      const credentials = document.getElementById("credentials-dialog");
      if (credentials && credentials.open) return;
      const box = document.getElementById("lightbox");
      if (box && !box.hidden) closeLightbox();
    });

    const lightbox = document.getElementById("lightbox");
    const lightboxClose = document.getElementById("lightbox-close");
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
      });
    }

    const showcaseDialog = document.getElementById("showcase-dialog");
    const showcaseClose = document.getElementById("showcase-close");
    if (showcaseClose) showcaseClose.addEventListener("click", closeShowcase);
    if (showcaseDialog) {
      showcaseDialog.addEventListener("click", function (event) {
        if (event.target === showcaseDialog) closeShowcase();
      });
      showcaseDialog.addEventListener("close", function () {
        document.body.classList.remove("dialog-open");
        const trigger = state.showcaseTrigger;
        state.showcaseTrigger = null;
        if (trigger && document.contains(trigger) && typeof trigger.focus === "function") {
          setTimeout(function () { trigger.focus(); }, 0);
        }
      });
    }

    const credDialog = document.getElementById("credentials-dialog");
    const credOpen = document.getElementById("credentials-open");
    if (credOpen) credOpen.addEventListener("click", openCredentials);
    const credClose = document.getElementById("credentials-close");
    if (credClose) credClose.addEventListener("click", closeCredentials);
    if (credDialog) {
      credDialog.addEventListener("click", function (event) {
        if (event.target === credDialog) closeCredentials();
      });
      credDialog.addEventListener("close", function () {
        document.body.classList.remove("dialog-open");
        if (credOpen) credOpen.focus();
      });
    }
    [["credentials-filter-type", "type"], ["credentials-filter-field", "field"], ["credentials-filter-year", "year"]].forEach(function (pair) {
      const select = document.getElementById(pair[0]);
      if (!select) return;
      select.addEventListener("change", function () {
        state.credFilters[pair[1]] = select.value;
        renderCredentialResults();
      });
    });
    const credReset = document.getElementById("credentials-reset");
    if (credReset) {
      credReset.addEventListener("click", function () {
        state.credFilters = { type: "", field: "", year: "" };
        renderCredentials();
      });
    }

    const photo = document.getElementById("portrait-img");
    if (photo) {
      photo.addEventListener("error", function () {
        const frame = document.getElementById("portrait-frame");
        frame.replaceChildren();
        const holder = document.createElement("div");
        holder.className = "portrait-placeholder";
        holder.textContent = content.profile.mark || "AHK";
        frame.append(holder);
      });
    }

    const links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            if (link.hidden) return;
            if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -48% 0px", threshold: 0.01 });
      links.forEach(function (link) {
        const section = document.querySelector(link.getAttribute("href"));
        if (section) observer.observe(section);
      });
    }
  }

  try {
    if (!content || !content.profile || !content.ui) throw new Error("Missing content");
    bind();
    render();
  } catch (error) {
    console.error(error);
    const main = document.querySelector("main");
    if (main) {
      const note = document.createElement("p");
      note.className = "lead";
      note.textContent = "تعذر عرض المحتوى. / The page could not be rendered.";
      main.prepend(note);
    }
  }
})();
