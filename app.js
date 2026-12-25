/* ==========================================================================
   AUTO CUT — Interactive Workflow & Command Simulator
   ========================================================================== */

const STAGES = [
  {
    badge: "STEP 01 · 選題與寫稿",
    trigger: "指令：「出片」",
    heading: "自動搜集最新趨勢，交出可直接開拍的高流量講稿",
    lead: "唔使自己搵資料、唔使諗開場白，直接拎到 3 份貼市又順口嘅完整講稿三選一。",
    userAction: "講一句「出片」，揀出你最滿意嘅一條講稿。",
    aiList: [
      "自動追貼近兩週熱門新訊，絕唔拍過時題材",
      "頭 3 秒直接講中觀眾最關心嘅結果，提升留存",
      "自動核實資料並模擬試聽，確保易明順口先交稿"
    ],
    tags: ["最新熱門題材", "3 秒強開場", "三選一即拍"],
    mockup: `
      <div class="mock-header">
        <span>精選候選講稿</span>
        <strong>3 份即選即拍</strong>
      </div>
      <div class="mock-list">
        <div class="mock-row highlight">
          <div>
            <div class="mock-row-title">候選 A｜AI 讀 PDF 版面竟然連空格都計錢？</div>
            <div class="mock-row-sub">高流量片 · 42 秒 · 來源已核實 · 開場直擊重點</div>
          </div>
          <span class="mock-badge">高分推薦</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">候選 B｜一個指令令舊 AI 助手唔再忘記價目表</div>
            <div class="mock-row-sub">搵客轉化片 · 48 秒 · 附贈實用檢查清單</div>
          </div>
          <span class="mock-badge">已通過審稿</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">候選 C｜月尾埋數交俾 AI 做第一稿，慳返半日對數</div>
            <div class="mock-row-sub">搵客轉化片 · 52 秒 · 結構緊湊順口</div>
          </div>
          <span class="mock-badge">已通過審稿</span>
        </div>
      </div>
      <div class="mock-footer-note">
        <span>緊貼最新趨勢</span>
        <span>隨時可以開拍</span>
      </div>
    `
  },
  {
    badge: "STEP 02 · 極簡拍攝",
    trigger: "唯一體力活：對鏡講 60 秒",
    heading: "零錄屏、唔怕 NG，對鏡頭自然講完就交貨",
    lead: "講錯字唔使停機重拍，停一停再講即可；所有畫面證據與網頁特寫全由系統自動幫你配齊。",
    userAction: "手機直向對鏡讀完講稿，將原片交俾 AI 就完成。",
    aiList: [
      "自動偵測並剪走講錯重講與多餘停頓",
      "自動配齊高清實景網頁截圖與重點特寫",
      "完全告別繁瑣錄屏、截圖同整理素材"
    ],
    tags: ["零錄屏負擔", "唔怕 NG 重講", "素材自動配齊"],
    mockup: `
      <div class="mock-header">
        <span>原片交接</span>
        <strong>全程零錄屏</strong>
      </div>
      <div class="mock-list">
        <div class="mock-row highlight">
          <div>
            <div class="mock-row-title">1. 真人對鏡口播原片（唯一輸入）</div>
            <div class="mock-row-sub">直向高清 · 講錯停 2 秒重講即可，唔使重拍</div>
          </div>
          <span class="mock-badge">你只需做</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">2. 自動擷取高清畫面與重點特寫</div>
            <div class="mock-row-sub">自動對準畫面重點，清晰唔變形</div>
          </div>
          <span class="mock-badge">全自動</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">3. 自動剪走停頓與重講片段</div>
            <div class="mock-row-sub">精準保留最順暢口播，絕唔切字</div>
          </div>
          <span class="mock-badge">全自動</span>
        </div>
      </div>
      <div class="mock-footer-note">
        <span>只需交 1 條原片</span>
        <span>慳返數小時準備</span>
      </div>
    `
  },
  {
    badge: "STEP 03 · 自動剪接與視覺",
    trigger: "指令：「剪片」",
    heading: "秒換專屬虛擬工作室，自動加齊 60 FPS 動畫與粵語字幕",
    lead: "喺屋企隨手拍嘅原片，一轉眼變成專業攝影棚大片，畫面流暢、人聲清晰、封面自然有神。",
    userAction: "正式出片前快速睇一眼預覽總覽圖，滿意即批核輸出。",
    aiList: [
      "自動去背換上專屬虛擬攝影棚，唔使執房打燈",
      "加入自然口語粵語動態字幕、專屬動畫與節奏配樂",
      "自動挑出最精神嘅封面表情，並完成多項品質把關"
    ],
    tags: ["虛擬攝影棚", "60 FPS 動畫", "口語粵語字幕"],
    mockup: `
      <div class="mock-header">
        <span>視覺與時間軸成品</span>
        <strong>60 FPS · 高清畫質</strong>
      </div>
      <div class="mock-phone-frame">
        <div class="mock-shot">
          <span class="mock-shot-label">BEFORE · 原始房間</span>
          <div class="mock-silhouette">
            <span class="mono-label">普通原片</span>
            <span class="mock-row-sub">有停頓・未調色</span>
          </div>
        </div>
        <div class="mock-shot studio">
          <span class="mock-shot-label">AFTER · 虛擬工作室</span>
          <div class="mock-silhouette">
            <span class="mono-label">自動去背調光</span>
            <div class="mock-caption-pill">呢條片<span>一刀都冇</span>自己剪</div>
          </div>
        </div>
      </div>
      <div class="mock-timeline">
        <div class="track">
          <span>動態畫面</span>
          <div class="track-bar">
            <div class="seg accent" style="width: 34%"></div>
            <div class="seg" style="width: 24%"></div>
            <div class="seg accent" style="width: 42%"></div>
          </div>
        </div>
        <div class="track">
          <span>粵語字幕</span>
          <div class="track-bar">
            <div class="seg" style="width: 18%"></div>
            <div class="seg accent" style="width: 22%"></div>
            <div class="seg" style="width: 28%"></div>
            <div class="seg accent" style="width: 32%"></div>
          </div>
        </div>
        <div class="track">
          <span>配樂混音</span>
          <div class="track-bar">
            <div class="seg accent" style="width: 100%"></div>
          </div>
        </div>
      </div>
    `
  },
  {
    badge: "STEP 04 · 自動上架與轉化",
    trigger: "指令：「今日有片上傳，批片上架」",
    heading: "一句指令準時上架 Instagram，全天候自動漲粉送教學",
    lead: "批核成品後講一句指令，系統自動搞掂教學頁、定時上架同留言私訊，24 小時幫你吸粉轉化。",
    userAction: "發出一句上架指令，唔使開手機上傳，亦唔使人手覆留言。",
    aiList: [
      "自動整理圖文步驟教學，附帶一鍵複製 Prompt",
      "自動排程於黃金時段（18:00）準時公開發佈",
      "觀眾留言關鍵字 → 自動驗證已 Follow → 即時私訊送教學"
    ],
    tags: ["18:00 準時上架", "自動追蹤吸粉", "24/7 私訊轉化"],
    mockup: `
      <div class="mock-header">
        <span>IG 自動發佈與私訊漏斗</span>
        <strong>18:00 準時公開</strong>
      </div>
      <div class="mock-dm-flow">
        <div class="dm-bubble">
          <strong>觀眾留言：</strong>「清單」
        </div>
        <div class="dm-bubble bot">
          <strong>自動私訊回覆：</strong><br/>
          多謝你想要《完整自動化教學》！呢份係送俾 Follow 我嘅朋友，追蹤後撳下面個掣即刻傳俾你 👇
          <div><span class="dm-btn-fake">我已經 follow 咗！</span></div>
        </div>
        <div class="dm-bubble bot">
          <strong>驗證 Follow 通過 ✓：</strong><br/>
          已即時傳送專屬教學連結 + 一鍵複製 Prompt！
        </div>
      </div>
      <div class="mock-footer-note">
        <span>每日黃金時段自動發佈</span>
        <span>24 小時自動轉化</span>
      </div>
    `
  }
];

const OUTCOMES = [
  {
    badge: "01 · 爆款內容力",
    title: "隨時拎到最新、易明又吸睛嘅講稿",
    summary: "告別諗題材頭痛同開場冇人睇。系統自動幫你追貼最新趨勢，轉化成觀眾一聽就明、想繼續睇落去嘅高流量口播稿。",
    list: [
      "永遠緊貼近兩週熱門新訊，唔會拍過時題材",
      "頭 3 秒直接講出吸引結果，有效留住陌生觀眾",
      "兼顧「高瀏覽流量片」與「精準搵客轉化片」",
      "出稿前經過模擬陌生人試聽把關，邏輯清晰順口"
    ],
    tags: ["最新熱門題材", "3 秒強開場", "三選一即拍"]
  },
  {
    badge: "02 · 專業級成片",
    title: "60 秒普通原片，自動變身攝影棚大片",
    summary: "喺屋企隨手拍一段講嘢片，系統自動幫你換成高級工作室背景、加上流暢動態視覺、口語粵語字幕同清晰人聲。",
    list: [
      "自動剪走停頓同講錯重講片段，絕不切走半個字",
      "一鍵切換專屬虛擬攝影棚，唔使特登執房打燈",
      "自動補齊高清實景畫面與重點特寫，全程零錄屏",
      "正式出片前先睇一張全片預覽格，滿意先輸出",
      "自然口語粵語動態字幕＋電影級順滑節奏配樂"
    ],
    tags: ["虛擬攝影棚", "60 FPS 流暢", "粵語動態字幕"]
  },
  {
    badge: "03 · 自動漲粉轉化",
    title: "一句指令準時上架，24 小時自動送教學吸粉",
    summary: "唔止係出片，更幫你打通整條獲客漏斗。由精選封面、文案、圖文教學到私訊回覆，全天候自動幫你累積粉絲與潛在客戶。",
    list: [
      "自動產出圖文並茂步驟教學（附觀眾可一鍵複製 Prompt）",
      "一句指令排程每日黃金時段（18:00）準時上架 Instagram",
      "觀眾留言指定關鍵字，系統即時公開回覆並發送私訊",
      "自動確認對方已 Follow 先送出教學，持續穩定漲粉"
    ],
    tags: ["定時自動上架", "追蹤驗證私訊", "自動送教學"]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Drawer Toggle
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Cinema Scroll-Zoom Controller (Dive/Zoom into AI Multi-Cursor Video Editor -> Emerge into Wavy 4-Step Pipeline)
  const cinemaStage = document.getElementById("cinemaStage");
  const heroForeground = document.getElementById("heroForeground");
  const aiEditorBg = document.getElementById("aiEditorBg");
  const filmBgLayer = document.getElementById("filmBgLayer");
  const filmStageHead = document.getElementById("filmStageHead");
  const filmStageFoot = document.getElementById("filmStageFoot");
  const scrollCue = document.getElementById("scrollCue");
  const zoomToFilmBtn = document.getElementById("zoomToFilmBtn");
  const workflowNavLinks = document.querySelectorAll('a[href="#workflow"]');

  function scrollToFilmZoomed() {
    if (!cinemaStage) return;
    const stageTop = cinemaStage.offsetTop;
    const navH = window.innerWidth <= 680 ? 60 : 70;
    const maxScroll = Math.max(1, cinemaStage.offsetHeight - (window.innerHeight - navH));
    window.scrollTo({
      top: stageTop + maxScroll * 0.94,
      behavior: "smooth"
    });
  }

  if (zoomToFilmBtn) {
    zoomToFilmBtn.addEventListener("click", scrollToFilmZoomed);
  }

  workflowNavLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToFilmZoomed();
    });
  });

  function updateCinemaZoom() {
    if (!cinemaStage || !heroForeground || !filmBgLayer) return;

    const rect = cinemaStage.getBoundingClientRect();
    const navH = window.innerWidth <= 680 ? 60 : 70;
    const scrollable = Math.max(1, cinemaStage.offsetHeight - (window.innerHeight - navH));
    const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
    const p = scrolled / scrollable; // 0.0 (top) -> 1.0 (fully arrived at wavy 4-step pipeline)

    // Phase 1: As soon as user starts scrolling down (p >= 0.04), Hero text cleanly disappears (no slow blurry fade)
    const hideHero = p >= 0.04;
    heroForeground.classList.toggle("is-hidden", hideHero);

    // Phase 2 (0.04 -> 0.48): AI Multi-Cursor Video Editor is 100% CRISP & CLEAR (opacity 1, zero blur),
    // gently zooming in while user watches the AI cursors editing.
    // Phase 3 (0.48 -> 0.68): Editor zooms forward and exits cleanly into the next stage.
    if (aiEditorBg) {
      if (!hideHero) {
        aiEditorBg.style.opacity = "0.46";
        aiEditorBg.style.transform = "scale(1)";
        aiEditorBg.style.filter = "none";
      } else if (p <= 0.48) {
        const watchP = (p - 0.04) / 0.44; // 0 -> 1 across the clear showcase zone
        const editorScale = 1 + watchP * 0.14; // subtle crisp zoom 1.00 -> 1.14
        aiEditorBg.style.opacity = "1";
        aiEditorBg.style.transform = `scale(${editorScale.toFixed(4)})`;
        aiEditorBg.style.filter = "none";
      } else {
        const exitP = Math.min(1, (p - 0.48) / 0.22); // 0 -> 1 exit zoom
        const easeExit = exitP * exitP;
        const editorScale = 1.14 + easeExit * 0.56; // 1.14 -> 1.70
        const editorOpacity = Math.max(0, 1 - exitP * 1.15);
        aiEditorBg.style.opacity = editorOpacity.toFixed(3);
        aiEditorBg.style.transform = `scale(${editorScale.toFixed(4)})`;
        aiEditorBg.style.filter = "none";
      }
    }

    // Phase 4 (0.56 -> 0.90): Next stage (35mm Canister + Wavy 4-Step Pipeline) zooms cleanly into full focus
    const revealP = Math.min(1, Math.max(0, (p - 0.56) / 0.34));
    const easeOut = 1 - Math.pow(1 - revealP, 3);
    const filmScale = 0.8 + easeOut * 0.2;
    const filmOpacity = easeOut;

    filmBgLayer.style.transform = `scale(${filmScale.toFixed(4)})`;
    filmBgLayer.style.opacity = filmOpacity.toFixed(3);
    filmBgLayer.style.filter = "none";

    const isFocused = revealP > 0.55;
    filmBgLayer.classList.toggle("interactive", isFocused);
    filmStageHead?.classList.toggle("visible", revealP > 0.65);
    filmStageFoot?.classList.toggle("visible", revealP > 0.75);
  }

  let ticking = false;
  function onScrollOrResize() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateCinemaZoom();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
  updateCinemaZoom();

  // 3. Unrolled Filmstrip 4-Frame Click -> Detailed Step Modal
  const filmFrames = document.querySelectorAll(".film-frame");
  const frameModal = document.getElementById("frameModal");
  const frameModalClose = document.getElementById("frameModalClose");
  const modalPills = document.querySelectorAll(".modal-pill");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const modalCounter = document.getElementById("modalCounter");

  const stageBadge = document.getElementById("stageBadge");
  const stageTrigger = document.getElementById("stageTrigger");
  const stageHeading = document.getElementById("stageHeading");
  const stageLead = document.getElementById("stageLead");
  const stageUserAction = document.getElementById("stageUserAction");
  const stageAiList = document.getElementById("stageAiList");
  const stageTags = document.getElementById("stageTags");
  const stageMockup = document.getElementById("stageMockup");

  let currentStageIndex = 0;

  function renderStage(index) {
    const data = STAGES[index];
    if (!data) return;
    currentStageIndex = index;

    filmFrames.forEach((frame, i) => {
      frame.classList.toggle("active", i === index);
    });

    modalPills.forEach((pill, i) => {
      pill.classList.toggle("active", i === index);
    });

    stageBadge.textContent = data.badge;
    stageTrigger.textContent = data.trigger;
    stageHeading.textContent = data.heading;
    stageLead.textContent = data.lead;
    stageUserAction.textContent = data.userAction;

    stageAiList.innerHTML = data.aiList.map((item) => `<li>${item}</li>`).join("");
    stageTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");
    stageMockup.innerHTML = data.mockup;

    if (modalCounter) {
      modalCounter.textContent = `STEP 0${index + 1} / 0${STAGES.length}`;
    }
    if (modalPrevBtn) {
      modalPrevBtn.disabled = index === 0;
      modalPrevBtn.style.opacity = index === 0 ? "0.4" : "1";
    }
    if (modalNextBtn) {
      modalNextBtn.textContent = index === STAGES.length - 1 ? "完成並關閉" : "下一步 →";
    }
  }

  function openFrameModal(index) {
    renderStage(index);
    if (frameModal) {
      frameModal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeFrameModal() {
    if (frameModal) {
      frameModal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  filmFrames.forEach((frame, i) => {
    frame.addEventListener("click", () => openFrameModal(i));
  });

  modalPills.forEach((pill, i) => {
    pill.addEventListener("click", () => renderStage(i));
  });

  frameModalClose?.addEventListener("click", closeFrameModal);
  frameModal?.addEventListener("click", (e) => {
    if (e.target === frameModal) closeFrameModal();
  });

  modalPrevBtn?.addEventListener("click", () => {
    if (currentStageIndex > 0) renderStage(currentStageIndex - 1);
  });

  modalNextBtn?.addEventListener("click", () => {
    if (currentStageIndex < STAGES.length - 1) {
      renderStage(currentStageIndex + 1);
    } else {
      closeFrameModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!frameModal || frameModal.hidden) return;
    if (e.key === "Escape") closeFrameModal();
    if (e.key === "ArrowRight" && currentStageIndex < STAGES.length - 1) renderStage(currentStageIndex + 1);
    if (e.key === "ArrowLeft" && currentStageIndex > 0) renderStage(currentStageIndex - 1);
  });

  renderStage(0);

  // 4. Core Outcomes Vertical Stack -> Interactive Detail Modal
  const outcomeBtns = document.querySelectorAll(".outcome-btn");
  const outcomeModal = document.getElementById("outcomeModal");
  const outcomeModalClose = document.getElementById("outcomeModalClose");
  const outcomePills = document.querySelectorAll(".outcome-pill");
  const outcomePrevBtn = document.getElementById("outcomePrevBtn");
  const outcomeNextBtn = document.getElementById("outcomeNextBtn");
  const outcomeCounter = document.getElementById("outcomeCounter");
  const outcomeBadge = document.getElementById("outcomeBadge");
  const outcomeModalTitle = document.getElementById("outcomeModalTitle");
  const outcomeSummary = document.getElementById("outcomeSummary");
  const outcomeList = document.getElementById("outcomeList");
  const outcomeTags = document.getElementById("outcomeTags");

  let currentOutcomeIndex = 0;

  function renderOutcome(index) {
    const item = OUTCOMES[index];
    if (!item) return;
    currentOutcomeIndex = index;

    outcomeBtns.forEach((btn, i) => btn.classList.toggle("active", i === index));
    outcomePills.forEach((pill, i) => pill.classList.toggle("active", i === index));

    outcomeBadge.textContent = item.badge;
    outcomeModalTitle.textContent = item.title;
    outcomeSummary.textContent = item.summary;
    outcomeList.innerHTML = item.list.map((li) => `<li>${li}</li>`).join("");
    outcomeTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");

    if (outcomeCounter) {
      outcomeCounter.textContent = `OUTCOME 0${index + 1} / 0${OUTCOMES.length}`;
    }
    if (outcomePrevBtn) {
      outcomePrevBtn.disabled = index === 0;
      outcomePrevBtn.style.opacity = index === 0 ? "0.4" : "1";
    }
    if (outcomeNextBtn) {
      outcomeNextBtn.textContent = index === OUTCOMES.length - 1 ? "完成並關閉" : "下一項 →";
    }
  }

  function openOutcomeModal(index) {
    renderOutcome(index);
    if (outcomeModal) {
      outcomeModal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeOutcomeModal() {
    if (outcomeModal) {
      outcomeModal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  outcomeBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => openOutcomeModal(i));
  });

  outcomePills.forEach((pill, i) => {
    pill.addEventListener("click", () => renderOutcome(i));
  });

  outcomeModalClose?.addEventListener("click", closeOutcomeModal);
  outcomeModal?.addEventListener("click", (e) => {
    if (e.target === outcomeModal) closeOutcomeModal();
  });

  outcomePrevBtn?.addEventListener("click", () => {
    if (currentOutcomeIndex > 0) renderOutcome(currentOutcomeIndex - 1);
  });

  outcomeNextBtn?.addEventListener("click", () => {
    if (currentOutcomeIndex < OUTCOMES.length - 1) {
      renderOutcome(currentOutcomeIndex + 1);
    } else {
      closeOutcomeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!outcomeModal || outcomeModal.hidden) return;
    if (e.key === "Escape") closeOutcomeModal();
    if (e.key === "ArrowRight" && currentOutcomeIndex < OUTCOMES.length - 1) renderOutcome(currentOutcomeIndex + 1);
    if (e.key === "ArrowLeft" && currentOutcomeIndex > 0) renderOutcome(currentOutcomeIndex - 1);
  });
});
