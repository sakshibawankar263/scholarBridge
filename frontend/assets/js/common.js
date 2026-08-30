/* =====================================================================
   SCHOLARBRIDGE — COMMON.JS
   Scholarship Application, Verification & Disbursement Portal
   -----------------------------------------------------------------------
   Shared, reusable UI behaviour used across every page. No API calls,
   no page logic, no validation rules specific to any one form.

   Everything lives under the ScholarBridge namespace so nothing leaks
   into the global scope. Each module checks for its own markup before
   doing anything, so pages that don't use a component simply skip it.
   ===================================================================== */

const ScholarBridge = (() => {

  'use strict';

  /* ===================================================================
     0. CORE HELPERS
     =================================================================== */

  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /**
   * Delegated event listener — attaches once to a parent and matches
   * on the given selector, so it keeps working for elements added later.
   */
  const on = (parent, event, selector, handler) => {
    parent.addEventListener(event, (e) => {
      const target = e.target.closest(selector);
      if (target && parent.contains(target)) {
        handler(e, target);
      }
    });
  };

  const debounce = (fn, wait = 250) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {fn(...args);
     }, wait);
    };
  };

  const throttle = (fn, limit = 200) => {
    let waiting = false;
    return (...args) => {
      if (waiting) return;
      fn(...args);
      waiting = true;
      setTimeout(() => { waiting = false; }, limit);
    };
  };

  const uniqueId = (prefix = 'sb') =>
    `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

  const focusableSelector =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), ' +
    'select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const storage = {
    setLocal: (key, value) => {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage unavailable */ }
    },
    getLocal: (key, fallback = null) => {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (err) { return fallback; }
    },
    removeLocal: (key) => {
      try { localStorage.removeItem(key); } catch (err) { /* storage unavailable */ }
    },
    setSession: (key, value) => {
      try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* storage unavailable */ }
    },
    getSession: (key, fallback = null) => {
      try {
        const raw = sessionStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (err) { return fallback; }
    },
    removeSession: (key) => {
      try { sessionStorage.removeItem(key); } catch (err) { /* storage unavailable */ }
    }
  };

  /* Tracks the element that had focus before a modal/drawer opened,
     so focus can be restored when it closes. */
  let lastFocusedElement = null;

  const trapFocus = (container, event) => {
    const focusables = qsa(focusableSelector, container).filter(el => el.offsetParent !== null);
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };


  /* ===================================================================
     1. NAVBAR
     =================================================================== */

  const Navbar = {
    init() {
      const navbar = qs('.navbar');
      if (!navbar) return;

      const toggle = qs('.navbar-toggle', navbar);
      const menu = qs('.navbar-nav', navbar);

      if (toggle && menu) {
        toggle.setAttribute('aria-expanded', 'false');

        toggle.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = menu.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', String(isOpen));
        });

        on(menu, 'click', 'a', () => {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });

        document.addEventListener('click', (e) => {
          if (!navbar.contains(e.target) && menu.classList.contains('is-open')) {
            menu.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
          }
        });

        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && menu.classList.contains('is-open')) {
            menu.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
          }
        });
      }

      this.highlightActiveLink(navbar);
      this.handleSticky(navbar);
    },

    highlightActiveLink(navbar) {
      const currentPath = window.location.pathname.split('/').pop() || 'index.html';
      qsa('.navbar-link', navbar).forEach((link) => {
        const linkPath = link.getAttribute('href');
        if (!linkPath) return;
        const normalized = linkPath.split('/').pop();
        link.classList.toggle('active', normalized === currentPath);
      });
    },

    handleSticky(navbar) {
      if (!navbar.hasAttribute('data-sticky')) return;

      const onScroll = throttle(() => {
        navbar.classList.toggle('is-scrolled', window.scrollY > 8);
      }, 100);

      window.addEventListener('scroll', onScroll);
      onScroll();
    }
  };


  /* ===================================================================
     2. SIDEBAR
     =================================================================== */

  const Sidebar = {
    storageKey: 'sb_sidebar_collapsed',

    init() {
      const sidebar = qs('.sidebar');
      if (!sidebar) return;

      const overlay = qs('.sidebar-overlay') || this.createOverlay();
      const collapseToggle = qs('[data-sidebar-collapse]');
      const drawerToggle = qs('[data-sidebar-toggle]');

      if (storage.getLocal(this.storageKey, false)) {
        sidebar.classList.add('collapsed');
      }

      if (collapseToggle) {
        collapseToggle.addEventListener('click', () => {
          const collapsed = sidebar.classList.toggle('collapsed');
          storage.setLocal(this.storageKey, collapsed);
        });
      }

      if (drawerToggle) {
        drawerToggle.addEventListener('click', () => this.openDrawer(sidebar, overlay));
      }

      overlay.addEventListener('click', () => this.closeDrawer(sidebar, overlay));

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
          this.closeDrawer(sidebar, overlay);
        }
      });

      on(sidebar, 'click', '.sidebar-link', () => {
        if (window.innerWidth < 768) {
          this.closeDrawer(sidebar, overlay);
        }
      });
    },

    createOverlay() {
      const overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      document.body.appendChild(overlay);
      return overlay;
    },

    openDrawer(sidebar, overlay) {
      lastFocusedElement = document.activeElement;
      sidebar.classList.add('is-open');
      overlay.classList.add('is-visible');
      document.body.classList.add('no-scroll');
    },

    closeDrawer(sidebar, overlay) {
      sidebar.classList.remove('is-open');
      overlay.classList.remove('is-visible');
      document.body.classList.remove('no-scroll');
      if (lastFocusedElement) lastFocusedElement.focus();
    }
  };


  /* ===================================================================
     3. MODAL SYSTEM
     =================================================================== */

  const Modal = {
    activeModal: null,

    init() {
      const triggers = qsa('[data-modal-target]');
      if (!triggers.length && !qsa('.modal').length) return;

      on(document, 'click', '[data-modal-target]', (e, trigger) => {
        e.preventDefault();
        const modal = document.getElementById(trigger.getAttribute('data-modal-target'));
        if (modal) this.open(modal);
      });

      on(document, 'click', '[data-modal-close]', (e, trigger) => {
        const modal = trigger.closest('.modal-overlay');
        if (modal) this.close(modal);
      });

      on(document, 'click', '.modal-overlay', (e, overlay) => {
        if (e.target === overlay) this.close(overlay);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.activeModal) {
          this.close(this.activeModal);
        }
        if (e.key === 'Tab' && this.activeModal) {
          trapFocus(qs('.modal', this.activeModal), e);
        }
      });
    },

    open(overlay) {
      lastFocusedElement = document.activeElement;
      overlay.classList.add('is-open');
      overlay.style.display = 'flex';
      document.body.classList.add('no-scroll');
      this.activeModal = overlay;

      const focusTarget = qs('[data-autofocus]', overlay) || qs(focusableSelector, overlay);
      if (focusTarget) focusTarget.focus();

      overlay.dispatchEvent(new CustomEvent('modal:open'));
    },

    close(overlay) {
      overlay.classList.remove('is-open');
      overlay.style.display = 'none';
      document.body.classList.remove('no-scroll');
      this.activeModal = null;

      if (lastFocusedElement) lastFocusedElement.focus();
      overlay.dispatchEvent(new CustomEvent('modal:close'));
    }
  };


  /* ===================================================================
     4. DROPDOWN
     =================================================================== */

  const Dropdown = {
    init() {
      const toggles = qsa('[data-dropdown-toggle]');
      if (!toggles.length) return;

      on(document, 'click', '[data-dropdown-toggle]', (e, trigger) => {
        e.stopPropagation();
        const wrapper = trigger.closest('.dropdown');
        const menu = qs('.dropdown-menu', wrapper);
        if (!menu) return;

        const isOpen = menu.classList.contains('is-open');
        this.closeAll();
        if (!isOpen) {
          menu.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      document.addEventListener('click', () => this.closeAll());

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') this.closeAll();
      });
    },

    closeAll() {
      qsa('.dropdown-menu.is-open').forEach((menu) => menu.classList.remove('is-open'));
      qsa('[data-dropdown-toggle][aria-expanded="true"]').forEach((t) => t.setAttribute('aria-expanded', 'false'));
    }
  };


  /* ===================================================================
     5. TOAST NOTIFICATIONS
     =================================================================== */

  const Toast = {
    container: null,
    queue: [],
    activeCount: 0,
    maxVisible: 3,
    defaultDuration: 4000,

    init() {
      this.container = qs('.toast-container') || this.createContainer();
    },

    createContainer() {
      const el = document.createElement('div');
      el.className = 'toast-container';
      document.body.appendChild(el);
      return el;
    },

    show(message, type = 'info', duration = this.defaultDuration) {
      if (!this.container) this.init();

      const task = { message, type, duration };
      if (this.activeCount >= this.maxVisible) {
        this.queue.push(task);
        return;
      }
      this.render(task);
    },

    render({ message, type, duration }) {
      this.activeCount += 1;

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.setAttribute('role', 'status');
      toast.innerHTML = `
        <span class="toast-message"></span>
        <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
        <span class="toast-progress"></span>
      `;
      qs('.toast-message', toast).textContent = message;

      const progress = qs('.toast-progress', toast);
      progress.style.animationDuration = `${duration}ms`;

      const dismiss = () => this.dismiss(toast);
      qs('.toast-close', toast).addEventListener('click', dismiss);

      this.container.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add('is-visible'));

      toast._timer = setTimeout(dismiss, duration);
    },

    dismiss(toast) {
      clearTimeout(toast._timer);
      toast.classList.remove('is-visible');
      toast.classList.add('is-leaving');

      toast.addEventListener('transitionend', () => {
        toast.remove();
        this.activeCount = Math.max(0, this.activeCount - 1);
        const next = this.queue.shift();
        if (next) this.render(next);
      }, { once: true });
    },

    success(message, duration) { this.show(message, 'success', duration); },
    error(message, duration) { this.show(message, 'danger', duration); },
    warning(message, duration) { this.show(message, 'warning', duration); },
    info(message, duration) { this.show(message, 'info', duration); }
  };


  /* ===================================================================
     6. LOADER
     =================================================================== */

  const Loader = {
    pageLoader: null,

    init() {
      this.pageLoader = qs('.page-loader');
    },

    showPage() {
      if (this.pageLoader) this.pageLoader.style.display = 'flex';
    },

    hidePage() {
      if (this.pageLoader) this.pageLoader.style.display = 'none';
    },

    setButtonLoading(button, isLoading = true) {
      if (!button) return;

      if (isLoading) {
        button.dataset.originalDisabled = button.disabled ? 'true' : 'false';
        button.classList.add('btn-loading');
        button.disabled = true;
      } else {
        button.classList.remove('btn-loading');
        button.disabled = button.dataset.originalDisabled === 'true';
        delete button.dataset.originalDisabled;
      }
    }
  };


  /* ===================================================================
     7. BACK TO TOP
     =================================================================== */

  const BackToTop = {
    init() {
      const button = qs('[data-back-to-top]');
      if (!button) return;

      const onScroll = throttle(() => {
        button.classList.toggle('is-visible', window.scrollY > 400);
      }, 150);

      window.addEventListener('scroll', onScroll);
      onScroll();

      button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  };


  /* ===================================================================
     8. SCROLL BEHAVIOUR
     =================================================================== */

  const ScrollBehaviour = {
    init() {
      this.initAnchorScroll();
      this.initScrollReveal();
    },

    initAnchorScroll() {
      on(document, 'click', 'a[href^="#"]:not([href="#"])', (e, link) => {
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },

    initScrollReveal() {
      const items = qsa('[data-reveal]');
      if (!items.length || !('IntersectionObserver' in window)) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      items.forEach((item) => observer.observe(item));
    }
  };


  /* ===================================================================
     9. ACCORDION
     =================================================================== */

  const Accordion = {
    init() {
      const accordions = qsa('.accordion-item').length;
      if (!accordions) return;

      on(document, 'click', '.accordion-header', (e, header) => {
        const item = header.closest('.accordion-item');
        const group = item.closest('[data-accordion]');
        const isOpen = item.classList.contains('open');

        if (group && group.dataset.accordion === 'single') {
          qsa('.accordion-item.open', group).forEach((openItem) => {
            if (openItem !== item) this.toggle(openItem, false);
          });
        }

        this.toggle(item, !isOpen);
      });
    },

    toggle(item, open) {
      const body = qs('.accordion-body', item);
      item.classList.toggle('open', open);
      const header = qs('.accordion-header', item);
      if (header) header.setAttribute('aria-expanded', String(open));
      if (body) body.hidden = !open;
    }
  };


  /* ===================================================================
     10. TABS
     =================================================================== */

  const Tabs = {
    init() {
      const groups = qsa('.tabs');
      if (!groups.length) return;

      groups.forEach((group) => this.initGroup(group));
    },

    initGroup(group) {
      const tabItems = qsa('.tab-item', group);

      tabItems.forEach((tab) => {
        tab.setAttribute('role', 'tab');
        tab.addEventListener('click', () => this.activate(group, tab));
      });

      group.addEventListener('keydown', (e) => {
        if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
        const currentIndex = tabItems.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        e.preventDefault();
        const nextIndex = e.key === 'ArrowRight'
          ? (currentIndex + 1) % tabItems.length
          : (currentIndex - 1 + tabItems.length) % tabItems.length;

        tabItems[nextIndex].focus();
        this.activate(group, tabItems[nextIndex]);
      });
    },

    activate(group, tab) {
      qsa('.tab-item', group).forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');

      const targetId = tab.getAttribute('data-tab-target');
      if (!targetId) return;

      const panels = qsa('[data-tab-panel]', group.parentElement || document);
      panels.forEach((panel) => {
        panel.hidden = panel.getAttribute('data-tab-panel') !== targetId;
      });
    }
  };


  /* ===================================================================
     11. TOOLTIP
     =================================================================== */

  const Tooltip = {
    init() {
      const tooltips = qsa('.tooltip');
      if (!tooltips.length) return;

      // Hover and focus are already handled by global.css (:hover / :focus-within).
      // JS only adds tap support for touch devices that have no hover state.
      on(document, 'click', '.tooltip', (e, tooltip) => {
        if (!window.matchMedia('(hover: none)').matches) return;
        e.stopPropagation();
        const isOpen = tooltip.classList.contains('is-open');
        qsa('.tooltip.is-open').forEach((t) => t.classList.remove('is-open'));
        tooltip.classList.toggle('is-open', !isOpen);
      });

      document.addEventListener('click', () => {
        qsa('.tooltip.is-open').forEach((t) => t.classList.remove('is-open'));
      });
    }
  };


  /* ===================================================================
     12. COPY TO CLIPBOARD
     =================================================================== */

  const Clipboard = {
    init() {
      on(document, 'click', '[data-copy]', (e, trigger) => {
        const targetSelector = trigger.getAttribute('data-copy-target');
        const text = targetSelector
          ? (qs(targetSelector)?.textContent || '')
          : (trigger.getAttribute('data-copy') || '');

        this.copy(text.trim());
      });
    },

    async copy(text) {
      if (!text) return;

      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(text);
        } else {
          const helper = document.createElement('textarea');
          helper.value = text;
          helper.style.position = 'fixed';
          helper.style.opacity = '0';
          document.body.appendChild(helper);
          helper.select();
          document.execCommand('copy');
          helper.remove();
        }
        Toast.success('Copied to clipboard');
      } catch (err) {
        Toast.error('Could not copy to clipboard');
      }
    }
  };


  /* ===================================================================
     13. SEARCH / CLIENT-SIDE FILTER
     =================================================================== */

  const SearchFilter = {
    init() {
      const inputs = qsa('[data-search-input]');
      if (!inputs.length) return;

      inputs.forEach((input) => {
        const targetSelector = input.getAttribute('data-search-input');
        const scope = qs(targetSelector);
        if (!scope) return;

        input.addEventListener('input', debounce(() => this.filter(scope, input.value), 200));
      });
    },

    filter(scope, query) {
      const term = query.trim().toLowerCase();
      const rows = qsa('[data-search-item]', scope).length
        ? qsa('[data-search-item]', scope)
        : qsa('tbody tr, li', scope);

      let visibleCount = 0;

      rows.forEach((row) => {
        const matches = row.textContent.toLowerCase().includes(term);
        row.classList.toggle('is-hidden', !matches);
        row.style.display = matches ? '' : 'none';
        if (matches) visibleCount += 1;
      });

      const emptyState = qs('[data-search-empty]', scope.parentElement || scope);
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 && term !== '' ? 'flex' : 'none';
      }
    }
  };


  /* ===================================================================
     14. FORM UTILITIES
     =================================================================== */

  const FormUtils = {
    init() {
      this.initPasswordToggle();
      this.initCharCounter();
      this.initPasswordStrength();
      this.initInputFormatters();
    },

    isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
    },

    isValidPhone(value) {
      return /^[0-9+\-\s()]{7,15}$/.test(String(value).trim());
    },

    isEmpty(value) {
      return String(value ?? '').trim().length === 0;
    },

    passwordStrength(value) {
      let score = 0;
      if (value.length >= 8) score += 1;
      if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
      if (/\d/.test(value)) score += 1;
      if (/[^A-Za-z0-9]/.test(value)) score += 1;

      const levels = ['very-weak', 'weak', 'fair', 'strong', 'very-strong'];
      return levels[score];
    },

    initPasswordToggle() {
      on(document, 'click', '[data-toggle-password]', (e, trigger) => {
        const targetSelector = trigger.getAttribute('data-toggle-password');
        const input = qs(targetSelector);
        if (!input) return;

        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        trigger.classList.toggle('is-active', isHidden);
        trigger.setAttribute('aria-pressed', String(isHidden));
      });
    },

    initCharCounter() {
      qsa('[data-char-counter]').forEach((input) => {
        const counter = qs(input.getAttribute('data-char-counter'));
        if (!counter) return;

        const max = input.getAttribute('maxlength');
        const update = () => {
          counter.textContent = max ? `${input.value.length} / ${max}` : `${input.value.length}`;
        };

        input.addEventListener('input', update);
        update();
      });
    },

    initPasswordStrength() {
      qsa('[data-password-strength]').forEach((input) => {
        const meter = qs(input.getAttribute('data-password-strength'));
        if (!meter) return;

        input.addEventListener('input', () => {
          const level = this.passwordStrength(input.value);
          meter.dataset.level = input.value ? level : '';
        });
      });
    },

    initInputFormatters() {
      on(document, 'input', '[data-format="numeric"]', (e, input) => {
        input.value = input.value.replace(/[^0-9]/g, '');
      });

      on(document, 'input', '[data-format="alpha"]', (e, input) => {
        input.value = input.value.replace(/[^A-Za-z\s]/g, '');
      });

      on(document, 'input', '[data-format="uppercase"]', (e, input) => {
        input.value = input.value.toUpperCase();
      });
    }
  };


  /* ===================================================================
     INIT
     =================================================================== */

  const init = () => {
    Navbar.init();
    Sidebar.init();
    Modal.init();
    Dropdown.init();
    Toast.init();
    Loader.init();
    BackToTop.init();
    ScrollBehaviour.init();
    Accordion.init();
    Tabs.init();
    Tooltip.init();
    Clipboard.init();
    SearchFilter.init();
    FormUtils.init();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Public API — the pieces other, page-specific scripts need to call */
  return {
    qs,
    qsa,
    on,
    debounce,
    throttle,
    uniqueId,
    storage,
    toast: Toast,
    loader: Loader,
    modal: Modal,
    sidebar: Sidebar,
    dropdown: Dropdown,
    formUtils: FormUtils,
    copyToClipboard: (text) => Clipboard.copy(text)
  };

})();