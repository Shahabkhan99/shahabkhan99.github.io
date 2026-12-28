async function loadComponent(placeholderId, filePath) {
  const container = document.getElementById(placeholderId);
  if (!container) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} — Could not find ${filePath}`);
    }
    container.innerHTML = await response.text();
  } catch (error) {
    console.error(`Error loading ${filePath}:`, error);
    container.innerHTML = `<div style="padding:10px;background:#ffe0e0;color:#900;font-family:sans-serif;text-align:center;">
      Failed to load <strong>${filePath}</strong>. (${error.message})<br>
      <small>Note: fetch() requires a local server (Live Server) or web host.</small>
    </div>`;
  }
}

function applyTheme(theme) {
  if (!theme) return;

  // Set common theme attributes on both <html> and <body> so CSS rules match
  document.documentElement.setAttribute('data-theme', theme);
  document.body.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-bs-theme', theme === 'light' ? 'light' : 'dark');

  // Remove any previously applied theme-* class on body/html and add the new one
  const themes = ['dark', 'light', 'dracula', 'ubuntu', 'matrix', 'nord', 'monokai', 'solarized', 'gruvbox', 'cyberpunk'];
  themes.forEach(t => {
    document.documentElement.classList.remove(`theme-${t}`);
    document.body.classList.remove(`theme-${t}`);
  });
  document.documentElement.classList.add(`theme-${theme}`);
  document.body.classList.add(`theme-${theme}`);

  // Highlight active item in dropdown if present
  document.querySelectorAll('.theme-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-set-theme') === theme);
  });

  // Save to localStorage
  localStorage.setItem('theme', theme);
}

function initThemeSwitcher() {
  // Apply saved theme immediately on load (defaults to 'dark')
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  // Event delegation: catches clicks on .theme-option loaded from nav.html
  document.addEventListener('click', (e) => {
    const option = e.target.closest('.theme-option');
    if (!option) return;

    e.preventDefault();
    const selectedTheme = option.getAttribute('data-set-theme');
    if (!selectedTheme) return;

    applyTheme(selectedTheme);

    // Close Bootstrap dropdown after selecting a theme
    const dropdownToggle = document.getElementById('themeDropdown');
    if (dropdownToggle && window.bootstrap && bootstrap.Dropdown) {
      const instance = bootstrap.Dropdown.getInstance(dropdownToggle);
      if (instance) instance.hide();
    }
  });
}

function initNavEvents() {
  // Mobile nav toggle
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('mobile-nav-active');
      mobileNavToggleBtn.classList.toggle('bi-list');
      mobileNavToggleBtn.classList.toggle('bi-x');
    });
  }

  // Mobile dropdown override
  const dropdownLinks = document.querySelectorAll('.navmenu .dropdown > a');
  dropdownLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth < 1200) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.toggle('active');
        const subMenu = this.nextElementSibling;
        if (subMenu) {
          subMenu.classList.toggle('dropdown-active');
        }
      }
    }, true);
  });

  // Highlight active link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#navmenu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    loadComponent('nav-placeholder', 'nav.html'),
    loadComponent('footer-placeholder', 'footer.html')
  ]);

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  initNavEvents();
  initThemeSwitcher();
});
