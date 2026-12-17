/* ==========================================================================
   PAKTIA RESTAURANT — STANDALONE JAVASCRIPT (script.js)
   Authentic Afghan & Traditional Pashtun Cuisine
   Works seamlessly offline (file:// or Live Server) AND connects to /api/*
   automatically when served alongside the Next.js + PostgreSQL backend.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     CONSTANTS & SEEDED DATA (Mirrors src/lib/constants.ts & src/db/seed.ts)
     ------------------------------------------------------------------------ */
  const TAX_RATE = 0.085; // 8.5%
  const DELIVERY_FEE_CENTS = 499; // $4.99
  const FREE_DELIVERY_THRESHOLD_CENTS = 7500; // Free delivery over $75.00

  const STORAGE_CART_KEY = "paktia_cart_v1";
  const STORAGE_REVIEWS_KEY = "paktia_static_reviews_v1";
  const STORAGE_RESERVATIONS_KEY = "paktia_static_reservations_v1";

  const MENU_CATEGORIES = [
    { id: "all", label: "All Dishes" },
    { id: "starters", label: "Starters" },
    { id: "kebabs", label: "Charcoal Kebabs" },
    { id: "mains", label: "Rice & Mains" },
    { id: "sides", label: "Breads & Sides" },
    { id: "drinks_desserts", label: "Drinks & Desserts" },
  ];

  const MENU_ITEMS = [
    {
      id: 1,
      slug: "bolani-classic",
      category: "starters",
      categoryLabel: "Starters",
      title: "Herb & Leek Bolani",
      description:
        "Crisp golden pan-seared flatbread stuffed with fragrant green leeks, spiced potatoes, and fresh cilantro. Served with whipped garlic chaka and emerald walnut chutney.",
      priceCents: 1195,
      imageUrl: "public/images/bolani.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: true,
      dietaryTag: "Vegetarian",
      spiceLevel: 1,
    },
    {
      id: 2,
      slug: "mantoo-steamed",
      category: "starters",
      categoryLabel: "Starters",
      title: "Artisan Mantoo Dumplings",
      description:
        "Hand-pleated steamed dumplings filled with spiced minced beef and sweet onion, crowned with savory yellow split-pea ragu, garlic yogurt, dried mint, and crimson sumac.",
      priceCents: 1695,
      imageUrl: "public/images/mantoo.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: false,
      dietaryTag: "Chef's Classic",
      spiceLevel: 1,
    },
    {
      id: 3,
      slug: "ashak-leek",
      category: "starters",
      categoryLabel: "Starters",
      title: "Traditional Ashak",
      description:
        "Delicate hand-folded Afghan leek dumplings steamed to silky perfection and finished with minted yogurt sauce, toasted coriander oil, and roasted tomato lentil topping.",
      priceCents: 1595,
      imageUrl: "public/images/mantoo.jpg",
      imagePosition: "bottom",
      isSignature: false,
      isVegetarian: true,
      dietaryTag: "Vegetarian",
      spiceLevel: 1,
    },
    {
      id: 4,
      slug: "lamb-tikka-kebab",
      category: "kebabs",
      categoryLabel: "Charcoal Kebabs",
      title: "Paktia Lamb Tikka",
      description:
        "Prime halal lamb loin marinated overnight in crushed garlic, black cardamom, and saffron yogurt, seared over glowing oak charcoal with charred tomatoes and sumac onions.",
      priceCents: 2495,
      imageUrl: "public/images/lamb-tikka.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: false,
      dietaryTag: "Charcoal Grill",
      spiceLevel: 2,
    },
    {
      id: 5,
      slug: "chapli-kebab-platter",
      category: "kebabs",
      categoryLabel: "Charcoal Kebabs",
      title: "Authentic Chapli Kebab",
      description:
        "Crisp, juicy Pashtun spiced beef patties hand-pressed with wild pomegranate seeds, toasted coriander, heirloom tomato slices, and fiery green chilies. Served with naan.",
      priceCents: 2195,
      imageUrl: "public/images/chapli-kebab.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: false,
      dietaryTag: "Paktia Heritage",
      spiceLevel: 2,
    },
    {
      id: 6,
      slug: "beef-seekh-kebab",
      category: "kebabs",
      categoryLabel: "Charcoal Kebabs",
      title: "Charcoal Seekh Kebab",
      description:
        "Hand-minced halal beef ribeye woven with fresh mint, shallots, and heirloom Afghan cumin, skewered flat and grilled to smoky tenderness over open embers.",
      priceCents: 1995,
      imageUrl: "public/images/lamb-tikka.jpg",
      imagePosition: "top",
      isSignature: false,
      isVegetarian: false,
      dietaryTag: "Charcoal Grill",
      spiceLevel: 2,
    },
    {
      id: 7,
      slug: "saffron-chicken-tikka",
      category: "kebabs",
      categoryLabel: "Charcoal Kebabs",
      title: "Saffron Chicken Tikka",
      description:
        "Succulent boneless chicken thighs bathed in Kashmiri saffron, fresh lemon zest, hung yogurt, and warm cardamom, flame-seared and paired with green chutney.",
      priceCents: 2095,
      imageUrl: "public/images/chapli-kebab.jpg",
      imagePosition: "right",
      isSignature: false,
      isVegetarian: false,
      dietaryTag: "Mild & Smoky",
      spiceLevel: 1,
    },
    {
      id: 8,
      slug: "kabuli-pulao-shank",
      category: "mains",
      categoryLabel: "Rice & Mains",
      title: "Signature Kabuli Pulao",
      description:
        "Afghanistan's crown jewel. Fragrant aged brown basmati rice slow-steamed around a succulent 14-hour braised lamb shank, topped with caramelized carrots, raisins, and pistachios.",
      priceCents: 2795,
      imageUrl: "public/images/kabuli-pulao.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: false,
      dietaryTag: "House Icon",
      spiceLevel: 1,
    },
    {
      id: 9,
      slug: "paktia-lamb-rosh",
      category: "mains",
      categoryLabel: "Rice & Mains",
      title: "Paktia Lamb Rosh",
      description:
        "Slow-cooked in its own rich juices inside a sealed iron vessel with whole garlic cloves, Himalayan salt, baby potatoes, and cracked black pepper for melt-in-mouth tenderness.",
      priceCents: 2895,
      imageUrl: "public/images/lamb-rosh-karahi.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: false,
      dietaryTag: "Slow-Braised",
      spiceLevel: 1,
    },
    {
      id: 10,
      slug: "shinwari-lamb-karahi",
      category: "mains",
      categoryLabel: "Rice & Mains",
      title: "Shinwari Lamb Karahi",
      description:
        "Sizzling wok-fired bone-in lamb tossed with blistered heirloom tomatoes, julienned fresh ginger, charred green chilies, and fragrant clarified butter. Serves generously.",
      priceCents: 2995,
      imageUrl: "public/images/lamb-rosh-karahi.jpg",
      imagePosition: "top",
      isSignature: false,
      isVegetarian: false,
      dietaryTag: "Wok-Seared",
      spiceLevel: 3,
    },
    {
      id: 11,
      slug: "paktia-royal-feast",
      category: "mains",
      categoryLabel: "Rice & Mains",
      title: "Paktia Royal Feast Platter",
      description:
        "An abundant family banquet for 3–4 guests: Kabuli Pulao with lamb shank, Lamb Tikka & Chapli skewers, crispy Bolani, fresh tandoor naan, garlic chaka, and salata.",
      priceCents: 7995,
      imageUrl: "public/images/hero-feast.jpg",
      imagePosition: "center",
      isSignature: true,
      isVegetarian: false,
      dietaryTag: "Serves 3–4",
      spiceLevel: 2,
    },
    {
      id: 12,
      slug: "naan-e-afghani",
      category: "sides",
      categoryLabel: "Breads & Sides",
      title: "Tandoor Naan-e-Afghani",
      description:
        "Hand-stretched oval flatbread baked crisp on the blazing walls of our clay tandoor, brushed lightly with melted butter and dusted with toasted sesame and nigella seeds.",
      priceCents: 450,
      imageUrl: "public/images/afghan-naan.jpg",
      imagePosition: "center",
      isSignature: false,
      isVegetarian: true,
      dietaryTag: "Vegetarian",
      spiceLevel: 1,
    },
    {
      id: 13,
      slug: "garlic-yogurt-chaka",
      category: "sides",
      categoryLabel: "Breads & Sides",
      title: "Whipped Chaka & Green Chutney",
      description:
        "Velvety house-strained Afghan yogurt kissed with crushed garlic and dried mint, paired alongside our bright cilantro, green chili, and walnut chutney.",
      priceCents: 650,
      imageUrl: "public/images/bolani.jpg",
      imagePosition: "left",
      isSignature: false,
      isVegetarian: true,
      dietaryTag: "Vegetarian",
      spiceLevel: 1,
    },
    {
      id: 14,
      slug: "afghan-salata",
      category: "sides",
      categoryLabel: "Breads & Sides",
      title: "Salata-e-Afghani",
      description:
        "Crisp hand-diced Persian cucumbers, vine-ripened tomatoes, red onions, and fresh mint dressed with cold-pressed olive oil, lemon juice, and crimson sumac.",
      priceCents: 850,
      imageUrl: "public/images/afghan-naan.jpg",
      imagePosition: "right",
      isSignature: false,
      isVegetarian: true,
      dietaryTag: "Vegan · GF",
      spiceLevel: 1,
    },
    {
      id: 15,
      slug: "sheer-khurma-firni",
      category: "drinks_desserts",
      categoryLabel: "Drinks & Desserts",
      title: "Saffron Firni & Sheer Khurma",
      description:
        "Silky Afghan cardamom milk custard steeped with golden saffron threads and rosewater, finished with crushed green pistachios and delicate dried crimson rose petals.",
      priceCents: 995,
      imageUrl: "public/images/sheer-khurma-kahwa.jpg",
      imagePosition: "left",
      isSignature: true,
      isVegetarian: true,
      dietaryTag: "Sweet Finish",
      spiceLevel: 1,
    },
    {
      id: 16,
      slug: "cardamom-kahwa-pot",
      category: "drinks_desserts",
      categoryLabel: "Drinks & Desserts",
      title: "Green Tea Kahwa Service",
      description:
        "Steaming hammered brass pot of aromatic green tea infused with crushed green cardamom pods and saffron strands, served tableside with rock sugar and toasted almonds.",
      priceCents: 795,
      imageUrl: "public/images/sheer-khurma-kahwa.jpg",
      imagePosition: "right",
      isSignature: false,
      isVegetarian: true,
      dietaryTag: "Traditional Tea",
      spiceLevel: 1,
    },
  ];

  const GALLERY_ITEMS = [
    {
      id: "feast",
      src: "public/images/hero-feast.jpg",
      title: "The Paktia Royal Feast",
      subtitle: "Kabuli Pulao, Charcoal Skewers, Warm Naan & Chutneys",
      featured: true,
    },
    {
      id: "majlis",
      src: "public/images/dining-majlis.jpg",
      title: "The Private Majlis Lounge",
      subtitle: "Hand-woven crimson carpets & antique brass lanterns",
      featured: false,
    },
    {
      id: "pulao",
      src: "public/images/kabuli-pulao.jpg",
      title: "Signature Kabuli Pulao",
      subtitle: "14-hour braised lamb shank with glazed carrots & raisins",
      featured: false,
    },
    {
      id: "tikka",
      src: "public/images/lamb-tikka.jpg",
      title: "Live Oak Charcoal Grill",
      subtitle: "Sizzling lamb tikka skewers kissed by smoky embers",
      featured: false,
    },
    {
      id: "rosh",
      src: "public/images/lamb-rosh-karahi.jpg",
      title: "Hammered Iron Karahi",
      subtitle: "Blistered tomatoes, ginger & heritage Pashtun spices",
      featured: false,
    },
    {
      id: "kahwa",
      src: "public/images/sheer-khurma-kahwa.jpg",
      title: "Saffron Firni & Kahwa",
      subtitle: "Rose petals, pistachio custard & cardamom green tea",
      featured: false,
    },
    {
      id: "bolani",
      src: "public/images/bolani.jpg",
      title: "Pan-Seared Herb Bolani",
      subtitle: "Crisp blistered triangles with emerald cilantro chutney",
      featured: false,
    },
    {
      id: "chapli",
      src: "public/images/chapli-kebab.jpg",
      title: "Paktia Chapli Kebab",
      subtitle: "Studded with wild pomegranate seeds & crushed coriander",
      featured: false,
    },
  ];

  const INITIAL_REVIEWS = [
    {
      id: 1,
      guestName: "Tariq Mansoor",
      guestRole: "Local Guide · 42 reviews",
      rating: 5,
      dishHighlight: "Signature Kabuli Pulao",
      comment:
        "The Kabuli Pulao transported me straight back to family weddings in Gardez. Falling-off-the-bone lamb shank buried beneath perfumed basmati and sweet caramelized carrots. True Paktia hospitality from the first pour of Kahwa.",
    },
    {
      id: 2,
      guestName: "Elena & Marcus Reid",
      guestRole: "Anniversary Dinner",
      rating: 5,
      dishHighlight: "Private Majlis Experience",
      comment:
        "We booked the Private Majlis for eight guests and felt genuinely treasured all evening. The hammered brass lanterns, warm crimson carpets, sizzling lamb tikka, and silky saffron Firni made it an unforgettable celebration.",
    },
    {
      id: 3,
      guestName: "Farida Ahmadi",
      guestRole: "Verified Guest",
      rating: 5,
      dishHighlight: "Mantoo & Chapli Kebab",
      comment:
        "Rarely do you find Mantoo with wrappers this delicate and balanced garlic yogurt. Pair it with the crisp pomegranate-studded Chapli Kebab and fresh clay-oven naan—easily our family's favorite table in town.",
    },
    {
      id: 4,
      guestName: "David Kowalski",
      guestRole: "Culinary Writer",
      rating: 5,
      dishHighlight: "Shinwari Lamb Karahi",
      comment:
        "Restraint and mastery over live charcoal set Paktia apart. The Shinwari Lamb Karahi lets the pasture-raised lamb, blistered tomatoes, and fresh ginger shine without masking a single note. Exceptional execution.",
    },
    {
      id: 5,
      guestName: "Nadia Suleiman",
      guestRole: "Weekend Regular",
      rating: 5,
      dishHighlight: "Herb & Leek Bolani",
      comment:
        "Online ordering is seamless and our food arrives piping hot every Friday night. The blistered Bolani with that bright cilantro-walnut chutney disappears before we even open the mains!",
    },
    {
      id: 6,
      guestName: "Omar Zadran",
      guestRole: "Family Gathering",
      rating: 5,
      dishHighlight: "Paktia Royal Feast Platter",
      comment:
        "Brought my visiting parents here for the Royal Feast Platter and Paktia Lamb Rosh. My father stood up to thank the chef personally—authentic salt, tender meat, generous portions, zero shortcuts.",
    },
  ];

  const SEATING_PREFERENCES = [
    {
      id: "Family Hall",
      title: "Family Hall",
      description:
        "Spacious private-curtain booths designed for warm multigenerational gatherings.",
      capacity: "4–20+ Guests",
    },
    {
      id: "Standard Dining",
      title: "Standard Dining",
      description:
        "Warm timber tables beneath antique brass lanterns in our main dining room.",
      capacity: "1–8 Guests",
    },
    {
      id: "Private Majlis",
      title: "Private Majlis",
      description:
        "Traditional cushioned floor seating draped in hand-woven crimson Afghan carpets.",
      capacity: "4–16 Guests",
    },
  ];

  const TIME_SLOTS = [
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
  ];

  const FULL_ADDRESS = "4820 Heritage Boulevard, Suite 104, Tysons Corner, Vienna, VA 22182";

  /* ------------------------------------------------------------------------
     APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    activeCategory: "all",
    searchQuery: "",
    signatureOnly: false,
    vegetarianOnly: false,
    fulfillmentType: "pickup",
    cartStep: "cart",
    cart: loadJson(STORAGE_CART_KEY, []),
    reviews: [],
    selectedSeating: "Family Hall",
    lightboxIndex: null,
    selectedRating: 5,
    toastTimer: null,
  };

  /* ------------------------------------------------------------------------
     UTILITY HELPERS
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCurrency(cents) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format((cents || 0) / 100);
  }

  function computeTotals(subtotalCents, fulfillmentType) {
    const safeSubtotal = Math.max(0, Math.round(subtotalCents));
    const deliveryFeeCents =
      fulfillmentType === "delivery" && safeSubtotal > 0
        ? safeSubtotal >= FREE_DELIVERY_THRESHOLD_CENTS
          ? 0
          : DELIVERY_FEE_CENTS
        : 0;
    const taxCents = Math.round(safeSubtotal * TAX_RATE);
    return {
      subtotalCents: safeSubtotal,
      taxCents,
      deliveryFeeCents,
      totalCents: safeSubtotal + taxCents + deliveryFeeCents,
    };
  }

  function generateCode(prefix) {
    const digits = Math.floor(1000 + Math.random() * 9000);
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const letter = letters[Math.floor(Math.random() * letters.length)];
    return `${prefix}-${letter}${digits}`;
  }

  function getDateOffset(daysOffset) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function isHttpOrigin() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  function getCartQuantity(menuItemId) {
    const entry = state.cart.find((c) => c.menuItemId === menuItemId);
    return entry ? entry.quantity : 0;
  }

  function getTotalCartCount() {
    return state.cart.reduce((sum, entry) => sum + entry.quantity, 0);
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, entry) => sum + entry.priceCents * entry.quantity, 0);
  }

  function starSvg(filled, size) {
    return `<svg class="star-icon ${filled ? "filled" : ""}" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  function flameSvg(active) {
    return `<svg class="spice-flame ${active ? "on" : "off"}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     INITIALIZE SCROLL & NAVBAR
     ------------------------------------------------------------------------ */
  function initNavbarAndScroll() {
    const navbar = document.getElementById("navbar");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href");
        return { href: id, el: document.querySelector(id) };
      })
      .filter((item) => item.el);

    function handleScroll() {
      navbar.classList.toggle("scrolled", window.scrollY > 36);

      let closest = null;
      let minDist = Infinity;
      sections.forEach((sec) => {
        const dist = Math.abs(sec.el.getBoundingClientRect().top - 120);
        if (dist < minDist) {
          minDist = dist;
          closest = sec.href;
        }
      });

      if (closest && minDist < 650) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === closest);
        });
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Mobile Nav Drawer
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const mobileBackdrop = document.getElementById("mobile-nav-backdrop");

    function closeMobileNav() {
      mobileDrawer.classList.remove("open");
      mobileBackdrop.classList.remove("open");
      document.body.classList.remove("modal-open");
    }

    function openMobileNav() {
      mobileDrawer.classList.add("open");
      mobileBackdrop.classList.add("open");
      document.body.classList.add("modal-open");
    }

    document.getElementById("open-mobile-nav").addEventListener("click", openMobileNav);
    document.getElementById("close-mobile-nav").addEventListener("click", closeMobileNav);
    mobileBackdrop.addEventListener("click", closeMobileNav);

    mobileDrawer.querySelectorAll(".mobile-nav-link, .mobile-nav-book").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.getElementById("mobile-open-cart").addEventListener("click", () => {
      closeMobileNav();
      openCartDrawer();
    });

    // Scroll reveal observer
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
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
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     MENU RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  function renderCategoryTabs() {
    const container = document.getElementById("category-tabs");
    container.innerHTML = MENU_CATEGORIES.map((cat) => {
      const active = state.activeCategory === cat.id;
      return `<button type="button" role="tab" aria-selected="${active}" class="category-tab ${active ? "active" : ""}" data-category="${cat.id}">${escapeHtml(cat.label)}</button>`;
    }).join("");

    container.querySelectorAll(".category-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-category");
        renderCategoryTabs();
        renderMenuGrid();
      });
    });
  }

  function renderMenuGrid() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) return false;
      if (state.signatureOnly && !item.isSignature) return false;
      if (state.vegetarianOnly && !item.isVegetarian) return false;
      if (q) {
        const hay = `${item.title} ${item.description} ${item.categoryLabel} ${item.dietaryTag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const countLabel = document.getElementById("dish-count-label");
    countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"}`;

    const banner = document.getElementById("category-banner");
    const bannerTitle = document.getElementById("category-banner-title");
    if (state.activeCategory !== "all") {
      const meta = MENU_CATEGORIES.find((c) => c.id === state.activeCategory);
      bannerTitle.textContent = meta ? meta.label : "";
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }

    const grid = document.getElementById("menu-grid");
    const emptyState = document.getElementById("empty-menu-state");

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    grid.innerHTML = filtered
      .map((item) => {
        const qty = getCartQuantity(item.id);
        const badgeClass = item.isVegetarian ? "dish-badge-veg" : "dish-badge-meat";
        const flames = [1, 2, 3].map((lvl) => flameSvg(lvl <= item.spiceLevel)).join("");

        const actionHtml =
          qty === 0
            ? `<button type="button" class="btn btn-add-order" data-add-id="${item.id}">
                 <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                 Add to Order
               </button>`
            : `<div class="qty-stepper">
                 <button type="button" data-dec-id="${item.id}" aria-label="Decrease quantity of ${escapeHtml(item.title)}">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>
                 </button>
                 <span class="tabular-nums">${qty}</span>
                 <button type="button" data-inc-id="${item.id}" aria-label="Increase quantity of ${escapeHtml(item.title)}">
                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                 </button>
               </div>`;

        return `
          <article class="menu-card">
            <div class="menu-card-media">
              <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" style="object-position:${escapeHtml(item.imagePosition)};" loading="lazy">
              <div class="menu-card-scrim"></div>
              <div class="badge-group">
                ${item.isSignature ? `<span class="dish-badge dish-badge-sig">★ Signature</span>` : ""}
                <span class="dish-badge ${badgeClass}">${escapeHtml(item.dietaryTag)}</span>
              </div>
              <div class="price-pill tabular-nums">${formatCurrency(item.priceCents)}</div>
            </div>
            <div class="menu-card-body">
              <div class="menu-card-top">
                <div>
                  <span class="dish-category-label">${escapeHtml(item.categoryLabel)}</span>
                  <h3 class="dish-title">${escapeHtml(item.title)}</h3>
                </div>
                <div class="spice-meter" title="Spice level ${item.spiceLevel} of 3" aria-label="Spice level ${item.spiceLevel} of 3">
                  ${flames}
                </div>
              </div>
              <p class="dish-desc">${escapeHtml(item.description)}</p>
              <div class="menu-card-footer">
                <span class="dish-price-serif tabular-nums">${formatCurrency(item.priceCents)}</span>
                ${actionHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(Number(btn.getAttribute("data-add-id"))));
    });
    grid.querySelectorAll("[data-inc-id]").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(Number(btn.getAttribute("data-inc-id")), 1));
    });
    grid.querySelectorAll("[data-dec-id]").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(Number(btn.getAttribute("data-dec-id")), -1));
    });
  }

  function initMenuControls() {
    renderCategoryTabs();
    renderMenuGrid();

    const searchInput = document.getElementById("menu-search");
    const searchClear = document.getElementById("menu-search-clear");
    const sigBtn = document.getElementById("filter-signature");
    const vegBtn = document.getElementById("filter-vegetarian");

    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      searchClear.classList.toggle("hidden", !state.searchQuery);
      renderMenuGrid();
    });

    searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      searchInput.value = "";
      searchClear.classList.add("hidden");
      renderMenuGrid();
    });

    sigBtn.addEventListener("click", () => {
      state.signatureOnly = !state.signatureOnly;
      sigBtn.classList.toggle("active-signature", state.signatureOnly);
      renderMenuGrid();
    });

    vegBtn.addEventListener("click", () => {
      state.vegetarianOnly = !state.vegetarianOnly;
      vegBtn.classList.toggle("active-veg", state.vegetarianOnly);
      renderMenuGrid();
    });

    document.getElementById("view-full-menu-btn").addEventListener("click", () => {
      state.activeCategory = "all";
      renderCategoryTabs();
      renderMenuGrid();
    });

    document.getElementById("reset-filters-btn").addEventListener("click", () => {
      state.activeCategory = "all";
      state.searchQuery = "";
      state.signatureOnly = false;
      state.vegetarianOnly = false;
      searchInput.value = "";
      searchClear.classList.add("hidden");
      sigBtn.classList.remove("active-signature");
      vegBtn.classList.remove("active-veg");
      renderCategoryTabs();
      renderMenuGrid();
    });
  }

  /* ------------------------------------------------------------------------
     CART & CHECKOUT
     ------------------------------------------------------------------------ */
  function showToast(title) {
    const toast = document.getElementById("cart-toast");
    document.getElementById("toast-item-title").textContent = title;
    toast.classList.add("show");
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function addToCart(menuItemId) {
    const dish = MENU_ITEMS.find((m) => m.id === menuItemId);
    if (!dish) return;
    const existing = state.cart.find((c) => c.menuItemId === menuItemId);
    if (existing) {
      existing.quantity = Math.min(30, existing.quantity + 1);
    } else {
      state.cart.push({
        menuItemId: dish.id,
        title: dish.title,
        priceCents: dish.priceCents,
        imageUrl: dish.imageUrl,
        categoryLabel: dish.categoryLabel,
        quantity: 1,
      });
    }
    saveJson(STORAGE_CART_KEY, state.cart);
    syncCartUI();
    renderMenuGrid();
    if (!document.getElementById("cart-drawer").classList.contains("open")) {
      showToast(dish.title);
    }
  }

  function updateCartQty(menuItemId, delta) {
    state.cart = state.cart
      .map((entry) =>
        entry.menuItemId === menuItemId
          ? { ...entry, quantity: Math.min(30, entry.quantity + delta) }
          : entry
      )
      .filter((entry) => entry.quantity > 0);
    saveJson(STORAGE_CART_KEY, state.cart);
    syncCartUI();
    renderMenuGrid();
  }

  function removeFromCart(menuItemId) {
    state.cart = state.cart.filter((entry) => entry.menuItemId !== menuItemId);
    saveJson(STORAGE_CART_KEY, state.cart);
    syncCartUI();
    renderMenuGrid();
  }

  function openCartDrawer() {
    document.getElementById("cart-toast").classList.remove("show");
    document.getElementById("cart-drawer").classList.add("open");
    document.getElementById("cart-backdrop").classList.add("open");
    document.body.classList.add("modal-open");
    syncCartUI();
  }

  function closeCartDrawer() {
    document.getElementById("cart-drawer").classList.remove("open");
    document.getElementById("cart-backdrop").classList.remove("open");
    document.body.classList.remove("modal-open");
    document.getElementById("checkout-error").classList.add("hidden");
  }

  function syncCartUI() {
    const totalCount = getTotalCartCount();
    const subtotalCents = getCartSubtotal();
    const totals = computeTotals(subtotalCents, state.fulfillmentType);

    // Navbar & mobile badges
    const navBadge = document.getElementById("nav-cart-count");
    navBadge.textContent = String(totalCount);
    navBadge.classList.toggle("has-items", totalCount > 0);
    document.getElementById("mobile-cart-count").textContent = String(totalCount);
    document.getElementById("drawer-cart-count").textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;

    // Review strip below menu
    const strip = document.getElementById("review-order-strip");
    strip.classList.toggle("hidden", totalCount === 0);
    document.getElementById("strip-cart-count").textContent = String(totalCount);

    // Fulfillment buttons & free delivery meter
    document.getElementById("fulfill-pickup").classList.toggle("active", state.fulfillmentType === "pickup");
    document.getElementById("fulfill-delivery").classList.toggle("active", state.fulfillmentType === "delivery");

    const freeWrap = document.getElementById("free-delivery-wrap");
    if (state.fulfillmentType === "delivery" && state.cart.length > 0) {
      freeWrap.classList.remove("hidden");
      const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD_CENTS - subtotalCents);
      const pct = Math.min(100, (subtotalCents / FREE_DELIVERY_THRESHOLD_CENTS) * 100);
      document.getElementById("free-delivery-pct").textContent = `${Math.round(pct)}%`;
      document.getElementById("free-delivery-bar").style.width = `${pct}%`;
      document.getElementById("free-delivery-text").innerHTML =
        remaining > 0
          ? `Add <strong style="color:#9E2A2B;" class="tabular-nums">${formatCurrency(remaining)}</strong> more for free delivery`
          : `<strong style="color:#2E5A44;">Complimentary delivery unlocked!</strong>`;
    } else {
      freeWrap.classList.add("hidden");
    }

    // Drawer views
    const emptyView = document.getElementById("cart-empty-view");
    const itemsList = document.getElementById("cart-items-list");
    const checkoutForm = document.getElementById("checkout-form");
    const footer = document.getElementById("cart-drawer-footer");
    const proceedBtn = document.getElementById("proceed-checkout-btn");
    const submitBtn = document.getElementById("submit-order-btn");

    if (state.cart.length === 0) {
      state.cartStep = "cart";
      emptyView.classList.remove("hidden");
      itemsList.classList.add("hidden");
      checkoutForm.classList.add("hidden");
      footer.classList.add("hidden");
      return;
    }

    emptyView.classList.add("hidden");
    footer.classList.remove("hidden");

    if (state.cartStep === "cart") {
      itemsList.classList.remove("hidden");
      checkoutForm.classList.add("hidden");
      proceedBtn.classList.remove("hidden");
      submitBtn.classList.add("hidden");

      itemsList.innerHTML = state.cart
        .map(
          (entry) => `
          <div class="cart-item-row">
            <img src="${escapeHtml(entry.imageUrl)}" alt="${escapeHtml(entry.title)}">
            <div class="cart-item-main">
              <div class="cart-item-top">
                <div style="min-width:0;">
                  <div class="cart-item-title">${escapeHtml(entry.title)}</div>
                  <div class="cart-item-unit tabular-nums">${formatCurrency(entry.priceCents)} each</div>
                </div>
                <button type="button" class="cart-remove-btn" data-remove-id="${entry.menuItemId}" aria-label="Remove ${escapeHtml(entry.title)}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="cart-stepper">
                  <button type="button" data-cart-dec="${entry.menuItemId}" aria-label="Decrease quantity">−</button>
                  <span class="tabular-nums">${entry.quantity}</span>
                  <button type="button" data-cart-inc="${entry.menuItemId}" aria-label="Increase quantity">+</button>
                </div>
                <span class="cart-line-total tabular-nums">${formatCurrency(entry.priceCents * entry.quantity)}</span>
              </div>
            </div>
          </div>
        `
        )
        .join("");

      itemsList.querySelectorAll("[data-remove-id]").forEach((b) => {
        b.addEventListener("click", () => removeFromCart(Number(b.getAttribute("data-remove-id"))));
      });
      itemsList.querySelectorAll("[data-cart-inc]").forEach((b) => {
        b.addEventListener("click", () => updateCartQty(Number(b.getAttribute("data-cart-inc")), 1));
      });
      itemsList.querySelectorAll("[data-cart-dec]").forEach((b) => {
        b.addEventListener("click", () => updateCartQty(Number(b.getAttribute("data-cart-dec")), -1));
      });
    } else {
      itemsList.classList.add("hidden");
      checkoutForm.classList.remove("hidden");
      proceedBtn.classList.add("hidden");
      submitBtn.classList.remove("hidden");

      const addrGroup = document.getElementById("delivery-address-group");
      addrGroup.classList.toggle("hidden", state.fulfillmentType !== "delivery");
      document.getElementById("checkout-pay-note").textContent =
        `Pay upon ${state.fulfillmentType} at the restaurant or door. Your exact order total is calculated transparently below.`;
      submitBtn.textContent = `Place ${state.fulfillmentType === "pickup" ? "Pickup" : "Delivery"} Order · ${formatCurrency(totals.totalCents)}`;
    }

    // Totals
    document.getElementById("cart-subtotal").textContent = formatCurrency(totals.subtotalCents);
    document.getElementById("cart-tax").textContent = formatCurrency(totals.taxCents);
    const delRow = document.getElementById("cart-delivery-row");
    const delFee = document.getElementById("cart-delivery-fee");
    if (state.fulfillmentType === "delivery") {
      delRow.classList.remove("hidden");
      delFee.innerHTML =
        totals.deliveryFeeCents === 0
          ? `<span class="text-free">FREE</span>`
          : formatCurrency(totals.deliveryFeeCents);
    } else {
      delRow.classList.add("hidden");
    }
    document.getElementById("cart-total").textContent = formatCurrency(totals.totalCents);
  }

  function showOrderConfirmation(payload) {
    const order = payload.order;
    const lines = payload.items;
    document.getElementById("confirm-customer-heading").textContent = `Thank You, ${order.customerName}`;
    document.getElementById("confirm-order-number").textContent = order.orderNumber;

    const deliveryRow =
      order.deliveryFeeCents > 0
        ? `<div class="total-row"><span>Delivery Fee</span><span class="tabular-nums">${formatCurrency(order.deliveryFeeCents)}</span></div>`
        : "";

    document.getElementById("order-confirm-body").innerHTML = `
      <div class="summary-meta-box">
        <div class="summary-meta-left">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            ${
              order.fulfillmentType === "pickup"
                ? `<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/>`
                : `<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>`
            }
          </svg>
          <div>
            <div style="font-size:0.68rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:#70675B;">
              ${order.fulfillmentType === "pickup" ? "Pickup Order" : "Delivery Order"}
            </div>
            <div style="font-size:0.875rem; font-weight:600; color:#1C1C1E;">
              ${escapeHtml(order.deliveryAddress || "4820 Heritage Blvd, Suite 104")}
            </div>
          </div>
        </div>
        <div style="font-size:0.78rem; font-weight:600; color:#2E5A44; white-space:nowrap;">
          ${escapeHtml(payload.estimatedTime)}
        </div>
      </div>

      <h4 style="font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:#70675B; margin-bottom:0.6rem;">Itemized Summary</h4>
      <div class="summary-items-list">
        ${lines
          .map(
            (line) => `
          <div class="summary-line">
            <div style="display:flex; align-items:center; min-width:0;">
              <span class="summary-line-qty tabular-nums">${line.quantity}</span>
              <span style="font-weight:500; color:#1C1C1E;">${escapeHtml(line.titleSnapshot)}</span>
            </div>
            <strong class="tabular-nums">${formatCurrency(line.lineTotalCents)}</strong>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="totals-list" style="border-top:1px solid #E6DDD0; padding-top:1rem;">
        <div class="total-row"><span>Subtotal</span><span class="tabular-nums">${formatCurrency(order.subtotalCents)}</span></div>
        <div class="total-row"><span>Tax (8.5%)</span><span class="tabular-nums">${formatCurrency(order.taxCents)}</span></div>
        ${deliveryRow}
        <div class="total-row grand"><span>Total Due</span><span class="tabular-nums">${formatCurrency(order.totalCents)}</span></div>
      </div>
    `;

    document.getElementById("order-confirm-modal").classList.add("open");
    document.body.classList.add("modal-open");
  }

  function initCart() {
    // Sanitize loaded cart entries
    state.cart = Array.isArray(state.cart)
      ? state.cart.filter(
          (entry) =>
            entry &&
            typeof entry.menuItemId === "number" &&
            typeof entry.quantity === "number" &&
            entry.quantity > 0
        )
      : [];

    document.getElementById("open-cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("strip-open-cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("toast-view-cart").addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
    document.getElementById("cart-backdrop").addEventListener("click", closeCartDrawer);
    document.getElementById("empty-browse-link").addEventListener("click", closeCartDrawer);

    document.getElementById("fulfill-pickup").addEventListener("click", () => {
      state.fulfillmentType = "pickup";
      syncCartUI();
    });

    document.getElementById("fulfill-delivery").addEventListener("click", () => {
      state.fulfillmentType = "delivery";
      syncCartUI();
    });

    document.getElementById("proceed-checkout-btn").addEventListener("click", () => {
      state.cartStep = "checkout";
      syncCartUI();
    });

    document.getElementById("back-to-cart-btn").addEventListener("click", () => {
      state.cartStep = "cart";
      syncCartUI();
    });

    document.getElementById("checkout-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const errBox = document.getElementById("checkout-error");
      errBox.classList.add("hidden");

      const customerName = document.getElementById("order-name").value.trim();
      const customerPhone = document.getElementById("order-phone").value.trim();
      const deliveryAddress = document.getElementById("order-address").value.trim();
      const notes = document.getElementById("order-notes").value.trim();

      if (customerName.length < 2) {
        errBox.textContent = "Please enter your full name.";
        errBox.classList.remove("hidden");
        return;
      }
      if (customerPhone.length < 7) {
        errBox.textContent = "Please enter a valid phone number.";
        errBox.classList.remove("hidden");
        return;
      }
      if (state.fulfillmentType === "delivery" && deliveryAddress.length < 6) {
        errBox.textContent = "Please provide a complete delivery street address.";
        errBox.classList.remove("hidden");
        return;
      }

      const submitBtn = document.getElementById("submit-order-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending to Kitchen...";

      let confirmation = null;

      if (isHttpOrigin()) {
        try {
          const res = await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              customerName,
              customerPhone,
              fulfillmentType: state.fulfillmentType,
              deliveryAddress: state.fulfillmentType === "delivery" ? deliveryAddress : "",
              notes,
              items: state.cart.map((c) => ({ menuItemId: c.menuItemId, quantity: c.quantity })),
            }),
          });
          if (res.ok) {
            confirmation = await res.json();
          }
        } catch {
          // Backend not running (e.g., Live Server) — fall back to local receipt below
        }
      }

      if (!confirmation) {
        const subtotalCents = getCartSubtotal();
        const totals = computeTotals(subtotalCents, state.fulfillmentType);
        confirmation = {
          order: {
            orderNumber: generateCode("PKT"),
            customerName,
            customerPhone,
            fulfillmentType: state.fulfillmentType,
            deliveryAddress: state.fulfillmentType === "delivery" ? deliveryAddress : null,
            notes: notes || null,
            ...totals,
          },
          items: state.cart.map((c) => ({
            titleSnapshot: c.title,
            unitPriceCents: c.priceCents,
            quantity: c.quantity,
            lineTotalCents: c.priceCents * c.quantity,
          })),
          estimatedTime: state.fulfillmentType === "pickup" ? "25–35 minutes" : "45–55 minutes",
        };
      }

      submitBtn.disabled = false;
      state.cart = [];
      state.cartStep = "cart";
      saveJson(STORAGE_CART_KEY, []);
      document.getElementById("checkout-form").reset();
      closeCartDrawer();
      syncCartUI();
      renderMenuGrid();
      showOrderConfirmation(confirmation);
    });

    // Order confirmation modal controls
    const confirmModal = document.getElementById("order-confirm-modal");
    function closeOrderConfirm() {
      confirmModal.classList.remove("open");
      document.body.classList.remove("modal-open");
    }
    document.getElementById("close-order-confirm").addEventListener("click", closeOrderConfirm);
    document.getElementById("done-order-confirm").addEventListener("click", closeOrderConfirm);
    confirmModal.addEventListener("click", (e) => {
      if (e.target === confirmModal) closeOrderConfirm();
    });
    document.getElementById("print-receipt-btn").addEventListener("click", () => window.print());

    syncCartUI();
  }

  /* ------------------------------------------------------------------------
     GALLERY & LIGHTBOX
     ------------------------------------------------------------------------ */
  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = GALLERY_ITEMS.map(
      (item, idx) => `
      <button type="button" class="gallery-tile ${item.featured ? "featured" : ""}" data-gallery-idx="${idx}" aria-label="View ${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy">
        <div class="gallery-tile-overlay"></div>
        <div class="gallery-expand">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>
          </svg>
        </div>
        <div class="gallery-caption">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.subtitle)}</p>
        </div>
      </button>
    `
    ).join("");

    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    const subtitle = document.getElementById("lightbox-subtitle");

    function updateLightbox() {
      if (state.lightboxIndex === null) return;
      const item = GALLERY_ITEMS[state.lightboxIndex];
      img.src = item.src;
      img.alt = item.title;
      title.textContent = item.title;
      subtitle.textContent = item.subtitle;
    }

    function openLightbox(idx) {
      state.lightboxIndex = idx;
      updateLightbox();
      modal.classList.add("open");
      document.body.classList.add("modal-open");
    }

    function closeLightbox() {
      state.lightboxIndex = null;
      modal.classList.remove("open");
      document.body.classList.remove("modal-open");
    }

    grid.querySelectorAll(".gallery-tile").forEach((tile) => {
      tile.addEventListener("click", () => openLightbox(Number(tile.getAttribute("data-gallery-idx"))));
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", (e) => {
      e.stopPropagation();
      state.lightboxIndex = (state.lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightbox();
    });
    document.getElementById("lightbox-next").addEventListener("click", (e) => {
      e.stopPropagation();
      state.lightboxIndex = (state.lightboxIndex + 1) % GALLERY_ITEMS.length;
      updateLightbox();
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });

    window.addEventListener("keydown", (e) => {
      if (state.lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") {
        state.lightboxIndex = (state.lightboxIndex + 1) % GALLERY_ITEMS.length;
        updateLightbox();
      }
      if (e.key === "ArrowLeft") {
        state.lightboxIndex = (state.lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
        updateLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     CUSTOMER REVIEWS
     ------------------------------------------------------------------------ */
  function renderReviews() {
    document.getElementById("review-total-count").textContent = String(state.reviews.length + 340);
    const grid = document.getElementById("reviews-grid");

    grid.innerHTML = state.reviews
      .slice(0, 6)
      .map((rev) => {
        const stars = [0, 1, 2, 3, 4].map((i) => starSvg(i < rev.rating, 16)).join("");
        const initial = (rev.guestName || "G").charAt(0).toUpperCase();
        return `
          <article class="review-card">
            <svg class="review-quote-mark" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
              <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
            </svg>
            <div class="stars-row">${stars}</div>
            ${rev.dishHighlight ? `<span class="review-dish-tag">${escapeHtml(rev.dishHighlight)}</span>` : ""}
            <p class="review-comment">&ldquo;${escapeHtml(rev.comment)}&rdquo;</p>
            <div class="review-author">
              <div class="review-avatar">${escapeHtml(initial)}</div>
              <div style="min-width:0;">
                <div class="review-author-name">${escapeHtml(rev.guestName)}</div>
                <div class="review-author-role">${escapeHtml(rev.guestRole || "Verified Guest")}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderStarPicker() {
    const picker = document.getElementById("star-picker");
    picker.innerHTML = [1, 2, 3, 4, 5]
      .map(
        (num) =>
          `<button type="button" data-star="${num}" aria-label="Rate ${num} stars">${starSvg(num <= state.selectedRating, 24)}</button>`
      )
      .join("");
    picker.querySelectorAll("[data-star]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedRating = Number(btn.getAttribute("data-star"));
        renderStarPicker();
      });
    });
  }

  async function initReviews() {
    const savedLocal = loadJson(STORAGE_REVIEWS_KEY, []);
    state.reviews = [...savedLocal, ...INITIAL_REVIEWS];
    renderReviews();

    if (isHttpOrigin()) {
      try {
        const res = await fetch("/api/reviews");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.reviews) && data.reviews.length > 0) {
            state.reviews = data.reviews;
            renderReviews();
          }
        }
      } catch {
        // Standalone fallback already rendered
      }
    }

    const modal = document.getElementById("review-modal");
    const form = document.getElementById("review-form");
    const successView = document.getElementById("review-success-view");
    const errBox = document.getElementById("review-form-error");

    function closeReviewModal() {
      modal.classList.remove("open");
      document.body.classList.remove("modal-open");
      errBox.classList.add("hidden");
    }

    document.getElementById("open-review-modal").addEventListener("click", () => {
      form.classList.remove("hidden");
      successView.classList.add("hidden");
      errBox.classList.add("hidden");
      state.selectedRating = 5;
      renderStarPicker();
      modal.classList.add("open");
      document.body.classList.add("modal-open");
    });

    document.getElementById("close-review-modal").addEventListener("click", closeReviewModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeReviewModal();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.classList.add("hidden");

      const guestName = document.getElementById("rev-name").value.trim();
      const dishHighlight = document.getElementById("rev-dish").value.trim();
      const guestRole = document.getElementById("rev-role").value.trim() || "Verified Guest";
      const comment = document.getElementById("rev-comment").value.trim();

      if (guestName.length < 2) {
        errBox.textContent = "Please enter your name.";
        errBox.classList.remove("hidden");
        return;
      }
      if (comment.length < 12) {
        errBox.textContent = "Please share at least a short sentence about your visit.";
        errBox.classList.remove("hidden");
        return;
      }

      const submitBtn = document.getElementById("rev-submit-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Publishing...";

      let created = null;
      if (isHttpOrigin()) {
        try {
          const res = await fetch("/api/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              guestName,
              guestRole,
              dishHighlight,
              rating: state.selectedRating,
              comment,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            created = data.review;
          }
        } catch {
          // Offline fallback below
        }
      }

      if (!created) {
        created = {
          id: Date.now(),
          guestName,
          guestRole,
          dishHighlight: dishHighlight || null,
          rating: state.selectedRating,
          comment,
        };
        const updatedLocal = [created, ...loadJson(STORAGE_REVIEWS_KEY, [])];
        saveJson(STORAGE_REVIEWS_KEY, updatedLocal);
      }

      state.reviews = [created, ...state.reviews];
      renderReviews();
      submitBtn.disabled = false;
      submitBtn.textContent = "Publish Review";
      form.reset();
      form.classList.add("hidden");
      successView.classList.remove("hidden");

      window.setTimeout(closeReviewModal, 1500);
    });
  }

  /* ------------------------------------------------------------------------
     RESERVATIONS & LOOKUP
     ------------------------------------------------------------------------ */
  function renderSeatingOptions() {
    const overview = document.getElementById("seating-overview-list");
    overview.innerHTML = SEATING_PREFERENCES.map(
      (seat) => `
      <div class="seating-overview-item ${state.selectedSeating === seat.id ? "selected" : ""}">
        <div class="seating-overview-head">
          <h4>${escapeHtml(seat.title)}</h4>
          <span>${escapeHtml(seat.capacity)}</span>
        </div>
        <p>${escapeHtml(seat.description)}</p>
      </div>
    `
    ).join("");

    const selector = document.getElementById("seating-selector");
    selector.innerHTML = SEATING_PREFERENCES.map(
      (seat) => `
      <button type="button" class="seating-option ${state.selectedSeating === seat.id ? "selected" : ""}" data-seat-id="${escapeHtml(seat.id)}">
        <div class="seating-option-title">${escapeHtml(seat.title)}</div>
        <div class="seating-option-cap">${escapeHtml(seat.capacity)}</div>
      </button>
    `
    ).join("");

    selector.querySelectorAll("[data-seat-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedSeating = btn.getAttribute("data-seat-id");
        renderSeatingOptions();
      });
    });
  }

  function initReservations() {
    const dateInput = document.getElementById("res-date");
    const todayStr = getDateOffset(0);
    dateInput.min = todayStr;
    dateInput.value = getDateOffset(1);

    const timeSelect = document.getElementById("res-time");
    timeSelect.innerHTML = TIME_SLOTS.map(
      (slot) => `<option value="${slot}" ${slot === "7:00 PM" ? "selected" : ""}>${slot}</option>`
    ).join("");

    const guestsSelect = document.getElementById("res-guests");
    const guestOptions = [];
    for (let i = 1; i <= 20; i += 1) {
      guestOptions.push(`<option value="${i}" ${i === 4 ? "selected" : ""}>${i} ${i === 1 ? "Guest" : "Guests"}</option>`);
    }
    guestOptions.push(`<option value="22">20+ Guests (Group Banquet)</option>`);
    guestOptions.push(`<option value="26">25+ Guests (Private Hall)</option>`);
    guestsSelect.innerHTML = guestOptions.join("");

    renderSeatingOptions();

    const form = document.getElementById("reservation-form");
    const confirmedView = document.getElementById("reservation-confirmed");
    const errAlert = document.getElementById("res-error-alert");

    function clearFieldErrors() {
      errAlert.classList.add("hidden");
      ["err-res-name", "err-res-phone", "err-res-date"].forEach((id) => {
        const el = document.getElementById(id);
        el.textContent = "";
        el.classList.add("hidden");
      });
    }

    function showFieldError(id, message) {
      const el = document.getElementById(id);
      el.textContent = message;
      el.classList.remove("hidden");
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearFieldErrors();

      const fullName = document.getElementById("res-name").value.trim();
      const phoneNumber = document.getElementById("res-phone").value.trim();
      const reservationDate = dateInput.value;
      const timeSlot = timeSelect.value;
      const guestCount = Number(guestsSelect.value);
      const specialRequests = document.getElementById("res-notes").value.trim();

      let valid = true;
      if (fullName.length < 2) {
        showFieldError("err-res-name", "Please enter your full name.");
        valid = false;
      }
      if (phoneNumber.length < 7) {
        showFieldError("err-res-phone", "Please enter a valid phone number.");
        valid = false;
      }
      if (!reservationDate || reservationDate < todayStr) {
        showFieldError("err-res-date", "Please select today or a future date.");
        valid = false;
      }
      if (!valid) {
        errAlert.textContent = "Please review your booking details above.";
        errAlert.classList.remove("hidden");
        return;
      }

      const submitBtn = document.getElementById("res-submit-btn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Confirming Your Table...";

      let saved = null;
      if (isHttpOrigin()) {
        try {
          const res = await fetch("/api/reservations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fullName,
              phoneNumber,
              reservationDate,
              timeSlot,
              guestCount,
              seatingPreference: state.selectedSeating,
              specialRequests,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            saved = data.reservation;
          }
        } catch {
          // Offline fallback below
        }
      }

      if (!saved) {
        saved = {
          confirmationCode: generateCode("RSV"),
          fullName,
          phoneNumber,
          reservationDate,
          timeSlot,
          guestCount,
          seatingPreference: state.selectedSeating,
          specialRequests: specialRequests || null,
          status: "confirmed",
        };
      }

      // Save locally too so lookup always works offline
      const existing = loadJson(STORAGE_RESERVATIONS_KEY, {});
      existing[saved.confirmationCode.toUpperCase()] = saved;
      saveJson(STORAGE_RESERVATIONS_KEY, existing);

      submitBtn.disabled = false;
      submitBtn.textContent = "Confirm Reservation";

      document.getElementById("confirmed-receipt-content").innerHTML = `
        <div class="receipt-head">
          <span style="font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; color:#70675B;">Confirmation Code</span>
          <span class="receipt-code tabular-nums">${escapeHtml(saved.confirmationCode)}</span>
        </div>
        <div class="receipt-grid">
          <div><span class="receipt-label">Guest</span><span class="receipt-val">${escapeHtml(saved.fullName)}</span></div>
          <div><span class="receipt-label">Party Size</span><span class="receipt-val tabular-nums">${saved.guestCount} ${saved.guestCount === 1 ? "Guest" : "Guests"}</span></div>
          <div><span class="receipt-label">Date &amp; Time</span><span class="receipt-val tabular-nums">${escapeHtml(saved.reservationDate)} · ${escapeHtml(saved.timeSlot)}</span></div>
          <div><span class="receipt-label">Seating</span><span class="receipt-val">${escapeHtml(saved.seatingPreference)}</span></div>
        </div>
        ${saved.specialRequests ? `<div style="padding-top:0.65rem; border-top:1px solid #E6DDD0;"><span class="receipt-label">Special Notes</span><span style="font-size:0.78rem; color:#3B352F;">${escapeHtml(saved.specialRequests)}</span></div>` : ""}
      `;

      form.classList.add("hidden");
      confirmedView.classList.remove("hidden");
    });

    document.getElementById("new-reservation-btn").addEventListener("click", () => {
      form.reset();
      dateInput.value = getDateOffset(1);
      timeSelect.value = "7:00 PM";
      guestsSelect.value = "4";
      state.selectedSeating = "Family Hall";
      renderSeatingOptions();
      clearFieldErrors();
      confirmedView.classList.add("hidden");
      form.classList.remove("hidden");
    });

    // Reservation Lookup Modal
    const lookupModal = document.getElementById("lookup-modal");
    const lookupErr = document.getElementById("lookup-error");
    const lookupRes = document.getElementById("lookup-result");

    function closeLookup() {
      lookupModal.classList.remove("open");
      document.body.classList.remove("modal-open");
    }

    document.getElementById("open-lookup-modal").addEventListener("click", () => {
      lookupErr.classList.add("hidden");
      lookupRes.classList.add("hidden");
      lookupModal.classList.add("open");
      document.body.classList.add("modal-open");
    });
    document.getElementById("close-lookup-modal").addEventListener("click", closeLookup);
    lookupModal.addEventListener("click", (e) => {
      if (e.target === lookupModal) closeLookup();
    });

    document.getElementById("lookup-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      lookupErr.classList.add("hidden");
      lookupRes.classList.add("hidden");

      const code = document.getElementById("lookup-code-input").value.trim().toUpperCase();
      if (!code) {
        lookupErr.textContent = "Please enter your confirmation code.";
        lookupErr.classList.remove("hidden");
        return;
      }

      let found = null;
      if (isHttpOrigin()) {
        try {
          const res = await fetch(`/api/reservations/${encodeURIComponent(code)}`);
          if (res.ok) {
            const data = await res.json();
            found = data.reservation;
          }
        } catch {
          // Offline fallback below
        }
      }

      if (!found) {
        const localMap = loadJson(STORAGE_RESERVATIONS_KEY, {});
        found = localMap[code] || null;
      }

      if (!found) {
        lookupErr.textContent = "No reservation found with that confirmation code.";
        lookupErr.classList.remove("hidden");
        return;
      }

      lookupRes.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #F0E9DE; padding-bottom:0.5rem; margin-bottom:0.6rem;">
          <strong style="font-family:var(--font-display); color:#9E2A2B;">${escapeHtml(found.confirmationCode)}</strong>
          <span class="status-pill">${escapeHtml(found.status)}</span>
        </div>
        <div style="font-weight:600; color:#1C1C1E;">${escapeHtml(found.fullName)} · ${found.guestCount} Guests</div>
        <div style="font-size:0.78rem; color:#5F584F; margin-top:0.2rem;" class="tabular-nums">${escapeHtml(found.reservationDate)} at ${escapeHtml(found.timeSlot)}</div>
        <div style="font-size:0.78rem; color:#5F584F; margin-top:0.2rem;">Seating: ${escapeHtml(found.seatingPreference)}</div>
      `;
      lookupRes.classList.remove("hidden");
    });
  }

  /* ------------------------------------------------------------------------
     FOOTER ACTIONS
     ------------------------------------------------------------------------ */
  function initFooter() {
    document.getElementById("copyright-year").textContent = String(new Date().getFullYear());

    const copyBtn = document.getElementById("copy-address-btn");
    copyBtn.addEventListener("click", async () => {
      const label = copyBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(FULL_ADDRESS);
        label.textContent = "Copied";
        window.setTimeout(() => {
          label.textContent = "Copy";
        }, 2000);
      } catch {
        label.textContent = "Copied";
        window.setTimeout(() => {
          label.textContent = "Copy";
        }, 2000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP APPLICATION
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavbarAndScroll();
    initMenuControls();
    initCart();
    initGallery();
    initReviews();
    initReservations();
    initFooter();
  });
})();
