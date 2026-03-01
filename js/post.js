/**
 * post.js - Article detail page logic
 */

let currentPost = null;
let headings = [];
let tocObserver = null;

function initPostPage() {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');

  if (!postId) {
    showError('未指定文章 ID');
    return;
  }

  currentPost = getPostById(postId);
  if (!currentPost) {
    showError(`文章 "${postId}" 不存在`);
    return;
  }

  renderPostHeader();
  renderPostContent();
}

// ===== Render Header =====
function renderPostHeader() {
  document.title = `${currentPost.title} — Dev Blog`;

  const titleEl = document.getElementById('post-title');
  const metaEl = document.getElementById('post-meta');
  const tagsEl = document.getElementById('post-tags-header');

  if (titleEl) titleEl.textContent = currentPost.title;

  if (metaEl) {
    metaEl.innerHTML = `
      <span style="display:inline-flex;align-items:center;gap:5px">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        ${formatDate(currentPost.date)}
      </span>
      <span style="display:inline-flex;align-items:center;gap:5px">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        ${currentPost.readTime} 阅读
      </span>
    `;
  }

  if (tagsEl) {
    tagsEl.innerHTML = renderTags(currentPost.tags, currentPost.tagColors);
  }
}

// ===== Render Content =====
function renderPostContent() {
  const contentEl = document.getElementById('post-content');
  if (!contentEl) return;

  // Configure marked
  marked.setOptions({
    highlight: (code, lang) => {
      if (lang && hljs.getLanguage(lang)) {
        return hljs.highlight(code, { language: lang }).value;
      }
      return hljs.highlightAuto(code).value;
    },
    breaks: true,
    gfm: true
  });

  // Render markdown
  contentEl.innerHTML = marked.parse(currentPost.content);

  // Post-process: wrap code blocks
  wrapCodeBlocks(contentEl);

  // Add IDs to headings and build TOC
  buildTOC(contentEl);

  // Render adjacent posts
  renderAdjacentPosts();
}

// ===== Wrap Code Blocks =====
function wrapCodeBlocks(container) {
  container.querySelectorAll('pre').forEach(pre => {
    const code = pre.querySelector('code');
    if (!code) return;

    // Detect language
    const langClass = [...code.classList].find(c => c.startsWith('language-'));
    const lang = langClass ? langClass.replace('language-', '') : 'code';

    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';

    const header = document.createElement('div');
    header.className = 'code-block-header';
    header.innerHTML = `
      <span class="code-block-lang">${lang}</span>
      <button class="copy-btn" onclick="handleCopyCode(this)">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
        复制
      </button>
    `;

    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(header);
    wrapper.appendChild(pre);
  });
}

// ===== Copy Code =====
async function handleCopyCode(btn) {
  const pre = btn.closest('.code-block-wrapper').querySelector('pre');
  const text = pre.querySelector('code')?.textContent || pre.textContent;

  const success = await copyToClipboard(text);
  if (success) {
    btn.classList.add('copied');
    btn.innerHTML = `
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
      已复制
    `;
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
        复制
      `;
    }, 2000);
  }
}

// ===== Build TOC =====
function buildTOC(container) {
  const tocList = document.getElementById('toc-list');
  const tocWrapper = document.getElementById('toc-wrapper');
  if (!tocList) return;

  headings = [];
  container.querySelectorAll('h2, h3').forEach((heading, idx) => {
    const id = `heading-${idx}`;
    heading.id = id;
    headings.push({ id, text: heading.textContent, level: parseInt(heading.tagName[1]) });
  });

  if (headings.length === 0) {
    if (tocWrapper) tocWrapper.style.display = 'none';
    return;
  }

  tocList.innerHTML = headings.map(h => `
    <li>
      <a href="#${h.id}" class="toc-link ${h.level === 3 ? 'toc-h3' : ''}"
         onclick="smoothScrollToHeading('${h.id}', event)">
        ${h.text}
      </a>
    </li>
  `).join('');

  // Intersection observer for active TOC
  initTOCHighlight();
}

function smoothScrollToHeading(id, event) {
  event.preventDefault();
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

function initTOCHighlight() {
  if (tocObserver) tocObserver.disconnect();

  const links = document.querySelectorAll('.toc-link');

  tocObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const link = document.querySelector(`.toc-link[href="#${entry.target.id}"]`);
      if (link) {
        link.classList.toggle('active', entry.isIntersecting);
      }
    });
  }, { rootMargin: '-70px 0px -60% 0px', threshold: 0 });

  headings.forEach(h => {
    const el = document.getElementById(h.id);
    if (el) tocObserver.observe(el);
  });
}

// ===== Adjacent Posts =====
function renderAdjacentPosts() {
  const prevEl = document.getElementById('prev-post');
  const nextEl = document.getElementById('next-post');

  const idx = POSTS.findIndex(p => p.id === currentPost.id);
  const prevPost = POSTS[idx + 1];
  const nextPost = POSTS[idx - 1];

  if (prevEl) {
    if (prevPost) {
      prevEl.innerHTML = `
        <a href="post.html?id=${prevPost.id}" class="adjacent-post-link">
          <span class="adj-label">← 上一篇</span>
          <span class="adj-title">${prevPost.title}</span>
        </a>
      `;
    } else {
      prevEl.innerHTML = '<span style="color:var(--color-text-muted);font-size:13px">没有更早的文章</span>';
    }
  }

  if (nextEl) {
    if (nextPost) {
      nextEl.innerHTML = `
        <a href="post.html?id=${nextPost.id}" class="adjacent-post-link" style="text-align:right">
          <span class="adj-label">下一篇 →</span>
          <span class="adj-title">${nextPost.title}</span>
        </a>
      `;
    } else {
      nextEl.innerHTML = '<span style="color:var(--color-text-muted);font-size:13px">没有更新的文章</span>';
    }
  }
}

// ===== Error =====
function showError(msg) {
  const main = document.getElementById('post-main');
  if (main) {
    main.innerHTML = `
      <div style="text-align:center;padding:80px 32px">
        <div style="font-size:48px;margin-bottom:16px">⚠️</div>
        <h2 style="color:var(--color-danger);margin-bottom:12px">出错了</h2>
        <p style="color:var(--color-text-muted);margin-bottom:24px">${msg}</p>
        <a href="blog.html" class="btn btn-outline">← 返回博客列表</a>
      </div>
    `;
  }
}

// ===== Reading Progress Bar =====
function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(progress, 100)}%`;
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  initPostPage();
  initReadingProgress();
});
