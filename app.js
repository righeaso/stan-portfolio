
    // 集中管理個人照片 / 網站 Logo 路徑（若你的圖片檔名不同，只需修改這一行即可全站同步）
    const AVATAR_URL = './avatar.jpg';

    (function syncBrandingImages() {
      const logoImg = document.getElementById('siteLogoImg');
      const cardImg = document.getElementById('personalPhoto');
      const favicon = document.getElementById('siteFavicon');
      if (logoImg) logoImg.src = AVATAR_URL;
      if (cardImg) cardImg.src = AVATAR_URL;
      if (favicon) favicon.href = AVATAR_URL;
    })();

    // 鎖右鍵與防圖片拖曳另存保護
    document.addEventListener('contextmenu', function(e) {
      e.preventDefault();
    });
    document.addEventListener('dragstart', function(e) {
      if (e.target.tagName === 'IMG') {
        e.preventDefault();
      }
    });

    const worksData = [
      {
        id: 10,
        category: 'web',
        categoryLabel: 'App 應用',
        year: '2026',
        title: '鵝愛讀書｜小企鵝成長閱讀書櫃',
        summary: '餵它讀書，看它長大：拍書架就能自動編目的藏書 App，養一隻會陪你讀書的小企鵝，掃書餵食、讀完長大。',
        detail: '成長型閱讀書櫃 App：拍照掃描書架自動編目分類，補齊作者、主題與預估閱讀時數，並提供單書深層導讀、知識脈絡關聯圖與個人化閱讀路線。主角小企鵝「片片」是使用者的閱讀夥伴，掃描新書等於餵食、標記讀完與完成閱讀路線累積成長值，從企鵝寶寶一路長大，陸續戴上圍巾、眼鏡與帽子。目前已編目 69 冊藏書，支援 Google 登入與手機安裝使用，測試 APK 包裝規劃中。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fbooksoul.ai.studio?w=1600',
        externalUrl: 'https://booksoul.ai.studio/',
        externalText: '開啟鵝愛讀書 ↗'
      },
      {
        id: 1,
        category: 'web',
        categoryLabel: '網站開發',
        year: '2026',
        title: '紙間微光｜三語療癒日記應用',
        summary: '支援繁中、英文與日文的輕量化日記網頁應用，提供無干擾書寫介面與陪伴角色解鎖機制。',
        detail: '針對日常情緒書寫設計的輕量化網頁應用，支援手機與電腦安裝使用，提供乾淨無干擾的書寫介面與背景音樂陪伴。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fpaper-glimmer.vercel.app?w=1600',
        externalUrl: 'https://paper-glimmer.vercel.app',
        externalText: '造訪線上網站 ↗'
      },
      {
        id: 2,
        category: 'web',
        categoryLabel: '網站開發',
        year: '2026',
        title: '星盤 × MBTI 性格分析網站',
        summary: '結合星座命盤特質與 MBTI 人格維度的互動分析網頁，呈現多維度性格洞察與視覺化說明。',
        detail: '將星座特質與 MBTI 十六型人格分析整合於互動網頁，讓使用者能快速對照自身性格優勢、盲點與人際互動傾向。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fstar-persona-gate.vercel.app?w=1600',
        externalUrl: 'https://star-persona-gate.vercel.app',
        externalText: '造訪線上網站 ↗'
      },
      {
        id: 3,
        category: 'web',
        categoryLabel: '網站設計',
        year: '2026',
        title: '檸檬（Fubon Angels）個人應援網站',
        summary: '為啦啦隊員檸檬打造的單頁式應援網站，整合應援語錄卡片、班表篩選、全螢幕應援板與背景音樂。',
        detail: '以明亮應援色系與互動功能為主軸，提供粉絲應援板模式、班表分類檢視與語錄切換體驗，手機與電腦皆可順暢瀏覽。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Flemon-fansite.vercel.app%2F?w=1600',
        externalUrl: 'https://lemon-fansite.vercel.app/',
        externalText: '造訪線上網站 ↗'
      },
      {
        id: 4,
        category: 'web',
        categoryLabel: '效率工具',
        year: '2026',
        title: '行銷資訊快報｜每日新聞自動彙整',
        summary: '每天早上定時自動蒐集並過濾重複新聞，將最新數位行銷與產業趨勢寄送至信箱的自動化小工具。',
        detail: '透過雲端排程自動抓取多組產業情報源，結合關鍵字過濾與重點摘要，每天早上 8 點自動寄出精簡電子報，大幅節省人工蒐集資料的時間。',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        externalUrl: '',
        externalText: ''
      },
      {
        id: 5,
        category: 'game',
        categoryLabel: '網頁遊戲',
        year: '2026',
        title: '橫向動作格鬥網頁小遊戲',
        summary: '打開瀏覽器就能直接遊玩的 2D 橫向卷軸動作遊戲，包含自製角色動作與連擊關卡設計。',
        detail: '向經典街機橫向動作遊戲致敬的個人實作專案，獨立設計角色動作動畫、打擊判定與關卡節奏，無需下載安裝即可於網頁試玩。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Frigheaso.github.io%2Fred-hero-game%2F%3Ftitle%3D1?w=1600',
        externalUrl: 'https://righeaso.github.io/red-hero-game/',
        externalText: '直接遊玩 ↗',
        downloadUrl: 'https://github.com/righeaso/red-hero-game/releases/latest/download/alfar.apk',
        downloadText: '📱 Android 安裝版下載',
        downloadNote: 'Android 安裝時若跳出『允許安裝未知來源』，點允許即可繼續安裝。'
      },
      {
        id: 6,
        category: 'photo',
        categoryLabel: '建築攝影',
        year: '2025 - 2026',
        title: '建築拾光｜城市街區光影紀實',
        summary: '走訪台北與宜蘭街區，記錄老屋立面、現代建築結構與自然光影交錯的瞬間。',
        detail: '透過鏡頭觀察不同年代建築的立面比例、材質紋理與巷弄尺度，為每棟建築留下時間的切片與空間故事。',
        image: './images/architecture.jpg',
        externalUrl: './architecture.html',
        externalText: '進入建築拾光專區 ↗'
      },
      {
        id: 9,
        category: 'web',
        categoryLabel: '網站開發',
        year: '2026',
        title: '《另一個伊甸》攻略站｜時空貓情報小站',
        summary: '自製的遊戲攻略資料站，收錄主線 1～123 章、副本外傳與裝備大全，全站 432 篇攻略、204 位角色圖鑑。',
        detail: '為手機遊戲《另一個伊甸》整理的非官方粉絲攻略站，涵蓋主線全章節攻略、副本與外傳、約 2,000 件裝備資料與 204 位角色評價圖鑑，資料經交叉查證、重新編排並標明來源。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fanother-edenguidesweb.vercel.app%2F?w=1600',
        externalUrl: 'https://another-edenguidesweb.vercel.app/',
        externalText: '造訪攻略站 ↗'
      },
      {
        id: 8,
        category: 'web',
        categoryLabel: '網站設計',
        year: '2026',
        title: '好適屋 House Box 品牌展示優化',
        summary: '模組化建築與移動空間網站內容架構重整，強化綠能工法與多元商業應用情境說明。',
        detail: '針對模組屋產品重新梳理首頁資訊層級與文案說服力，涵蓋民宿、特色餐車與咖啡廳等落地案例展示。',
        image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.house-box.com.tw%2F?w=1600',
        externalUrl: 'https://www.house-box.com.tw/',
        externalText: '查看品牌網站 ↗'
      }
    ];

    const grid = document.getElementById('portfolioGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('detailModal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModalBtn');

    let currentFilter = 'all';
    let currentQuery = '';

    function renderWorks() {
      const q = currentQuery.trim().toLowerCase();
      let filtered = currentFilter === 'all'
        ? worksData
        : worksData.filter(item => item.category === currentFilter);
      if (q) {
        filtered = filtered.filter(item =>
          (item.title + item.summary + item.categoryLabel).toLowerCase().includes(q));
      }
      const countEl = document.getElementById('workCount');
      if (countEl) countEl.textContent = q ? '找到 ' + filtered.length + ' 個作品' : '';
      if (filtered.length === 0) {
        grid.innerHTML = '<p class="works-empty">找到 0 個作品，換個關鍵字試試看。</p>';
        return;
      }

      grid.innerHTML = filtered.map(work => {
        const img = `<img class="work-thumb" src="${work.image}" alt="${work.title}" loading="lazy" draggable="false">`;
        const isExternal = /^https?:\/\//.test(work.externalUrl || '');
        const visual = work.externalUrl
          ? `<a class="work-visual" href="${work.externalUrl}"${isExternal ? ' target="_blank" rel="noopener"' : ''} aria-label="${work.title}">${img}</a>`
          : `<div class="work-visual work-visual--static">${img}</div>`;
        return `
        <article class="work-card">
          ${visual}
          <h3 class="work-title">${work.title}</h3>
        </article>`;
      }).join('');
    }

    window.openProfileModal = function() {
      modalContent.innerHTML = `
        <div class="profile-modal-top">
          <img class="profile-modal-avatar" src="${AVATAR_URL}" alt="Stan 蕭翔允">
          <div>
            <span class="work-category">個人檔案 · 跨界創作者</span>
            <h2 style="font-family: 'Noto Serif TC', serif; margin-top: 0.45rem; font-size: 1.5rem;">Stan 蕭翔允</h2>
            <p style="color: var(--text-secondary); font-size: 0.92rem; margin-top: 0.25rem;">
              活動據點：台灣 台北 / 宜蘭 ｜ 品牌工作室：憶啟之心數位工作室
            </p>
          </div>
        </div>

        <div class="profile-modal-section">
          <h4>關於我與服務內容</h4>
          <p style="color: var(--text-secondary); font-size: 0.94rem;">
            習慣在理性架構與感性敘事之間切換的獨立創作者。協助個人品牌與店家規劃簡潔好用的形象網站、建立日常重複作業的自動化工具，也製作互動網頁小遊戲；閒暇時走訪城市巷弄拍攝建築光影，並撰寫奇幻與現代題材小說。
          </p>
        </div>

        <div class="profile-modal-section" style="margin-bottom: 0;">
          <h4>學經歷與進修軌跡</h4>
          <ul class="modal-timeline">
            <li>
              <div class="period">2025 — 至今 · 獨立專案與工作室</div>
              <div class="role">品牌網站架設、自動化流程設計與內容優化</div>
              <div class="desc">建置多項品牌展示網站與互動網頁工具，並協助模組化建築品牌「好適屋 House Box」進行網站架構與應用情境重整。</div>
            </li>
            <li>
              <div class="period">2024 — 至今 · 產業實務與空間觀察</div>
              <div class="role">不動產業務與建築結構紀實（台北 / 宜蘭）</div>
              <div class="desc">深入研究建築年代、空間尺度與建商沿革，同步經營「建築拾光」專頁記錄城市街區光影。</div>
            </li>
            <li>
              <div class="period">2024/10 — 至今</div>
              <div class="role">廣告 AE（數位內容產業）</div>
              <div class="desc">廣告業務開發與客戶經營，協調客戶、代理商與廠內三方。累計 11～12 年業務與技術實務經驗。</div>
            </li>
            <li>
              <div class="period">2021 — 2024</div>
              <div class="role">行銷業務｜謝謝你好朋友股份有限公司</div>
              <div class="desc">專案企劃與執行、客戶開發、社群經營與成效數據分析。</div>
            </li>
            <li>
              <div class="period">2015 — 2017</div>
              <div class="role">網路行銷業務｜Affiliates.One 聯盟網</div>
              <div class="desc">廣告媒體規劃、素材製作、契約與帳款管理。</div>
            </li>
            <li>
              <div class="period">2012 — 2014</div>
              <div class="role">業務工程師、課程規劃師</div>
              <div class="desc">產品售後技術服務與客訴處理；潛在客戶開發與經銷維護。另有統一超商、超品企業、瑪利多等門市營運銷售經驗。</div>
            </li>
            <li>
              <div class="period">學歷與證照</div>
              <div class="role">國立臺中科技大學國際企業與貿易系畢業</div>
              <div class="desc">不動產經紀營業員、Google Ads 多媒體與搜尋廣告認證、Google Analytics 認證、TOEIC 550。英文、日文、台語中等。持續進修數位行銷、網站架設、空間製圖與 AI 應用。</div>
            </li>
          </ul>
        </div>
      `;
      modal.classList.add('open');
    };

    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modal.classList.remove('open');
    });

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderWorks();
      });
    });

    const workSearch = document.getElementById('workSearch');
    if (workSearch) {
      workSearch.addEventListener('input', () => {
        currentQuery = workSearch.value;
        renderWorks();
      });
    }

    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const email = copyEmailBtn.dataset.email;
        navigator.clipboard.writeText(email).then(() => {
          const originalText = copyEmailBtn.textContent;
          copyEmailBtn.textContent = '已複製：' + email;
          setTimeout(() => copyEmailBtn.textContent = originalText, 2500);
        });
      });
    }

    renderWorks();
  

(() => {
  const g = document.getElementById('portfolioGrid');
  if (!g) return;
  const AUTOPLAY_MS = 4000;

  const wrap = document.createElement('div');
  wrap.className = 'carousel-wrap';
  g.before(wrap);
  wrap.appendChild(g);

  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'car-btn car-btn--prev';
  prev.setAttribute('aria-label', '上一件作品');
  prev.textContent = '\u2190';
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'car-btn car-btn--next';
  next.setAttribute('aria-label', '下一件作品');
  next.textContent = '\u2192';
  const label = document.createElement('span');
  label.className = 'car-count';
  label.setAttribute('aria-live', 'polite');
  wrap.append(prev, next, label);

  const count = () => g.querySelectorAll('.work-card').length;
  const index = () => Math.round(g.scrollLeft / (g.clientWidth || 1));
  const update = () => {
    const n = count();
    wrap.hidden = n === 0;
    label.textContent = n ? (index() + 1) + ' / ' + n : '';
    const multi = n > 1;
    prev.hidden = next.hidden = label.hidden = !multi;
  };
  const goTo = i => {
    const n = count();
    if (!n) return;
    const target = ((i % n) + n) % n;
    g.scrollTo({ left: target * g.clientWidth, behavior: 'smooth' });
  };
  const go = step => goTo(index() + step);

  // Autoplay: pause on hover/focus/touch, hidden tab, or open modal; reset after manual nav
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;
  let interacting = false;
  const modalOpen = () => {
    const m = document.getElementById('detailModal');
    return m && m.classList.contains('open');
  };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const start = () => {
    stop();
    if (reduceMotion || interacting || count() < 2) return;
    timer = setInterval(() => {
      if (!document.hidden && !modalOpen()) go(1);
    }, AUTOPLAY_MS);
  };
  const reset = () => start();

  prev.onclick = () => { go(-1); reset(); };
  next.onclick = () => { go(1); reset(); };
  g.tabIndex = 0;
  g.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); reset(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); reset(); }
  });
  g.addEventListener('scroll', update, { passive: true });

  wrap.addEventListener('pointerenter', () => { interacting = true; stop(); });
  wrap.addEventListener('pointerleave', () => { interacting = false; start(); });
  wrap.addEventListener('focusin', () => { interacting = true; stop(); });
  wrap.addEventListener('focusout', () => { interacting = false; start(); });
  wrap.addEventListener('touchstart', () => { interacting = true; stop(); }, { passive: true });
  wrap.addEventListener('touchend', () => { interacting = false; start(); }, { passive: true });

  new MutationObserver(() => { g.scrollLeft = 0; update(); start(); })
    .observe(g, { childList: true });
  update();
  start();
})();
