<!-- ===== JavaScript (vanilla) ===== -->
  <script>
    /* ============================
       Helper: Get numeric header height
       ============================ */
    function headerHeight() {
      // Keep in sync with CSS variable --header-height
      return document.querySelector('header').offsetHeight || 72;
    }

    /* ============================
       Smooth scroll to a section with offset for fixed header
       ============================ */
    function smoothScrollTo(element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - headerHeight() - 16; // small extra spacing
      window.scrollTo({ top, behavior: 'smooth' });
    }

    /* ============================
       Wire up nav links (desktop + mobile) and View My Work button
       ============================ */
    document.addEventListener('DOMContentLoaded', function(){
      // Insert current year in footer
      document.getElementById('currentYear').textContent = new Date().getFullYear();

      // Attach smooth scrolling to all links with data-target attribute
      const links = document.querySelectorAll('[data-target]');
      links.forEach(link => {
        link.addEventListener('click', function(event){
          event.preventDefault();
          const targetId = this.getAttribute('data-target');
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            smoothScrollTo(targetEl);
          }

          // If mobile nav open, close it after click
          if (mobileNav.classList.contains('show')) {
            toggleMobileNav(false);
          }
        });
      });

      // "View my work" button has id viewWorkBtn - already handled above via data-target

      // Mobile menu behavior
      window.hamburger = document.getElementById('hamburger');
      window.mobileNav = document.getElementById('mobileNav');

      hamburger.addEventListener('click', function(){
        const isOpen = mobileNav.classList.contains('show');
        toggleMobileNav(!isOpen);
      });

      // Close mobile nav when clicking outside (optional small UX improvement)
      document.addEventListener('click', function(e){
        const path = e.composedPath ? e.composedPath() : (e.path || []);
        if (!path.includes(mobileNav) && !path.includes(hamburger) && mobileNav.classList.contains('show')) {
          toggleMobileNav(false);
        }
      });

      // Keyboard: close mobile nav on Escape
      document.addEventListener('keydown', function(e){
        if (e.key === 'Escape' && mobileNav.classList.contains('show')) {
          toggleMobileNav(false);
        }
      });
    });

    function toggleMobileNav(open){
      const expanded = !!open;
      const hamburger = document.getElementById('hamburger');
      const mobileNav = document.getElementById('mobileNav');

      hamburger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      mobileNav.setAttribute('aria-hidden', expanded ? 'false' : 'true');

      if (expanded) {
        mobileNav.classList.add('show');
        // prevent body scroll behind menu (small enhancement)
        document.body.style.overflow = 'hidden';
      } else {
        mobileNav.classList.remove('show');
        document.body.style.overflow = '';
      }
    }

    /* ============================
       Contact form demo handler
       ============================ */
    function handleSubmit(event){
      event.preventDefault();
      // Basic front-end validation demonstration
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please complete all fields before sending.');
        return;
      }

      // Demonstration: show a friendly alert and reset form
      alert('Message Sent! Thank you — I will get back to you soon.');
      event.target.reset();
    }

    /* ============================
       Accessibility: ensure focusable skip when JS disabled
       ============================ */
    // (No-op here; kept for clarity and future enhancements)

  </script>
