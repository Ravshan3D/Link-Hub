/**
 * Personal Link Hub — Asosiy ilova logikasi
 * Offline rejimda ham to'liq ishlaydi (ikonkalar fallback + ichki QR-kod generatori).
 */
(function () {
  "use strict";

  const config = typeof LINK_HUB_CONFIG !== "undefined" ? LINK_HUB_CONFIG : null;
  if (!config) {
    console.error("LINK_HUB_CONFIG topilmadi. config.js faylini tekshiring.");
    return;
  }

  // Offline rejim uchun SVG ikonkalar zaxirasi
  const FALLBACK_ICONS = {
    "share-2":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    sun:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    "arrow-up-right":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
  };

  const THEME_STORAGE_KEY = "personal_link_hub_theme";
  let toastTimer = null;

  // DOM elementlar
  const avatarContainer = document.getElementById("avatarContainer");
  const profileNameEl = document.getElementById("profileName");
  const profileBioEl = document.getElementById("profileBio");
  const statusBadgeEl = document.getElementById("statusBadge");
  const statusTextEl = document.getElementById("statusText");
  const linksContainer = document.getElementById("linksContainer");
  const footerTextEl = document.getElementById("footerText");

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSlot = document.getElementById("themeIconSlot");

  const shareBtn = document.getElementById("shareBtn");
  const shareModal = document.getElementById("shareModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const qrCodeContainer = document.getElementById("qrCodeContainer");
  const shareUrlInput = document.getElementById("shareUrlInput");
  const copyShareUrlBtn = document.getElementById("copyShareUrlBtn");

  const toastEl = document.getElementById("toast");
  const toastMessageEl = document.getElementById("toastMessage");

  /**
   * Ikonkani DOM elementga joylash (Lucide CDN yoki offline SVG fallback)
   */
  function renderIcon(container, iconName) {
    if (!container) return;
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      container.innerHTML = `<i data-lucide="${iconName}"></i>`;
    } else {
      container.innerHTML = FALLBACK_ICONS[iconName] || FALLBACK_ICONS.link;
    }
  }

  function refreshAllIcons() {
    document.querySelectorAll(".icon-slot[data-icon]").forEach((el) => {
      renderIcon(el, el.getAttribute("data-icon"));
    });
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
      // Agar Lucide ba'zi brend ikonkalarni (masalan, youtube/instagram) topa olmasa, SVG zaxirasini qo'llash
      document.querySelectorAll(".icon-slot[data-icon]").forEach((el) => {
        if (!el.querySelector("svg")) {
          const iconName = el.getAttribute("data-icon");
          el.innerHTML = FALLBACK_ICONS[iconName] || FALLBACK_ICONS.link;
        }
      });
    }
  }

  /**
   * Ismdan inisial (monogramma) yasash
   */
  function getInitials(name, customInitials) {
    if (customInitials && customInitials.trim()) {
      return customInitials.trim().slice(0, 2).toUpperCase();
    }
    const parts = String(name || "LH")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /**
   * Profil qismini chizish
   */
  function renderProfile() {
    const { profile, share, footerText } = config;
    document.title = share?.title || `${profile.name} — Personal Link Hub`;

    profileNameEl.textContent = profile.name;
    profileBioEl.textContent = profile.bio;

    if (profile.status && profile.status.active && profile.status.text) {
      statusTextEl.textContent = profile.status.text;
      statusBadgeEl.classList.remove("hidden");
    } else {
      statusBadgeEl.classList.add("hidden");
    }

    const showMonogram = () => {
      avatarContainer.innerHTML = `<span class="avatar-monogram">${getInitials(
        profile.name,
        profile.initials
      )}</span>`;
    };

    if (profile.avatarUrl && profile.avatarUrl.trim()) {
      const img = document.createElement("img");
      img.src = profile.avatarUrl.trim();
      img.alt = profile.name;
      img.className = "avatar-img";
      img.onerror = showMonogram;
      avatarContainer.innerHTML = "";
      avatarContainer.appendChild(img);
    } else {
      showMonogram();
    }

    footerTextEl.textContent = footerText || "";
  }

  /**
   * Kategoriyalar va havola kartalarini yaratish
   */
  function renderLinks() {
    linksContainer.innerHTML = "";
    const categories = Array.isArray(config.categories) ? config.categories : [];

    categories.forEach((category, catIdx) => {
      const section = document.createElement("div");
      section.className = "link-category";
      section.style.animationDelay = `${0.08 * (catIdx + 1)}s`;

      const heading = document.createElement("h2");
      heading.className = "category-title";
      heading.textContent = category.title;
      section.appendChild(heading);

      const list = document.createElement("div");
      list.className = "category-list";

      (category.links || []).forEach((item) => {
        const isCopy = item.type === "copy";
        const card = document.createElement(isCopy ? "button" : "a");
        card.className = "link-card";

        if (isCopy) {
          card.type = "button";
          card.addEventListener("click", () => {
            copyToClipboard(item.value || item.subtitle || item.title);
          });
        } else {
          card.href = item.url || "#";
          card.target = "_blank";
          card.rel = "noopener noreferrer";
        }

        // Chap tarafdagi ikonka qutisi
        const iconBox = document.createElement("div");
        iconBox.className = "link-icon-box";
        if (item.accentColor) {
          iconBox.style.color = item.accentColor;
          iconBox.style.backgroundColor = hexToRgba(item.accentColor, 0.14);
          iconBox.style.borderColor = hexToRgba(item.accentColor, 0.28);
        }
        const iconSlot = document.createElement("span");
        iconSlot.className = "icon-slot";
        iconSlot.setAttribute("data-icon", item.icon || "link");
        iconBox.appendChild(iconSlot);

        // O'rta matn qismi
        const content = document.createElement("div");
        content.className = "link-content";

        const titleEl = document.createElement("span");
        titleEl.className = "link-title";
        titleEl.textContent = item.title;
        content.appendChild(titleEl);

        if (item.subtitle) {
          const subEl = document.createElement("span");
          subEl.className = "link-subtitle";
          subEl.textContent = item.subtitle;
          content.appendChild(subEl);
        }

        // O'ng tarafdagi strelka yoki nusxalash belgisi
        const actionEl = document.createElement("span");
        actionEl.className = "link-action-icon icon-slot";
        actionEl.setAttribute("data-icon", isCopy ? "copy" : "arrow-up-right");

        card.appendChild(iconBox);
        card.appendChild(content);
        card.appendChild(actionEl);
        list.appendChild(card);
      });

      section.appendChild(list);
      linksContainer.appendChild(section);
    });
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex).replace("#", "");
    if (clean.length !== 6) return `rgba(168, 85, 247, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  /**
   * Matnni buferga nusxalash + Toast ko'rsatish
   */
  async function copyToClipboard(text) {
    if (!text) return;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      showToast("Nusxalandi!");
    } else {
      showToast("Nusxalab bo'lmadi");
    }
  }

  function showToast(message) {
    toastMessageEl.textContent = message || "Nusxalandi!";
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  /**
   * Dark / Light mavzu boshqaruvi
   */
  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolved);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, resolved);
    } catch (_) {}

    const nextIcon = resolved === "dark" ? "sun" : "moon";
    themeIconSlot.setAttribute("data-icon", nextIcon);
    renderIcon(themeIconSlot, nextIcon);
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {}
    applyTheme(saved || config.defaultTheme || "dark");
  }

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /**
   * Ulashish modali va QR-kod
   */
  function getShareUrl() {
    if (config.share && config.share.customUrl && config.share.customUrl.trim()) {
      return config.share.customUrl.trim();
    }
    return window.location.href;
  }

  function openShareModal() {
    const url = getShareUrl();
    shareUrlInput.value = url;
    renderQrCode(qrCodeContainer, url);
    shareModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeShareModal() {
    shareModal.hidden = true;
    document.body.style.overflow = "";
  }

  shareBtn.addEventListener("click", openShareModal);
  closeModalBtn.addEventListener("click", closeShareModal);
  modalBackdrop.addEventListener("click", closeShareModal);
  copyShareUrlBtn.addEventListener("click", () => copyToClipboard(shareUrlInput.value));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !shareModal.hidden) {
      closeShareModal();
    }
  });

  /* ========================================================================
     100% Offline QR-Kod Generatori (Byte Mode, EC Level L, Version 1-10)
     Tashqi API talab qilmaydi — internetsiz ham haqiqiy skanerlanadigan QR yaratadi.
     ======================================================================== */
  const QR_EC_L = [
    null,
    { total: 26, data: 19, ec: 7, align: [] },
    { total: 44, data: 34, ec: 10, align: [6, 18] },
    { total: 70, data: 55, ec: 15, align: [6, 22] },
    { total: 100, data: 80, ec: 20, align: [6, 26] },
    { total: 134, data: 108, ec: 26, align: [6, 30] },
    { total: 172, data: 136, ec: 18, blocks: 2, align: [6, 34] },
    { total: 196, data: 156, ec: 20, blocks: 2, align: [6, 22, 38] },
    { total: 242, data: 194, ec: 24, blocks: 2, align: [6, 24, 42] },
    { total: 292, data: 232, ec: 30, blocks: 2, align: [6, 26, 46] },
    { total: 346, data: 274, ec: 18, blocks: 4, align: [6, 28, 50] }
  ];

  // GF(256) jadvallari
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  function createQrMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    let version = 1;
    while (version <= 10) {
      const lenBits = version <= 9 ? 8 : 16;
      const neededBits = 4 + lenBits + bytes.length * 8;
      if (neededBits <= QR_EC_L[version].data * 8) break;
      version++;
    }
    if (version > 10) {
      // Juda uzun havola bo'lsa qisqartiramiz
      return createQrMatrix(text.slice(0, 260));
    }

    const spec = QR_EC_L[version];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    // Byte mode (0100)
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);

    const maxDataBits = spec.data * 8;
    const terminator = Math.min(4, maxDataBits - bits.length);
    pushBits(0, terminator);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let val = 0;
      for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
      dataCodewords.push(val);
    }

    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCodewords.length < spec.data) {
      dataCodewords.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Bloklarga bo'lish va EC qo'shish
    const numBlocks = spec.blocks || 1;
    const baseLen = Math.floor(spec.data / numBlocks);
    const extraBlocks = spec.data % numBlocks;
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;

    for (let b = 0; b < numBlocks; b++) {
      const len = baseLen + (b >= numBlocks - extraBlocks ? 1 : 0);
      const block = dataCodewords.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(block);
      ecBlocks.push(Array.from(rsEncode(block, spec.ec)));
    }

    const finalCodewords = [];
    const maxBlockLen = baseLen + (extraBlocks > 0 ? 1 : 0);
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < numBlocks; b++) {
        if (i < dataBlocks[b].length) finalCodewords.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < spec.ec; i++) {
      for (let b = 0; b < numBlocks; b++) {
        finalCodewords.push(ecBlocks[b][i]);
      }
    }

    const size = version * 4 + 17;
    const matrix = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    const setModule = (r, c, val, isReserved = true) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      matrix[r][c] = val ? 1 : 0;
      if (isReserved) reserved[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const isDark =
            inOuter &&
            (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setModule(rr, cc, isDark, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const coords = spec.align;
    for (const r of coords) {
      for (const c of coords) {
        if (reserved[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const isDark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setModule(r + dr, c + dc, isDark, true);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (!reserved[6][i]) setModule(6, i, i % 2 === 0, true);
      if (!reserved[i][6]) setModule(i, 6, i % 2 === 0, true);
    }

    // Dark module
    setModule(4 * version + 9, 8, 1, true);

    // Format info joylarini rezerv qilish
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        reserved[8][i] = 1;
        reserved[i][8] = 1;
      }
    }
    for (let i = size - 8; i < size; i++) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }

    // Version info (>= 7)
    if (version >= 7) {
      let vInfo = version << 12;
      let rem = vInfo;
      const g = 0x1f25;
      for (let i = 17; i >= 12; i--) {
        if ((rem >> i) & 1) rem ^= g << (i - 12);
      }
      vInfo |= rem;
      for (let i = 0; i < 18; i++) {
        const bit = (vInfo >> i) & 1;
        const r = Math.floor(i / 3);
        const c = (i % 3) + size - 11;
        setModule(r, c, bit, true);
        setModule(c, r, bit, true);
      }
    }

    // Ma'lumotlarni zig-zag tartibda joylashtirish
    const allBits = [];
    for (const cw of finalCodewords) {
      for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
    }

    let bitIdx = 0;
    let dirUp = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const row = dirUp ? size - 1 - i : i;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!reserved[row][c]) {
            const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            matrix[row][c] = bit;
          }
        }
      }
      dirUp = !dirUp;
    }

    // Mask 0 ((r + c) % 2 === 0) ni qo'llash va format info yozish
    const maskId = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!reserved[r][c] && (r + c) % 2 === 0) {
          matrix[r][c] ^= 1;
        }
      }
    }

    // EC Level L = 01, Mask = 000 -> 01000
    const formatData = (0b01 << 3) | maskId;
    let rem = formatData << 10;
    const fg = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= fg << (i - 10);
    }
    const formatBits = ((formatData << 10) | rem) ^ 0x5412;

    for (let i = 0; i < 15; i++) {
      const bit = (formatBits >> i) & 1;
      if (i < 6) matrix[8][i] = bit;
      else if (i === 6) matrix[8][7] = bit;
      else if (i === 7) matrix[8][8] = bit;
      else if (i === 8) matrix[7][8] = bit;
      else matrix[14 - i][8] = bit;

      if (i < 8) matrix[size - 1 - i][8] = bit;
      else matrix[8][size - 15 + i] = bit;
    }

    return matrix;
  }

  function renderQrCode(container, text) {
    const matrix = createQrMatrix(text);
    const size = matrix.length;
    const scale = 6;
    const quiet = 2;
    const canvasSize = (size + quiet * 2) * scale;

    const canvas = document.createElement("canvas");
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    ctx.fillStyle = "#1e1b4b";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }

    container.innerHTML = "";
    container.appendChild(canvas);
  }

  // Ilovani ishga tushirish
  renderProfile();
  renderLinks();
  initTheme();
  refreshAllIcons();
})();
