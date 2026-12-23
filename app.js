/* ==========================================================================
   ТВОЁ ПРОСТРАНСТВО КРАСОТЫ — г. Челябинск (app.js)
   ========================================================================== */

(function () {
  const CFG = typeof STUDIO_CONFIG !== "undefined" ? STUDIO_CONFIG : window.STUDIO_CONFIG;
  if (!CFG) return;

  const KEYS = CFG.storageKeys;
  const $ = (id) => document.getElementById(id);

  let services = [];
  let activeCategory = "all";
  let selectedIds = new Set();

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNum(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function getCatLabel(id) {
    const c = CFG.categories.find((x) => x.id === id);
    return c ? c.label : id;
  }

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(showToast._timer);
    clearTimeout(showToast._hideTimer);
    requestAnimationFrame(() => {
      t.classList.add("is-visible");
    });
    showToast._timer = setTimeout(() => {
      t.classList.remove("is-visible");
      showToast._hideTimer = setTimeout(() => {
        t.hidden = true;
      }, 260);
    }, 2400);
  }

  async function loadServices() {
    let loaded = null;
    try {
      const res = await fetch("./api.php?action=get_menu", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const rawMenu = Array.isArray(data) ? data : data && (data.menu || data.items);
        if (Array.isArray(rawMenu) && rawMenu.length) loaded = rawMenu;
      }
    } catch (_) {}

    if (!loaded) {
      try {
        const raw = localStorage.getItem(KEYS.menu);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) loaded = parsed;
        }
      } catch (_) {}
    }

    services = (loaded || CFG.services).filter((s) => s.available !== false);
  }

  function getDirectionPriceLabel(categoryId, fallbackLabel) {
    const prices = services
      .filter((s) => s.category === categoryId && typeof s.price === "number" && s.price > 0)
      .map((s) => s.price);
    if (prices.length) {
      return `от ${formatNum(Math.min(...prices))} ₽`;
    }
    return fallbackLabel || "По запросу";
  }

  function renderHeroMetaAndContacts() {
    const strip = $("heroMetaStrip");
    if (strip) {
      const ratingParts = [];
      if (CFG.brand.rating) ratingParts.push(`РЕЙТИНГ ${CFG.brand.rating}`);
      if (CFG.brand.badge) ratingParts.push(CFG.brand.badge.toUpperCase());
      const secondKicker = ratingParts.length ? ratingParts.join(" · ") : "АДРЕС СТУДИИ";

      strip.innerHTML = `
        <a href="#contacts" class="hero-meta-item">
          <span class="hero-meta-kicker">РЕЖИМ РАБОТЫ</span>
          <strong class="hero-meta-val tabular">${esc(CFG.brand.workingHours)}</strong>
          ${CFG.brand.workingSub ? `<span class="hero-meta-sub">${esc(CFG.brand.workingSub)}</span>` : ""}
        </a>
        <span class="hero-meta-divider" aria-hidden="true"></span>
        <a href="#contacts" class="hero-meta-item">
          <span class="hero-meta-kicker tabular">${esc(secondKicker)}</span>
          <strong class="hero-meta-val">${esc(CFG.contacts.addressShort || CFG.contacts.address)}</strong>
          ${CFG.contacts.addressNote ? `<span class="hero-meta-sub">${esc(CFG.contacts.addressNote)}</span>` : ""}
        </a>
      `;
    }

    const addrMain = $("contactAddressMain");
    if (addrMain && CFG.contacts.address) addrMain.textContent = CFG.contacts.address;

    const addrSub = $("contactAddressSub");
    if (addrSub) {
      const parts = [CFG.contacts.addressNote];
      if (CFG.brand.rating && CFG.brand.badge) {
        parts.push(`Рейтинг ${CFG.brand.rating} · награда «${CFG.brand.badge}».`);
      } else if (CFG.brand.rating) {
        parts.push(`Рейтинг ${CFG.brand.rating}.`);
      }
      const txt = parts.filter(Boolean).join(" · ");
      addrSub.textContent = txt;
      addrSub.hidden = !txt;
    }

    const hoursMain = $("contactHoursMain");
    if (hoursMain && CFG.brand.workingHours) hoursMain.textContent = CFG.brand.workingHours;

    const phonesBox = $("contactPhones");
    if (phonesBox) {
      const allPhones = [];
      if (CFG.contacts.phone) {
        allPhones.push({ phone: CFG.contacts.phone, href: CFG.contacts.phoneHref });
      }
      if (Array.isArray(CFG.contacts.extraPhones)) {
        CFG.contacts.extraPhones.forEach((p) => {
          if (p && p.phone) allPhones.push(p);
        });
      }
      phonesBox.innerHTML = allPhones
        .map(
          (p) =>
            `<a href="${esc(p.href || `tel:${p.phone}`)}" data-copy-phone="${esc(p.phone)}">${esc(p.phone)}</a>`
        )
        .join("");
      phonesBox.hidden = allPhones.length === 0;
    }

    const linksBox = $("contactLinks");
    if (linksBox) {
      const linkItems = [];
      if (CFG.contacts.vkUrl) {
        linkItems.push(
          `<a href="${esc(CFG.contacts.vkUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">ВКонтакте ↗</a>`
        );
      }
      if (CFG.contacts.whatsappUrl) {
        linkItems.push(
          `<a href="${esc(CFG.contacts.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">WhatsApp ↗</a>`
        );
      }
      if (CFG.contacts.telegramUrl) {
        linkItems.push(
          `<a href="${esc(CFG.contacts.telegramUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">Telegram ↗</a>`
        );
      }
      if (CFG.contacts.email) {
        linkItems.push(
          `<a href="mailto:${esc(CFG.contacts.email)}" class="text-link">${esc(CFG.contacts.email)}</a>`
        );
      }
      linkItems.push(`<button id="contactsBookBtn" type="button" class="text-link">Заявка на сайте ↗</button>`);
      linksBox.innerHTML = linkItems.join("");
    }
  }

  function renderDirections() {
    const stack = $("directionsStack");
    if (!stack) return;

    stack.innerHTML = CFG.directions
      .map((d) => {
        const computedPriceLabel = getDirectionPriceLabel(d.categoryId, d.priceLabel);
        return `
      <article class="stack-card">
        <div class="stack-card-content">
          <div>
            <span class="stack-card-index">${esc(d.num)} · ${esc(d.kicker)}</span>
            <h3 class="stack-card-title">${esc(d.title)}</h3>
            <p class="stack-card-text">${esc(d.desc)}</p>
            ${
              Array.isArray(d.tags) && d.tags.length
                ? `<div class="stack-card-tags">${d.tags.map((t) => `<span class="stack-tag">${esc(t)}</span>`).join("")}</div>`
                : ""
            }
          </div>
          <div class="stack-card-foot">
            <span class="stack-card-price tabular">${esc(computedPriceLabel)}</span>
            <button type="button" class="text-link" data-filter-cat="${esc(d.categoryId)}">Смотреть услуги ↗</button>
          </div>
        </div>
        <div class="stack-card-media">
          <img src="${esc(d.image)}" alt="${esc(d.title)}" />
        </div>
      </article>
    `;
      })
      .join("");

    stack.querySelectorAll("[data-filter-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter-cat") || "all";
        renderCategoryTabs();
        renderServices();
        const el = $("services");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderCategoryTabs() {
    const tabs = $("categoryTabs");
    if (!tabs) return;
    tabs.innerHTML = CFG.categories
      .map(
        (c) => `
      <button
        type="button"
        role="tab"
        aria-selected="${activeCategory === c.id ? "true" : "false"}"
        class="filter-pill ${activeCategory === c.id ? "is-active" : ""}"
        data-cat="${esc(c.id)}"
      >${esc(c.label)}</button>
    `
      )
      .join("");

    tabs.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat") || "all";
        renderCategoryTabs();
        renderServices();
      });
    });
  }

  function renderServices() {
    const list = $("servicesList");
    if (!list) return;

    const filtered = activeCategory === "all" ? services : services.filter((s) => s.category === activeCategory);

    list.innerHTML = filtered
      .map((s) => {
        const picked = selectedIds.has(s.id);
        const priceHtml =
          typeof s.price === "number" && s.price > 0
            ? `<div class="price-val tabular">
                 ${s.priceFrom ? '<span class="price-prefix">от</span>' : ""}
                 <span class="price-amount">${formatNum(s.price)}</span>
                 <span class="price-curr">₽</span>
               </div>`
            : `<div class="price-val"><span class="price-request">По запросу</span></div>`;

        return `
        <div class="price-row">
          <div class="price-info">
            <h3>${esc(s.name)}</h3>
            <div class="price-meta"><span>${esc(getCatLabel(s.category))}</span></div>
          </div>
          ${priceHtml}
          <button type="button" class="row-add-btn ${picked ? "is-added" : ""}" data-toggle="${esc(s.id)}">
            ${picked ? "Выбрано ✓" : "Выбрать"}
          </button>
        </div>
      `;
      })
      .join("");

    list.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle");
        if (selectedIds.has(id)) selectedIds.delete(id);
        else selectedIds.add(id);
        renderServices();
        updateDrawerSelection();
      });
    });
  }

  function updateDrawerSelection() {
    const picked = services.filter((s) => selectedIds.has(s.id));
    const badge = $("headerCartBadge");
    if (badge) {
      badge.hidden = picked.length === 0;
      badge.textContent = String(picked.length);
    }

    const list = $("selectedServicesList");
    if (!list) return;
    if (!picked.length) {
      list.innerHTML = `<div class="cart-empty">Вы можете отправить заявку без выбора конкретных услуг или отметить нужные позиции в списке выше.</div>`;
      return;
    }

    list.innerHTML = picked
      .map(
        (s) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${esc(s.name)}</div>
          <div class="cart-item-sub">${typeof s.price === "number" && s.price > 0 ? `${s.priceFrom ? "от " : ""}${formatNum(s.price)} ₽` : "По запросу"}</div>
        </div>
        <button type="button" class="remove-chip" data-remove="${esc(s.id)}" aria-label="Убрать">×</button>
      </div>
    `
      )
      .join("");

    list.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedIds.delete(btn.getAttribute("data-remove"));
        renderServices();
        updateDrawerSelection();
      });
    });
  }

  function openDrawer() {
    updateDrawerSelection();
    if ($("bookingOverlay")) $("bookingOverlay").hidden = false;
    if ($("bookingDrawer")) $("bookingDrawer").hidden = false;
    if ($("orderReceipt")) $("orderReceipt").hidden = true;
    if ($("bookingForm")) $("bookingForm").hidden = false;
  }

  function closeDrawer() {
    if ($("bookingOverlay")) $("bookingOverlay").hidden = true;
    if ($("bookingDrawer")) $("bookingDrawer").hidden = true;
  }

  async function saveOrder(order) {
    try {
      const list = JSON.parse(localStorage.getItem(KEYS.orders) || "[]");
      list.unshift(order);
      localStorage.setItem(KEYS.orders, JSON.stringify(list));
    } catch (_) {}

    try {
      await fetch("./api.php?action=create_order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
    } catch (_) {}

    try {
      const bot = JSON.parse(localStorage.getItem(KEYS.bot) || "{}");
      if (bot.token && bot.chatId) {
        const text = [
          `Новая заявка — ${CFG.brand.name}`,
          `Имя: ${order.name}`,
          `Телефон: ${order.phone}`,
          order.time ? `Время: ${order.time}` : "",
          order.items.length ? `Услуги: ${order.items.map((i) => i.name).join(", ")}` : "",
          order.comment ? `Комментарий: ${order.comment}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        fetch(`https://api.telegram.org/bot${encodeURIComponent(bot.token)}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: bot.chatId, text }),
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function bindEvents() {
    window.addEventListener(
      "scroll",
      () => {
        const header = $("siteHeader");
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
      },
      { passive: true }
    );

    ["headerBookBtn", "heroBookBtn", "contactsBookBtn"].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("click", openDrawer);
    });

    if ($("closeBookingBtn")) $("closeBookingBtn").addEventListener("click", closeDrawer);
    if ($("bookingOverlay")) $("bookingOverlay").addEventListener("click", closeDrawer);

    const mobileOverlay = $("mobileOverlay");
    if ($("mobileMenuBtn") && mobileOverlay) {
      $("mobileMenuBtn").addEventListener("click", () => {
        mobileOverlay.hidden = false;
      });
    }
    if ($("mobileCloseBtn") && mobileOverlay) {
      $("mobileCloseBtn").addEventListener("click", () => {
        mobileOverlay.hidden = true;
      });
    }
    if (mobileOverlay) {
      mobileOverlay.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobileOverlay.hidden = true;
        });
      });
    }

    document.querySelectorAll("[data-copy-phone]").forEach((el) => {
      el.addEventListener("click", () => {
        const num = el.getAttribute("data-copy-phone");
        if (navigator.clipboard && num) {
          navigator.clipboard.writeText(num).then(() => showToast(`Номер ${num} скопирован`)).catch(() => {});
        }
      });
    });

    const form = $("bookingForm");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const err = $("bookError");
        if (err) err.textContent = "";

        const name = ($("bookName")?.value || "").trim();
        const phone = ($("bookPhone")?.value || "").trim();
        const time = ($("bookTime")?.value || "").trim();
        const comment = ($("bookComment")?.value || "").trim();
        const consent = $("bookConsent")?.checked;

        if (!name || phone.length < 7) {
          if (err) err.textContent = "Укажите ваше имя и корректный номер телефона.";
          return;
        }
        if (!consent) {
          if (err) err.textContent = "Подтвердите согласие на обработку персональных данных.";
          return;
        }

        const picked = services.filter((s) => selectedIds.has(s.id));
        const order = {
          id: "TP-" + Date.now().toString(36).toUpperCase().slice(-5),
          createdAt: new Date().toISOString(),
          status: "new",
          name,
          phone,
          time,
          comment,
          items: picked.map((s) => ({ id: s.id, name: s.name, price: s.price })),
          total: picked.reduce((sum, s) => sum + (typeof s.price === "number" ? s.price : 0), 0),
        };

        await saveOrder(order);

        form.reset();
        selectedIds.clear();
        renderServices();
        updateDrawerSelection();

        form.hidden = true;
        const receipt = $("orderReceipt");
        if (receipt) receipt.hidden = false;
        if ($("receiptTitle")) $("receiptTitle").textContent = `Заявка ${order.id} принята`;
        if ($("receiptSubtitle")) {
          $("receiptSubtitle").textContent = `Администратор студии «${CFG.brand.name}» свяжется с вами для подтверждения времени и стоимости.`;
        }
        if ($("receiptSummary")) {
          $("receiptSummary").textContent = [
            `Имя: ${order.name}`,
            `Телефон: ${order.phone}`,
            order.time ? `Время: ${order.time}` : "",
            order.items.length ? `Услуги: ${order.items.map((i) => i.name).join(", ")}` : "",
            order.comment ? `Комментарий: ${order.comment}` : "",
          ]
            .filter(Boolean)
            .join("\n");
        }
      });
    }

    if ($("receiptNewBtn")) {
      $("receiptNewBtn").addEventListener("click", () => {
        if ($("orderReceipt")) $("orderReceipt").hidden = true;
        if ($("bookingForm")) $("bookingForm").hidden = false;
      });
    }

    const legalOverlay = $("legalOverlay");
    document.querySelectorAll("[data-legal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-legal");
        const isPrivacy = key === "privacy";
        if ($("legalModalTitle")) {
          $("legalModalTitle").textContent = isPrivacy ? "Политика конфиденциальности" : "Публичная оферта";
        }
        if ($("legalModalBody")) {
          const text = isPrivacy ? CFG.legal.privacy : CFG.legal.offer;
          $("legalModalBody").innerHTML = text
            .split(/\n\n+/)
            .map((p) => `<p>${esc(p)}</p>`)
            .join("");
        }
        if (legalOverlay) legalOverlay.hidden = false;
      });
    });

    if ($("closeLegalBtn") && legalOverlay) {
      $("closeLegalBtn").addEventListener("click", () => {
        legalOverlay.hidden = true;
      });
    }
    if (legalOverlay) {
      legalOverlay.addEventListener("click", (e) => {
        if (e.target === legalOverlay) legalOverlay.hidden = true;
      });
    }
  }

  async function init() {
    await loadServices();
    renderHeroMetaAndContacts();
    renderDirections();
    renderCategoryTabs();
    renderServices();
    updateDrawerSelection();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
