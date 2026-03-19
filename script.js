document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const isLight = localStorage.getItem('theme') === 'light';
  
  if (isLight) {
    body.classList.replace('dark-theme', 'light-theme');
    themeToggle.textContent = '🌙';
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light');
      themeToggle.textContent = '🌙';
    } else {
      body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark');
      themeToggle.textContent = '☀️';
    }
  });

  // Mobile Menu
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar');

  mobileBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // Close sidebar when clicking a link on mobile
  document.querySelectorAll('.toc a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        sidebar.classList.remove('open');
      }
    });
  });

  // Scrollspy logic
  const headings = Array.from(document.querySelectorAll('h2, h3'));
  const tocLinks = Array.from(document.querySelectorAll('.toc a'));

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver(entries => {
    let activeId = null;
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeId = entry.target.id;
      }
    });

    if (activeId) {
      tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
          link.classList.add('active');
          // Scroll TOC to keep the active item visible
          const linkRect = link.getBoundingClientRect();
          const sidebarRect = sidebar.getBoundingClientRect();
          if (linkRect.bottom > sidebarRect.bottom || linkRect.top < sidebarRect.top) {
            link.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
    }
  }, observerOptions);

  headings.forEach(heading => observer.observe(heading));
  
  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      // If the URL has an ID 
      if(targetId && targetId !== '#') {
          const target = document.querySelector(targetId);
          if (target) {
            window.scrollTo({
              top: target.offsetTop - 80, // offset for scroll margin
              behavior: 'smooth'
            });
          }
      }
    });
  });
});
