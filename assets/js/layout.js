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
      <small>Note: fetch() does not work on file:// URLs. Use Live Server or a web host.</small>
    </div>`;
  }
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

  function initThemeSwitcher() {
  // 1. Apply the saved theme on page load (default to 'dark' if none saved)
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.body.setAttribute('data-theme', savedTheme);

  // 2. Listen for clicks on any .theme-option anywhere on the page
  document.addEventListener('click', (e) => {
    const option = e.target.closest('.theme-option');
    if (!option) return;

    e.preventDefault();
    const selectedTheme = option.getAttribute('data-set-theme');
    if (!selectedTheme) return;

    document.documentElement.setAttribute('data-theme', selectedTheme);
    document.body.setAttribute('data-theme', selectedTheme);
    localStorage.setItem('theme', selectedTheme);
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

  // Highlight active link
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
  initThemeSwitcher(); // <-- add this line
});
