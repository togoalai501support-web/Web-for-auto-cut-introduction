/* ==========================================================================
   AUTO CUT — Interactive Workflow & Command Simulator
   ========================================================================== */

const STAGES = [
  {
    badge: "SKILL · reels-script-set",
    trigger: "觸發指令：「出片」",
    heading: "鎖定最新趨勢，用高流量公式產出可直接開拍的講稿",
    lead: "你只需輸入一句「出片」，AI 便會自動搜集過去 14 至 30 日內最新發佈的 AI 工具、開源項目或行業研究，避開過時舊聞，並對照高流量參考片公式庫，一次過交出三條不同題材的完整逐字稿及分鏡表供你三選一。",
    userAction: "輸入「出片」，從 3 份完成查證與盲聽審核的講稿中挑選最滿意的一條。",
    aiList: [
      "新鮮度硬閘門：自動驗證官方來源與發佈日期（≤ 30 日）",
      "大眾與 Hook 檢驗：首 1.5 秒直擊痛點與結果，剔除艱深門檻字",
      "獨立盲聽審核：由獨立 AI 以陌生人視角驗證因果邏輯，過關才交付"
    ],
    tags: ["Freshness Gate", "Formula T1–T15", "Blind-Listen Audit", "script_gate.py"],
    mockup: `
      <div class="mock-header">
        <span>SCRIPT GATE · CANDIDATES</span>
        <strong>3/3 PASSED</strong>
      </div>
      <div class="mock-list">
        <div class="mock-row highlight">
          <div>
            <div class="mock-row-title">候選 A｜AI 讀 PDF 版面竟然連空格都計錢？</div>
            <div class="mock-row-sub">流量片 · 42s · 官方連結已核實 · Hook 1.2s 出重點</div>
          </div>
          <span class="mock-badge">盲聽 8.5/10</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">候選 B｜一個指令令舊 AI 助手唔再忘記價目表</div>
            <div class="mock-row-sub">轉化片 · 48s · 實物交付：搶救檢查清單</div>
          </div>
          <span class="mock-badge">盲聽 8.2/10</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">候選 C｜月尾埋數交俾 AI 做第一稿，慳返半日對數</div>
            <div class="mock-row-sub">轉化片 · 52s · 因果主線表 100% 覆蓋</div>
          </div>
          <span class="mock-badge">盲聽 8.0/10</span>
        </div>
      </div>
      <div class="mock-footer-note">
        <span>GATE: FRESHNESS ≤ 30D</span>
        <span>READY FOR SHOOTING</span>
      </div>
    `
  },
  {
    badge: "RECORDING · Zero Screen-Rec",
    trigger: "用家唯一體力活：對鏡講 60 秒",
    heading: "極簡拍攝規則，徹底告別繁瑣錄屏與補拍",
    lead: "選定講稿後，你只需要用手機直向 1080p 對鏡頭自然口播。講錯字完全不需要停機重拍，只需停頓 2 秒由句頭重講；更不用花時間錄製操作介面，所有畫面證據都由系統自動抓取與生成。",
    userAction: "直向 1080p 對鏡讀完講稿，將原片交給 AI，即可繼續處理其他業務。",
    aiList: [
      "自動量度原片解像度、FPS、旋轉角度與原始響度",
      "比對實際口播與原稿，自動更新口語字幕與寫稿習慣表",
      "自動透過 grab.py 擷取 2× 官方高清網頁截圖並精準量度特寫框位"
    ],
    tags: ["Zero Screen-Rec", "1080×1920 RAW", "grab.py 2x", "ffprobe"],
    mockup: `
      <div class="mock-header">
        <span>RAW FOOTAGE INGEST</span>
        <strong>ZERO SCREEN-REC</strong>
      </div>
      <div class="mock-list">
        <div class="mock-row highlight">
          <div>
            <div class="mock-row-title">1. 真人對鏡口播原片（唯一輸入）</div>
            <div class="mock-row-sub">1080×1920 · 30/60fps · 夾咪收音 · 講錯停 2 秒重講即可</div>
          </div>
          <span class="mock-badge">USER</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">2. 官方網頁 2× 實景截圖與特寫定位</div>
            <div class="mock-row-sub">grab.py --find 自動量度文字座標，拒絕拉伸壓扁</div>
          </div>
          <span class="mock-badge">AUTO</span>
        </div>
        <div class="mock-row">
          <div>
            <div class="mock-row-title">3. 句內重講偵測與自動裁切</div>
            <div class="mock-row-sub">以 1× 原聲響度為準，留完整最後一次，零切字</div>
          </div>
          <span class="mock-badge">AUTO</span>
        </div>
      </div>
      <div class="mock-footer-note">
        <span>INPUT: 1 FILE ONLY</span>
        <span>PREP TIME &lt; 2 MIN</span>
      </div>
    `
  },
  {
    badge: "SKILL · reels-video-editing",
    trigger: "觸發指令：「剪片：<原片路徑>」",
    heading: "GPU 虛擬攝影棚去背 ＋ Remotion 60fps 動態視覺與字幕",
    lead: "系統自動執行 A/B 雙段剪接流水線：先完成響度剪口、Whisper 逐詞對位與自適應加速，再以 DirectML GPU 進行 RVM 去背換上你的專屬工作室背景，配合 Remotion 渲染口語粵語字幕、度身動畫與 -14 LUFS 母帶混音。",
    userAction: "在正式 Render 前快速審閱一張 keyframes.jpg 預檢總覽圖，確認無誤即批核出片。",
    aiList: [
      "GPU 加速去背換虛擬攝影棚背景，絕不露出家中雜物，支援 6+ 版面輪換",
      "口語粵語 BoxCaption 逐詞動態字幕 + 每片 2 個專屬客製化動畫組件",
      "自動通過 gate.py、audit.py、judder.py 與 MediaPipe 封面挑格品管"
    ],
    tags: ["Whisper", "DirectML RVM", "Remotion 60fps", "keyframes.py", "−14 LUFS"],
    mockup: `
      <div class="mock-header">
        <span>VISUAL &amp; TIMELINE ENGINE</span>
        <strong>60 FPS · −14 LUFS</strong>
      </div>
      <div class="mock-phone-frame">
        <div class="mock-shot">
          <span class="mock-shot-label">BEFORE · 原始房間</span>
          <div class="mock-silhouette">
            <span class="mono-label">RAW FOOTAGE</span>
            <span class="mock-row-sub">有停頓・未調色</span>
          </div>
        </div>
        <div class="mock-shot studio">
          <span class="mock-shot-label">AFTER · 虛擬工作室</span>
          <div class="mock-silhouette">
            <span class="mono-label">RVM GPU + GRADE</span>
            <div class="mock-caption-pill">呢條片<span>一刀都冇</span>自己剪</div>
          </div>
        </div>
      </div>
      <div class="mock-timeline">
        <div class="track">
          <span>ANIM</span>
          <div class="track-bar">
            <div class="seg accent" style="width: 34%"></div>
            <div class="seg" style="width: 24%"></div>
            <div class="seg accent" style="width: 42%"></div>
          </div>
        </div>
        <div class="track">
          <span>CAPTION</span>
          <div class="track-bar">
            <div class="seg" style="width: 18%"></div>
            <div class="seg accent" style="width: 22%"></div>
            <div class="seg" style="width: 28%"></div>
            <div class="seg accent" style="width: 32%"></div>
          </div>
        </div>
        <div class="track">
          <span>SFX/BGM</span>
          <div class="track-bar">
            <div class="seg accent" style="width: 100%"></div>
          </div>
        </div>
      </div>
    `
  },
  {
    badge: "SKILL · reels-dm-notes + OpenChat",
    trigger: "觸發指令：「今日有片上傳，批片上架」",
    heading: "一句指令完成教學頁部署、Instagram 排程發佈與自動私訊",
    lead: "當你看完預覽片說一句「今日有片上傳」，AI 會一口氣完成剩餘所有發佈與轉化動作：打包教學頁並推送上線、部署 OpenChat 關鍵字私訊活動、透過 Meta Graph API 上傳影片與封面，並於每日 18:00 黃金時段準時公開。",
    userAction: "批片並發出一句上架指令；無需開手機上傳，亦無需人手回覆每一條留言。",
    aiList: [
      "自動產出圖文步驟教學（HTML / PDF），附帶觀眾可一鍵複製的 Prompt",
      "自動更新 OpenChat（Cloudflare Worker）活動並通過單元測試後即時部署",
      "自動上傳 Instagram 排程 18:00 發佈；觀眾留言關鍵字 → 查 Follow → 秒送教學"
    ],
    tags: ["OpenChat Worker", "Meta Graph API", "Follow Gate", "18:00 Schedule"],
    mockup: `
      <div class="mock-header">
        <span>IG AUTO-PUBLISH &amp; DM FUNNEL</span>
        <strong>LIVE 18:00</strong>
      </div>
      <div class="mock-dm-flow">
        <div class="dm-bubble">
          <strong>觀眾留言：</strong>「清單」
        </div>
        <div class="dm-bubble bot">
          <strong>OpenChat 自動私訊：</strong><br/>
          多謝你想要《完整自動化教學》！呢份係送俾 Follow 我嘅朋友，追蹤後撳下面個掣即刻傳俾你 👇
          <div><span class="dm-btn-fake">我已經 follow 咗！</span></div>
        </div>
        <div class="dm-bubble bot">
          <strong>驗證 Follow 通過 ✓：</strong><br/>
          已即時傳送專屬教學頁連結 + 一鍵複製 Prompt！
        </div>
      </div>
      <div class="mock-footer-note">
        <span>SCHEDULE: 18:00 HKT</span>
        <span>AUTO CONVERT 24/7</span>
      </div>
    `
  }
];

const SIMULATIONS = {
  script: {
    title: "AUTO CUT ORCHESTRATOR — reels-script-set",
    prompt: "出片",
    logs: [
      { tag: "[HANDOFF]", text: "讀取 <strong>交接/目前進度.md</strong> 與 <strong>AI工作手冊.md</strong>..." },
      { tag: "[SEARCH ]", text: "鎖定過去 <strong>14–30 日</strong>最新 AI 發佈與官方研究，過濾過時舊聞..." },
      { tag: "[GATE   ]", text: "執行 <strong>大眾閘門 (≥5/7)</strong> 與 <strong>新鮮度硬閘門</strong> → 篩選出 3 個高潛力題材" },
      { tag: "[FORMULA]", text: "套用高流量公式庫 <strong>T1–T15</strong> 骨架，生成首 1.5 秒強力 Hook（零門檻字）" },
      { tag: "[AUDIT  ]", text: "派發獨立 <strong>盲聽審稿 Agent</strong> 檢查因果主線與節奏... <strong>3/3 PASS</strong>" }
    ],
    resultText: "已完成 3 份不同題材的完整口播逐字稿與分鏡表，等待用家三選一開拍。",
    resultPill: "SCRIPT READY"
  },
  edit: {
    title: "AUTO CUT ORCHESTRATOR — reels-video-editing",
    prompt: "剪片：raw_talk.mp4",
    logs: [
      { tag: "[INGEST ]", text: "ffprobe 驗證 <strong>1080×1920</strong>，以 1× 原聲響度精準剪停頓與重講..." },
      { tag: "[ALIGN  ]", text: "離線 <strong>Whisper</strong> 逐詞對位，自動微調語速至 <strong>6.2 字/秒</strong>（混格無殘影）" },
      { tag: "[GPU VBG]", text: "啟動 <strong>DirectML RVM</strong> 去背換虛擬攝影棚背景，擷取 2× 官方網頁特寫" },
      { tag: "[PRECHK ]", text: "生成 <strong>keyframes.jpg</strong> 逐句靜止格總覽圖（1.5 分鐘）→ 用家批核通過 ✓" },
      { tag: "[RENDER ]", text: "Remotion <strong>60fps</strong> 渲染口語粵語字幕與動畫 + <strong>master.py (−14 LUFS)</strong>" },
      { tag: "[QUALITY]", text: "執行 <strong>gate.py / audit.py / judder.py / pick_frame.py</strong> → 全部 PASS" }
    ],
    resultText: "成品 MP4、精選封面 PNG、IG 文案與私訊教學包已全部就緒，等待上架指令。",
    resultPill: "VIDEO PASSED"
  },
  publish: {
    title: "AUTO CUT ORCHESTRATOR — OpenChat + Meta Graph API",
    prompt: "今日有片上傳，批片上架",
    logs: [
      { tag: "[GUIDE  ]", text: "轉換圖文步驟教學頁並推送至網站 → <strong>check_guides.py 通過 ✓</strong>" },
      { tag: "[CAMPAIG]", text: "寫入關鍵字活動至 <strong>OpenChat/campaigns.json</strong>（繁簡關鍵字同步）" },
      { tag: "[DEPLOY ]", text: "執行 <strong>npm test (ALL ✔)</strong> → <strong>wrangler deploy</strong> 部署 Cloudflare Worker" },
      { tag: "[UPLOAD ]", text: "執行 <strong>publish.mjs</strong> 上傳 1080×1920 影片與封面至 Instagram 容器..." },
      { tag: "[SCHED  ]", text: "已鎖定 <strong>今日 18:00 (HKT)</strong> 自動公開發佈，留言追蹤私訊漏斗已待命" }
    ],
    resultText: "全程零手動上傳！影片將於 18:00 自動公開，觀眾留言關鍵字即觸發自動私訊。",
    resultPill: "SCHEDULED 18:00"
  }
};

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
    if (window.innerWidth <= 980) {
      filmBgLayer?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const stageTop = cinemaStage.offsetTop;
    const maxScroll = cinemaStage.offsetHeight - (window.innerHeight - 70);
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

    // On mobile/tablet stacked layout, keep everything cleanly visible without sticky transform
    if (window.innerWidth <= 980) {
      heroForeground.style.transform = "";
      heroForeground.style.opacity = "";
      heroForeground.style.pointerEvents = "";
      filmBgLayer.classList.add("interactive");
      return;
    }

    const rect = cinemaStage.getBoundingClientRect();
    const scrollable = Math.max(1, cinemaStage.offsetHeight - (window.innerHeight - 70));
    const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
    const p = scrolled / scrollable; // 0.0 (top) -> 1.0 (fully arrived at wavy 4-step pipeline)

    // Phase 1 (0.0 -> 0.40): Hero title scales gently past the camera and fades out
    const heroFade = Math.max(0, 1 - p * 2.7);
    const heroScale = 1 + p * 0.28;
    heroForeground.style.opacity = heroFade.toFixed(3);
    heroForeground.style.transform = `scale(${heroScale.toFixed(4)})`;
    heroForeground.style.pointerEvents = heroFade < 0.08 ? "none" : "auto";

    if (scrollCue) {
      scrollCue.style.opacity = Math.max(0, 0.8 - p * 6).toFixed(3);
    }

    // Phase 1 & 2 (0.0 -> 0.62): AI Multi-Cursor Video Editor ZOOMS INWARD toward camera,
    // briefly brightens as you dive into the editing screen, then dissolves cleanly
    if (aiEditorBg) {
      const diveP = Math.min(1, p / 0.62);
      const diveEase = diveP * diveP * (3 - 2 * diveP);
      const editorScale = 1 + diveEase * 0.72; // 1.0 -> 1.72 deep zoom-in

      let editorOpacity;
      if (p < 0.26) {
        // Brightens slightly as Hero fades out so user clearly sees AI cursors editing
        editorOpacity = 0.44 + (p / 0.26) * 0.34;
      } else {
        // Fades out smoothly as camera flies through the editing screen
        editorOpacity = Math.max(0, 0.78 * (1 - (p - 0.26) / 0.34));
      }
      const editorBlur = p > 0.34 ? ((p - 0.34) / 0.28) * 6 : 0;

      aiEditorBg.style.transform = `scale(${editorScale.toFixed(4)})`;
      aiEditorBg.style.opacity = editorOpacity.toFixed(3);
      aiEditorBg.style.filter = editorBlur < 0.1 ? "none" : `blur(${editorBlur.toFixed(2)}px)`;
    }

    // Phase 3 (0.44 -> 0.92): Wavy 4-Step Pipeline emerges from behind and zooms cleanly to 1.0
    const revealP = Math.min(1, Math.max(0, (p - 0.42) / 0.46));
    const easeOut = 1 - Math.pow(1 - revealP, 3);
    const filmScale = 0.76 + easeOut * 0.24;
    const filmOpacity = easeOut;
    const filmBlur = Math.max(0, 3 * (1 - easeOut));

    filmBgLayer.style.transform = `scale(${filmScale.toFixed(4)})`;
    filmBgLayer.style.opacity = filmOpacity.toFixed(3);
    filmBgLayer.style.filter = filmBlur < 0.05 ? "none" : `blur(${filmBlur.toFixed(2)}px)`;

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

  // 4. Interactive Command Simulator
  const simBtns = document.querySelectorAll(".sim-btn");
  const simTitle = document.getElementById("simTitle");
  const simPromptText = document.getElementById("simPromptText");
  const simLog = document.getElementById("simLog");
  const simResult = document.getElementById("simResult");
  const simReplayBtn = document.getElementById("simReplayBtn");

  let activeCmd = "script";
  let simTimeouts = [];

  function clearSimTimers() {
    simTimeouts.forEach((id) => clearTimeout(id));
    simTimeouts = [];
  }

  function runSimulation(cmdKey) {
    const sim = SIMULATIONS[cmdKey];
    if (!sim) return;

    activeCmd = cmdKey;
    clearSimTimers();

    simBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cmd === cmdKey);
    });

    simTitle.textContent = sim.title;
    simPromptText.textContent = sim.prompt;
    simLog.innerHTML = "";
    simResult.innerHTML = `<span style="color: var(--text-muted)">執行自動化流程中...</span>`;

    sim.logs.forEach((entry, i) => {
      const id = setTimeout(() => {
        const line = document.createElement("div");
        line.className = "log-line";
        line.innerHTML = `<span class="log-tag">${entry.tag}</span><span class="log-text">${entry.text}</span>`;
        simLog.appendChild(line);
      }, i * 320);
      simTimeouts.push(id);
    });

    const endId = setTimeout(() => {
      simResult.innerHTML = `
        <span>${sim.resultText}</span>
        <span class="result-pill">${sim.resultPill}</span>
      `;
    }, sim.logs.length * 320 + 180);
    simTimeouts.push(endId);
  }

  simBtns.forEach((btn) => {
    btn.addEventListener("click", () => runSimulation(btn.dataset.cmd));
  });

  if (simReplayBtn) {
    simReplayBtn.addEventListener("click", () => runSimulation(activeCmd));
  }

  runSimulation("script");
});
