// Dark mode toggle with localStorage persistence and theme-color sync
(function() {
  const toggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  const THEME_COLORS = {
    light: '#2563eb',
    dark: '#0a0a0a'
  };

  function updateThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.light);
    }
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    updateThemeColor(theme);
  }

  if (toggle) {
    toggle.addEventListener('click', function() {
      const isDark = html.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';

      html.classList.add('theme-transitioning');
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);

      setTimeout(function() {
        html.classList.remove('theme-transitioning');
      }, 300);
    });
  }

  // Sync theme-color on initial load (in case inline script set theme but didn't update meta)
  updateThemeColor(html.getAttribute('data-theme') || 'light');

  // Listen for system theme changes (only when no manual preference)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
})();
