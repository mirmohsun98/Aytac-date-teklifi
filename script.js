(() => {
  const step1 = document.getElementById("step-1");
  const step2 = document.getElementById("step-2");
  const step3 = document.getElementById("step-3");

  const btnNo = document.getElementById("btnNo");
  const btnNoSlot = document.getElementById("btnNoSlot");
  const btnOfCourse = document.getElementById("btnOfCourse");
  const btnBackToStep1 = document.getElementById("btnBackToStep1");
  const btnChangeDate = document.getElementById("btnChangeDate");
  const btnCopyReply = document.getElementById("btnCopyReply");

  const reactionText = document.getElementById("reactionText");
  const playfulHint = document.getElementById("playfulHint");
  const selectedDateDisplay = document.getElementById("selectedDateDisplay");
  const copyToast = document.getElementById("copyToast");
  const dateCards = document.querySelectorAll(".date-card");

  let selectedChoice = "elbette";
  let selectedDate = "14 Dekabr";
  let toastTimeout = null;
  let noDodgeCount = 0;
  let lastDodgeTime = 0;

  const defaultHint = 'Seçim sənindir... təbii ki, "Yox"u tuta bilsən 😉';
  const dodgeHints = [
    "Oops! Qaçdı 😜",
    "Kediciklər gözləyir, Yox demək olmaz 🐱🐾",
    "Yaxşı cəhd idi, amma tuta bilməzsən 🙈",
    "Sumqayıt-Zabrat-Bakı qatarı artıq yoldadır 🚂💨",
    'Təslim ol və "Əlbəttə çıxaram"a bas 🥰',
  ];

  /* ----------------------------------------
   * Ambient Floating Hearts Background
   * ---------------------------------------- */
  function createAmbientHearts() {
    const container = document.getElementById("floatingHearts");
    const symbols = ["💕", "💖", "🐾", "🐱", "🤍", "✨"];
    const count = window.innerWidth < 520 ? 12 : 20;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "bg-heart";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = `${14 + Math.random() * 16}px`;
      el.style.animationDuration = `${11 + Math.random() * 12}s`;
      el.style.animationDelay = `${-Math.random() * 18}s`;
      el.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
      container.appendChild(el);
    }
  }

  /* ----------------------------------------
   * Heart & Sparkle Confetti Canvas
   * ---------------------------------------- */
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationId = null;

  function getViewportSize() {
    if (window.visualViewport) {
      return {
        width: window.visualViewport.width,
        height: window.visualViewport.height,
      };
    }
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }

  function resizeCanvas() {
    const { width, height } = getViewportSize();
    canvas.width = width;
    canvas.height = height;
  }

  window.addEventListener("resize", resizeCanvas);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resizeCanvas);
  }
  resizeCanvas();

  function launchConfetti(intensity = 65) {
    const colors = ["#ff5d96", "#e63973", "#ff9ebb", "#ffd166", "#ffffff", "#f4978e"];
    const originX = canvas.width / 2;
    const originY = canvas.height * 0.44;

    for (let i = 0; i < intensity; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8.5;
      particles.push({
        x: originX + (Math.random() - 0.5) * 80,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        shape: Math.random() > 0.35 ? "heart" : "circle",
      });
    }

    if (!animationId) {
      animateConfetti();
    }
  }

  function drawHeart(ctx2d, x, y, size) {
    ctx2d.beginPath();
    const topCurveHeight = size * 0.3;
    ctx2d.moveTo(x, y + topCurveHeight);
    ctx2d.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx2d.bezierCurveTo(
      x - size / 2,
      y + (size + topCurveHeight) / 2,
      x,
      y + (size + topCurveHeight) / 1.1,
      x,
      y + size
    );
    ctx2d.bezierCurveTo(
      x,
      y + (size + topCurveHeight) / 1.1,
      x + size / 2,
      y + (size + topCurveHeight) / 2,
      x + size / 2,
      y + topCurveHeight
    );
    ctx2d.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx2d.closePath();
    ctx2d.fill();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter((p) => p.alpha > 0.02 && p.y < canvas.height + 40);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16; // gentle gravity
      p.vx *= 0.99;
      p.rotation += p.rotationSpeed;
      p.alpha -= 0.011;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "heart") {
        drawHeart(ctx, 0, -p.size / 2, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animationId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animationId = null;
    }
  }

  /* ----------------------------------------
   * Step Switching
   * ---------------------------------------- */
  function showStep(targetStep) {
    const allSteps = [step1, step2, step3];
    allSteps.forEach((step) => {
      if (step !== targetStep) {
        step.classList.remove("active");
        step.hidden = true;
      }
    });

    targetStep.hidden = false;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        targetStep.classList.add("active");
      });
    });
  }

  /* ----------------------------------------
   * Runaway "Yox" Button
   * ---------------------------------------- */
  function resetNoButton() {
    btnNo.classList.remove("is-running");
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.style.width = "";
    btnNo.style.height = "";
    btnNo.style.display = "";
    btnNo.hidden = false;
    if (btnNo.parentElement !== btnNoSlot) {
      btnNoSlot.appendChild(btnNo);
    }
    noDodgeCount = 0;
    playfulHint.textContent = defaultHint;
  }

  function hideNoButton() {
    btnNo.classList.remove("is-running");
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.style.width = "";
    btnNo.style.height = "";
    btnNo.style.display = "none";
    btnNo.hidden = true;
    if (btnNo.parentElement !== btnNoSlot) {
      btnNoSlot.appendChild(btnNo);
    }
  }

  function rectsOverlap(a, b, margin = 18) {
    return !(
      a.right + margin < b.left ||
      a.left - margin > b.right ||
      a.bottom + margin < b.top ||
      a.top - margin > b.bottom
    );
  }

  function dodgeNoButton(event) {
    if (step1.hidden) return;

    const now = Date.now();
    if (now - lastDodgeTime < 120) return;
    lastDodgeTime = now;

    const currentRect = btnNo.getBoundingClientRect();

    // Detach into body on first dodge so fixed coordinates are viewport-relative
    if (!btnNo.classList.contains("is-running")) {
      btnNo.style.width = `${currentRect.width}px`;
      btnNo.style.height = `${currentRect.height}px`;
      btnNo.style.left = `${currentRect.left}px`;
      btnNo.style.top = `${currentRect.top}px`;
      btnNo.classList.add("is-running");
      document.body.appendChild(btnNo);
      void btnNo.offsetWidth; // force initial paint for smooth slide
    }

    let pointerX = currentRect.left + currentRect.width / 2;
    let pointerY = currentRect.top + currentRect.height / 2;
    if (event) {
      if (event.touches && event.touches.length > 0) {
        pointerX = event.touches[0].clientX;
        pointerY = event.touches[0].clientY;
      } else if (typeof event.clientX === "number" && typeof event.clientY === "number") {
        pointerX = event.clientX;
        pointerY = event.clientY;
      }
    }

    const pad = 16;
    const width = currentRect.width;
    const height = currentRect.height;
    const { width: viewW, height: viewH } = getViewportSize();
    const maxX = Math.max(pad, viewW - width - pad);
    const maxY = Math.max(pad, viewH - height - pad);
    const yesRect = btnOfCourse.getBoundingClientRect();
    const minDistPointer = viewW < 450 ? 95 : 135;
    const minDistPrev = viewW < 450 ? 85 : 110;

    let bestX = pad;
    let bestY = pad;
    let bestScore = -Infinity;

    for (let i = 0; i < 45; i++) {
      const candX = pad + Math.random() * (maxX - pad);
      const candY = pad + Math.random() * (maxY - pad);
      const candRect = {
        left: candX,
        top: candY,
        right: candX + width,
        bottom: candY + height,
      };

      if (rectsOverlap(candRect, yesRect, 18)) continue;

      const centerX = candX + width / 2;
      const centerY = candY + height / 2;
      const distPointer = Math.hypot(centerX - pointerX, centerY - pointerY);
      const distPrev = Math.hypot(candX - currentRect.left, candY - currentRect.top);

      const score = Math.min(distPointer, 260) + Math.min(distPrev, 220);
      if (distPointer >= minDistPointer && distPrev >= minDistPrev) {
        bestX = candX;
        bestY = candY;
        bestScore = score;
        break;
      }

      if (score > bestScore) {
        bestScore = score;
        bestX = candX;
        bestY = candY;
      }
    }

    btnNo.style.left = `${Math.round(bestX)}px`;
    btnNo.style.top = `${Math.round(bestY)}px`;

    playfulHint.textContent = dodgeHints[Math.min(noDodgeCount, dodgeHints.length - 1)];
    noDodgeCount++;
  }

  btnNo.addEventListener("mouseenter", (e) => dodgeNoButton(e));
  btnNo.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "touch") dodgeNoButton(e);
  });
  btnNo.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    dodgeNoButton(e);
  });
  btnNo.addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
      dodgeNoButton(e);
    },
    { passive: false }
  );
  btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dodgeNoButton(e);
  });
  btnNo.addEventListener("focus", () => {
    btnNo.blur();
    dodgeNoButton();
  });

  // Also dodge when desktop pointer comes very close
  document.addEventListener("mousemove", (e) => {
    if (step1.hidden || btnNo.hidden) return;
    const rect = btnNo.getBoundingClientRect();
    const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
    const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
    if (Math.hypot(dx, dy) < 28) {
      dodgeNoButton(e);
    }
  });

  function clampNoButtonToViewport() {
    if (!btnNo.classList.contains("is-running") || btnNo.hidden) return;
    const rect = btnNo.getBoundingClientRect();
    const { width: viewW, height: viewH } = getViewportSize();
    const clampedX = Math.min(Math.max(16, rect.left), Math.max(16, viewW - rect.width - 16));
    const clampedY = Math.min(Math.max(16, rect.top), Math.max(16, viewH - rect.height - 16));
    btnNo.style.left = `${Math.round(clampedX)}px`;
    btnNo.style.top = `${Math.round(clampedY)}px`;
  }

  window.addEventListener("resize", clampNoButtonToViewport);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", clampNoButtonToViewport);
  }

  function handleYesClick(choice) {
    selectedChoice = choice;
    hideNoButton();
    reactionText.textContent = "Kediciklər artıq şad xəbəri eşitdi! 🐱🐾";
    launchConfetti(48);
    showStep(step2);
  }

  btnOfCourse.addEventListener("click", () => handleYesClick("elbette"));

  dateCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectedDate = card.dataset.date || "14 Dekabr";
      selectedDateDisplay.textContent = selectedDate;
      showStep(step3);
      launchConfetti(95);
      setTimeout(() => launchConfetti(45), 380);
    });
  });

  btnBackToStep1.addEventListener("click", () => {
    showStep(step1);
    resetNoButton();
  });

  btnChangeDate.addEventListener("click", () => {
    showStep(step2);
  });

  /* ----------------------------------------
   * Copy Reply Message for Sharing
   * ---------------------------------------- */
  btnCopyReply.addEventListener("click", async () => {
    const answerPrefix =
      selectedChoice === "elbette" ? "Əlbəttə çıxaram! 🥰" : "Hə! 💖";
    const message = `${answerPrefix} ${selectedDate} tarixini seçdim! Kediciklər və Sumqayıt-Zabrat-Bakı qatarı gözləsin 🐱🚂🤍✨`;

    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    copyToast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      copyToast.classList.remove("show");
    }, 3500);
  });

  /* ----------------------------------------
   * Cute Tap-for-Hearts on Final Screen
   * ---------------------------------------- */
  document.addEventListener("click", (e) => {
    if (step3.hidden || e.target.closest("button")) return;
    const heart = document.createElement("span");
    const icons = ["💖", "🤍", "💕", "✨", "🚂"];
    heart.className = "tap-heart";
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 950);
  });

  createAmbientHearts();
})();
