/* WebNav Hub behaviour — ported from bbylw/p index.html.
   Loaded automatically by Mintlify as a site-wide script. */
(function () {
  var cleanupActiveInstance = null;

  function initWebNav() {
    var app = document.getElementById("webnav-app");
    if (!app || app.dataset.webnavReady === "true") return;
    if (cleanupActiveInstance) cleanupActiveInstance();
    app.dataset.webnavReady = "true";

    var cleanups = [];
    function listen(target, type, handler, options) {
      target.addEventListener(type, handler, options);
      cleanups.push(function () {
        target.removeEventListener(type, handler, options);
      });
    }
    cleanupActiveInstance = function () {
      cleanups.splice(0).forEach(function (cleanup) {
        cleanup();
      });
    };

    // Match the original document metadata
    document.documentElement.lang = "zh-CN";
    document.title = "WebNav Hub";

    var yearEl = app.querySelector("#year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    var nav = app.querySelector("header + nav") || app.querySelector("nav");
    var navLinks = Array.from(app.querySelectorAll("header + nav a"));
    var sections = Array.from(app.querySelectorAll("main > section[id]"));
    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var supportsScrollTargetGroup = CSS.supports("scroll-target-group", "auto");

    // Site search: filter link cards by site name, URL and category name.
    var searchInput = app.querySelector(".search-input");
    var searchClear = app.querySelector(".search-clear");
    var searchCount = app.querySelector(".search-count");
    var searchStatus = app.querySelector(".search-status");
    var searchEmpty = app.querySelector(".search-empty");
    var searchReset = app.querySelector(".search-reset");
    var searchCards = Array.from(app.querySelectorAll(".link-card")).map(function (card) {
      var link = card.querySelector("h3 a");
      var section = card.closest("section");
      var category = section ? section.querySelector(".category-title") : null;
      var haystack = [
        link ? link.textContent : "",
        link ? link.getAttribute("href") : "",
        category ? category.textContent : ""
      ].join(" ").toLowerCase();
      return { card: card, section: section, haystack: haystack };
    });

    var searchStatusTimer = 0;
    function announceSearchStatus(message) {
      if (!searchStatus) return;
      window.clearTimeout(searchStatusTimer);
      if (!message) {
        searchStatus.textContent = "";
        return;
      }
      searchStatusTimer = window.setTimeout(function () {
        searchStatus.textContent = message;
      }, 300);
    }
    cleanups.push(function () {
      window.clearTimeout(searchStatusTimer);
    });

    function applySearch() {
      if (!searchInput) return;
      var query = searchInput.value.trim().toLowerCase();
      var tokens = query ? query.split(/\s+/).filter(Boolean) : [];
      var hasQuery = tokens.length > 0;
      var visibleCount = 0;
      var activeSections = {};

      searchCards.forEach(function (item) {
        var match = !hasQuery || tokens.every(function (token) {
          return item.haystack.indexOf(token) !== -1;
        });
        item.card.hidden = !match;
        if (match) {
          visibleCount += 1;
          if (item.section) activeSections[item.section.id] = true;
        }
      });

      sections.forEach(function (section) {
        section.hidden = hasQuery && !activeSections[section.id];
      });

      if (nav) nav.classList.toggle("is-filtering", hasQuery);
      if (searchClear) searchClear.hidden = !hasQuery;
      if (searchCount) searchCount.textContent = hasQuery ? String(visibleCount) : "";
      if (searchEmpty) searchEmpty.hidden = !(hasQuery && visibleCount === 0);
      announceSearchStatus(
        hasQuery
          ? (visibleCount > 0 ? "找到 " + visibleCount + " 个站点" : "没有找到匹配的站点")
          : ""
      );
    }

    function clearSearch() {
      if (!searchInput) return;
      searchInput.value = "";
      applySearch();
    }

    if (searchInput) {
      searchInput.addEventListener("input", applySearch);
      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          if (searchInput.value) {
            event.preventDefault();
            clearSearch();
          } else {
            searchInput.blur();
          }
        }
      });
    }
    if (searchClear) {
      searchClear.addEventListener("click", function () {
        clearSearch();
        if (searchInput) searchInput.focus();
      });
    }
    if (searchReset) {
      searchReset.addEventListener("click", function () {
        clearSearch();
        if (searchInput) searchInput.focus({ preventScroll: true });
      });
    }
    listen(document, "keydown", function (event) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      var target = event.target;
      var tag = target && target.tagName ? target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (target && target.isContentEditable)) return;
      if (!searchInput) return;
      event.preventDefault();
      searchInput.focus();
    });

    function getScrollBehavior() {
      return motionQuery.matches ? "auto" : "smooth";
    }

    function setActiveNavLink(activeLink) {
      navLinks.forEach(function (l) {
        var isActive = l === activeLink;
        if (!supportsScrollTargetGroup) {
          l.classList.toggle("active", isActive);
        }
        if (isActive) {
          l.setAttribute("aria-current", "location");
        } else {
          l.removeAttribute("aria-current");
        }
      });
    }

    function syncAriaCurrentFromTarget() {
      var currentLink = app.querySelector("header + nav a:target-current");
      setActiveNavLink(currentLink);
    }

    function navigateToSection(targetElement) {
      targetElement.scrollIntoView({ behavior: getScrollBehavior() });
      targetElement.focus({ preventScroll: true });
    }

    function getHashTargetId(hash) {
      var raw = hash.substring(1);
      try {
        return decodeURIComponent(raw);
      } catch (error) {
        return raw;
      }
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var targetId = this.getAttribute("href").split("#")[1];
        var targetElement = document.getElementById(targetId);
        if (targetElement) {
          if (searchInput && searchInput.value.trim()) {
            clearSearch();
          }
          setActiveNavLink(this);
          navigateToSection(targetElement);

          var newUrl = new URL("#" + targetId, window.location.href);
          window.history.pushState({ path: newUrl.href }, "", newUrl.href);
        }
      });
    });

    function handleHashChange() {
      var hash = window.location.hash;
      if (hash) {
        var targetElement = document.getElementById(getHashTargetId(hash));
        if (targetElement) {
          navigateToSection(targetElement);
          var activeLink = navLinks.find(function (l) {
            return l.getAttribute("href") === hash;
          });
          if (activeLink) {
            setActiveNavLink(activeLink);
          }
        }
      }
    }

    listen(window, "hashchange", handleHashChange);
    handleHashChange();

    if (supportsScrollTargetGroup) {
      syncAriaCurrentFromTarget();
      listen(window, "load", syncAriaCurrentFromTarget);
      listen(document, "scrollend", syncAriaCurrentFromTarget);
    } else if ("IntersectionObserver" in window && sections.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.getAttribute("id");
              var activeLink = navLinks.find(function (l) {
                return l.getAttribute("href") === "#" + id;
              });
              if (activeLink) {
                setActiveNavLink(activeLink);
              }
            }
          });
        },
        { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
      );
      sections.forEach(function (section) {
        observer.observe(section);
      });
      cleanups.push(function () {
        observer.disconnect();
      });
      if (!window.location.hash && navLinks[0]) {
        setActiveNavLink(navLinks[0]);
      }
    }

    // Fallback for browsers without Invoker Commands support
    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      app.querySelectorAll("[commandfor][command]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = document.getElementById(this.getAttribute("commandfor"));
          if (!target) return;
          var cmd = this.getAttribute("command");
          if (cmd === "show-modal" && typeof target.showModal === "function") {
            target.showModal();
          } else if (cmd === "close" && typeof target.close === "function") {
            target.close();
          }
        });
      });
    }

    // Fallback for browsers without <dialog closedby="any"> support
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      var isOutsideDialog = function (event, dialog) {
        var rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      app.querySelectorAll('dialog[closedby="any"]').forEach(function (dialog) {
        var pressedOutside = false;
        dialog.addEventListener("pointerdown", function (event) {
          pressedOutside = isOutsideDialog(event, dialog);
        });
        dialog.addEventListener("pointerup", function (event) {
          if (pressedOutside && isOutsideDialog(event, dialog)) {
            dialog.close();
          }
          pressedOutside = false;
        });
        dialog.addEventListener("pointercancel", function () {
          pressedOutside = false;
        });
      });
    }
  }

  function initWhenReady() {
    initWebNav();
    return document.getElementById("webnav-app") !== null;
  }

  function waitForApp() {
    if (initWhenReady()) return;
    var observer = new MutationObserver(function () {
      if (initWhenReady()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", waitForApp);
  } else {
    waitForApp();
  }

  // Re-initialise after Mintlify client-side navigation, or if the page
  // content renders slightly after the script runs.
  window.addEventListener("mintlify:navigate", function () {
    setTimeout(waitForApp, 0);
  });
})();
