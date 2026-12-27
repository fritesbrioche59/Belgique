// Prototype cliquable Med Concours BE (ARES) — Zéro dépendance, compatible file://

(function () {
  "use strict";

  var subjects = window.MED_SUBJECTS || [];
  var getSvg = window.getSubjectSvg;

  var state = {
    defaultMode: "cours",
    activeSubjectId: null,
    modalTab: "cours",
    activeView: "home",
    qcm: {
      subjectId: "chimie",
      seriesTitle: "Série QCM 01 — [Intitulé à insérer]",
      questionIndex: 0,
      answers: {},
      validated: {},
      timerRunning: false,
      timerSeconds: 0,
      timerHandle: null
    }
  };

  // Références DOM
  var el = {
    homeView: document.getElementById("home-view"),
    brandHome: document.getElementById("brand-home"),
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    searchResults: document.getElementById("search-results"),
    menuButton: document.getElementById("menu-button"),
    quickMenu: document.getElementById("quick-menu"),
    quickMenuList: document.getElementById("quick-menu-list"),
    quickMenuQcm: document.getElementById("quick-menu-qcm"),
    sliderTrack: document.getElementById("slider-track"),
    sliderPrev: document.getElementById("slider-prev"),
    sliderNext: document.getElementById("slider-next"),

    modalOverlay: document.getElementById("subject-modal-overlay"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalClose: document.getElementById("modal-close"),
    modalCard: document.getElementById("subject-modal-card"),
    modalVisual: document.getElementById("modal-visual"),
    modalWatermark: document.getElementById("modal-watermark"),
    modalTitle: document.getElementById("modal-subject-title"),
    segmentedTabs: document.querySelector(".segmented-tabs"),
    tabCours: document.getElementById("tab-cours"),
    tabQcm: document.getElementById("tab-qcm"),
    modalListPanel: document.getElementById("modal-list-panel"),
    modalStatsGrid: document.getElementById("modal-stats-grid"),
    modalCtaBtn: document.getElementById("modal-cta-btn"),

    qcmView: document.getElementById("qcm-view"),
    qcmBackBtn: document.getElementById("qcm-back-btn"),
    qcmSubjectPill: document.getElementById("qcm-subject-pill"),
    qcmProgressPill: document.getElementById("qcm-progress-pill"),
    qcmTimerBtn: document.getElementById("qcm-timer-btn"),
    qcmTimerValue: document.getElementById("qcm-timer-value"),
    qcmWatermark: document.getElementById("qcm-watermark"),
    qcmCardInner: document.getElementById("qcm-card-inner"),
    qcmSeriesLabel: document.getElementById("qcm-series-label"),
    qcmQuestionText: document.getElementById("qcm-question-text"),
    qcmMediaText: document.getElementById("qcm-media-text"),
    qcmOptionsGrid: document.getElementById("qcm-options-grid"),
    qcmFeedback: document.getElementById("qcm-feedback"),
    qcmPrevBtn: document.getElementById("qcm-prev-btn"),
    qcmValidateBtn: document.getElementById("qcm-validate-btn"),
    qcmNextBtn: document.getElementById("qcm-next-btn"),

    toast: document.getElementById("toast")
  };

  var toastTimer = null;
  var modalCloseTimer = null;
  var lastFocusedBeforeModal = null;

  function findSubject(id) {
    for (var i = 0; i < subjects.length; i += 1) {
      if (subjects[i].id === id) return subjects[i];
    }
    return subjects[0];
  }

  function applyTheme(subject) {
    var root = document.documentElement;
    root.style.setProperty("--active-start", subject.gradientStart);
    root.style.setProperty("--active-end", subject.gradientEnd);
    root.style.setProperty("--active-shadow", subject.modalShadowRgba);
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    el.toast.textContent = message;
    el.toast.classList.remove("is-leaving");
    el.toast.hidden = false;
    toastTimer = setTimeout(function () {
      el.toast.classList.add("is-leaving");
      setTimeout(function () {
        el.toast.hidden = true;
        el.toast.classList.remove("is-leaving");
      }, 190);
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Rendu initial du Slider et du Menu rapide ----------
  function renderSliderCards() {
    var html = "";
    subjects.forEach(function (subject, idx) {
      html +=
        '<button type="button" class="subject-card" data-subject-id="' + subject.id + '" ' +
        'style="--i:' + idx + '; --card-start:' + subject.gradientStart + '; --card-end:' + subject.gradientEnd + '; --card-shadow:' + subject.shadowRgba + ';" ' +
        'aria-label="Ouvrir ' + escapeHtml(subject.name) + '">' +
          '<div class="subject-card-visual" aria-hidden="true">' + getSvg(subject.id, "card-" + subject.id + "-") + '</div>' +
          '<span class="subject-card-watermark" aria-hidden="true">' + subject.number + '</span>' +
          '<div class="subject-card-content">' +
            '<span class="subject-card-badge">' + escapeHtml(subject.badge) + '</span>' +
            '<h2 class="subject-card-title">' + escapeHtml(subject.name) + '</h2>' +
            '<p class="subject-card-subtitle">' + escapeHtml(subject.subtitle) + '</p>' +
            '<span class="subject-card-cta">OUVRIR ' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>' +
            '</span>' +
          '</div>' +
        '</button>';
    });
    el.sliderTrack.innerHTML = html;
  }

  function renderQuickMenu() {
    var html = "";
    subjects.forEach(function (subject) {
      html +=
        '<button type="button" class="quick-menu-item" role="menuitem" data-open-subject="' + subject.id + '">' +
          '<span class="search-dot" style="background:' + subject.gradientStart + ';"></span>' +
          '<span>' + escapeHtml(subject.name) + '</span>' +
          '<span class="quick-menu-num">0' + subject.number + '</span>' +
        '</button>';
    });
    el.quickMenuList.innerHTML = html;
  }

  // ---------- Slider : boutons, scroll et drag ----------
  function getScrollStep() {
    var firstCard = el.sliderTrack.querySelector(".subject-card");
    if (!firstCard) return 320;
    return firstCard.getBoundingClientRect().width + 24;
  }

  function updateSliderButtons() {
    var maxScroll = Math.max(0, el.sliderTrack.scrollWidth - el.sliderTrack.clientWidth);
    el.sliderPrev.disabled = el.sliderTrack.scrollLeft <= 6;
    el.sliderNext.disabled = el.sliderTrack.scrollLeft >= maxScroll - 6;
  }

  var drag = { active: false, moved: false, startX: 0, startScroll: 0 };

  function initSliderEvents() {
    el.sliderPrev.addEventListener("click", function () {
      el.sliderTrack.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
    });

    el.sliderNext.addEventListener("click", function () {
      el.sliderTrack.scrollBy({ left: getScrollStep(), behavior: "smooth" });
    });

    el.sliderTrack.addEventListener("scroll", updateSliderButtons, { passive: true });
    window.addEventListener("resize", updateSliderButtons);

    el.sliderTrack.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.pointerType === "touch") return;
      drag.active = true;
      drag.moved = false;
      drag.startX = e.clientX;
      drag.startScroll = el.sliderTrack.scrollLeft;
    });

    window.addEventListener("pointermove", function (e) {
      if (!drag.active) return;
      var delta = e.clientX - drag.startX;
      if (Math.abs(delta) > 6) {
        drag.moved = true;
        el.sliderTrack.classList.add("is-dragging");
      }
      if (drag.moved) {
        el.sliderTrack.scrollLeft = drag.startScroll - delta;
      }
    });

    window.addEventListener("pointerup", function () {
      if (!drag.active) return;
      drag.active = false;
      el.sliderTrack.classList.remove("is-dragging");
      setTimeout(function () {
        drag.moved = false;
      }, 20);
    });

    el.sliderTrack.addEventListener("click", function (e) {
      if (drag.moved) {
        e.preventDefault();
        return;
      }
      var card = e.target.closest(".subject-card");
      if (!card) return;
      openModal(card.getAttribute("data-subject-id"), state.defaultMode);
    });

    el.sliderTrack.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        el.sliderTrack.scrollBy({ left: getScrollStep(), behavior: "smooth" });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        el.sliderTrack.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
      }
    });
  }

  // ---------- Modes par défaut (Cours / QCM) ----------
  function setDefaultMode(mode, notify) {
    state.defaultMode = mode;
    document.querySelectorAll(".nav-mode-link").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-default-mode") === mode ? "true" : "false");
    });
    if (notify) {
      showToast(
        mode === "cours"
          ? "Ouverture par défaut : Partie Cours"
          : "Ouverture par défaut : Partie QCM"
      );
    }
  }

  // ---------- Recherche live ----------
  function buildSearchIndex() {
    var items = [];
    subjects.forEach(function (subject) {
      items.push({
        subjectId: subject.id,
        color: subject.gradientStart,
        title: subject.name,
        subtitle: "Ouvrir la matière",
        badge: "Matière",
        tab: state.defaultMode
      });
      subject.coursItems.forEach(function (c) {
        items.push({
          subjectId: subject.id,
          color: subject.gradientStart,
          title: c.title,
          subtitle: subject.name,
          badge: "Partie Cours",
          tab: "cours"
        });
      });
      subject.qcmItems.forEach(function (q) {
        items.push({
          subjectId: subject.id,
          color: subject.gradientStart,
          title: q.title,
          subtitle: subject.name,
          badge: "Partie QCM",
          tab: "qcm"
        });
      });
    });
    return items;
  }

  function normalizeText(value) {
    return value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function renderSearchDropdown(query) {
    var trimmed = query.trim();
    if (!trimmed) {
      closeSearchDropdown();
      return;
    }
    var needle = normalizeText(trimmed);
    var matches = buildSearchIndex().filter(function (entry) {
      return (
        normalizeText(entry.title).indexOf(needle) !== -1 ||
        normalizeText(entry.subtitle).indexOf(needle) !== -1 ||
        normalizeText(entry.badge).indexOf(needle) !== -1
      );
    }).slice(0, 7);

    if (matches.length === 0) {
      el.searchResults.innerHTML = '<li class="search-empty">Aucun résultat pour « ' + escapeHtml(trimmed) + ' »</li>';
    } else {
      el.searchResults.innerHTML = matches.map(function (item) {
        return (
          '<li role="option">' +
            '<button type="button" class="search-item" data-search-subject="' + item.subjectId + '" data-search-tab="' + item.tab + '">' +
              '<span class="search-item-main">' +
                '<span class="search-dot" style="background:' + item.color + ';"></span>' +
                '<span style="display:flex;flex-direction:column;min-width:0;">' +
                  '<span class="search-item-title">' + escapeHtml(item.title) + '</span>' +
                  '<span class="search-item-sub">' + escapeHtml(item.subtitle) + '</span>' +
                '</span>' +
              '</span>' +
              '<span class="search-item-badge">' + escapeHtml(item.badge) + '</span>' +
            '</button>' +
          '</li>'
        );
      }).join("");
    }

    el.searchResults.hidden = false;
    el.searchInput.setAttribute("aria-expanded", "true");
  }

  function closeSearchDropdown() {
    el.searchResults.hidden = true;
    el.searchInput.setAttribute("aria-expanded", "false");
  }

  function toggleQuickMenu(forceState) {
    var isOpen = typeof forceState === "boolean" ? forceState : el.quickMenu.hidden;
    el.quickMenu.hidden = !isOpen;
    el.menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  // ---------- Modale Matière ----------
  function openModal(subjectId, tab) {
    var subject = findSubject(subjectId);
    clearTimeout(modalCloseTimer);
    closeSearchDropdown();
    toggleQuickMenu(false);

    lastFocusedBeforeModal = document.activeElement;
    state.activeSubjectId = subject.id;
    state.modalTab = tab || state.defaultMode;

    applyTheme(subject);
    el.modalVisual.innerHTML = getSvg(subject.id, "modal-" + subject.id + "-");
    el.modalWatermark.textContent = subject.shortWatermark;
    el.modalTitle.textContent = subject.name;
    el.modalClose.setAttribute("aria-label", "Fermer la modale " + subject.name);

    renderModalContent(subject, state.modalTab, false);

    el.modalOverlay.hidden = false;
    document.body.classList.add("modal-open");

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.modalOverlay.classList.add("is-open");
        el.modalClose.focus({ preventScroll: true });
      });
    });
  }

  function closeModal() {
    if (el.modalOverlay.hidden) return;
    el.modalOverlay.classList.remove("is-open");
    document.body.classList.remove("modal-open");

    modalCloseTimer = setTimeout(function () {
      el.modalOverlay.hidden = true;
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus({ preventScroll: true });
      }
    }, 280);
  }

  function renderModalContent(subject, tab, animate) {
    state.modalTab = tab;
    el.segmentedTabs.setAttribute("data-active", tab);
    el.tabCours.setAttribute("aria-selected", tab === "cours" ? "true" : "false");
    el.tabCours.setAttribute("tabindex", tab === "cours" ? "0" : "-1");
    el.tabQcm.setAttribute("aria-selected", tab === "qcm" ? "true" : "false");
    el.tabQcm.setAttribute("tabindex", tab === "qcm" ? "0" : "-1");
    el.modalListPanel.setAttribute("aria-labelledby", tab === "cours" ? "tab-cours" : "tab-qcm");

    var list = tab === "cours" ? subject.coursItems : subject.qcmItems;
    var stats = tab === "cours" ? subject.coursStats : subject.qcmStats;

    el.modalListPanel.innerHTML = list.map(function (item) {
      return (
        '<button type="button" class="placeholder-row" data-item-kind="' + tab + '" data-item-title="' + escapeHtml(item.title) + '">' +
          '<span class="placeholder-row-title">' + escapeHtml(item.title) + '</span>' +
          '<span class="placeholder-row-pill">' + escapeHtml(item.badge) + '</span>' +
        '</button>'
      );
    }).join("");

    if (animate) {
      el.modalListPanel.classList.remove("is-switching");
      void el.modalListPanel.offsetWidth;
      el.modalListPanel.classList.add("is-switching");
    }

    el.modalStatsGrid.innerHTML = stats.map(function (s) {
      return (
        '<div class="stat-tile">' +
          '<span class="stat-label">' + escapeHtml(s.label) + '</span>' +
          '<span class="stat-value">' + escapeHtml(s.value) + '</span>' +
        '</div>'
      );
    }).join("");

    if (tab === "cours") {
      el.modalCtaBtn.innerHTML = "+ Ajouter une ressource (à venir)";
    } else {
      el.modalCtaBtn.innerHTML =
        '<span>Aperçu de la session QCM</span>' +
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
    }
  }

  // ---------- Vue 2 : Session QCM ----------
  function openQcmView(subjectId, seriesTitle) {
    var subject = findSubject(subjectId);
    state.activeView = "qcm";
    state.qcm.subjectId = subject.id;
    state.qcm.seriesTitle = seriesTitle || subject.qcmItems[0].title;
    state.qcm.questionIndex = 0;

    // Ferme la modale proprement si ouverte
    el.modalOverlay.classList.remove("is-open");
    el.modalOverlay.hidden = true;
    document.body.classList.remove("modal-open");
    toggleQuickMenu(false);
    closeSearchDropdown();

    applyTheme(subject);
    el.homeView.hidden = true;
    el.qcmView.hidden = false;

    // Sélectionne B par défaut sur la question 01 si aucune sélection n'a encore été faite
    // afin de refléter fidèlement l'écran Stitch d'aperçu
    var key = getQuestionKey(subject.id, 0);
    if (!state.qcm.answers[key]) {
      state.qcm.answers[key] = "B";
    }

    renderQcmQuestion("none");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function closeQcmView() {
    stopMockTimer();
    state.activeView = "home";
    el.qcmView.hidden = true;
    el.homeView.hidden = false;
    requestAnimationFrame(updateSliderButtons);
  }

  function getQuestionKey(subjectId, idx) {
    return subjectId + "::" + idx;
  }

  function renderQcmQuestion(direction) {
    var subject = findSubject(state.qcm.subjectId);
    var total = subject.qcmMockQuestions.length;
    var q = subject.qcmMockQuestions[state.qcm.questionIndex];
    var key = getQuestionKey(subject.id, state.qcm.questionIndex);
    var selected = state.qcm.answers[key] || null;
    var isValidated = Boolean(state.qcm.validated[key]);

    el.qcmSubjectPill.textContent = subject.name + " · Partie QCM";
    el.qcmProgressPill.textContent = "Question " + q.number + " / 0" + total;
    el.qcmWatermark.textContent = q.number;
    el.qcmSeriesLabel.textContent = state.qcm.seriesTitle;
    el.qcmQuestionText.textContent = q.statement;
    el.qcmMediaText.textContent = q.media;

    el.qcmOptionsGrid.innerHTML = q.options.map(function (opt) {
      var pressed = selected === opt.letter ? "true" : "false";
      return (
        '<button type="button" class="qcm-option" data-letter="' + opt.letter + '" aria-pressed="' + pressed + '">' +
          '<span class="qcm-option-letter">' + opt.letter + '</span>' +
          '<span class="qcm-option-text">' + escapeHtml(opt.text) + '</span>' +
        '</button>'
      );
    }).join("");

    if (isValidated && selected) {
      el.qcmFeedback.hidden = false;
      el.qcmFeedback.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
        '<span>Réponse ' + selected + ' enregistrée (mode maquette — aucun corrigé réel chargé).</span>';
    } else {
      el.qcmFeedback.hidden = true;
    }

    el.qcmPrevBtn.disabled = state.qcm.questionIndex === 0;
    el.qcmNextBtn.disabled = state.qcm.questionIndex === total - 1;

    el.qcmCardInner.classList.remove("slide-next", "slide-prev");
    if (direction === "next" || direction === "prev") {
      void el.qcmCardInner.offsetWidth;
      el.qcmCardInner.classList.add(direction === "next" ? "slide-next" : "slide-prev");
    }
  }

  function selectQcmOption(letter) {
    var key = getQuestionKey(state.qcm.subjectId, state.qcm.questionIndex);
    state.qcm.answers[key] = letter;
    state.qcm.validated[key] = false;

    el.qcmOptionsGrid.querySelectorAll(".qcm-option").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-letter") === letter ? "true" : "false");
    });
    el.qcmFeedback.hidden = true;
  }

  function validateQcmAnswer() {
    var key = getQuestionKey(state.qcm.subjectId, state.qcm.questionIndex);
    var selected = state.qcm.answers[key];
    if (!selected) {
      showToast("Sélectionnez d'abord une proposition (A, B, C ou D).");
      return;
    }
    state.qcm.validated[key] = true;
    el.qcmFeedback.hidden = false;
    el.qcmFeedback.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
      '<span>Réponse ' + selected + ' enregistrée (mode maquette — aucun corrigé réel chargé).</span>';
  }

  function formatTimer(totalSec) {
    var m = Math.floor(totalSec / 60);
    var s = totalSec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function toggleMockTimer() {
    if (state.qcm.timerRunning) {
      stopMockTimer();
    } else {
      state.qcm.timerRunning = true;
      el.qcmTimerBtn.setAttribute("aria-pressed", "true");
      el.qcmTimerValue.textContent = formatTimer(state.qcm.timerSeconds);
      state.qcm.timerHandle = setInterval(function () {
        state.qcm.timerSeconds += 1;
        el.qcmTimerValue.textContent = formatTimer(state.qcm.timerSeconds);
      }, 1000);
    }
  }

  function stopMockTimer() {
    state.qcm.timerRunning = false;
    clearInterval(state.qcm.timerHandle);
    state.qcm.timerHandle = null;
    state.qcm.timerSeconds = 0;
    el.qcmTimerBtn.setAttribute("aria-pressed", "false");
    el.qcmTimerValue.textContent = "--:--";
  }

  // ---------- Événements globaux ----------
  function bindEvents() {
    el.brandHome.addEventListener("click", function (e) {
      e.preventDefault();
      closeModal();
      closeQcmView();
      el.sliderTrack.scrollTo({ left: 0, behavior: "smooth" });
    });

    document.querySelectorAll("[data-default-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setDefaultMode(btn.getAttribute("data-default-mode"), true);
      });
    });

    el.searchInput.addEventListener("input", function () {
      renderSearchDropdown(el.searchInput.value);
    });

    el.searchInput.addEventListener("focus", function () {
      if (el.searchInput.value.trim()) {
        renderSearchDropdown(el.searchInput.value);
      }
    });

    el.searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = el.searchResults.querySelector(".search-item");
      if (first) {
        openModal(first.getAttribute("data-search-subject"), first.getAttribute("data-search-tab"));
        el.searchInput.value = "";
      }
    });

    el.searchResults.addEventListener("click", function (e) {
      var item = e.target.closest(".search-item");
      if (!item) return;
      openModal(item.getAttribute("data-search-subject"), item.getAttribute("data-search-tab"));
      el.searchInput.value = "";
    });

    el.menuButton.addEventListener("click", function () {
      closeSearchDropdown();
      toggleQuickMenu();
    });

    el.quickMenuList.addEventListener("click", function (e) {
      var item = e.target.closest("[data-open-subject]");
      if (!item) return;
      openModal(item.getAttribute("data-open-subject"), state.defaultMode);
    });

    el.quickMenuQcm.addEventListener("click", function () {
      openQcmView("chimie", findSubject("chimie").qcmItems[0].title);
    });

    // Fermeture des menus déroulants au clic extérieur
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search-wrapper")) {
        closeSearchDropdown();
      }
      if (!e.target.closest(".menu-anchor")) {
        toggleQuickMenu(false);
      }
    });

    // Modale
    el.modalClose.addEventListener("click", closeModal);
    el.modalBackdrop.addEventListener("click", closeModal);

    [el.tabCours, el.tabQcm].forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        var nextTab = tabBtn.getAttribute("data-tab");
        if (nextTab === state.modalTab) return;
        renderModalContent(findSubject(state.activeSubjectId), nextTab, true);
      });
    });

    el.modalListPanel.addEventListener("click", function (e) {
      var row = e.target.closest(".placeholder-row");
      if (!row) return;
      var kind = row.getAttribute("data-item-kind");
      if (kind === "qcm") {
        openQcmView(state.activeSubjectId, row.getAttribute("data-item-title"));
      } else {
        showToast("Emplacement vide — votre cours sera intégré ici.");
      }
    });

    el.modalCtaBtn.addEventListener("click", function () {
      var subject = findSubject(state.activeSubjectId);
      if (state.modalTab === "cours") {
        showToast("Fonction à venir : import de vos fiches PDF et chapitres.");
      } else {
        openQcmView(subject.id, subject.qcmItems[0].title);
      }
    });

    // Session QCM
    el.qcmBackBtn.addEventListener("click", closeQcmView);
    el.qcmTimerBtn.addEventListener("click", toggleMockTimer);

    el.qcmOptionsGrid.addEventListener("click", function (e) {
      var opt = e.target.closest(".qcm-option");
      if (!opt) return;
      selectQcmOption(opt.getAttribute("data-letter"));
    });

    el.qcmValidateBtn.addEventListener("click", validateQcmAnswer);

    el.qcmPrevBtn.addEventListener("click", function () {
      if (state.qcm.questionIndex <= 0) return;
      state.qcm.questionIndex -= 1;
      renderQcmQuestion("prev");
    });

    el.qcmNextBtn.addEventListener("click", function () {
      var total = findSubject(state.qcm.subjectId).qcmMockQuestions.length;
      if (state.qcm.questionIndex >= total - 1) return;
      state.qcm.questionIndex += 1;
      renderQcmQuestion("next");
    });

    // Clavier global (Échap, raccourcis A/B/C/D dans la session QCM)
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!el.modalOverlay.hidden) {
          closeModal();
        } else if (state.activeView === "qcm") {
          closeQcmView();
        } else {
          closeSearchDropdown();
          toggleQuickMenu(false);
        }
        return;
      }

      if (state.activeView === "qcm" && document.activeElement.tagName !== "INPUT") {
        var upper = e.key.toUpperCase();
        var numMap = { "1": "A", "2": "B", "3": "C", "4": "D" };
        if (["A", "B", "C", "D"].indexOf(upper) !== -1) {
          selectQcmOption(upper);
        } else if (numMap[e.key]) {
          selectQcmOption(numMap[e.key]);
        } else if (e.key === "Enter" && document.activeElement === document.body) {
          validateQcmAnswer();
        }
      }
    });
  }

  // Initialisation
  renderSliderCards();
  renderQuickMenu();
  initSliderEvents();
  bindEvents();
  updateSliderButtons();
})();
