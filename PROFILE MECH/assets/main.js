// THE MECHANIX JS: dark mode, search, reading time, simple interactions

(function() {
  const body = document.body;
  const toggleBtn = document.getElementById('theme-toggle');
  const searchInput = document.getElementById('site-search');
  const searchForm = document.getElementById('search-form');

  // Initialize theme from localStorage
  const savedTheme = localStorage.getItem('infv-theme');
  if (savedTheme === 'dark') body.classList.add('dark');

  // Dark mode toggle
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark');
      localStorage.setItem('infv-theme', body.classList.contains('dark') ? 'dark' : 'light');
    });
  }

  // Simple client-side search: filters elements with `.filterable` class by data attributes
  function filterItems(query) {
    const q = query.trim().toLowerCase();
    const items = document.querySelectorAll('.filterable');
    let anyVisible = false;
    items.forEach(el => {
      const title = (el.getAttribute('data-title') || '').toLowerCase();
      const tags = (el.getAttribute('data-tags') || '').toLowerCase();
      const text = `${title} ${tags}`;
      const visible = q.length === 0 || text.includes(q);
      el.classList.toggle('hidden', !visible);
      if (visible) anyVisible = true;
    });
    const emptyState = document.getElementById('search-empty');
    if (emptyState) emptyState.classList.toggle('hidden', anyVisible || q.length === 0);
  }

  if (searchInput) {
    // Live filtering on input
    searchInput.addEventListener('input', (e) => filterItems(e.target.value));
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (searchInput?.value || '').trim();
      filterItems(q);
    });
  }

  // Compute reading time on article pages (approx 200 words/min)
  const readingEl = document.getElementById('reading-time');
  const articleBody = document.querySelector('.article-body');
  if (readingEl && articleBody) {
    const text = articleBody.innerText || '';
    const words = text.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 200));
    readingEl.textContent = `${minutes} min read`;
  }

  // Contact form simulation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = fd.get('name');
      const email = fd.get('email');
      const msg = fd.get('message');
      alert(`Thanks, ${name}! We received your message.\n\nEmail: ${email}\nMessage: ${msg}`);
      contactForm.reset();
    });
  }
})();