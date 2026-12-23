/* WebNav Hub behaviour — ported from bbylw/p index.html.
   Loaded automatically by Mintlify as a site-wide script. */
(function () {
  function initWebNav() {
    var app = document.getElementById("webnav-app");
    if (!app || app.dataset.webnavReady === "true") return;
    app.dataset.webnavReady = "true";

      // Match the original document metadata
      document.documentElement.lang = "zh-CN";
      document.title = "WebNav Hub";

      var yearEl = document.getElementById("year");
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }

      var nav = app.querySelector("header + nav") || app.querySelector("nav");
      var navLinks = Array.from(document.querySelectorAll("header + nav a"));
      var sections = Array.from(document.querySelectorAll("main > section[id]"));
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
        if (searchStatus) {
          searchStatus.textContent = hasQuery
            ? (visibleCount > 0 ? "找到 " + visibleCount + " 个站点" : "没有找到匹配的站点")
            : "";
        }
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
      document.addEventListener("keydown", function (event) {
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
            l.setAttribute("aria-current", "true");
          } else {
            l.removeAttribute("aria-current");
          }
        });
      }

      function syncAriaCurrentFromTarget() {
        var currentLink = document.querySelector("header + nav a:target-current");
        setActiveNavLink(currentLink);
      }

      function navigateToSection(targetElement) {
        targetElement.scrollIntoView({ behavior: getScrollBehavior() });
        targetElement.focus({ preventScroll: true });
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

            var newUrl =
              window.location.protocol +
              "//" +
              window.location.host +
              window.location.pathname +
              "#" +
              targetId;
            window.history.pushState({ path: newUrl }, "", newUrl);
          }
        });
      });

      function handleHashChange() {
        var hash = window.location.hash;
        if (hash) {
          var targetElement = document.getElementById(hash.substring(1));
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

      window.addEventListener("hashchange", handleHashChange);
      handleHashChange();

      if (supportsScrollTargetGroup) {
        syncAriaCurrentFromTarget();
        window.addEventListener("load", syncAriaCurrentFromTarget);
        document.addEventListener("scrollend", syncAriaCurrentFromTarget);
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
        if (!window.location.hash && navLinks[0]) {
          setActiveNavLink(navLinks[0]);
        }
      }

      // Fallback for browsers without Invoker Commands support
      if (!("commandForElement" in HTMLButtonElement.prototype)) {
        document.querySelectorAll("[commandfor][command]").forEach(function (btn) {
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
        document.querySelectorAll('dialog[closedby="any"]').forEach(function (dialog) {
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWebNav);
  } else {
    initWebNav();
  }

  // Re-initialise after Mintlify client-side navigation, and retry briefly
  // in case the page content renders slightly after the script runs.
  window.addEventListener("mintlify:navigate", function () {
    setTimeout(initWebNav, 0);
  });
  var tries = 0;
  var retry = setInterval(function () {
    initWebNav();
    if (++tries >= 20) clearInterval(retry);
  }, 250);
})();
