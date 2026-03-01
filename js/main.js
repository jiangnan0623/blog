/**
 * main.js - Global utilities and navigation logic
 */

// ===================== Navigation =====================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Active link highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===================== Scroll Reveal =====================
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

// ===================== Utilities =====================
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function getTagColorClass(color) {
  const map = {
    green: 'tag-green',
    cyan: 'tag-cyan',
    blue: 'tag-blue',
    yellow: 'tag-yellow',
    purple: 'tag-purple'
  };
  return map[color] || 'tag-green';
}

function renderTags(tags, colors = []) {
  return tags.map((tag, i) => {
    const colorClass = getTagColorClass(colors[i] || 'green');
    return `<span class="tag ${colorClass}">${tag}</span>`;
  }).join('');
}

// ===================== Copy to Clipboard =====================
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  }
}

// ===================== Smooth Scroll =====================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===================== Nav HTML Builder =====================
function buildNavHTML(activePage) {
  return `
  <nav class="navbar">
    <div class="navbar-inner">
      <a href="index.html" class="navbar-logo">
        <span>&gt; blog</span><span class="cursor"></span>
      </a>
      <ul class="navbar-links">
        <li><a href="index.html" ${activePage === 'home' ? 'class="active"' : ''}>~/home</a></li>
        <li><a href="blog.html" ${activePage === 'blog' ? 'class="active"' : ''}>~/blog</a></li>
        <li><a href="about.html" ${activePage === 'about' ? 'class="active"' : ''}>~/about</a></li>
      </ul>
      <button class="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <div class="mobile-menu">
    <a href="index.html" ${activePage === 'home' ? 'class="active"' : ''}>~/home</a>
    <a href="blog.html" ${activePage === 'blog' ? 'class="active"' : ''}>~/blog</a>
    <a href="about.html" ${activePage === 'about' ? 'class="active"' : ''}>~/about</a>
  </div>`;
}

// ===================== Footer HTML Builder =====================
function buildFooterHTML() {
  return `
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="logo-text">&gt; blog_</div>
          <p>一个热爱代码的程序员，记录技术探索与思考。</p>
        </div>
        <div class="footer-links">
          <div class="footer-links-group">
            <h4>导航</h4>
            <ul>
              <li><a href="index.html">首页</a></li>
              <li><a href="blog.html">博客</a></li>
              <li><a href="about.html">关于我</a></li>
            </ul>
          </div>
          <div class="footer-links-group">
            <h4>主题</h4>
            <ul>
              <li><a href="blog.html?tag=Linux">Linux</a></li>
              <li><a href="blog.html?tag=Rust">Rust</a></li>
              <li><a href="blog.html?tag=Docker">Docker</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-divider"></div>
      <div class="footer-bottom">
        <p>© 2026 Dev Blog. Built with ❤️ & ☕</p>
        <div class="social-links">
          <a href="#" class="social-link" title="GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <a href="#" class="social-link" title="Twitter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="#" class="social-link" title="Email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>`;
}

// ===================== Init =====================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initSmoothScroll();
});
