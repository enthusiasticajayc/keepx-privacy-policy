document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyStatus = document.getElementById('copyStatus');
  const yearEl = document.getElementById('currentYear');
  const tocLinks = Array.from(document.querySelectorAll('.toc-list a'));
  const sections = tocLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('open');
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener('click', async () => {
      const supportEmail = 'keepx.support@gmail.com';
      try {
        await navigator.clipboard.writeText(supportEmail);
        copyStatus.textContent = 'Copied keepx.support@gmail.com';
      } catch {
        copyStatus.textContent = 'Support email: keepx.support@gmail.com';
      }
      window.setTimeout(() => {
        copyStatus.textContent = '';
      }, 4000);
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            tocLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }
});
