(() => {
  const STORAGE_KEYS = {
    listings: "otx_listings_v1",
    saved: "otx_saved_v1",
    chats: "otx_chats_v1"
  };

  const state = {
    listings: [],
    savedIds: new Set(),
    chats: {}, // { [listingId]: [{ sender: "me"|"seller", text, time }] }
    view: "browse", // "browse" | "saved" | "myads" | "chats"
    category: "all",
    city: "all",
    query: "",
    priceRange: "all",
    condition: "all",
    sort: "featured",
    activeListingId: null,
    activePhotoIdx: 0,
    phoneRevealed: false,
    uploadedPhotos: [] // array of dataURLs during form editing
  };

  const el = {};

  function cacheElements() {
    el.brandHomeBtn = document.getElementById("brand-home-btn");
    el.locationSelect = document.getElementById("location-select");
    el.searchInput = document.getElementById("search-input");
    el.searchClearBtn = document.getElementById("search-clear-btn");
    el.categoryBar = document.getElementById("category-bar");
    el.introBand = document.getElementById("intro-band");
    el.statTotalAds = document.getElementById("stat-total-ads");
    el.marketplaceSection = document.getElementById("marketplace-section");
    el.chatsSection = document.getElementById("chats-section");
    el.chatsList = document.getElementById("chats-list");
    el.viewBanner = document.getElementById("view-banner");
    el.viewBannerTitle = document.getElementById("view-banner-title");
    el.viewBannerDesc = document.getElementById("view-banner-desc");
    el.backToBrowseBtn = document.getElementById("back-to-browse-btn");
    el.chatsBackBtn = document.getElementById("chats-back-btn");
    el.filterToolbar = document.getElementById("filter-toolbar");
    el.resultSummary = document.getElementById("result-summary");
    el.clearFiltersBtn = document.getElementById("clear-filters-btn");
    el.priceFilter = document.getElementById("price-filter");
    el.conditionFilter = document.getElementById("condition-filter");
    el.sortSelect = document.getElementById("sort-select");
    el.listingsGrid = document.getElementById("listings-grid");
    el.emptyState = document.getElementById("empty-state");
    el.emptyStateTitle = document.getElementById("empty-state-title");
    el.emptyStateDesc = document.getElementById("empty-state-desc");
    el.emptyStateAction = document.getElementById("empty-state-action");

    el.navChatsBtn = document.getElementById("nav-chats-btn");
    el.navSavedBtn = document.getElementById("nav-saved-btn");
    el.navMyAdsBtn = document.getElementById("nav-myads-btn");
    el.chatsCountBadge = document.getElementById("chats-count-badge");
    el.savedCountBadge = document.getElementById("saved-count-badge");
    el.myAdsCountBadge = document.getElementById("myads-count-badge");
    el.openSellBtn = document.getElementById("open-sell-btn");

    el.detailBackdrop = document.getElementById("detail-modal-backdrop");
    el.detailCloseBtn = document.getElementById("detail-close-btn");
    el.detailContent = document.getElementById("detail-content");

    el.sellBackdrop = document.getElementById("sell-modal-backdrop");
    el.sellModalTitle = document.getElementById("sell-modal-title");
    el.sellCloseBtn = document.getElementById("sell-close-btn");
    el.sellCancelBtn = document.getElementById("sell-cancel-btn");
    el.sellForm = document.getElementById("sell-form");
    el.sellFormError = document.getElementById("sell-form-error");
    el.sellSubmitBtn = document.getElementById("sell-submit-btn");
    el.editListingId = document.getElementById("edit-listing-id");
    el.adCategory = document.getElementById("ad-category");
    el.adCondition = document.getElementById("ad-condition");
    el.adTitle = document.getElementById("ad-title");
    el.adPrice = document.getElementById("ad-price");
    el.adPriceUnit = document.getElementById("ad-price-unit");
    el.adNegotiable = document.getElementById("ad-negotiable");
    el.adCity = document.getElementById("ad-city");
    el.adArea = document.getElementById("ad-area");
    el.adHighlights = document.getElementById("ad-highlights");
    el.adDescription = document.getElementById("ad-description");
    el.adPhotos = document.getElementById("ad-photos");
    el.photoDropzone = document.getElementById("photo-dropzone");
    el.photoPreviewRow = document.getElementById("photo-preview-row");
    el.adSeller = document.getElementById("ad-seller");
    el.adPhone = document.getElementById("ad-phone");

    el.footerCities = document.getElementById("footer-cities");
    el.footerCategories = document.getElementById("footer-categories");
    el.resetDemoBtn = document.getElementById("reset-demo-btn");
    el.openContactBtn = document.getElementById("open-contact-btn");
    el.footerContactBtn = document.getElementById("footer-contact-btn");
    el.contactBackdrop = document.getElementById("contact-modal-backdrop");
    el.contactCloseBtn = document.getElementById("contact-close-btn");
    el.contactCopyBtn = document.getElementById("contact-copy-btn");
    el.contactCopyEmailBtn = document.getElementById("contact-copy-email-btn");
    el.contactWaForm = document.getElementById("contact-wa-form");
    el.contactName = document.getElementById("contact-name");
    el.contactMessage = document.getElementById("contact-message");
    el.toastContainer = document.getElementById("toast-container");
  }

  function loadState() {
    try {
      const savedListings = localStorage.getItem(STORAGE_KEYS.listings);
      state.listings = savedListings
        ? JSON.parse(savedListings)
        : structuredClone(window.OTX_SEED_LISTINGS);
    } catch {
      state.listings = structuredClone(window.OTX_SEED_LISTINGS);
    }

    try {
      const savedIds = localStorage.getItem(STORAGE_KEYS.saved);
      state.savedIds = new Set(savedIds ? JSON.parse(savedIds) : []);
    } catch {
      state.savedIds = new Set();
    }

    try {
      const savedChats = localStorage.getItem(STORAGE_KEYS.chats);
      state.chats = savedChats ? JSON.parse(savedChats) : {};
    } catch {
      state.chats = {};
    }
  }

  function persistListings() {
    try {
      localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(state.listings));
    } catch {
      showToast("Storage limit reached — try uploading smaller photos.");
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify([...state.savedIds]));
    } catch {
      // ignore quota error
    }
  }

  function persistChats() {
    try {
      localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(state.chats));
    } catch {
      // ignore quota error
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return "₹" + num.toLocaleString("en-IN");
  }

  function formatRelativeTime(timestamp) {
    const diffMs = Date.now() - Number(timestamp || Date.now());
    const mins = Math.floor(diffMs / 60000);
    if (mins < 2) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  function formatClockTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function getCategoryLabel(id) {
    const found = window.OTX_CATEGORIES.find((c) => c.id === id);
    return found ? found.label : id;
  }

  function getInitials(name) {
    return (name || "U")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("");
  }

  function maskPhone(phone) {
    const clean = (phone || "+91 98000 00000").trim();
    if (clean.length < 6) return "••••••••";
    return clean.slice(0, 6) + "••• ••" + clean.slice(-2);
  }

  function showToast(message) {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    el.toastContainer.appendChild(node);
    setTimeout(() => {
      node.style.opacity = "0";
      node.style.transition = "opacity 0.25s ease";
      setTimeout(() => node.remove(), 260);
    }, 2600);
  }

  function renderCategories() {
    el.categoryBar.innerHTML = window.OTX_CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="cat-chip ${state.category === cat.id ? "active" : ""}"
          role="tab"
          aria-selected="${state.category === cat.id}"
          data-category="${cat.id}"
        >
          ${cat.icon}
          <span>${escapeHtml(cat.label)}</span>
        </button>
      `
    ).join("");
  }

  function renderFooterLinks() {
    el.footerCities.innerHTML = window.OTX_CITIES.map(
      (city) =>
        `<li><button type="button" class="footer-link" data-footer-city="${escapeHtml(city)}">${escapeHtml(city)}</button></li>`
    ).join("");

    el.footerCategories.innerHTML = window.OTX_CATEGORIES.filter((c) => c.id !== "all")
      .map(
        (cat) =>
          `<li><button type="button" class="footer-link" data-footer-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button></li>`
      )
      .join("");
  }

  function updateBadges() {
    const savedCount = [...state.savedIds].filter((id) =>
      state.listings.some((item) => item.id === id)
    ).length;
    const myAdsCount = state.listings.filter((item) => item.isMine).length;
    const chatCount = Object.keys(state.chats).filter(
      (id) => state.chats[id]?.length && state.listings.some((l) => l.id === id)
    ).length;

    const applyBadge = (badgeEl, count) => {
      badgeEl.textContent = String(count);
      badgeEl.classList.toggle("hidden", count === 0);
    };

    applyBadge(el.savedCountBadge, savedCount);
    applyBadge(el.myAdsCountBadge, myAdsCount);
    applyBadge(el.chatsCountBadge, chatCount);

    el.navSavedBtn.classList.toggle("active", state.view === "saved");
    el.navMyAdsBtn.classList.toggle("active", state.view === "myads");
    el.navChatsBtn.classList.toggle("active", state.view === "chats");

    el.statTotalAds.textContent = String(state.listings.filter((l) => !l.sold).length);
  }

  function getFilteredListings() {
    let list = [...state.listings];

    if (state.view === "saved") {
      list = list.filter((item) => state.savedIds.has(item.id));
    } else if (state.view === "myads") {
      list = list.filter((item) => item.isMine);
    }

    if (state.category !== "all") {
      list = list.filter((item) => item.category === state.category);
    }

    if (state.city !== "all") {
      list = list.filter((item) => item.city === state.city);
    }

    if (state.condition !== "all") {
      list = list.filter((item) => item.condition === state.condition);
    }

    if (state.priceRange !== "all") {
      const [min, max] = state.priceRange.split("-").map(Number);
      list = list.filter((item) => item.price >= min && item.price <= max);
    }

    const q = state.query.trim().toLowerCase();
    if (q) {
      list = list.filter((item) => {
        const haystack = [
          item.title,
          item.description,
          item.highlights,
          item.city,
          item.area,
          getCategoryLabel(item.category),
          item.sellerName
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    switch (state.sort) {
      case "newest":
        list.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "featured":
      default:
        list.sort((a, b) => {
          if (a.sold !== b.sold) return a.sold ? 1 : -1;
          if (a.isMine !== b.isMine) return a.isMine ? -1 : 1;
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return b.createdAt - a.createdAt;
        });
        break;
    }

    return list;
  }

  function hasActiveFilters() {
    return (
      state.category !== "all" ||
      state.city !== "all" ||
      state.query.trim() !== "" ||
      state.priceRange !== "all" ||
      state.condition !== "all"
    );
  }

  function buildEditorialVisual(item) {
    const cat = window.OTX_CATEGORIES.find((c) => c.id === item.category);
    const visualClass = item.category === "services" ? "cat-services" : "cat-jobs";
    return `
      <div class="card-editorial-visual ${visualClass}">
        <span class="editorial-icon-wrap">${cat ? cat.icon : ""}</span>
        <div>
          <div class="editorial-kicker">${escapeHtml(item.editorialKicker || getCategoryLabel(item.category))}</div>
          <p class="editorial-headline">${escapeHtml(item.editorialHeadline || item.title)}</p>
        </div>
      </div>
    `;
  }

  function renderListings() {
    updateBadges();
    el.searchClearBtn.classList.toggle("hidden", state.query.trim() === "");

    if (state.view === "chats") {
      el.introBand.classList.add("hidden");
      el.marketplaceSection.classList.add("hidden");
      el.chatsSection.classList.remove("hidden");
      renderChatsInbox();
      return;
    }

    el.chatsSection.classList.add("hidden");
    el.marketplaceSection.classList.remove("hidden");
    el.introBand.classList.toggle("hidden", state.view !== "browse");

    if (state.view === "saved") {
      el.viewBanner.classList.remove("hidden");
      el.viewBannerTitle.textContent = "Saved Ads";
      el.viewBannerDesc.textContent = "Listings you bookmarked to revisit later.";
    } else if (state.view === "myads") {
      el.viewBanner.classList.remove("hidden");
      el.viewBannerTitle.textContent = "My Posted Ads";
      el.viewBannerDesc.textContent = "Edit, mark as sold, or remove ads you posted in this browser.";
    } else {
      el.viewBanner.classList.add("hidden");
    }

    const filtered = getFilteredListings();
    const locText = state.city === "all" ? "All India" : state.city;
    const catText = state.category === "all" ? "" : ` in ${getCategoryLabel(state.category)}`;
    el.resultSummary.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "ad" : "ads"}${catText} • ${locText}`;
    el.clearFiltersBtn.classList.toggle("hidden", !hasActiveFilters());

    if (filtered.length === 0) {
      el.listingsGrid.innerHTML = "";
      el.emptyState.classList.remove("hidden");

      if (state.view === "saved") {
        el.emptyStateTitle.textContent = "No saved ads yet";
        el.emptyStateDesc.textContent = "Tap the heart icon on any listing to save it here.";
        el.emptyStateAction.textContent = "Browse ads";
      } else if (state.view === "myads") {
        el.emptyStateTitle.textContent = "You haven't posted any ads yet";
        el.emptyStateDesc.textContent = "Click the button below to publish your first free listing.";
        el.emptyStateAction.textContent = "+ Post a Free Ad";
      } else {
        el.emptyStateTitle.textContent = "No matching ads found";
        el.emptyStateDesc.textContent = "Try clearing your search, price range, or city filter.";
        el.emptyStateAction.textContent = "Reset filters";
      }
      return;
    }

    el.emptyState.classList.add("hidden");

    el.listingsGrid.innerHTML = filtered
      .map((item) => {
        const isSaved = state.savedIds.has(item.id);
        const hasPhoto = Array.isArray(item.images) && item.images.length > 0;
        const badges = [];
        if (item.sold) badges.push(`<span class="badge badge-sold">Sold</span>`);
        else if (item.isMine) badges.push(`<span class="badge badge-mine">Your Ad</span>`);
        else if (item.featured) badges.push(`<span class="badge badge-featured">Featured</span>`);

        return `
          <article class="listing-card ${item.sold ? "is-sold" : ""}" data-listing-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)} for ${formatINR(item.price)}">
            <div class="card-media">
              ${badges.length ? `<div class="card-badges">${badges.join("")}</div>` : ""}
              <button
                type="button"
                class="fav-btn ${isSaved ? "is-saved" : ""}"
                data-fav-id="${escapeHtml(item.id)}"
                aria-label="${isSaved ? "Remove from saved ads" : "Save ad"}"
                aria-pressed="${isSaved}"
              >
                <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
              ${
                hasPhoto
                  ? `<img src="${escapeHtml(item.images[0])}" alt="${escapeHtml(item.title)}" loading="lazy" />`
                  : buildEditorialVisual(item)
              }
              ${
                hasPhoto && item.images.length > 1
                  ? `<span class="photo-count-pill">${item.images.length} photos</span>`
                  : ""
              }
            </div>
            <div class="card-body">
              <div class="card-price-row">
                <span class="card-price">${formatINR(item.price)}</span>
                ${item.priceUnit ? `<span class="card-unit">${escapeHtml(item.priceUnit)}</span>` : ""}
              </div>
              <h3 class="card-title">${escapeHtml(item.title)}</h3>
              <p class="card-highlights">${escapeHtml(item.highlights || `${item.condition} • ${getCategoryLabel(item.category)}`)}</p>
              <div class="card-footer">
                <span class="card-location">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  ${escapeHtml(item.area)}, ${escapeHtml(item.city)}
                </span>
                <span class="card-date">${formatRelativeTime(item.createdAt)}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderChatsInbox() {
    const entries = Object.entries(state.chats)
      .filter(([id, messages]) => messages?.length && state.listings.some((l) => l.id === id))
      .sort((a, b) => {
        const lastA = a[1][a[1].length - 1]?.time || 0;
        const lastB = b[1][b[1].length - 1]?.time || 0;
        return lastB - lastA;
      });

    if (entries.length === 0) {
      el.chatsList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h3>No conversations yet</h3>
          <p>Open any listing and send a message to the seller to start chatting.</p>
          <button type="button" class="btn-primary" id="empty-chats-browse-btn">Browse listings</button>
        </div>
      `;
      document.getElementById("empty-chats-browse-btn")?.addEventListener("click", () => {
        switchView("browse");
      });
      return;
    }

    el.chatsList.innerHTML = entries
      .map(([listingId, messages]) => {
        const item = state.listings.find((l) => l.id === listingId);
        const lastMsg = messages[messages.length - 1];
        const hasPhoto = item.images && item.images.length > 0;
        return `
          <div class="chat-row" data-open-chat="${escapeHtml(listingId)}" role="button" tabindex="0">
            <div class="chat-thumb">
              ${
                hasPhoto
                  ? `<img src="${escapeHtml(item.images[0])}" alt="${escapeHtml(item.title)}" />`
                  : escapeHtml(getCategoryLabel(item.category).slice(0, 4).toUpperCase())
              }
            </div>
            <div class="chat-row-body">
              <div class="chat-row-top">
                <h3 class="chat-row-title">${escapeHtml(item.sellerName)} &middot; ${escapeHtml(item.title)}</h3>
                <span class="chat-row-time">${formatRelativeTime(lastMsg.time)}</span>
              </div>
              <p class="chat-row-preview">
                ${lastMsg.sender === "me" ? "You: " : ""}${escapeHtml(lastMsg.text)}
              </p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function switchView(view) {
    state.view = view;
    renderListings();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleSaved(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showToast("Removed from saved ads");
    } else {
      state.savedIds.add(id);
      showToast("Saved to your shortlist");
    }
    persistSaved();
    renderListings();
    if (state.activeListingId === id && !el.detailBackdrop.classList.contains("hidden")) {
      renderDetailModal(id);
    }
  }

  function openDetailModal(id) {
    const item = state.listings.find((l) => l.id === id);
    if (!item) return;
    state.activeListingId = id;
    state.activePhotoIdx = 0;
    state.phoneRevealed = false;
    window.history.replaceState(null, "", `#ad=${encodeURIComponent(id)}`);
    renderDetailModal(id);
    el.detailBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    el.detailBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
    state.activeListingId = null;
    if (window.location.hash.startsWith("#ad=")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function renderDetailModal(id) {
    const item = state.listings.find((l) => l.id === id);
    if (!item) return;

    const isSaved = state.savedIds.has(item.id);
    const hasPhoto = Array.isArray(item.images) && item.images.length > 0;
    const activeSrc = hasPhoto ? item.images[state.activePhotoIdx] || item.images[0] : "";
    const specsObj = item.specs && Object.keys(item.specs).length
      ? item.specs
      : {
          Category: getCategoryLabel(item.category),
          Condition: item.condition,
          City: item.city,
          Area: item.area
        };
    const thread = state.chats[item.id] || [];

    el.detailContent.innerHTML = `
      <div class="detail-left">
        <div class="detail-gallery-main">
          ${
            hasPhoto
              ? `<img src="${escapeHtml(activeSrc)}" alt="${escapeHtml(item.title)}" id="detail-main-img" />`
              : buildEditorialVisual(item)
          }
          ${
            item.sold
              ? `<div class="card-badges"><span class="badge badge-sold">Marked Sold</span></div>`
              : ""
          }
        </div>
        ${
          hasPhoto && item.images.length > 1
            ? `
              <div class="detail-thumbs">
                ${item.images
                  .map(
                    (src, idx) => `
                      <button type="button" class="detail-thumb ${idx === state.activePhotoIdx ? "active" : ""}" data-thumb-idx="${idx}" aria-label="Show photo ${idx + 1}">
                        <img src="${escapeHtml(src)}" alt="Thumbnail ${idx + 1}" />
                      </button>
                    `
                  )
                  .join("")}
              </div>
            `
            : ""
        }

        <h3 class="detail-section-title">Details</h3>
        <div class="specs-grid">
          ${Object.entries(specsObj)
            .map(
              ([k, v]) => `
                <div class="spec-box">
                  <span>${escapeHtml(k)}</span>
                  <strong>${escapeHtml(v)}</strong>
                </div>
              `
            )
            .join("")}
        </div>

        <h3 class="detail-section-title">Description</h3>
        <p class="detail-description">${escapeHtml(item.description)}</p>
      </div>

      <div class="detail-right">
        <div class="detail-price-row">
          <span class="detail-price">${formatINR(item.price)}${item.priceUnit ? `<small class="card-unit"> ${escapeHtml(item.priceUnit)}</small>` : ""}</span>
          ${item.negotiable ? `<span class="detail-negotiable">Negotiable</span>` : ""}
        </div>

        <h2 class="detail-title" id="detail-title">${escapeHtml(item.title)}</h2>

        <div class="detail-meta-line">
          <span>${escapeHtml(item.area)}, ${escapeHtml(item.city)}</span>
          <span>&bull;</span>
          <span>Posted ${formatRelativeTime(item.createdAt)}</span>
          <span>&bull;</span>
          <span>${escapeHtml(item.condition)}</span>
        </div>

        <div class="detail-action-row">
          <button type="button" class="btn-outline" id="detail-save-btn">
            ${isSaved ? "Saved ♥" : "Save Ad"}
          </button>
          <button type="button" class="btn-outline" id="detail-share-btn">
            Copy Link
          </button>
        </div>

        <div class="seller-card">
          <div class="seller-avatar" aria-hidden="true">${escapeHtml(getInitials(item.sellerName))}</div>
          <div class="seller-info">
            <strong>${escapeHtml(item.sellerName)} ${item.sellerVerified ? "✓" : ""}</strong>
            <span>Member since ${escapeHtml(item.sellerSince || "2026")} &bull; Replies quickly</span>
          </div>
        </div>

        <div class="phone-box">
          <span id="detail-phone-text">${state.phoneRevealed ? escapeHtml(item.phone || "+91 98000 00000") : escapeHtml(maskPhone(item.phone))}</span>
          <button type="button" id="detail-phone-toggle">${state.phoneRevealed ? "Hide" : "Show number"}</button>
        </div>

        <div class="chat-panel">
          <div class="chat-panel-header">
            <span>Chat with ${escapeHtml(item.sellerName.split(" ")[0])}</span>
            <span>Demo Inbox</span>
          </div>
          <div class="chat-messages" id="detail-chat-messages">
            ${
              thread.length === 0
                ? `<p class="chat-placeholder">Ask about availability, final price, or pickup time.</p>`
                : thread
                    .map(
                      (msg) => `
                        <div class="chat-msg ${msg.sender === "me" ? "me" : "seller"}">
                          ${escapeHtml(msg.text)}
                          <time>${formatClockTime(msg.time)}</time>
                        </div>
                      `
                    )
                    .join("")
            }
          </div>
          <form class="chat-form" id="detail-chat-form">
            <input type="text" id="detail-chat-input" placeholder="Write a message..." maxlength="240" autocomplete="off" />
            <button type="submit">Send</button>
          </form>
        </div>

        <div class="quick-replies">
          <button type="button" class="quick-reply-btn" data-quick-msg="Hi, is this still available?">Still available?</button>
          <button type="button" class="quick-reply-btn" data-quick-msg="What is your best final price?">Best price?</button>
          <button type="button" class="quick-reply-btn" data-quick-msg="Can I inspect it today evening?">Inspect today?</button>
        </div>

        ${
          item.isMine
            ? `
              <div class="owner-actions">
                <button type="button" class="btn-outline" id="owner-edit-btn">Edit Ad</button>
                <button type="button" class="btn-primary" id="owner-sold-btn">${item.sold ? "Mark Active" : "Mark Sold"}</button>
                <button type="button" class="btn-danger" id="owner-delete-btn">Delete</button>
              </div>
            `
            : ""
        }

        <div class="safety-note">
          <strong>Safety tip:</strong> Meet in a well-lit public spot and check the item thoroughly before paying. Never transfer an advance fee.
        </div>
      </div>
    `;

    // Scroll chat to bottom
    const msgBox = document.getElementById("detail-chat-messages");
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;

    // Gallery thumbnail handlers
    el.detailContent.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePhotoIdx = Number(btn.dataset.thumbIdx);
        renderDetailModal(item.id);
      });
    });

    document.getElementById("detail-save-btn")?.addEventListener("click", () => toggleSaved(item.id));

    document.getElementById("detail-share-btn")?.addEventListener("click", async () => {
      const shareUrl = `${window.location.origin}${window.location.pathname}#ad=${encodeURIComponent(item.id)}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Listing link copied to clipboard");
      } catch {
        showToast("Copy this URL: " + shareUrl);
      }
    });

    document.getElementById("detail-phone-toggle")?.addEventListener("click", () => {
      state.phoneRevealed = !state.phoneRevealed;
      const phoneSpan = document.getElementById("detail-phone-text");
      const toggleBtn = document.getElementById("detail-phone-toggle");
      if (phoneSpan && toggleBtn) {
        phoneSpan.textContent = state.phoneRevealed
          ? item.phone || "+91 98000 00000"
          : maskPhone(item.phone);
        toggleBtn.textContent = state.phoneRevealed ? "Hide" : "Show number";
      }
    });

    const chatForm = document.getElementById("detail-chat-form");
    const chatInput = document.getElementById("detail-chat-input");

    const sendMessage = (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      if (!state.chats[item.id]) state.chats[item.id] = [];
      state.chats[item.id].push({ sender: "me", text: trimmed, time: Date.now() });
      persistChats();
      updateBadges();
      renderDetailModal(item.id);

      if (!item.isMine) {
        const replyListingId = item.id;
        setTimeout(() => {
          const replies = [
            `Hi! Yes, it's still available in ${item.area}. Happy to share more details or schedule a quick visit.`,
            `Thanks for reaching out! ${item.negotiable ? "We can discuss a fair price when you inspect it." : "The price is fairly firm, though I can throw in delivery help nearby."}`,
            `Sure, I'm usually free after 6 PM on weekdays or anytime this weekend.`
          ];
          const replyIndex = Math.min(state.chats[replyListingId].length - 1, replies.length - 1) % replies.length;
          state.chats[replyListingId].push({
            sender: "seller",
            text: replies[replyIndex],
            time: Date.now()
          });
          persistChats();
          updateBadges();
          if (state.activeListingId === replyListingId && !el.detailBackdrop.classList.contains("hidden")) {
            renderDetailModal(replyListingId);
          }
          if (state.view === "chats") {
            renderChatsInbox();
          }
        }, 700);
      }
    };

    chatForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage(chatInput.value);
    });

    el.detailContent.querySelectorAll("[data-quick-msg]").forEach((btn) => {
      btn.addEventListener("click", () => sendMessage(btn.dataset.quickMsg));
    });

    document.getElementById("owner-edit-btn")?.addEventListener("click", () => {
      closeDetailModal();
      openSellModal(item);
    });

    document.getElementById("owner-sold-btn")?.addEventListener("click", () => {
      item.sold = !item.sold;
      persistListings();
      renderListings();
      renderDetailModal(item.id);
      showToast(item.sold ? "Ad marked as sold" : "Ad is active again");
    });

    document.getElementById("owner-delete-btn")?.addEventListener("click", () => {
      state.listings = state.listings.filter((l) => l.id !== item.id);
      state.savedIds.delete(item.id);
      delete state.chats[item.id];
      persistListings();
      persistSaved();
      persistChats();
      closeDetailModal();
      renderListings();
      showToast("Ad deleted");
    });
  }

  function renderPhotoPreviews() {
    el.photoPreviewRow.innerHTML = state.uploadedPhotos
      .map(
        (src, idx) => `
          <div class="photo-preview-item">
            <img src="${src}" alt="Upload preview ${idx + 1}" />
            <button type="button" class="photo-preview-remove" data-remove-photo="${idx}" aria-label="Remove photo ${idx + 1}">&times;</button>
          </div>
        `
      )
      .join("");

    el.photoPreviewRow.querySelectorAll("[data-remove-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.uploadedPhotos.splice(Number(btn.dataset.removePhoto), 1);
        renderPhotoPreviews();
      });
    });
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 760;
          const maxH = 570;
          let { width, height } = img;
          const ratio = Math.min(maxW / width, maxH / height, 1);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoFiles(fileList) {
    const remaining = 4 - state.uploadedPhotos.length;
    if (remaining <= 0) {
      showToast("You can attach up to 4 photos per ad.");
      return;
    }

    const files = [...fileList].filter((f) => f.type.startsWith("image/")).slice(0, remaining);
    for (const file of files) {
      try {
        const dataUrl = await compressImageFile(file);
        state.uploadedPhotos.push(dataUrl);
      } catch {
        showToast("Could not read one of the images.");
      }
    }
    renderPhotoPreviews();
  }

  function openSellModal(existing = null) {
    el.sellFormError.classList.add("hidden");
    el.sellForm.reset();

    if (existing) {
      el.sellModalTitle.textContent = "Edit Your Ad";
      el.sellSubmitBtn.textContent = "Save Changes";
      el.editListingId.value = existing.id;
      el.adCategory.value = existing.category;
      el.adCondition.value = existing.condition;
      el.adTitle.value = existing.title;
      el.adPrice.value = existing.price;
      el.adPriceUnit.value = existing.priceUnit || "";
      el.adNegotiable.checked = Boolean(existing.negotiable);
      el.adCity.value = existing.city;
      el.adArea.value = existing.area;
      el.adHighlights.value = existing.highlights || "";
      el.adDescription.value = existing.description;
      el.adSeller.value = existing.sellerName;
      el.adPhone.value = existing.phone || "";
      state.uploadedPhotos = [...(existing.images || [])];
    } else {
      el.sellModalTitle.textContent = "Post a Free Ad";
      el.sellSubmitBtn.textContent = "Publish Ad";
      el.editListingId.value = "";
      el.adCity.value = state.city === "all" ? "Bengaluru" : state.city;
      el.adNegotiable.checked = true;
      state.uploadedPhotos = [];
    }

    renderPhotoPreviews();
    el.sellBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    setTimeout(() => el.adTitle.focus(), 60);
  }

  function closeSellModal() {
    el.sellBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function handleSellSubmit(e) {
    e.preventDefault();
    el.sellFormError.classList.add("hidden");

    const title = el.adTitle.value.trim();
    const price = Number(el.adPrice.value);
    const area = el.adArea.value.trim();
    const description = el.adDescription.value.trim();
    const sellerName = el.adSeller.value.trim();

    if (title.length < 5) {
      el.sellFormError.textContent = "Please add a clear ad title (at least 5 characters).";
      el.sellFormError.classList.remove("hidden");
      return;
    }
    if (Number.isNaN(price) || price < 0 || el.adPrice.value.trim() === "") {
      el.sellFormError.textContent = "Please enter a valid price in ₹.";
      el.sellFormError.classList.remove("hidden");
      return;
    }
    if (!area || !description || !sellerName) {
      el.sellFormError.textContent = "Please fill in your area, description, and name.";
      el.sellFormError.classList.remove("hidden");
      return;
    }

    const editId = el.editListingId.value;
    const category = el.adCategory.value;
    const condition = el.adCondition.value;
    const city = el.adCity.value;
    const highlights = el.adHighlights.value.trim() || `${condition} • ${getCategoryLabel(category)}`;

    if (editId) {
      const target = state.listings.find((l) => l.id === editId);
      if (target) {
        target.category = category;
        target.condition = condition;
        target.title = title;
        target.price = price;
        target.priceUnit = el.adPriceUnit.value;
        target.negotiable = el.adNegotiable.checked;
        target.city = city;
        target.area = area;
        target.highlights = highlights;
        target.description = description;
        target.sellerName = sellerName;
        target.phone = el.adPhone.value.trim() || "+91 98000 00000";
        target.images = [...state.uploadedPhotos];
        target.specs = {
          Category: getCategoryLabel(category),
          Condition: condition,
          Location: `${area}, ${city}`,
          Negotiable: target.negotiable ? "Yes" : "Fixed price"
        };
      }
      persistListings();
      closeSellModal();
      renderListings();
      showToast("Your ad has been updated!");
      return;
    }

    const newAd = {
      id: "ad-user-" + Date.now(),
      title,
      category,
      price,
      priceUnit: el.adPriceUnit.value,
      negotiable: el.adNegotiable.checked,
      condition,
      city,
      area,
      highlights,
      description,
      images: [...state.uploadedPhotos],
      editorialKicker: getCategoryLabel(category),
      editorialHeadline: title,
      sellerName,
      sellerSince: "2026",
      sellerVerified: true,
      phone: el.adPhone.value.trim() || "+91 98000 00000",
      featured: false,
      sold: false,
      isMine: true,
      createdAt: Date.now(),
      specs: {
        Category: getCategoryLabel(category),
        Condition: condition,
        Location: `${area}, ${city}`,
        Negotiable: el.adNegotiable.checked ? "Yes" : "Fixed price"
      }
    };

    state.listings.unshift(newAd);
    persistListings();
    closeSellModal();
    state.view = "browse";
    state.category = "all";
    state.city = "all";
    state.query = "";
    el.locationSelect.value = "all";
    el.searchInput.value = "";
    renderCategories();
    renderListings();
    showToast("Your ad is now live in the marketplace!");
  }

  function resetAllFilters() {
    state.category = "all";
    state.city = "all";
    state.query = "";
    state.priceRange = "all";
    state.condition = "all";
    state.sort = "featured";

    el.locationSelect.value = "all";
    el.searchInput.value = "";
    el.priceFilter.value = "all";
    el.conditionFilter.value = "all";
    el.sortSelect.value = "featured";
    renderCategories();
    renderListings();
  }

  function bindEvents() {
    el.brandHomeBtn.addEventListener("click", () => {
      state.view = "browse";
      resetAllFilters();
    });

    el.locationSelect.addEventListener("change", (e) => {
      state.city = e.target.value;
      renderListings();
    });

    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      if (state.view === "chats") state.view = "browse";
      renderListings();
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.searchInput.focus();
      renderListings();
    });

    el.categoryBar.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-category]");
      if (!chip) return;
      state.category = chip.dataset.category;
      if (state.view === "chats") state.view = "browse";
      renderCategories();
      renderListings();
    });

    document.querySelectorAll(".quick-tag").forEach((tag) => {
      tag.addEventListener("click", () => {
        state.query = tag.dataset.query;
        el.searchInput.value = state.query;
        state.view = "browse";
        renderListings();
        el.marketplaceSection.scrollIntoView({ behavior: "smooth" });
      });
    });

    el.priceFilter.addEventListener("change", (e) => {
      state.priceRange = e.target.value;
      renderListings();
    });

    el.conditionFilter.addEventListener("change", (e) => {
      state.condition = e.target.value;
      renderListings();
    });

    el.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderListings();
    });

    el.clearFiltersBtn.addEventListener("click", resetAllFilters);

    el.emptyStateAction.addEventListener("click", () => {
      if (state.view === "saved") {
        switchView("browse");
      } else if (state.view === "myads") {
        openSellModal();
      } else {
        resetAllFilters();
      }
    });

    el.navSavedBtn.addEventListener("click", () => switchView("saved"));
    el.navMyAdsBtn.addEventListener("click", () => switchView("myads"));
    el.navChatsBtn.addEventListener("click", () => switchView("chats"));
    el.backToBrowseBtn.addEventListener("click", () => switchView("browse"));
    el.chatsBackBtn.addEventListener("click", () => switchView("browse"));
    el.openSellBtn.addEventListener("click", () => openSellModal());

    // Listing card clicks & favorite toggles
    el.listingsGrid.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        e.stopPropagation();
        toggleSaved(favBtn.dataset.favId);
        return;
      }
      const card = e.target.closest("[data-listing-id]");
      if (card) {
        openDetailModal(card.dataset.listingId);
      }
    });

    el.listingsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-listing-id]");
        if (card && !e.target.closest("[data-fav-id]")) {
          e.preventDefault();
          openDetailModal(card.dataset.listingId);
        }
      }
    });

    el.chatsList.addEventListener("click", (e) => {
      const row = e.target.closest("[data-open-chat]");
      if (row) openDetailModal(row.dataset.openChat);
    });

    // Modals close
    el.detailCloseBtn.addEventListener("click", closeDetailModal);
    el.detailBackdrop.addEventListener("click", (e) => {
      if (e.target === el.detailBackdrop) closeDetailModal();
    });

    el.sellCloseBtn.addEventListener("click", closeSellModal);
    el.sellCancelBtn.addEventListener("click", closeSellModal);
    el.sellBackdrop.addEventListener("click", (e) => {
      if (e.target === el.sellBackdrop) closeSellModal();
    });

    el.sellForm.addEventListener("submit", handleSellSubmit);

    el.adPhotos.addEventListener("change", (e) => {
      handlePhotoFiles(e.target.files);
      e.target.value = "";
    });

    el.photoDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.photoDropzone.classList.add("dragover");
    });

    el.photoDropzone.addEventListener("dragleave", () => {
      el.photoDropzone.classList.remove("dragover");
    });

    el.photoDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.photoDropzone.classList.remove("dragover");
      if (e.dataTransfer?.files?.length) {
        handlePhotoFiles(e.dataTransfer.files);
      }
    });

    // Footer links
    el.footerCities.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-footer-city]");
      if (!btn) return;
      state.city = btn.dataset.footerCity;
      el.locationSelect.value = state.city;
      switchView("browse");
    });

    el.footerCategories.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-footer-cat]");
      if (!btn) return;
      state.category = btn.dataset.footerCat;
      renderCategories();
      switchView("browse");
    });

    el.resetDemoBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.listings);
      localStorage.removeItem(STORAGE_KEYS.saved);
      localStorage.removeItem(STORAGE_KEYS.chats);
      loadState();
      state.view = "browse";
      resetAllFilters();
      showToast("Demo data restored");
    });

    const openContactModal = () => {
      el.contactBackdrop.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    };

    const closeContactModal = () => {
      el.contactBackdrop.classList.add("hidden");
      document.body.style.overflow = "";
    };

    el.openContactBtn?.addEventListener("click", openContactModal);
    el.footerContactBtn?.addEventListener("click", openContactModal);
    el.contactCloseBtn?.addEventListener("click", closeContactModal);
    el.contactBackdrop?.addEventListener("click", (e) => {
      if (e.target === el.contactBackdrop) closeContactModal();
    });

    el.contactCopyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("+919458867103");
        showToast("Number +91 94588 67103 copied");
      } catch {
        showToast("Call or WhatsApp: +91 94588 67103");
      }
    });

    el.contactCopyEmailBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("Otx.query@gmail.com");
        showToast("Email Otx.query@gmail.com copied");
      } catch {
        showToast("Email: Otx.query@gmail.com");
      }
    });

    el.contactWaForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (el.contactName?.value || "").trim();
      const msg = (el.contactMessage?.value || "").trim();
      const text = [
        "Hi, I'm reaching out via Online Tijarat Exchange (OTx).",
        name ? `Name: ${name}` : "",
        msg ? `Message: ${msg}` : ""
      ]
        .filter(Boolean)
        .join("\n");
      const url = `https://wa.me/919458867103?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      closeContactModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.detailBackdrop.classList.contains("hidden")) closeDetailModal();
        if (!el.sellBackdrop.classList.contains("hidden")) closeSellModal();
        if (el.contactBackdrop && !el.contactBackdrop.classList.contains("hidden")) closeContactModal();
      }
    });
  }

  function handleInitialHash() {
    if (window.location.hash.startsWith("#ad=")) {
      const id = decodeURIComponent(window.location.hash.slice(4));
      if (state.listings.some((l) => l.id === id)) {
        openDetailModal(id);
      }
    }
  }

  function init() {
    cacheElements();
    loadState();
    renderCategories();
    renderFooterLinks();
    bindEvents();
    renderListings();
    handleInitialHash();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
