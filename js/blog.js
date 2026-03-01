/**
 * blog.js - Blog list page logic
 */

let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'date-desc';

function initBlogPage() {
  renderTagFilters();
  renderPostCount();
  renderPosts();
  initSearch();
  initSort();
  handleURLParams();
}

// ===== Handle URL params (e.g., ?tag=Rust) =====
function handleURLParams() {
  const params = new URLSearchParams(window.location.search);
  const tag = params.get('tag');
  if (tag) {
    setFilter(tag);
  }
}

// ===== Tag Filters =====
function renderTagFilters() {
  const container = document.getElementById('tag-filters');
  if (!container) return;

  const tags = getAllTags();
  const allBtn = `<button class="tag tag-filter active" data-tag="all" onclick="setFilter('all')">全部</button>`;
  const tagBtns = tags.map(tag => {
    const colors = ['green','cyan','blue','yellow','purple'];
    const idx = tags.indexOf(tag) % colors.length;
    return `<button class="tag tag-${colors[idx]} tag-filter" data-tag="${tag}" onclick="setFilter('${tag}')">${tag}</button>`;
  }).join('');

  container.innerHTML = allBtn + tagBtns;
}

function setFilter(tag) {
  currentFilter = tag;
  document.querySelectorAll('.tag-filter').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tag === tag);
  });
  renderPosts();
}

// ===== Search =====
function initSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;

  let debounceTimer;
  input.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      currentSearch = e.target.value.trim();
      renderPosts();
    }, 300);
  });

  // Clear button
  const clearBtn = document.getElementById('search-clear');
  if (clearBtn) {
    input.addEventListener('input', () => {
      clearBtn.style.display = input.value ? 'flex' : 'none';
    });
    clearBtn.addEventListener('click', () => {
      input.value = '';
      currentSearch = '';
      clearBtn.style.display = 'none';
      renderPosts();
      input.focus();
    });
  }
}

// ===== Sort =====
function initSort() {
  const sortSelect = document.getElementById('sort-select');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderPosts();
  });
}

// ===== Get Filtered Posts =====
function getFilteredPosts() {
  let posts = [...POSTS];

  // Filter by tag
  if (currentFilter !== 'all') {
    posts = posts.filter(p => p.tags.includes(currentFilter));
  }

  // Filter by search
  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Sort
  if (currentSort === 'date-desc') {
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (currentSort === 'date-asc') {
    posts.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  return posts;
}

// ===== Render Posts =====
function renderPosts() {
  const grid = document.getElementById('posts-grid');
  const emptyState = document.getElementById('empty-state');
  const postCount = document.getElementById('post-count-display');

  if (!grid) return;

  const posts = getFilteredPosts();

  if (postCount) {
    postCount.textContent = `找到 ${posts.length} 篇文章`;
  }

  if (posts.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.style.display = 'flex';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  grid.innerHTML = posts.map((post, idx) => `
    <a href="post.html?id=${post.id}" class="card post-card" style="animation-delay:${idx * 0.05}s">
      <div class="post-card-meta">
        <span class="post-card-date">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:4px"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          ${formatDate(post.date)}
        </span>
        <span class="post-card-read-time">⏱ ${post.readTime}</span>
      </div>
      <h3>${highlightSearch(post.title, currentSearch)}</h3>
      <p>${highlightSearch(post.summary, currentSearch)}</p>
      <div class="post-card-footer">
        <div class="tags">${renderTags(post.tags, post.tagColors)}</div>
        <span class="post-card-arrow">→</span>
      </div>
    </a>
  `).join('');

  // Animate in
  requestAnimationFrame(() => {
    grid.querySelectorAll('.post-card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 60);
    });
  });
}

// ===== Highlight search matches =====
function highlightSearch(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(`(${escaped})`, 'gi'),
    '<mark style="background:rgba(0,255,65,0.2);color:var(--color-accent-green);border-radius:2px">$1</mark>'
  );
}

// ===== Render post count =====
function renderPostCount() {
  const el = document.getElementById('total-count');
  if (el) el.textContent = POSTS.length;
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', initBlogPage);
