/* ============================================================
   ScholarBridge
   Common JavaScript
   ------------------------------------------------------------
   Current shared component:
   - Footer only

   No navbar
   No sidebar
   No modal
   No dropdown
   No other shared components
   ============================================================ */

(() => {
  'use strict';


  /* ============================================================
     FOOTER COMPONENT
     ============================================================ */

  const Footer = {

    /*
     * Default component path.
     *
     * For pages inside:
     * frontend/pages/student/
     *
     * the correct path is:
     * ../../components/footer.html
     *
     * The path is relative to the HTML PAGE URL,
     * not relative to common.js.
     */
    defaultPath: '../../components/footer.html',


    /* ------------------------------------------------------------
       INIT
       ------------------------------------------------------------ */

    init() {
      const containers = document.querySelectorAll(
        '[data-component="footer"], #footer-placeholder'
      );

      if (!containers.length) {
        return;
      }

      containers.forEach((container) => {
        this.load(container);
      });
    },


    /* ------------------------------------------------------------
       LOAD FOOTER
       ------------------------------------------------------------ */

    async load(container) {

      /*
       * Allow individual pages to override the path:
       *
       * <div
       *   id="footer-placeholder"
       *   data-footer-path="../../components/footer.html">
       * </div>
       */

      const customPath = container.getAttribute('data-footer-path');

      const footerPath = customPath || this.defaultPath;


      try {

        const response = await fetch(footerPath, {
          method: 'GET',
          cache: 'no-cache'
        });


        /*
         * Fetch can technically resolve even when the server
         * returns an error page, so check response.ok.
         */

        if (!response.ok) {
          throw new Error(
            `Footer request failed: ${response.status} ${response.statusText}`
          );
        }


        const footerHTML = await response.text();


        /*
         * Prevent empty footer components from silently
         * breaking the page.
         */

        if (!footerHTML.trim()) {
          throw new Error('Footer component is empty.');
        }


        /*
         * Insert the footer HTML.
         */

        container.innerHTML = footerHTML;


        /*
         * Mark component as successfully loaded.
         */

        container.setAttribute(
          'data-component-loaded',
          'true'
        );


        /*
         * Optional custom event.
         *
         * Useful if a page-specific JS file needs to run
         * something after the footer has loaded.
         */

        container.dispatchEvent(
          new CustomEvent('footerLoaded', {
            bubbles: true,
            detail: {
              path: footerPath
            }
          })
        );

      } catch (error) {

        console.error(
          'ScholarBridge Footer Error:',
          error
        );


        /*
         * Mark the component as failed.
         */

        container.setAttribute(
          'data-component-loaded',
          'false'
        );


        /*
         * Keep the page usable even if footer loading fails.
         * Do not dump technical errors into the user's UI.
         */

        container.innerHTML = `
          <footer class="footer footer--fallback">
            <p>&copy; 2026 ScholarBridge. All rights reserved.</p>
          </footer>
        `;
      }
    }
  };


  /* ============================================================
     GLOBAL INIT
     ============================================================ */

  const init = () => {
    Footer.init();
  };


  /*
   * Run after the HTML document has been parsed.
   */

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      init,
      { once: true }
    );

  } else {

    init();

  }


  /* ============================================================
     PUBLIC API
     ============================================================ */

  window.ScholarBridge = window.ScholarBridge || {};

  window.ScholarBridge.footer = Footer;

})();