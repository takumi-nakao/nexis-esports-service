/**
 * NEXIS Labs Esports Website Production Service Landing Page
 * Interactive JavaScript Engine
 */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Force scroll to top on page reload/load to start from Hero section
  if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  if (window.location.hash) {
    history.replaceState("", document.title, window.location.pathname + window.location.search);
  }

  // ==========================================================================
  // 1. Selector Utilities & DOM Elements Discovery
  // ==========================================================================
  const select = (selector) => document.querySelector(selector);
  const selectAll = (selector) => document.querySelectorAll(selector);

  const customCursor = select("#custom-cursor");
  const customCursorDot = select("#custom-cursor-dot");
  const scrollProgress = select("#scroll-progress");
  const siteHeader = select("#site-header");

  const menuToggle = select("#menu-toggle");
  const sidebarNav = select("#sidebar-nav");
  const sidebarCloseBtn = select("#sidebar-close-btn");
  const sidebarLinks = selectAll(".sidebar-nav-link");

  const themeToggleBtn = select("#theme-toggle-btn");
  const langSwitchBtn = select("#lang-switch-btn");
  const backToTopBtn = select("#back-to-top-btn");

  // ==========================================================================
  // 2. Three.js Interactive 3D Digital Grid Background
  // ==========================================================================
  // ==========================================================================
  // 2. Three.js Interactive 3D WebGL Constellation Network Background
  // ==========================================================================
  const canvas = select("#three-bg-canvas");
  if (canvas && window.THREE) {
    try {
      let scene, camera, renderer;
      let particleSystem, lineMesh;
      let particleCount = 120;
      const maxLines = 300;

      const positions = new Float32Array(particleCount * 3);
      const velocities = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      // Parallax mouse variables
      let targetMouseX = 0,
        targetMouseY = 0;
      let currentMouseX = 0,
        currentMouseY = 0;

      const initThree = () => {
        scene = new THREE.Scene();

        camera = new THREE.PerspectiveCamera(
          60,
          window.innerWidth / window.innerHeight,
          1,
          1000,
        );
        camera.position.z = 200;

        renderer = new THREE.WebGLRenderer({
          canvas: canvas,
          alpha: true,
          antialias: true,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const cyanColor = new THREE.Color("#00f3ff");
        const purpleColor = new THREE.Color("#8f00ff");

        // Initialize particles in a bounding box
        for (let i = 0; i < particleCount; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 300;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 300;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 300;

          // Velocities between -0.25 and 0.25
          velocities[i * 3] = (Math.random() - 0.5) * 0.5;
          velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
          velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.5;

          const mixedColor = cyanColor.clone().lerp(purpleColor, Math.random());
          colors[i * 3] = mixedColor.r;
          colors[i * 3 + 1] = mixedColor.g;
          colors[i * 3 + 2] = mixedColor.b;
        }

        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3),
        );
        particleGeometry.setAttribute(
          "color",
          new THREE.BufferAttribute(colors, 3),
        );

        const pTexture = createParticleTexture();
        const particleMaterial = new THREE.PointsMaterial({
          size: 4,
          map: pTexture,
          vertexColors: true,
          transparent: true,
          opacity: 0.8,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        particleSystem = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particleSystem);

        // Constellation Lines Setup
        const linePositions = new Float32Array(maxLines * 2 * 3);
        const lineColors = new Float32Array(maxLines * 2 * 3);
        const lineGeometry = new THREE.BufferGeometry();
        lineGeometry.setAttribute(
          "position",
          new THREE.BufferAttribute(linePositions, 3),
        );
        lineGeometry.setAttribute(
          "color",
          new THREE.BufferAttribute(lineColors, 3),
        );

        const lineMaterial = new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.35,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(lineMesh);

        window.addEventListener("resize", onWindowResize);
        window.addEventListener("mousemove", onMouseMove);

        animate();
      };

      const createParticleTexture = () => {
        const pCanvas = document.createElement("canvas");
        pCanvas.width = 16;
        pCanvas.height = 16;
        const ctx = pCanvas.getContext("2d");

        const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.3, "rgba(0, 243, 255, 0.8)");
        grad.addColorStop(0.6, "rgba(143, 0, 255, 0.2)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        return new THREE.CanvasTexture(pCanvas);
      };

      const onWindowResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      const onMouseMove = (e) => {
        targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      };

      const animate = () => {
        requestAnimationFrame(animate);

        // Particle Physics and wrapping
        const posAttr = particleSystem.geometry.attributes.position.array;

        for (let i = 0; i < particleCount; i++) {
          posAttr[i * 3] += velocities[i * 3];
          posAttr[i * 3 + 1] += velocities[i * 3 + 1];
          posAttr[i * 3 + 2] += velocities[i * 3 + 2];

          if (posAttr[i * 3] < -150) posAttr[i * 3] = 150;
          else if (posAttr[i * 3] > 150) posAttr[i * 3] = -150;

          if (posAttr[i * 3 + 1] < -150) posAttr[i * 3 + 1] = 150;
          else if (posAttr[i * 3 + 1] > 150) posAttr[i * 3 + 1] = -150;

          if (posAttr[i * 3 + 2] < -150) posAttr[i * 3 + 2] = 150;
          else if (posAttr[i * 3 + 2] > 150) posAttr[i * 3 + 2] = -150;
        }
        particleSystem.geometry.attributes.position.needsUpdate = true;

        // Dynamic Line Connecting
        const linePosAttr = lineMesh.geometry.attributes.position.array;
        const lineColAttr = lineMesh.geometry.attributes.color.array;
        let lineCount = 0;

        const theme =
          document.documentElement.getAttribute("data-theme") || "light";
        const baseCyan = new THREE.Color("#00f3ff");
        const basePurple = new THREE.Color("#8f00ff");

        for (let i = 0; i < particleCount; i++) {
          const x1 = posAttr[i * 3];
          const y1 = posAttr[i * 3 + 1];
          const z1 = posAttr[i * 3 + 2];

          for (let j = i + 1; j < particleCount; j++) {
            const x2 = posAttr[j * 3];
            const y2 = posAttr[j * 3 + 1];
            const z2 = posAttr[j * 3 + 2];

            const dx = x1 - x2;
            const dy = y1 - y2;
            const dz = z1 - z2;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < 60 && lineCount < maxLines) {
              const idx = lineCount * 6;

              linePosAttr[idx] = x1;
              linePosAttr[idx + 1] = y1;
              linePosAttr[idx + 2] = z1;

              linePosAttr[idx + 3] = x2;
              linePosAttr[idx + 4] = y2;
              linePosAttr[idx + 5] = z2;

              const alpha =
                (1.0 - dist / 60) * (theme === "light" ? 0.35 : 0.65);
              const blendedColor = baseCyan
                .clone()
                .lerp(basePurple, i / particleCount);

              lineColAttr[idx] = blendedColor.r * alpha;
              lineColAttr[idx + 1] = blendedColor.g * alpha;
              lineColAttr[idx + 2] = blendedColor.b * alpha;

              lineColAttr[idx + 3] = blendedColor.r * alpha;
              lineColAttr[idx + 4] = blendedColor.g * alpha;
              lineColAttr[idx + 5] = blendedColor.b * alpha;

              lineCount++;
            }
          }
        }

        // Hide unused line segments
        for (let i = lineCount * 6; i < maxLines * 6; i++) {
          linePosAttr[i] = 0;
          lineColAttr[i] = 0;
        }

        lineMesh.geometry.attributes.position.needsUpdate = true;
        lineMesh.geometry.attributes.color.needsUpdate = true;

        // Smooth mouse parallax movement
        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;

        camera.position.x = currentMouseX * 50;
        camera.position.y = currentMouseY * 50;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
      };

      initThree();
    } catch (e) {
      console.warn("Three.js initialization failed:", e);
    }
  }

  // ==========================================================================
  // 3. Immersive Mouse Follower & Parallax
  // ==========================================================================
  let mouseX = -100,
    mouseY = -100;
  let cursorX = -100,
    cursorY = -100;
  let dotX = -100,
    dotY = -100;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const renderCursor = () => {
    // Custom ring moves slower
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    if (customCursor) {
      customCursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    }

    // Centered dot moves faster
    dotX += (mouseX - dotX) * 0.25;
    dotY += (mouseY - dotY) * 0.25;
    if (customCursorDot) {
      customCursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
    }

    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // Hover states expansion
  const setupInteractives = () => {
    const interactives = selectAll(
      "a, button, input, select, textarea, .plan-card, .faq-trigger, .est-radio-card, .est-checkbox-item",
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (customCursor) customCursor.classList.add("hovered");
      });
      el.addEventListener("mouseleave", () => {
        if (customCursor) customCursor.classList.remove("hovered");
      });
    });
  };
  setupInteractives();

  // ==========================================================================
  // 4. Scroll Bar Indicator, Header, and Back to Top Button
  // ==========================================================================
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    if (scrollHeight > 0) {
      const scrolledPercentage = (scrollTop / scrollHeight) * 100;
      if (scrollProgress) scrollProgress.style.width = `${scrolledPercentage}%`;
    }

    if (siteHeader) {
      if (scrollTop > 50) {
        siteHeader.classList.add("scrolled");
      } else {
        siteHeader.classList.remove("scrolled");
      }
    }

    // Toggle Back to Top Button visibility
    if (backToTopBtn) {
      if (scrollTop > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ==========================================================================
  // 5. High-UX Side Navigation Drawer Menu
  // ==========================================================================
  const openSidebar = () => {
    if (sidebarNav) {
      sidebarNav.classList.add("active");
      sidebarNav.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("lock-scroll");
    }
  };

  const closeSidebar = () => {
    if (sidebarNav) {
      sidebarNav.classList.remove("active");
      sidebarNav.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("lock-scroll");
    }
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", closeSidebar);

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });

  // Close sidebar on clicking backdrop overlay
  if (sidebarNav) {
    sidebarNav.addEventListener("click", (e) => {
      if (e.target === sidebarNav) {
        closeSidebar();
      }
    });
  }

  // ==========================================================================
  // 6. Interactive Cost Estimator Calculator
  // ==========================================================================
  const calcMaintSelect = select("#calc-maint");
  const calcOptPages = select("#calc-opt-pages");
  const calcOptDesign = select("#calc-opt-design");
  const calcOptDiscord = select("#calc-opt-discord");
  const calcTotalVal = select("#calc-total-val");
  const breakInit = select("#break-init");
  const breakMaint = select("#break-maint");

  const calculateEstimate = () => {
    // 1. Base Plan Cost
    const selectedPlanRadio = select('input[name="calc-plan"]:checked');
    const basePlanPrice = selectedPlanRadio
      ? parseInt(selectedPlanRadio.value, 10)
      : 19800;

    // 2. Monthly Maintenance Cost
    const maintenancePrice = calcMaintSelect
      ? parseInt(calcMaintSelect.value, 10)
      : 0;

    // 3. Option Add-ons
    let optionTotal = 0;
    if (calcOptPages && calcOptPages.checked)
      optionTotal += parseInt(calcOptPages.dataset.price, 10);
    if (calcOptDesign && calcOptDesign.checked)
      optionTotal += parseInt(calcOptDesign.dataset.price, 10);
    if (calcOptDiscord && calcOptDiscord.checked)
      optionTotal += parseInt(calcOptDiscord.dataset.price, 10);

    const initialTotal = basePlanPrice + optionTotal;

    // Format utility with commas
    const formatNumber = (num) => num.toLocaleString("ja-JP");

    // Update screen DOM
    if (calcTotalVal) calcTotalVal.textContent = formatNumber(initialTotal);
    if (breakInit) breakInit.textContent = `¥${formatNumber(initialTotal)}`;
    if (breakMaint)
      breakMaint.textContent = `¥${formatNumber(maintenancePrice)} /月`;
  };

  // Add event listeners for calculator triggers
  const calcInputs = selectAll(
    'input[name="calc-plan"], #calc-maint, #calc-opt-pages, #calc-opt-design, #calc-opt-discord',
  );
  calcInputs.forEach((input) => {
    input.addEventListener("change", calculateEstimate);
  });

  // Calculate initially on page load
  calculateEstimate();

  // Link calculator output to inquiry form selection
  const calcInquiryBtn = select("#calc-inquiry-btn");
  if (calcInquiryBtn) {
    calcInquiryBtn.addEventListener("click", (e) => {
      const selectedPlanRadio = select('input[name="calc-plan"]:checked');
      const formPlanSelect = select("#form-plan");

      if (selectedPlanRadio && formPlanSelect) {
        const val = selectedPlanRadio.value;
        let optionKey = "custom";
        if (val === "19800") optionKey = "light";
        else if (val === "39800") optionKey = "standard";
        else if (val === "69800") optionKey = "premium";

        formPlanSelect.value = optionKey;

        // Auto populate message with options details
        const formMessage = select("#form-message");
        if (formMessage) {
          let msgStr = "【見積もりシミュレーター構成】\n";
          if (optionKey === "light") msgStr += "・プラン：ライトプラン\n";
          else if (optionKey === "standard")
            msgStr += "・プラン：スタンダードプラン\n";
          else if (optionKey === "premium")
            msgStr += "・プラン：プレミアムプラン\n";

          if (calcMaintSelect && calcMaintSelect.value !== "0") {
            msgStr += `・保守プラン：${calcMaintSelect.options[calcMaintSelect.selectedIndex].text}\n`;
          }

          let addOns = [];
          if (calcOptPages && calcOptPages.checked)
            addOns.push("新規ページ追加");
          if (calcOptDesign && calcOptDesign.checked)
            addOns.push("デザインカスタマイズ");
          if (calcOptDiscord && calcOptDiscord.checked)
            addOns.push("機能追加・外部連携");

          if (addOns.length > 0) {
            msgStr += `・追加オプション：${addOns.join("、")}\n`;
          }

          msgStr += "\nこの構成でお見積り・制作の相談をお願いいたします。";
          formMessage.value = msgStr;
        }
      }
    });
  }

  // Pre-fill plan selection when card button is clicked
  const planCtaButtons = selectAll(".plan-cta-btn");
  planCtaButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const planKey = btn.dataset.selectPlan;
      const formPlanSelect = select("#form-plan");
      if (formPlanSelect) {
        formPlanSelect.value = planKey;
      }
    });
  });

  // ==========================================================================
  // 7. Dark / Light (Default) Mode Theme Switcher
  // ==========================================================================
  if (themeToggleBtn) {
    // Restore preference
    const currentTheme = localStorage.getItem("nexis_theme") || "light";
    document.documentElement.setAttribute("data-theme", currentTheme);

    themeToggleBtn.addEventListener("click", () => {
      const targetTheme =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "dark"
          : "light";

      // Smooth fade overlay glitch
      document.body.style.opacity = "0.5";
      setTimeout(() => {
        document.documentElement.setAttribute("data-theme", targetTheme);
        localStorage.setItem("nexis_theme", targetTheme);

        // Re-align turnstile widget theme if loaded
        if (window.turnstile) {
          window.turnstile.reset("#turnstile-widget");
        }

        document.body.style.opacity = "1";
      }, 150);
    });
  }

  // ==========================================================================
  // 8. FAQ Accordion Toggle System
  // ==========================================================================
  const faqItems = selectAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");

    if (trigger && panel) {
      trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";

        // Close others
        faqItems.forEach((otherItem) => {
          const otherTrigger = otherItem.querySelector(".faq-trigger");
          const otherPanel = otherItem.querySelector(".faq-panel");
          if (otherTrigger && otherPanel && otherItem !== item) {
            otherTrigger.setAttribute("aria-expanded", "false");
            otherPanel.style.maxHeight = null;
          }
        });

        // Toggle selected
        trigger.setAttribute("aria-expanded", !isExpanded);
        if (!isExpanded) {
          panel.style.maxHeight = panel.scrollHeight + "px";
        } else {
          panel.style.maxHeight = null;
        }
      });
    }
  });

  // ==========================================================================
  // 9. Intersection Observer (Scroll Reveal Engine) - AstraNova Rework Style
  // ==========================================================================
  const revealOptions = {
    root: null,
    threshold: 0.15,
  };

  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  };

  try {
    const revealObserver = new IntersectionObserver(
      revealCallback,
      revealOptions,
    );
    selectAll(".reveal").forEach((element) => {
      revealObserver.observe(element);
    });
  } catch (e) {
    console.warn("IntersectionObserver not supported, falling back:", e);
    selectAll(".reveal").forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ==========================================================================
  // 10. Multi-Language Switcher Engine (JA / EN Dictionary Mapping)
  // ==========================================================================
  const translationDict = {
    ja: {
      nav_why_us: "なぜ必要か",
      nav_advantages: "メリット",
      nav_plans: "プラン一覧",
      nav_specs: "基本機能",
      nav_process: "制作の流れ",
      nav_faq: "FAQ",
      nav_contact_btn: "無料相談する",
      sidebar_why_us: "なぜ必要か",
      sidebar_advantages: "メリット",
      sidebar_plans: "プラン一覧",
      sidebar_specs: "基本機能",
      sidebar_process: "制作の流れ",
      sidebar_faq: "FAQ",
      sidebar_contact: "無料相談・お問い合わせ",
      hero_badge: "ESPORTS WEB SERVICE",
      hero_title_sub: "ゲームチーム専門 ホームページ制作",
      hero_title_main: "「強い」だけじゃない、<br>「魅せる」チームへ。",
      hero_desc:
        "VALORANTやAPEXなどの近未来・ネオン・ダークトーンの世界観を取り入れ、スポンサー交渉やメンバー募集に直結する、圧巻のゲーミングサイトを制作します。",
      hero_cta_plans: "制作プランを見る",
      hero_cta_contact: "無料相談する",
      hero_target_title: "Target Audience",
      target_badge_1: "eスポーツチーム",
      target_badge_2: "ゲームコミュニティ",
      target_badge_3: "学生・アマチュアチーム",
      target_badge_4: "個人勢",
      why_subtitle: "ANALYSIS",
      why_title: "なぜ今、チームに公式サイトが必要なのか？",
      flow_label: "FLOW MEDIA",
      flow_subtitle: "流れて消える情報（SNS・Discord）",
      flow_point_1: "大会実績がタイムラインの奥深くへ埋もれてしまう",
      flow_point_2:
        "初めてチームを知った人が、活動概要や基本情報にすぐにたどり着けない",
      flow_point_3:
        "チームの魅力や実績を、第三者やスポンサー企業へ分かりやすく伝える手段が限られる",
      flow_summary:
        "SNSは瞬間的な情報発信や拡散に優れています。しかし、投稿は時間の経過とともに流れてしまうため、過去の実績やチームの本当の価値をストックして伝え続けることには不向きです。",
      stock_label: "STOCK MEDIA",
      stock_subtitle: "積み上がる情報・信頼の獲得（公式サイト）",
      stock_point_1:
        "大会実績やチームの活動履歴を、見返しやすい形で永久的に整理・アーカイブ公開可能",
      stock_point_2:
        "スポンサー企業への提案時に、チームの活動やビジョンを分かりやすく伝えるプレゼン拠点になる",
      stock_point_3:
        "入隊希望の選手・対戦相手・メディアが必要な情報へスムーズにアクセスできる導線設計",
      stock_summary:
        "情報を一か所の「公式サイト」に集約・蓄積することで、チームの持つ本来の活動実績やブランド価値を、持続的に発信できる揺るぎない土台を構築します。",
      adv_subtitle: "ADVANTAGE",
      adv_title: "ホームページがもたらす3大メリット",
      adv_merit_1_title: "① スポンサー<br>訴求力向上",
      adv_merit_1_desc:
        "企業やスポンサーへチームの活動内容や理念を分かりやすく伝えられます。大会実績やスポンサー掲載枠、お問い合わせ窓口を整理して掲載でき、商談時の情報共有にも役立ちます。",
      adv_merit_2_title: "② メンバー募集・<br>チーム紹介",
      adv_merit_2_desc:
        "「どんな人がいるか」「どのような活動をしているか」が事前にわかり、応募ハードルが下がります。チームの雰囲気や活動内容が伝わりやすくなります。",
      adv_merit_3_title: "③ ファンへの<br>情報発信を充実",
      adv_merit_3_desc:
        "SNSで興味を持ったファンに、詳細なプレイヤープロフィールやアーカイブ動画などのストックコンテンツを提供。SNSでは伝えきれない情報を掲載し、チームをより深く知ってもらうきっかけになります。",
      design_subtitle: "DESIGN FRAMEWORK",
      design_title: "世界観を支配する、<br>圧巻のWEBデザイン",
      design_desc_1:
        "VALORANT、APEX、League of Legendsなどの人気タイトルに見られる「近未来」「ダークモード」「ネオン」の世界観を取り入れ、チームの魅力を最大限に引き立てるゲーミングデザインを制作します。",
      design_desc_2:
        "eスポーツ業界で親しまれている近未来・ダークトーンをベースに、チームカラーやコンセプトに合わせた完全オリジナルデザインをご提案。",
      plans_subtitle: "PRICING PLANS",
      plans_title: "目的・ステージに合わせて選べる3つの制作プラン",
      plan_light_target: "まずは形にしたい、出来たてのチーム",
      plan_light_name: "ライトプラン",
      plan_light_pages: "LP形式の1ページ構成",
      plan_light_content: "基本情報・SNS・メンバー紹介",
      plan_light_integration: "SNSリンク配置",
      plan_light_period: "約1〜2週間",
      plan_standard_target: "実績や求人を本格発信したいチーム",
      plan_standard_name: "スタンダードプラン",
      plan_standard_pages: "3〜5ページ (下層ページあり)",
      plan_standard_content: "実績・募集・ニュース",
      plan_standard_integration: "SNS埋め込み対応",
      plan_standard_period: "約2〜3週間",
      plan_premium_target: "スポンサー交渉・大会運営を目指す強豪",
      plan_premium_name: "プレミアムプラン",
      plan_premium_pages: "5ページ以上 (ご要望に応じ拡張)",
      plan_premium_content: "ご要望に応じて構成可能",
      plan_premium_integration: "ご要望に応じた連携対応",
      plan_premium_period: "約3〜4週間",
      feature_pages: "ページ構成:",
      feature_content: "掲載内容:",
      feature_integration: "外部連携:",
      feature_form: "お問い合わせ:",
      feature_period: "制作期間:",
      feature_none: "なし",
      feature_form_included: "フォーム設置",
      feature_form_custom: "フォーム+項目カスタマイズ",
      plan_cta_select: "このプランで相談する",
      plan_disclaimer:
        "※どのプランも、後からページ追加や機能拡張（オプション対応）が可能です。 ※制作期間は状況により変動する可能性があります。",
      badge_recommended: "おすすめ",
      calc_title: "⌨ 簡易お見積りシミュレーター",
      calc_subtitle:
        "プランとオプションを選択して、概算費用を今すぐ算出できます。",
      calc_label_plan: "1. 制作プランを選択",
      calc_label_maint: "2. 月額保守プランを選択",
      calc_label_opts: "3. 追加オプションを選択",
      calc_opt_page: "新規ページ追加 (+¥8,000/ページ)",
      calc_opt_custom: "デザインカスタマイズ (+¥5,000〜)",
      calc_opt_integration: "機能追加・外部サービス連携 (+¥10,000〜)",
      calc_est_total: "ESTIMATED TOTAL",
      calc_tax_incl: "(税込)",
      calc_break_init: "制作費初期費用:",
      calc_break_maint: "保守費用 (月額):",
      calc_apply_btn: "この構成で問い合わせる",
      maint_subtitle: "MAINTENANCE",
      maint_title: "安心の月額保守プラン",
      maint_desc:
        "サイト公開後、ドメインの維持、内容の更新、トラブル対応をプロに丸投げできるサービスです。年間契約の場合は月額割引あり。",
      maint_min_name: "まずは維持だけプラン",
      maint_std_name: "おすすめ・おまかせプラン",
      maint_prem_name: "継続的な運用をしっかりサポート",
      maint_f_domain: "ドメイン更新サポート",
      maint_f_edit_1: "更新依頼対応 (月1回)",
      maint_f_edit_3: "更新依頼対応 (月3回)",
      maint_f_edit_5: "更新依頼対応 (月5回)",
      maint_f_consult: "サイト公開後の運用相談",
      maint_f_priority: "更新依頼優先対応",
      maint_f_priority_highest: "更新依頼最優先対応",
      maint_f_layout: "軽微なレイアウト調整 (月1回)",
      maint_note:
        "※更新依頼には、既存ページ内のテキスト・画像・メンバー情報・スポンサー情報・大会実績・ニュース・SNSリンク等の追加・修正・削除が含まれます。新規ページ作成・新機能追加・アニメーション追加・変更・大幅なデザイン変更・仕様変更は対象外です。",
      opt_title: "保守契約なしでも安心！単発更新オプション",
      th_content: "更新内容",
      th_example: "内容例",
      th_price: "料金(税込)",
      opt_1_name: "軽微な更新",
      opt_1_desc: "テキスト修正・リンク変更・SNS変更",
      opt_2_name: "通常更新",
      opt_2_desc: "画像差し替え・メンバー追加・スポンサー追加・大会実績更新",
      opt_3_name: "デザイン・レイアウト調整",
      opt_3_desc: "余白・ボタン位置・色変更など",
      opt_4_name: "新規ページ制作",
      opt_4_desc: "メンバー一覧ページ追加等",
      opt_5_name: "機能追加・アニメーション",
      opt_5_desc: "フォーム追加・アニメーション追加・JavaScript開発",
      opt_estimate_ind: "個別見積 (¥8,000〜 / ページ)",
      opt_estimate: "個別見積",
      specs_subtitle: "SPECIFICATIONS",
      specs_title: "全プラン標準搭載の基本機能",
      spec_1_title: "1. スマホ特化（レスポンシブ対応）",
      spec_1_desc:
        "多くのユーザーがスマートフォンで閲覧することを想定し、画面サイズに合わせたレスポンシブデザインを全プラン標準で対応します。",
      spec_2_title: "2. 高速・低コストなサイト運用",
      spec_2_desc:
        "Vercelの無料プランを活用し、ホスティング費用を抑えながら高速かつ快適にサイトを運用できます。",
      spec_3_title: "3. お問い合わせ窓口の構築",
      spec_3_desc:
        "お仕事、取材、コラボ等に直結するフォーム（Formspree）を設置。必要な情報を整理して受け取れるため、スムーズなやり取りにつながります。",
      spec_4_title: "4. 独自ドメイン取得サポート",
      spec_4_desc:
        "チーム専用の独自ドメイン取得・設定をサポートします。設定作業は制作費に含まれており、スムーズな公開をお手伝いします。（ドメイン取得費は実費）",
      proc_subtitle: "TIMELINE",
      proc_title: "ご依頼からホームページ公開までのプロセス",
      step_1_title: "ヒアリング",
      step_1_desc: "チームの理念や目的、ご要望をお伺いします。",
      step_2_title: "見積り・プラン確定",
      step_2_desc: "ご要望に合わせた制作内容・お見積りをご提案します。",
      step_3_title: "ご契約",
      step_3_desc:
        "制作内容をご確認いただき、正式にご契約後、制作を開始いたします。",
      step_4_title: "デザインご提案",
      step_4_desc: "サイトデザインや構成をご確認いただきます。",
      step_5_title: "制作開始",
      step_5_desc: "ホームページの制作・実装を進めます。",
      step_6_title: "確認・修正",
      step_6_desc: "完成内容をご確認いただき、必要に応じて修正いたします。",
      step_7_title: "リリース！",
      step_7_desc:
        "ホームページを公開し、ご希望に応じて独自ドメインの設定を行います。",
      step_8_title: "サポート",
      step_8_desc: "公開後も保守プランに応じた更新・運用をサポートいたします。",
      arch_subtitle: "ARCHITECTURE",
      arch_title: "制作したサイトは「お客様の大切な資産」です",
      arch_desc:
        "制作会社によっては、制作会社名義のサーバーやアカウントで運用するケースがあり、契約終了時に移行作業が必要になることがあります。NEXIS Labsでは、お客様自身のアカウントで制作・運用するため、管理権限はお客様に安全に残ります。",
      arch_item_1_title: "1. GitHubアカウント",
      arch_item_1_desc:
        "サイトのソースコードを保管・管理するための場所です。万が一の制作会社変更時でも、お客様自身で管理を続けられます。",
      arch_item_2_title: "2. Vercelプラットフォーム",
      arch_item_2_desc:
        "高速かつ安全性に配慮された最新のクラウドホスティング。無料プランでも十分快適にサイト運用が可能です。",
      arch_item_3_title: "3. 独自ドメイン",
      arch_item_3_desc:
        "ドメインはお客様ご自身で契約・管理いただくため、契約終了後も変わらず継続してご利用いただけます。",
      faq_subtitle: "FAQ",
      faq_title: "よくあるご質問",
      faq_q1: "Q. 専門知識が全く無いのですが平気ですか？",
      faq_a1:
        "A. まったく問題ございません！専門用語を噛み砕き、お客様の目線に合わせてヒアリングを行います。GitHubやVercelなどの各種登録・設定作業も、リモートサポートを通じて丁寧にご案内いたします。",
      faq_q2: "Q. スポンサーがまだいない段階でも作る価値はありますか？",
      faq_a2:
        "A. むしろ「スポンサーがいない今こそ」重要です。公式の受け皿を用意しておくことで、企業と接触する際や実績をSNS以外で伝える際、圧倒的に有利に動くことができます。信頼性を高める第一歩になります。",
      faq_q3: "Q. 写真や素材がまだありません。",
      faq_a3:
        "A. チームカラーや簡単なテキスト概要が決まっていれば制作可能です。画像素材の選定や全体デザインについてもご相談いただけますので、まずはお気軽にお問い合わせください。",
      faq_q4: "Q. 途中でプランを変更することはできますか？",
      faq_a4:
        "A. 可能です。最初のお打ち合わせ・ヒアリング後、制作開始前であればプラン変更にも柔軟に対応いたします。",
      faq_q5: "Q. 制作後に自分たちで更新することは可能ですか？",
      faq_a5:
        "A. 簡単な更新方法については、ご希望に応じてご案内いたします。コードの編集などが難しい場合は、弊社の保守プランや単発更新サービスもご利用いただけます。",
      faq_q6: "Q. なぜGitHubとVercelのアカウント登録が必要なのですか？",
      faq_a6:
        "A. お客様名義のアカウントにソースコードを紐付け、ホスティングすることで、万が一サポート契約が終了した場合でも、お客様ご自身で独立してホームページを永久に管理・運用できるようにするためです。",
      contact_subtitle: "GET STARTED",
      contact_title: "あなたのチームの「価値」を、<br>もっと多くの人へ。",
      contact_desc:
        "まずは無料相談・ヒアリングからお気軽にご相談ください。チームの魅力を最大限に伝えるホームページを、一緒に作り上げます。",
      formspree_label: "Formspree フォーム ID (カスタム設定・開発用)：",
      form_name_label: "お名前 / 代表者名",
      form_email_label: "メールアドレス",
      form_plan_label: "ご希望の制作プラン",
      form_plan_placeholder: "選択してください",
      form_plan_custom: "その他 / 相談して決める",
      form_discord_label: "Discord ユーザーID (任意)",
      form_msg_label: "お問い合わせ内容・チーム概要",
      form_submit_btn: "メールでお問い合わせ",
      discord_direct_txt: "または Discordで直接ご相談も可能です",
      footer_desc: "ゲームチームの「価値」を最大化するホームページ制作",
      footer_hours: "受付時間：平日 18:00〜22:00 / 土日 9:00〜18:00",
      modal_success_title: "送信完了",
      modal_success_text:
        "お問い合わせの送信が完了しました。担当者より折り返しご連絡いたします。",
      modal_error_title: "400 Error",
      modal_error_text: "処理が実行できませんでした。",
      modal_close: "閉じる",
    },
    en: {
      nav_why_us: "Why Us",
      nav_advantages: "Advantages",
      nav_plans: "Plans",
      nav_specs: "Features",
      nav_process: "Process",
      nav_faq: "FAQ",
      nav_contact_btn: "Get Quote",
      sidebar_why_us: "Why Us",
      sidebar_advantages: "Advantages",
      sidebar_plans: "Plans",
      sidebar_specs: "Features",
      sidebar_process: "Process",
      sidebar_faq: "FAQ",
      sidebar_contact: "Contact & Consultation",
      hero_badge: "ESPORTS WEB SERVICE",
      hero_title_sub: "Esports & Gaming Team Website Production",
      hero_title_main: "Don't just be strong.<br>Be unforgettable.",
      hero_desc:
        "Incorporate cyberpunk, futuristic, neon dark themes inspired by major games like VALORANT and APEX. We build stunning websites directly optimized for sponsors and recruitment.",
      hero_cta_plans: "Explore Plans",
      hero_cta_contact: "Get Consultation",
      hero_target_title: "Target Audience",
      target_badge_1: "Esports Rosters",
      target_badge_2: "Gaming Communities",
      target_badge_3: "Student & Amateurs",
      target_badge_4: "Content Creators",
      why_subtitle: "ANALYSIS",
      why_title: "Why Does an Esports Team Need a Website Now?",
      flow_label: "FLOW MEDIA",
      flow_subtitle: "Transient Information (SNS & Discord)",
      flow_point_1:
        "Tournament achievements get buried deep inside fast-moving timelines.",
      flow_point_2:
        "Newcomers struggle to locate baseline info and core activities quickly.",
      flow_point_3:
        "Limited layout frameworks to showcase achievements beautifully to sponsors.",
      flow_summary:
        "SNS is outstanding for viral marketing and direct messaging. However, because content scrolls away, it is not optimized to store team values permanently for incoming business partners.",
      stock_label: "STOCK MEDIA",
      stock_subtitle: "Evergreen Information & Trust (Official Site)",
      stock_point_1:
        "Organize and archive your tournament history and roster details permanently.",
      stock_point_2:
        "Acts as a central business deck that explains your team's value to potential sponsors.",
      stock_point_3:
        "Designed so recruits, opponents, and media can easily access whatever they need.",
      stock_summary:
        "Consolidating all assets into a dedicated home gives you a solid foundation to construct your branding, continuously conveying your value to the global gaming industry.",
      adv_subtitle: "ADVANTAGE",
      adv_title: "3 Key Advantages of Having a Website",
      adv_merit_1_title: "① Enhanced<br>Sponsor Appeal",
      adv_merit_1_desc:
        "Convey your team's values and structure clearly. Provide designated sponsor spaces, clean contact forms, and structured histories that simplify business negotiations.",
      adv_merit_2_title: "② Roster<br>Recruitment & Bios",
      adv_merit_2_desc:
        "Show exactly who is in the team and what activities you host beforehand. Lowers the barrier for applicants and conveys the team's atmosphere.",
      adv_merit_3_title: "③ Enriching<br>Fan Outreach",
      adv_merit_3_desc:
        "Provide fans who find you on SNS with detailed profiles, stream links, and archives. Let them dive deeper into your universe.",
      design_subtitle: "DESIGN FRAMEWORK",
      design_title: "World-building Web Design<br>That Dominates",
      design_desc_1:
        "Embody the near-future cyber aesthetics of VALORANT, APEX, and League of Legends. We craft premium dark themes and glowing borders tailored to highlight your brand.",
      design_desc_2:
        "Based on dark cyber themes popular in the gaming industry, we propose a completely custom interface built around your team's colors.",
      plans_subtitle: "PRICING PLANS",
      plans_title: "Select from 3 Plans Tailored to Your Stage",
      plan_light_target: "Best for new teams seeking quick presence",
      plan_light_name: "Light Plan",
      plan_light_pages: "Single landing page layout",
      plan_light_content: "Basic info, SNS, Member bios",
      plan_light_integration: "Social links placement",
      plan_light_period: "Approx. 1-2 weeks",
      plan_standard_target: "Best for active teams seeking recruitment",
      plan_standard_name: "Standard Plan",
      plan_standard_pages: "3-5 pages with sub-pages",
      plan_standard_content: "Achievements, Recruitment, News",
      plan_standard_integration: "Social feed embedding",
      plan_standard_period: "Approx. 2-3 weeks",
      plan_premium_target: "Best for elite competitive organizations",
      plan_premium_name: "Premium Plan",
      plan_premium_pages: "5+ pages, customizable/expandable",
      plan_premium_content: "Fully customized structures",
      plan_premium_integration: "Custom external APIs/integrations",
      plan_premium_period: "Approx. 3-4 weeks",
      feature_pages: "Structure:",
      feature_content: "Content:",
      feature_integration: "Social integration:",
      feature_form: "Contact Form:",
      feature_period: "Speed:",
      feature_none: "None",
      feature_form_included: "Form Included",
      feature_form_custom: "Custom fields form",
      plan_cta_select: "Consult this plan",
      plan_disclaimer:
        "* All plans can be expanded with more pages or custom features later. * Dev speed varies with workload.",
      badge_recommended: "Recommended",
      calc_title: "⌨ Quick Pricing Simulator",
      calc_subtitle:
        "Select a plan and add-ons to instantly calculate your estimate.",
      calc_label_plan: "1. Select Base Plan",
      calc_label_maint: "2. Select Monthly Maintenance",
      calc_label_opts: "3. Choose Add-on Options",
      calc_opt_page: "Add New Page (+¥8,000/page)",
      calc_opt_custom: "Design Customisation (+¥5,000~)",
      calc_opt_integration: "Feature Additions & API (+¥10,000~)",
      calc_est_total: "ESTIMATED TOTAL",
      calc_tax_incl: "(Tax Incl.)",
      calc_break_init: "Initial Cost:",
      calc_break_maint: "Maintenance Cost:",
      calc_apply_btn: "Inquire with this setup",
      maint_subtitle: "MAINTENANCE",
      maint_title: "Worry-Free Monthly Maintenance Plans",
      maint_desc:
        "Delegate domain management, content updates, and troubleshooting to the pros after launch. Discounts available for annual contracts.",
      maint_min_name: "Basic Keep Alive",
      maint_std_name: "Full Recommended Plan",
      maint_prem_name: "Advanced Roster Support",
      maint_f_domain: "Domain renewal support",
      maint_f_edit_1: "Content updates (1/month)",
      maint_f_edit_3: "Content updates (3/month)",
      maint_f_edit_5: "Content updates (5/month)",
      maint_f_consult: "Post-launch consulting",
      maint_f_priority: "Priority support queue",
      maint_f_priority_highest: "Highest priority queue",
      maint_f_layout: "Minor layout adjustments (1/mo)",
      maint_note:
        "* Content updates cover swapping text, images, rosters, sponsors, and news. Adding new pages, new systems, or custom coding is excluded.",
      opt_title: "No-contract pay-as-you-go update menus",
      th_content: "Update Scope",
      th_example: "Examples",
      th_price: "Cost (Tax Incl.)",
      opt_1_name: "Minor Tweaks",
      opt_1_desc: "Text edits, links swap, social links modification",
      opt_2_name: "Regular Updates",
      opt_2_desc: "Image swaps, roster adding, sponsor slot add, news update",
      opt_3_name: "Layout Adjustments",
      opt_3_desc: "Padding adjustments, button layout shifts, color changes",
      opt_4_name: "New Page Production",
      opt_4_desc: "Adding roster indexes or separate custom pages",
      opt_5_name: "Advanced Dev & Scripts",
      opt_5_desc: "Custom Forms, animation injection, JavaScript coding",
      opt_estimate_ind: "Quote (¥8,000+ / page)",
      opt_estimate: "Custom Quote",
      specs_subtitle: "SPECIFICATIONS",
      specs_title: "Standard Features on Every Plan",
      spec_1_title: "1. Mobile responsive",
      spec_1_desc:
        "Optimized for mobile viewports, ensuring beautiful rendering across smartphones and tablet dimensions.",
      spec_2_title: "2. Fast & Low Cost Hosting",
      spec_2_desc:
        "Utilize Vercel's free tier, maintaining rapid speeds and clean connections with zero baseline hosting costs.",
      spec_3_title: "3. Clean Contact Gateways",
      spec_3_desc:
        "Secure Formspree email pipelines built directly into your website for smooth partnership inquiries.",
      spec_4_title: "4. Custom Domain Setup Support",
      spec_4_desc:
        "We support you to buy and register your custom team domain, linking it directly to Vercel (Domain fees billed directly).",
      proc_subtitle: "TIMELINE",
      proc_title: "Step-by-step to Launching Your Website",
      step_1_title: "Hearing & Briefing",
      step_1_desc: "We discuss your team goals, designs, and specifications.",
      step_2_title: "Plan & Proposal",
      step_2_desc: "We align on quotes and structural concepts.",
      step_3_title: "Agreement",
      step_3_desc:
        "We sign the contract and immediately trigger coding processes.",
      step_4_title: "Design Draft",
      step_4_desc: "You check design visuals and grid structures.",
      step_5_title: "Development",
      step_5_desc: "We build and code the components and styling.",
      step_6_title: "Review & Tweaks",
      step_6_desc: "You test the live prototype and we apply tweaks.",
      step_7_title: "Release!",
      step_7_desc: "We launch the live website and map custom domain DNS.",
      step_8_title: "Support",
      step_8_desc: "Continuous updates and maintenance support.",
      arch_subtitle: "ARCHITECTURE",
      arch_title: "Your Website, Fully Under Your Ownership",
      arch_desc:
        "Some agencies register servers under their own names, causing lock-ins. NEXIS Labs deploys all code under your own client credentials, giving you complete independence.",
      arch_item_1_title: "1. GitHub Repository",
      arch_item_1_desc:
        "Where your source code lives. You maintain full ownership of this archive, allowing easy developer swaps if needed.",
      arch_item_2_title: "2. Vercel Hosting Platform",
      arch_item_2_desc:
        "Secure cloud serverless platform. Free tier offers outstanding speeds and zero monthly fees.",
      arch_item_3_title: "3. Custom Domains",
      arch_item_3_desc:
        "You contract domains directly, guaranteeing you retain brand control even after our support ends.",
      faq_subtitle: "FAQ",
      faq_title: "Frequently Asked Questions",
      faq_q1: "Q. Do I need advanced coding knowledge?",
      faq_a1:
        "A. Not at all. We handle all integrations and walk you through setting up GitHub and Vercel accounts via screen share support.",
      faq_q2: "Q. Is it worth making a site without active sponsors?",
      faq_a2:
        "A. Absolutely. Having an official hub before approaching sponsors dramatically improves your professional credibility during pitches.",
      faq_q3: "Q. What if we do not have photos or graphic assets yet?",
      faq_a3:
        "A. We can initiate coding with placeholders and assist you in selecting fonts, colors, and layout aesthetics.",
      faq_q4: "Q. Can we swap plans mid-way?",
      faq_a4:
        "A. Yes. You can upgrade or downgrade plans flexibly before actual frontend development commences.",
      faq_q5: "Q. Can we edit the site contents ourselves after launch?",
      faq_a5:
        "A. Yes, we provide basic update guides. For complex adjustments, you can book updates via our maintenance menus.",
      faq_q6: "Q. Why must we register GitHub and Vercel accounts?",
      faq_a6:
        "A. Registering credentials under your name guarantees you keep full asset control, preventing reliance on us for site hosting.",
      contact_subtitle: "GET STARTED",
      contact_title: "Share Your Team's Story<br>with the World.",
      contact_desc:
        "Get started with a free briefing session. We'll outline and engineer a home built to showcase your team's value.",
      formspree_label: "Formspree Form ID (For Dev/Custom settings):",
      form_name_label: "Your Name / Roster Representative",
      form_email_label: "Email Address",
      form_plan_label: "Selected Production Plan",
      form_plan_placeholder: "Choose a plan",
      form_plan_custom: "Others / Consult first",
      form_discord_label: "Discord User ID (Optional)",
      form_msg_label: "Inquiry Content & Team Briefing",
      form_submit_btn: "Send Inquiry Mail",
      discord_direct_txt: "Or talk directly to our team via Discord",
      footer_desc: "Esports gaming site production maximizing team value.",
      footer_hours: "Hours: Weekdays 18:00-22:00 / Weekends 9:00-18:00",
      modal_success_title: "Success",
      modal_success_text:
        "Your inquiry has been sent successfully. We will get in touch with you shortly.",
      modal_error_title: "400 Error",
      modal_error_text: "Process could not be executed.",
      modal_close: "Close",
    },
  };

  let currentLang = localStorage.getItem("nexis_lang") || "ja";

  const applyLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem("nexis_lang", lang);

    // Toggle active state on buttons
    if (lang === "ja") {
      select("#lang-ja").classList.add("active");
      select("#lang-en").classList.remove("active");
    } else {
      select("#lang-en").classList.add("active");
      select("#lang-ja").classList.remove("active");
    }

    // Apply translations smoothly with a quick fade
    const translatableElements = selectAll("[data-translate]");
    translatableElements.forEach((el) => {
      const key = el.dataset.translate;
      if (translationDict[lang] && translationDict[lang][key]) {
        // Handle input placeholders and textareas separately
        if (el.tagName === "INPUT" && el.type === "text") {
          // If it's a placeholder, update placeholder
          if (key === "form_name_placeholder") {
            el.placeholder = lang === "ja" ? "例：山田 太郎" : "e.g. John Doe";
          }
        } else if (el.tagName === "INPUT" && el.type === "email") {
          el.placeholder =
            lang === "ja" ? "例：yamada@example.com" : "e.g. john@example.com";
        } else if (el.tagName === "TEXTAREA") {
          el.placeholder =
            lang === "ja"
              ? "チームの活動内容や、現在の悩みなどをご自由にご記入ください。"
              : "Write about your team activities, roster, and details...";
        } else {
          const val = translationDict[lang][key];
          if (val.includes("<br>")) {
            el.textContent = "";
            const parts = val.split("<br>");
            parts.forEach((part, index) => {
              const span = document.createElement("span");
              span.style.display = "inline-block";
              span.textContent = part;
              el.appendChild(span);
              if (index < parts.length - 1) {
                el.appendChild(document.createElement("br"));
              }
            });
          } else {
            el.textContent = val;
          }
        }
      }
    });

    // Re-validate setups
    setupInteractives();
  };

  // Toggle button actions
  if (langSwitchBtn) {
    langSwitchBtn.addEventListener("click", () => {
      const targetLang = currentLang === "ja" ? "en" : "ja";
      applyLanguage(targetLang);
    });
  }

  // Initial lang application
  applyLanguage(currentLang);

  // Security audit: hide endpoint simulator in production to prevent data exfiltration redirects
  if (
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    const devEndpointSetup = select(".form-endpoint-setup");
    if (devEndpointSetup) devEndpointSetup.style.display = "none";
  }

  // ==========================================================================
  // 11. Dual-Layer Form Validation & Formspree Submit Processing
  // ==========================================================================
  const inquiryForm = select("#inquiry-form");
  const formSubmitBtn = select("#form-submit-btn");
  const formspreeIdInput = select("#formspree-id");

  // Input Sanitization helper to prevent XSS vulnerability (HTML injection)
  const sanitizeHTML = (str) => {
    if (typeof str !== "string") return str;
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
  };

  // Custom Cyber Modals
  const modalSuccess = select("#modal-success");
  const modalError = select("#modal-error");
  const modalErrorSubtext = select("#modal-error-subtext");

  const openModal = (modal) => {
    if (modal) {
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("lock-scroll");
    }
  };

  const closeModal = (modal) => {
    if (modal) {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lock-scroll");
    }
  };

  // Bind close buttons
  const modalCloseButtons = selectAll(".modal-close-btn");
  modalCloseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.dataset.closeModal;
      closeModal(select(`#${modalId}`));
    });
  });

  // Close modals on clicking overlay backdrop
  const modalOverlays = selectAll(".custom-modal-overlay");
  modalOverlays.forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Client-side Validation Engine
  const validateField = (input) => {
    const errorSpan = select(`#${input.id}-error`);
    if (!errorSpan) return true;

    let isValid = true;
    let errorMsg = "";

    const isJa = currentLang === "ja";

    if (input.required && (!input.value || !input.value.trim())) {
      isValid = false;
      errorMsg = isJa
        ? "このフィールドは入力必須です。"
        : "This field is required.";
    } else if (input.type === "email" && input.value.trim()) {
      const emailRegex =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
      if (!emailRegex.test(input.value.trim())) {
        isValid = false;
        errorMsg = isJa
          ? "有効なメールアドレスを入力してください。"
          : "Please enter a valid email address.";
      }
    }

    if (!isValid) {
      errorSpan.textContent = errorMsg;
      input.classList.add("invalid");
    } else {
      errorSpan.textContent = "";
      input.classList.remove("invalid");
    }

    return isValid;
  };

  if (inquiryForm) {
    const formInputs = inquiryForm.querySelectorAll(".form-input");

    formInputs.forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.classList.contains("invalid")) {
          validateField(input);
        }
      });
    });

    // Form Submit logic
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      let isFormValid = true;

      // 1. Dual checking - Local validation sweep
      formInputs.forEach((input) => {
        const isValid = validateField(input);
        if (!isValid) isFormValid = false;
      });

      // 2. Cloudflare Turnstile token validation check
      const turnstileResponse = inquiryForm.querySelector(
        '[name="cf-turnstile-response"]',
      );
      const turnstileErrorSpan = select("#turnstile-error");

      if (!turnstileResponse || !turnstileResponse.value) {
        isFormValid = false;
        if (turnstileErrorSpan) {
          turnstileErrorSpan.textContent =
            currentLang === "ja"
              ? "セキュリティ認証（Botチェック）を完了してください。"
              : "Please complete the Turnstile CAPTCHA.";
        }
      } else {
        if (turnstileErrorSpan) turnstileErrorSpan.textContent = "";
      }

      // If local validation fails, show error popup immediately (400 Equivalent)
      if (!isFormValid) {
        if (modalErrorSubtext) {
          modalErrorSubtext.textContent =
            currentLang === "ja"
              ? "入力内容、またはセキュリティ認証に不備があります。"
              : "Form inputs or Turnstile validation failed.";
        }
        openModal(modalError);
        return;
      }

      // 3. Communications validation check (Fetch to Formspree)
      formSubmitBtn.classList.add("submitting");
      formSubmitBtn.disabled = true;
      formInputs.forEach((input) => (input.disabled = true));

      // Formspree Form ID setup - Security-hardened: restrict custom override in production
      let formspreeId = "mlgvkqro";
      if (
        (window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1") &&
        formspreeIdInput
      ) {
        formspreeId = formspreeIdInput.value.trim() || "xqzgnpyw";
      }
      const endpoint = `https://formspree.io/f/${formspreeId}`;

      // Assemble Sanitized Form Data Payload
      const formData = new FormData();
      for (const [key, value] of new FormData(inquiryForm).entries()) {
        if (key === "_gotcha") {
          formData.append(key, value);
        } else if (typeof value === "string") {
          formData.append(key, sanitizeHTML(value.trim()));
        } else {
          formData.append(key, value);
        }
      }
      formData.append(
        "_subject",
        "NEXIS Labs - Esports Production Service Inquiry",
      );

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        // 4. Server-Side validation response check
        if (response.ok) {
          // Success popup
          openModal(modalSuccess);
          inquiryForm.reset();
          if (window.turnstile) {
            window.turnstile.reset("#turnstile-widget");
          }
          // Reset simulator totals
          calculateEstimate();
        } else {
          // 400 Bad Request / Formspree error responses
          const result = await response.json();
          const detailMsg = result.errors
            ? result.errors.map((err) => err.message).join(", ")
            : "Server validation failed.";
          throw new Error(detailMsg);
        }
      } catch (err) {
        // Communication Failure - Popup error
        if (modalErrorSubtext) {
          modalErrorSubtext.textContent = `${err.message || "Network connection error"}`;
        }
        openModal(modalError);

        if (window.turnstile) {
          window.turnstile.reset("#turnstile-widget");
        }
      } finally {
        formSubmitBtn.classList.remove("submitting");
        formSubmitBtn.disabled = false;
        formInputs.forEach((input) => (input.disabled = false));
      }
    });
  }

  // Failsafe: Ensure all reveal elements are visible if they didn't get the class after 800ms
  setTimeout(() => {
    selectAll(".reveal").forEach((el) => {
      if (!el.classList.contains("visible")) {
        el.classList.add("visible");
      }
    });
  }, 800);
});
