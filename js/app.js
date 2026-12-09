import {
  ARTICLES,
  DIRECTORY_CATEGORIES,
  DIRECTORY_DATA,
  VIDEOS,
  imgUrl,
  makeFallbackSvg
} from './data.js';

const fallbackColors = [
  ['#0f2027', '#203a43'],
  ['#1e3c72', '#2a5298'],
  ['#373b44', '#4286f4'],
  ['#232526', '#414345'],
  ['#134e5e', '#71b280'],
  ['#4b134f', '#c94b4b']
];

function imgTag(src, alt, idx = 0) {
  const [c1, c2] = fallbackColors[idx % fallbackColors.length];
  const fb = makeFallbackSvg(alt, c1, c2);
  const safeAlt = (alt || '').replace(/"/g, '&quot;');
  return `<img src="${src}" alt="${safeAlt}" loading="lazy" onerror="this.onerror=null;this.src='${fb}'" />`;
}

function getBySection(sec) {
  return ARTICLES.filter((a) => a.section === sec);
}

function findArticle(id) {
  return ARTICLES.find((a) => a.id === id);
}

/* ==========================================================================
   Render Homepage Sections
   ========================================================================== */

function renderHero() {
  const leftItems = getBySection('hero-left');
  const mainItem = getBySection('hero-main')[0];
  const rightItems = getBySection('hero-right');

  document.getElementById('hero-left-list').innerHTML = leftItems
    .map(
      (item, i) => `
      <article class="hero-compact-item" data-article-id="${item.id}">
        <div class="hero-compact-thumb">${imgTag(item.image, item.title, i)}</div>
        <h3 class="hero-compact-title">${item.title}</h3>
      </article>
    `
    )
    .join('');

  if (mainItem) {
    document.getElementById('hero-center-main').innerHTML = `
      <article class="hero-center-card" data-article-id="${mainItem.id}">
        <div class="hero-center-img">${imgTag(mainItem.image, mainItem.title, 1)}</div>
        <h1 class="hero-center-title">${mainItem.title}</h1>
        <p class="hero-center-excerpt">${mainItem.excerpt}</p>
        ${
          mainItem.relatedTitle
            ? `<span class="hero-related-link">${mainItem.relatedTitle}</span>`
            : ''
        }
      </article>
    `;
  }

  document.getElementById('hero-right-list').innerHTML = rightItems
    .map(
      (item, i) => `
      <article class="hero-right-card" data-article-id="${item.id}">
        <div class="hero-right-img">${imgTag(item.image, item.title, i + 2)}</div>
        <h3 class="hero-right-title">${item.title}</h3>
      </article>
    `
    )
    .join('');
}

function renderXuatBan() {
  const items = getBySection('xuat-ban');
  document.getElementById('xuatban-strip').innerHTML = items
    .map(
      (item, i) => `
      <article class="xuatban-card" data-article-id="${item.id}">
        <div class="xuatban-card-img">${imgTag(item.image, item.title, i)}</div>
        <h3 class="xuatban-card-title">${item.title}</h3>
      </article>
    `
    )
    .join('');
}

function renderOnePlusFour(containerId, leadSec, gridSec, reverseLead = false) {
  const lead = getBySection(leadSec)[0];
  const grid = getBySection(gridSec);
  const el = document.getElementById(containerId);
  if (!el || !lead) return;

  const leadHtml = reverseLead
    ? `
      <article class="lead-horizontal-card-rev" data-article-id="${lead.id}">
        <div class="lead-card-img">${imgTag(lead.image, lead.title, 2)}</div>
        <div>
          <h3 class="lead-card-title">${lead.title}</h3>
          <p class="lead-card-excerpt">${lead.excerpt || ''}</p>
        </div>
      </article>
    `
    : `
      <article class="lead-horizontal-card" data-article-id="${lead.id}">
        <div>
          <h3 class="lead-card-title">${lead.title}</h3>
          <p class="lead-card-excerpt">${lead.excerpt || ''}</p>
        </div>
        <div class="lead-card-img">${imgTag(lead.image, lead.title, 2)}</div>
      </article>
    `;

  const gridHtml = `
    <div class="four-col-grid">
      ${grid
        .map(
          (item, i) => `
          <article class="grid-card" data-article-id="${item.id}">
            <div class="grid-card-img">${imgTag(item.image, item.title, i + 1)}</div>
            <h4 class="grid-card-title">${item.title}</h4>
          </article>
        `
        )
        .join('')}
    </div>
  `;

  el.innerHTML = leadHtml + gridHtml;
}

function renderSpotlightAndMultimedia() {
  const spot = getBySection('spotlight')[0];
  if (spot) {
    document.getElementById('spotlight-quoc-phong').innerHTML = `
      <div>
        <div class="spotlight-tag"><span class="hash">#</span> ${spot.tag}</div>
        <h3 class="spotlight-title" data-article-id="${spot.id}">${spot.title}</h3>
        <ul class="spotlight-bullets">
          ${(spot.bullets || [])
            .map((b) => `<li data-article-id="${spot.id}">${b}</li>`)
            .join('')}
        </ul>
      </div>
      <div class="spotlight-img" data-article-id="${spot.id}">
        ${imgTag(spot.image, spot.title, 3)}
      </div>
    `;
  }

  const mmSmall = getBySection('multimedia-small');
  const mmBig = getBySection('multimedia-big')[0];
  if (mmBig) {
    document.getElementById('multimedia-bento').innerHTML = `
      <div class="multimedia-left-stack">
        ${mmSmall
          .map(
            (item, i) => `
            <article class="multimedia-small-card" data-article-id="${item.id}">
              <div class="mm-img">${imgTag(item.image, item.title, i)}</div>
              <h4>${item.title}</h4>
            </article>
          `
          )
          .join('')}
      </div>
      <article class="multimedia-big-card" data-article-id="${mmBig.id}">
        <div class="mm-img">${imgTag(mmBig.image, mmBig.title, 4)}</div>
        <h3>${mmBig.title}</h3>
        <p>${mmBig.excerpt || ''}</p>
      </article>
    `;
  }
}

function renderSidebar() {
  const pods = getBySection('podcast');
  document.getElementById('podcast-list').innerHTML = pods
    .map(
      (item, i) => `
      <article class="podcast-item" data-article-id="${item.id}">
        ${imgTag(item.image, item.title, i)}
        <div>
          <h4>${item.title}</h4>
          <span>🎧 ${item.duration || '20:00'}</span>
        </div>
      </article>
    `
    )
    .join('');

  const heartLead = getBySection('heart-lead')[0];
  const heartMini = getBySection('heart-mini');
  if (heartLead) {
    document.getElementById('heart-journey-body').innerHTML = `
      <article class="heart-lead" data-article-id="${heartLead.id}">
        ${imgTag(heartLead.image, heartLead.title, 1)}
        <h4>${heartLead.title}</h4>
      </article>
      <div class="heart-mini-grid">
        ${heartMini
          .map(
            (m, i) => `
            <article class="heart-mini-card" data-article-id="${m.id}">
              ${imgTag(m.image, m.title, i + 2)}
              <p>${m.title}</p>
            </article>
          `
          )
          .join('')}
      </div>
    `;
  }

  const greens = getBySection('green-move');
  document.getElementById('green-move-list').innerHTML = greens
    .map(
      (g, i) => `
      <article class="green-item" data-article-id="${g.id}">
        ${imgTag(g.image, g.title, i + 4)}
        <h4>${g.title}</h4>
      </article>
    `
    )
    .join('');
}

function renderDirectory() {
  const container = document.getElementById('directory-grid');
  container.innerHTML = DIRECTORY_CATEGORIES.map((cat, idx) => {
    const headlines = DIRECTORY_DATA[cat] || [];
    const leadTitle = headlines[0] || '';
    const subTitles = headlines.slice(1);
    const seed = `dir-${cat.toLowerCase().replace(/\s+/g, '-')}`;
    return `
      <div class="dir-column">
        <h3 class="dir-col-header" data-category="${cat}"><span class="slash">/</span> ${cat}</h3>
        <article class="dir-lead-card" data-dir-title="${leadTitle}" data-dir-cat="${cat}">
          ${imgTag(imgUrl(seed, 320, 210), leadTitle, idx)}
          <h4>${leadTitle}</h4>
        </article>
        ${subTitles
          .map(
            (t) =>
              `<div class="dir-sub-item" data-dir-title="${t}" data-dir-cat="${cat}">${t}</div>`
          )
          .join('')}
      </div>
    `;
  }).join('');
}

function renderMagazine() {
  const mags = getBySection('magazine');
  document.getElementById('magazine-strip').innerHTML = mags
    .map(
      (item, i) => `
      <article class="magazine-card" data-article-id="${item.id}">
        ${imgTag(item.image, item.title, i)}
        <div class="magazine-overlay">
          <span class="magazine-tag">${item.magTag || 'MAGAZINE'}</span>
          <h3 class="magazine-title">${item.title}</h3>
        </div>
      </article>
    `
    )
    .join('');
}

let activeVideoId = VIDEOS[0].id;

function renderVideoSection() {
  const current = VIDEOS.find((v) => v.id === activeVideoId) || VIDEOS[0];
  document.getElementById('video-player-col').innerHTML = `
    <div class="video-player-box" id="video-player-trigger">
      ${imgTag(current.image, current.title, 0)}
      <div class="video-play-overlay">
        <div class="video-play-circle">▶</div>
      </div>
    </div>
    <h3 class="video-active-title">${current.title}</h3>
    <div class="video-active-meta">${current.category} · ${current.duration} · ${current.views}</div>
  `;

  document.getElementById('video-playlist-col').innerHTML = VIDEOS.map(
    (v, i) => `
      <div class="video-playlist-item ${v.id === current.id ? 'active' : ''}" data-video-id="${v.id}">
        <div class="video-playlist-thumb">
          ${imgTag(v.image, v.title, i + 1)}
          <span class="video-duration">${v.duration}</span>
        </div>
        <div class="video-playlist-info">
          <h4>${v.title}</h4>
          <span>${v.category}</span>
        </div>
      </div>
    `
  ).join('');
}

/* ==========================================================================
   Views: Home, Filter/Search, Article Reader
   ========================================================================== */

function showHome() {
  document.getElementById('homepage-view').classList.remove('hidden');
  document.getElementById('filter-view').classList.add('hidden');
  document.getElementById('article-reader-view').classList.add('hidden');
  document.querySelectorAll('#main-nav-list a').forEach((a) => a.classList.remove('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showFilterView(titleText, matchedArticles) {
  document.getElementById('homepage-view').classList.add('hidden');
  document.getElementById('article-reader-view').classList.add('hidden');
  const filterView = document.getElementById('filter-view');
  filterView.classList.remove('hidden');

  document.getElementById('filter-title').innerHTML = `<span class="slash">/</span> ${titleText}`;
  const grid = document.getElementById('filter-results-grid');

  if (!matchedArticles.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:#666;">Không tìm thấy bài viết phù hợp. Vui lòng thử từ khóa khác.</p>`;
  } else {
    grid.innerHTML = matchedArticles
      .map(
        (item, i) => `
        <article class="grid-card" data-article-id="${item.id}">
          <div class="grid-card-img">${imgTag(item.image, item.title, i)}</div>
          <div style="font-size:11px;font-weight:700;color:#006ba0;text-transform:uppercase;margin-bottom:4px;">${item.category}</div>
          <h4 class="grid-card-title">${item.title}</h4>
        </article>
      `
      )
      .join('');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openArticleReader(article) {
  if (!article) return;
  document.getElementById('homepage-view').classList.add('hidden');
  document.getElementById('filter-view').classList.add('hidden');
  const reader = document.getElementById('article-reader-view');
  reader.classList.remove('hidden');

  const related = ARTICLES.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 4);

  reader.innerHTML = `
    <div class="article-reader-inner">
      <div class="reader-breadcrumb">
        <span>${article.category}</span>
        <button class="btn-outline" id="reader-back-btn" type="button">← Quay lại Trang chủ</button>
      </div>
      <h1 class="reader-title">${article.title}</h1>
      <div class="reader-meta">Tác giả: <strong>${article.author || 'Znews'}</strong> · ${article.publishedAt || '09/12/2026'}</div>
      ${article.excerpt ? `<p class="reader-lead">${article.excerpt}</p>` : ''}
      <div class="reader-hero-img">${imgTag(article.image, article.title, 0)}</div>
      <div class="reader-caption">Ảnh minh họa: ${article.title}</div>
      <div class="reader-body">
        ${(article.body || ['Nội dung chi tiết đang được cập nhật từ tòa soạn Tri Thức - Znews.']).map((p) => `<p>${p}</p>`).join('')}
        <p>Độc giả có thể theo dõi thêm các tin tức mới nhất cùng chuyên mục ${article.category} trên hệ thống báo điện tử demo.</p>
      </div>
      <div class="reader-related">
        <h3 class="section-heading" style="font-size:18px;margin-bottom:14px;"><span class="slash">/</span> TIN LIÊN QUAN</h3>
        <div class="four-col-grid">
          ${related
            .map(
              (r, i) => `
              <article class="grid-card" data-article-id="${r.id}">
                <div class="grid-card-img">${imgTag(r.image, r.title, i)}</div>
                <h4 class="grid-card-title">${r.title}</h4>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('reader-back-btn').addEventListener('click', showHome);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

function setupInteractions() {
  // Brand home
  document.getElementById('brand-home-link').addEventListener('click', (e) => {
    e.preventDefault();
    showHome();
  });

  document.getElementById('back-home-btn').addEventListener('click', showHome);

  // Category links (nav, sublinks, more menu, directory headers)
  document.body.addEventListener('click', (e) => {
    const scrollTarget = e.target.closest('[data-scroll]');
    if (scrollTarget) {
      e.preventDefault();
      showHome();
      const targetId = scrollTarget.getAttribute('data-scroll');
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('more-menu-dropdown').classList.add('hidden');
      return;
    }

    const catLink = e.target.closest('[data-category]');
    if (catLink) {
      e.preventDefault();
      const cat = catLink.getAttribute('data-category');
      document.querySelectorAll('#main-nav-list a').forEach((a) => {
        a.classList.toggle('active', a.getAttribute('data-category')?.toLowerCase() === cat.toLowerCase());
      });
      document.getElementById('more-menu-dropdown').classList.add('hidden');
      document.querySelector('.main-nav').classList.remove('mobile-open');
      const matched = ARTICLES.filter((a) => a.category.toLowerCase() === cat.toLowerCase());
      showFilterView(cat.toUpperCase(), matched);
      return;
    }

    const tagPill = e.target.closest('[data-tag]');
    if (tagPill) {
      const tag = tagPill.getAttribute('data-tag');
      const matched = ARTICLES.filter(
        (a) =>
          (a.tag && a.tag.toLowerCase().includes(tag.toLowerCase())) ||
          a.title.toLowerCase().includes(tag.toLowerCase().split(' ')[0])
      );
      showFilterView(`# ${tag.toUpperCase()}`, matched.length ? matched : ARTICLES.slice(0, 8));
      return;
    }

    const articleCard = e.target.closest('[data-article-id]');
    if (articleCard) {
      const id = articleCard.getAttribute('data-article-id');
      openArticleReader(findArticle(id));
      return;
    }

    const dirItem = e.target.closest('[data-dir-title]');
    if (dirItem) {
      const title = dirItem.getAttribute('data-dir-title');
      const cat = dirItem.getAttribute('data-dir-cat');
      openArticleReader({
        id: 'dir-virtual',
        category: cat,
        title,
        excerpt: `Bản tin tổng hợp thuộc chuyên mục ${cat} trên Tạp chí Tri Thức Znews.`,
        image: imgUrl(`dir-${cat}`, 760, 460),
        author: 'Ban Biên Tập',
        publishedAt: '09/12/2026',
        body: [
          title + '.',
          `Chuyên mục ${cat} liên tục cập nhật các phân tích chuyên sâu, góc nhìn đa chiều và thông tin thời sự nổi bật trong ngày.`
        ]
      });
      return;
    }

    const videoItem = e.target.closest('[data-video-id]');
    if (videoItem) {
      activeVideoId = videoItem.getAttribute('data-video-id');
      renderVideoSection();
      return;
    }

    const arrow = e.target.closest('.carousel-arrow');
    if (arrow) {
      const target = arrow.getAttribute('data-carousel');
      const strip = document.getElementById(target === 'xuatban' ? 'xuatban-strip' : 'magazine-strip');
      if (strip) {
        const dir = arrow.classList.contains('next') ? 1 : -1;
        strip.scrollBy({ left: dir * 360, behavior: 'smooth' });
      }
    }
  });

  // More menu dropdown
  const moreBtn = document.getElementById('more-menu-btn');
  const moreDropdown = document.getElementById('more-menu-dropdown');
  moreBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    moreDropdown.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!moreDropdown.contains(e.target) && e.target !== moreBtn) {
      moreDropdown.classList.add('hidden');
    }
  });

  // Mobile menu
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.querySelector('.main-nav').classList.toggle('mobile-open');
  });

  // Search toggle & live filter
  const searchPanel = document.getElementById('search-bar-panel');
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear-btn');

  document.getElementById('search-toggle-btn').addEventListener('click', () => {
    searchPanel.classList.toggle('hidden');
    if (!searchPanel.classList.contains('hidden')) {
      searchInput.focus();
    }
  });

  document.getElementById('search-close-btn').addEventListener('click', () => {
    searchPanel.classList.add('hidden');
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    searchClear.classList.toggle('hidden', !q);
    if (!q) {
      showHome();
      return;
    }
    const matched = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        (a.excerpt && a.excerpt.toLowerCase().includes(q))
    );
    showFilterView(`TÌM KIẾM: "${searchInput.value.trim()}"`, matched);
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.add('hidden');
    showHome();
  });

  // Cookie banner
  const cookieBanner = document.getElementById('cookie-banner');
  document.getElementById('cookie-accept').addEventListener('click', () => {
    cookieBanner.classList.add('hidden');
  });
  document.getElementById('cookie-reject').addEventListener('click', () => {
    cookieBanner.classList.add('hidden');
  });
}

function init() {
  renderHero();
  renderXuatBan();
  renderSpotlightAndMultimedia();
  renderOnePlusFour('vanhoadoc-container', 'vanhoadoc-lead', 'vanhoadoc-grid', false);
  renderSidebar();
  renderOnePlusFour('trending-container', 'trending-lead', 'trending-grid', false);
  renderOnePlusFour('kinhdoanh-container', 'kinhdoanh-lead', 'kinhdoanh-grid', false);
  renderOnePlusFour('lifestyle-container', 'lifestyle-lead', 'lifestyle-grid', false);
  renderDirectory();
  renderMagazine();
  renderVideoSection();
  setupInteractions();
}

init();
