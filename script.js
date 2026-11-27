(function () {
  "use strict";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const consultationModal = document.getElementById("consultationModal");
  const consultationForm = document.getElementById("consultationForm");
  const consultationStatus = document.getElementById("consultationStatus");
  const consultationSubmitButton = consultationForm
    ? consultationForm.querySelector('button[type="submit"]')
    : null;
  const portfolioPreviewModal = document.getElementById("portfolioPreviewModal");
  const portfolioPreviewImage = document.getElementById("portfolioPreviewImage");
  const portfolioPreviewTitle = document.getElementById("portfolioPreviewTitle");
  const portfolioPreviewDomain = document.getElementById("portfolioPreviewDomain");
  const portfolioPreviewLiveLink = document.getElementById("portfolioPreviewLiveLink");

  const consultationConfig = {
    endpoint: consultationForm ? String(consultationForm.dataset.endpoint || "").trim() : "",
    maxAttachmentBytes: 10 * 1024 * 1024,
    requestTimeoutMs: 30000,
    allowedExtensions: ["pdf", "doc", "docx", "txt", "jpg", "jpeg", "png", "zip"],
    allowedMimeTypes: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
      "image/jpeg",
      "image/png",
      "application/zip",
      "application/x-zip-compressed",
      "application/octet-stream"
    ]
  };

  const defaultConsultationStatus = consultationStatus ? consultationStatus.textContent : "";
  const defaultConsultationSubmitLabel = consultationSubmitButton ? consultationSubmitButton.textContent : "";
  const defaultConsultationEyebrow = "Book a Consultation";
  let activeConsultationTopic = "";
  let consultationReturnFocus = null;
  let portfolioReturnFocus = null;

  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  /* ---------------------------------------------------------------
   * Consultation form (submission logic preserved from the previous
   * version: same endpoint, payload fields, limits, and conversion).
   * ------------------------------------------------------------- */

  function getFileExtension(fileName) {
    const segments = String(fileName || "").split(".");

    return segments.length > 1 ? segments.pop().toLowerCase() : "";
  }

  function guessMimeType(extension) {
    switch (extension) {
      case "pdf":
        return "application/pdf";
      case "doc":
        return "application/msword";
      case "docx":
        return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      case "txt":
        return "text/plain";
      case "jpg":
      case "jpeg":
        return "image/jpeg";
      case "png":
        return "image/png";
      case "zip":
        return "application/zip";
      default:
        return "application/octet-stream";
    }
  }

  function setConsultationStatus(message, tone) {
    if (!consultationStatus) {
      return;
    }

    consultationStatus.textContent = message;
    consultationStatus.classList.remove("is-success", "is-error", "is-pending");

    if (tone) {
      consultationStatus.classList.add("is-" + tone);
    }
  }

  function setConsultationSubmitting(isSubmitting) {
    if (!consultationSubmitButton) {
      return;
    }

    consultationSubmitButton.disabled = isSubmitting;
    consultationSubmitButton.textContent = isSubmitting
      ? "Sending Consultation Request..."
      : defaultConsultationSubmitLabel;
  }

  function trackAdsLeadFormConversion() {
    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-17948229197/VZTvCKPwzogcEM38sO5C"
      });
      return;
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "conversion",
        send_to: "AW-17948229197/VZTvCKPwzogcEM38sO5C"
      });
    }
  }

  function validateConsultationFiles(files) {
    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const extension = getFileExtension(file.name);
      const mimeType = String(file.type || guessMimeType(extension)).toLowerCase();

      if (!consultationConfig.allowedExtensions.includes(extension)) {
        throw new Error(
          "Unsupported attachment type for " +
            file.name +
            ". Use PDF, DOC, DOCX, TXT, JPG, PNG, or ZIP."
        );
      }

      if (file.size > consultationConfig.maxAttachmentBytes) {
        throw new Error(file.name + " exceeds the 10 MB file size limit.");
      }

      if (mimeType && !consultationConfig.allowedMimeTypes.includes(mimeType)) {
        throw new Error("Unsupported attachment format for " + file.name + ".");
      }
    }
  }

  function readFileAsBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();

      reader.onload = function () {
        const result = String(reader.result || "");
        const commaIndex = result.indexOf(",");

        if (commaIndex === -1) {
          reject(new Error("Could not process attachment " + file.name + "."));
          return;
        }

        resolve(result.slice(commaIndex + 1));
      };

      reader.onerror = function () {
        reject(new Error("Could not read attachment " + file.name + "."));
      };

      reader.readAsDataURL(file);
    });
  }

  async function serializeAttachments(files) {
    const attachments = [];

    for (let index = 0; index < files.length; index += 1) {
      const file = files[index];
      const extension = getFileExtension(file.name);

      attachments.push({
        name: file.name,
        size: file.size,
        mimeType: String(file.type || guessMimeType(extension)).toLowerCase(),
        base64: await readFileAsBase64(file)
      });
    }

    return attachments;
  }

  async function buildConsultationPayload() {
    if (!consultationForm) {
      throw new Error("Consultation form is not available.");
    }

    const formData = new FormData(consultationForm);
    const firstName = String(formData.get("first_name") || "").trim();
    const lastName = String(formData.get("last_name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const projectDescription = String(formData.get("project_description") || "").trim();
    const files = Array.from(
      (consultationForm.querySelector('input[name="attachments"]') || {}).files || []
    );

    if (!firstName) {
      throw new Error("First name is required.");
    }

    if (!lastName) {
      throw new Error("Last name is required.");
    }

    if (!email) {
      throw new Error("Email address is required.");
    }

    if (!projectDescription) {
      throw new Error("Project details are required.");
    }

    validateConsultationFiles(files);

    const interest = String(formData.get("interest") || "").trim();
    const contextLines = [];
    if (interest) contextLines.push("Interested in: " + interest);
    if (activeConsultationTopic && activeConsultationTopic !== interest) {
      contextLines.push("Started from: " + activeConsultationTopic);
    }
    const fullDescription = contextLines.length
      ? contextLines.join("\n") + "\n\n" + projectDescription
      : projectDescription;

    return {
      source: window.location.hostname || "sumoaisolutions.com",
      pageUrl: window.location.href,
      firstName: firstName,
      lastName: lastName,
      fullName: (firstName + " " + lastName).trim(),
      email: email,
      phone: phone,
      message: fullDescription,
      projectDescription: fullDescription,
      interest: interest,
      topic: activeConsultationTopic,
      attachments: await serializeAttachments(files)
    };
  }

  async function postConsultationPayload(endpoint, payload, mode) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, consultationConfig.requestTimeoutMs)
      : 0;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        mode: mode,
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });

      if (mode === "no-cors") {
        return {
          success: true,
          opaque: true,
          message:
            "Consultation request sent. The browser could not read the Google Apps Script confirmation, but the request was submitted."
        };
      }

      let data = null;

      try {
        data = await response.json();
      } catch (error) {
        data = null;
      }

      if (!response.ok || !data || data.success !== true) {
        throw new Error(
          (data && data.message) || "The consultation request could not be processed."
        );
      }

      return data;
    } catch (error) {
      if (error && error.name === "AbortError") {
        throw new Error("The consultation request timed out. Please try again.");
      }

      throw error;
    } finally {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    }
  }

  async function submitConsultationPayload(payload) {
    const endpoint = consultationConfig.endpoint;

    if (!/^https?:\/\//.test(endpoint)) {
      throw new Error(
        "Add your deployed Google Apps Script web app URL to the form's data-endpoint attribute before sending live requests."
      );
    }

    try {
      return await postConsultationPayload(endpoint, payload, "cors");
    } catch (error) {
      const isCorsLikeError =
        error &&
        (error.name === "TypeError" ||
          /fetch|cors|network/i.test(String(error.message || "")));

      if (!isCorsLikeError) {
        throw error;
      }

      return postConsultationPayload(endpoint, payload, "no-cors");
    }
  }

  /* ---------------------------------------------------------------
   * Modals
   * ------------------------------------------------------------- */

  function syncModalState() {
    const isOpen = Boolean(
      (consultationModal && !consultationModal.hidden) ||
      (portfolioPreviewModal && !portfolioPreviewModal.hidden)
    );
    document.body.classList.toggle("is-modal-open", isOpen);
    const pageShell = $(".page-shell");
    if (pageShell) pageShell.inert = isOpen || document.body.classList.contains("is-nav-open");
    const header = $("[data-header]");
    const expert = $(".expert-button");
    if (header) header.inert = isOpen;
    if (expert) expert.inert = isOpen || document.body.classList.contains("is-nav-open");
  }

  function restoreFocus(element) {
    if (element && element.isConnected) element.focus({ preventScroll: true });
  }

  function selectInterest(value) {
    if (!consultationForm) return;
    const radios = $$('input[name="interest"]', consultationForm);
    radios.forEach(function (radio) {
      radio.checked = Boolean(value) && radio.value === value;
    });
  }

  function openConsultationModal(event) {
    if (!consultationModal) return;

    const source = event && event.currentTarget;
    closeNavigation(false);
    consultationReturnFocus = document.activeElement;

    if (portfolioPreviewModal && !portfolioPreviewModal.hidden) {
      consultationReturnFocus = portfolioReturnFocus;
      closePortfolioPreviewModal({ restore: false });
    }

    const topic = source && source.dataset ? String(source.dataset.consultationTopic || "") : "";
    const interest = source && source.dataset ? String(source.dataset.interest || "") : "";
    activeConsultationTopic = topic;

    const label = $(".consultation-head .eyebrow", consultationModal);
    if (label) label.textContent = topic || defaultConsultationEyebrow;
    if (interest) selectInterest(interest);

    consultationModal.hidden = false;
    syncModalState();
    setConsultationStatus(defaultConsultationStatus, "");
    setConsultationSubmitting(false);

    const title = document.getElementById("consultationTitle");
    if (title) title.focus({ preventScroll: true });
  }

  function closeConsultationModal() {
    if (!consultationModal || consultationModal.hidden) return;
    consultationModal.hidden = true;
    syncModalState();
    restoreFocus(consultationReturnFocus);
  }

  function openPortfolioPreviewModal(trigger) {
    if (!portfolioPreviewModal || !trigger || !trigger.dataset) return;

    const previewUrl = String(trigger.dataset.previewUrl || "").trim();
    const previewTitle = String(trigger.dataset.previewTitle || "Project").trim();
    const previewDomain = String(trigger.dataset.previewDomain || "Website preview").trim();
    const previewImageUrl = String(trigger.dataset.previewImage || "").trim();

    if (!/^https?:\/\//.test(previewUrl) || !previewImageUrl) return;

    const imageUrl = new URL(previewImageUrl, document.baseURI);
    if (!/^https?:$/.test(imageUrl.protocol)) return;

    portfolioReturnFocus = trigger;
    if (portfolioPreviewTitle) portfolioPreviewTitle.textContent = previewTitle;
    if (portfolioPreviewDomain) portfolioPreviewDomain.textContent = previewDomain;
    if (portfolioPreviewLiveLink) portfolioPreviewLiveLink.href = previewUrl;
    if (portfolioPreviewImage) {
      portfolioPreviewImage.src = imageUrl.href;
      portfolioPreviewImage.alt = previewTitle + " full page preview";
      portfolioPreviewImage.hidden = false;
    }

    portfolioPreviewModal.hidden = false;
    syncModalState();
    const frameWrap = $(".portfolio-preview-frame-wrap", portfolioPreviewModal);
    if (frameWrap) frameWrap.scrollTop = 0;
    if (portfolioPreviewTitle) portfolioPreviewTitle.focus({ preventScroll: true });
  }

  function closePortfolioPreviewModal(options) {
    if (!portfolioPreviewModal || portfolioPreviewModal.hidden) return;
    portfolioPreviewModal.hidden = true;
    if (portfolioPreviewImage) {
      portfolioPreviewImage.hidden = true;
      portfolioPreviewImage.removeAttribute("src");
      portfolioPreviewImage.alt = "";
    }
    syncModalState();
    if (!options || options.restore !== false) restoreFocus(portfolioReturnFocus);
  }

  async function handleConsultationSubmit(event) {
    event.preventDefault();
    if (!consultationForm) return;

    try {
      setConsultationSubmitting(true);
      setConsultationStatus("Sending your details...", "pending");

      const payload = await buildConsultationPayload();
      await submitConsultationPayload(payload);

      consultationForm.reset();
      setConsultationStatus("Thank you! Your request was sent. We'll be in touch soon.", "success");
      trackAdsLeadFormConversion();
    } catch (error) {
      setConsultationStatus(
        (error && error.message) || "The consultation request could not be sent.",
        "error"
      );
    } finally {
      setConsultationSubmitting(false);
    }
  }

  function handleKeyDown(event) {
    const activeModal = consultationModal && !consultationModal.hidden
      ? consultationModal
      : portfolioPreviewModal && !portfolioPreviewModal.hidden ? portfolioPreviewModal : null;

    if (!activeModal) return;

    if (event.key === "Escape") {
      if (activeModal === portfolioPreviewModal) closePortfolioPreviewModal();
      else closeConsultationModal();
      return;
    }

    if (event.key !== "Tab") return;

    const controls = $$(
      'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
      activeModal
    ).filter(function (element) { return element.getClientRects().length > 0; });
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first) return;

    if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  /* Native video and transforms keep motion independent of page rendering. */
  function closeNavigation(restore) {
    const toggle = $("[data-menu-toggle]");
    const nav = $("#primaryNav");
    if (!toggle || !nav) return;
    const wasOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    document.body.classList.remove("is-nav-open");
    syncModalState();
    if (restore && wasOpen) toggle.focus();
  }

  function initNavigation() {
    const toggle = $("[data-menu-toggle]");
    const nav = $("#primaryNav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("is-nav-open", open);
      syncModalState();
    });
    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () { closeNavigation(false); });
    });
    window.matchMedia("(min-width: 851px)").addEventListener("change", function (event) {
      if (event.matches) closeNavigation(false);
    });
    window.addEventListener("keydown", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (event.key === "Escape") { closeNavigation(true); return; }
      if (event.key !== "Tab") return;
      const controls = $$("a[href], button", $("[data-header]")).filter(function (el) {
        return el.getClientRects().length > 0;
      });
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
  }

  function initHeroVideo() {
    const video = $("[data-hero-video]");
    const control = $("[data-motion-toggle]");
    const label = $("[data-motion-label]");
    if (!video || !control) return;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    let userPaused = prefersReducedMotion() || Boolean(connection && connection.saveData);
    let inView = true;
    let playingRequest = false;
    let failed = false;
    video.autoplay = false;
    video.muted = true;
    video.defaultMuted = true;

    function updateLabel() {
      const paused = userPaused || failed;
      control.classList.toggle("is-paused", paused);
      control.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
      if (label) label.textContent = paused ? "Play motion" : "Pause motion";
    }

    async function play() {
      if (userPaused || !inView || document.hidden || playingRequest || failed) return;
      if (!video.getAttribute("src")) {
        video.src = window.matchMedia("(max-width: 700px)").matches
          ? video.dataset.mobile : video.dataset.desktop;
      }
      playingRequest = true;
      try { await video.play(); }
      catch (error) {
        // Low-power mode or autoplay restrictions leave the static poster visible.
        if (error.name !== "AbortError") userPaused = true;
      } finally {
        playingRequest = false;
        updateLabel();
        if (userPaused || !inView || document.hidden) video.pause();
      }
    }
    video.addEventListener("playing", function () { video.classList.add("is-playing"); });
    video.addEventListener("error", function () {
      failed = true;
      video.classList.remove("is-playing");
      control.hidden = true;
    });
    control.addEventListener("click", function () {
      userPaused = !userPaused;
      if (userPaused) video.pause(); else play();
      updateLabel();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) video.pause(); else play();
    });
    reducedMotionQuery.addEventListener("change", function (event) {
      if (event.matches) { userPaused = true; video.pause(); updateLabel(); }
    });
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) play(); else video.pause();
      }, { threshold: 0 });
      observer.observe(video);
    }
    updateLabel();
    // Render text and the poster before requesting one viewport-appropriate video.
    window.requestAnimationFrame(play);
  }

  function initFeaturedProjects() {
    const panel = $("[data-featured-project]");
    const tabs = $$("[data-project-tab]");
    if (!panel || !tabs.length) return;
    const projects = {
      "fridge-repair": { name: "The Fridge Repair", category: "Business website", title: "A BETTER FIRST IMPRESSION.", description: "A repair-service website with online booking, tap-to-call, and clear local service pages.", domain: "thefridgerepair.com", url: "https://www.thefridgerepair.com/" },
      "grill-on-wheel": { name: "Grill on Wheel", category: "Restaurant website", title: "GOOD FOOD. GREAT FIRST IMPRESSIONS.", description: "A restaurant website that brings the menu, customer reviews, and ordering together.", domain: "lakviat.github.io/greelonwheel", url: "https://lakviat.github.io/greelonwheel/" },
      "imperial-towers": { name: "Imperial Towers", category: "Real estate website concept", title: "A PLACE TO CALL HOME.", description: "A coastal real estate concept with resident resources and simple ways to get in touch.", domain: "lakviat.github.io/imperial_towers", url: "https://lakviat.github.io/imperial_towers/" },
      "chicago-cleaning": { name: "Chi Cleaning Co.", category: "Business website", title: "A FRESH START, ONLINE.", description: "A cleaning-service website with quote requests, service areas, and one-tap contact.", domain: "lakviat.github.io/chicago_cleaning_services-", url: "https://lakviat.github.io/chicago_cleaning_services-/" },
      "image-converter": { name: "Fast Image Converter", category: "Web application", title: "SMALL TOOL. EVERYDAY IMPACT.", description: "A fast photo converter with multiple formats, no sign-up, and private in-browser processing.", domain: "convertjpgs.com", url: "https://convertjpgs.com/" },
      "json-diff": { name: "JSON Diff", category: "Web application", title: "MAKE THE DIFFERENCE CLEAR.", description: "A focused web application for comparing files side by side and finding what changed.", domain: "jsondiff.info", url: "https://www.jsondiff.info/" }
    };
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const id = tab.dataset.projectTab;
        const project = projects[id];
        if (!project) return;
        tabs.forEach(function (item) { item.setAttribute("aria-pressed", String(item === tab)); });
        $("[data-project-category]", panel).textContent = project.category;
        $("[data-project-title]", panel).textContent = project.title;
        $("[data-project-description]", panel).textContent = project.description;
        $("[data-project-name]", panel).textContent = project.name;
        const image = $("[data-project-image]", panel);
        image.src = "assets/portfolio/" + id + ".jpg";
        image.alt = project.name + " website";
        $$("[data-featured-preview]", panel).forEach(function (button) {
          button.dataset.previewTitle = project.name;
          button.dataset.previewDomain = project.domain;
          button.dataset.previewUrl = project.url;
          button.dataset.previewImage = "assets/portfolio/" + id + "-full.jpg";
          if (button.classList.contains("featured-image")) button.setAttribute("aria-label", "Preview " + project.name);
        });
      });
    });
  }

  function initFilters() {
    const chips = $$("[data-filter]");
    if (!chips.length) return;
    const cards = $$("[data-category]");
    const status = $("[data-filter-status]");

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const filter = chip.dataset.filter;
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        let shown = 0;
        cards.forEach(function (card) {
          const match = filter === "all" || card.dataset.category === filter;
          card.hidden = !match;
          if (match) {
            shown += 1;
            if (!prefersReducedMotion()) {
              card.classList.remove("is-entering");
              void card.offsetWidth;
              card.classList.add("is-entering");
            }
          }
        });
        if (status) {
          status.textContent = filter === "all"
            ? "Showing all " + shown + " projects."
            : "Showing " + shown + " project" + (shown === 1 ? "" : "s") + " in " + chip.firstChild.textContent.trim() + ".";
        }
      });
    });
  }

  /* ---------------------------------------------------------------
   * Page chrome: reveal on scroll, header shadow, mobile CTA
   * ------------------------------------------------------------- */

  function initReveal() {
    const driftElements = $("[data-drift]");
    if ("IntersectionObserver" in window && !prefersReducedMotion()) {
      const driftObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { entry.target.classList.toggle("is-inview", entry.isIntersecting); });
      }, { threshold: 0.15 });
      driftElements.forEach(function (element) { driftObserver.observe(element); });
    }
    const elements = $("[data-reveal]");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    elements.forEach(function (el) {
      if (el.closest(".hero, .page-intro")) {
        window.setTimeout(function () { el.classList.add("is-visible"); }, 40);
      } else {
        observer.observe(el);
      }
    });
  }

  function initScrollChrome() {
    const header = $("[data-header]");
    const mobileCta = $("[data-mobile-cta]");
    const footer = $(".site-footer");
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 12);
      if (mobileCta) {
        const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 40 : false;
        mobileCta.classList.toggle("is-visible", y > window.innerHeight * 0.6 && !nearFooter);
      }
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------------------------------------------------------
   * Wire up
   * ------------------------------------------------------------- */

  $$("[data-open-consultation]").forEach(function (button) {
    button.addEventListener("click", openConsultationModal);
  });
  $$("[data-close-consultation]").forEach(function (button) {
    button.addEventListener("click", closeConsultationModal);
  });
  $$("[data-open-preview]").forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      openPortfolioPreviewModal(event.currentTarget);
    });
  });
  $$("[data-close-portfolio-preview]").forEach(function (button) {
    button.addEventListener("click", function () { closePortfolioPreviewModal(); });
  });
  if (consultationForm) consultationForm.addEventListener("submit", handleConsultationSubmit);
  window.addEventListener("keydown", handleKeyDown);

  initNavigation();
  initHeroVideo();
  initFeaturedProjects();
  initFilters();
  initReveal();
  initScrollChrome();
})();
