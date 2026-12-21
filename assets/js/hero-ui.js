(() => {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const content = hero.querySelector(".hero-content");
  const dino = hero.querySelector("[data-hero-dino]");
  const activeFaceEl = hero.querySelector("[data-active-face]");
  const activeFaceLabelEl = hero.querySelector("[data-active-face-label]");
  const slideCta = hero.querySelector('[data-hero-action="start"]');
  const playBtn = hero.querySelector('[data-hero-action="play-toggle"]');
  const settingsBtn = hero.querySelector('[data-hero-action="settings"]');
  const volumePopover = hero.querySelector("#hero-volume-popover");
  const volumeSlider = hero.querySelector("[data-volume-slider]");
  const volumeValue = hero.querySelector("[data-volume-value]");

  const toast = document.createElement("div");
  toast.className = "hero-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);

  let toastTimer;
  let dinoTween;
  let activeFace = "A";
  const canAnimate = typeof gsap !== "undefined";

  // Royalty-free demo track (SoundHelix)
  const music = new Audio(
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  );
  music.loop = true;
  music.preload = "auto";
  music.volume = 0.45;

  function setVolume(percent) {
    const pct = Math.max(0, Math.min(100, Number(percent) || 0));
    music.volume = pct / 100;
    if (volumeSlider) {
      volumeSlider.value = String(pct);
      volumeSlider.style.setProperty("--volume-pct", `${pct}%`);
    }
    if (volumeValue) {
      volumeValue.textContent = `${pct}%`;
    }
  }

  function openVolumePopover() {
    if (!volumePopover || !settingsBtn) return;
    volumePopover.hidden = false;
    settingsBtn.classList.add("is-active");
    settingsBtn.setAttribute("aria-expanded", "true");
    volumeSlider?.focus({ preventScroll: true });
  }

  function closeVolumePopover() {
    if (!volumePopover || !settingsBtn) return;
    volumePopover.hidden = true;
    settingsBtn.classList.remove("is-active");
    settingsBtn.setAttribute("aria-expanded", "false");
  }

  function toggleVolumePopover() {
    if (!volumePopover) return;
    if (volumePopover.hidden) openVolumePopover();
    else closeVolumePopover();
  }

  setVolume(45);
  volumeSlider?.addEventListener("input", (event) => {
    setVolume(event.target.value);
  });

  document.addEventListener("pointerdown", (event) => {
    if (!volumePopover || volumePopover.hidden) return;
    const wrap = hero.querySelector(".settings-wrap");
    if (wrap && !wrap.contains(event.target)) {
      closeVolumePopover();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeVolumePopover();
  });

  const faceMeta = {
    A: { label: "Start", toast: "Attack!" },
    B: { label: "Shield", toast: "Shield up!" },
    X: { label: "Special", toast: "Special move!" },
    Y: { label: "Jump", toast: "Jump!" },
  };

  function showToast(message) {
    toast.textContent = message;
    clearTimeout(toastTimer);

    if (canAnimate) {
      gsap.fromTo(
        toast,
        { autoAlpha: 0, y: 12, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out", overwrite: true }
      );
      toastTimer = setTimeout(() => {
        gsap.to(toast, {
          autoAlpha: 0,
          y: 10,
          scale: 0.96,
          duration: 0.25,
          ease: "power2.in",
        });
      }, 1600);
      return;
    }

    toast.style.opacity = "1";
    toast.style.transform = "translateY(0) scale(1)";
    toastTimer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px) scale(0.96)";
    }, 1600);
  }

  function pressPop(el) {
    if (!canAnimate || !el) return;
    gsap.fromTo(
      el,
      { scale: 0.9 },
      { scale: 1, duration: 0.35, ease: "elastic.out(1, 0.45)", overwrite: "auto" }
    );
  }

  function updateClock() {
    const timeEl = hero.querySelector("[data-hero-time]");
    const meridiemEl = hero.querySelector("[data-hero-meridiem]");
    if (!timeEl || !meridiemEl) return;

    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const meridiem = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    timeEl.textContent = `${hours}:${minutes}`;
    meridiemEl.textContent = meridiem;
  }

  updateClock();
  setInterval(updateClock, 30000);

  function setPlayUi(isPlaying) {
    if (!playBtn) return;
    const icon = playBtn.querySelector("i");
    playBtn.classList.toggle("is-playing", isPlaying);
    playBtn.setAttribute("aria-pressed", String(isPlaying));
    playBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
    if (icon) {
      icon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
    }
  }

  async function toggleMusic() {
    try {
      if (music.paused) {
        await music.play();
        setPlayUi(true);
        showToast("Music on");
      } else {
        music.pause();
        setPlayUi(false);
        showToast("Music paused");
      }
    } catch (err) {
      setPlayUi(false);
      showToast("Music blocked — try again");
    }
  }

  music.addEventListener("play", () => setPlayUi(true));
  music.addEventListener("pause", () => setPlayUi(false));
  music.addEventListener("ended", () => setPlayUi(false));

  function setActiveFace(face) {
    activeFace = face;
    const meta = faceMeta[face] || faceMeta.A;

    if (activeFaceEl) {
      activeFaceEl.textContent = face;
      if (canAnimate) {
        gsap.fromTo(
          activeFaceEl,
          { scale: 0.7, y: 8 },
          { scale: 1, y: 0, duration: 0.35, ease: "back.out(2)", overwrite: "auto" }
        );
      }
    }

    if (activeFaceLabelEl) {
      activeFaceLabelEl.textContent = meta.label;
    }

    if (slideCta) {
      slideCta.classList.remove("is-face-a", "is-face-b", "is-face-x", "is-face-y", "is-face-active");
      slideCta.classList.add(`is-face-${face.toLowerCase()}`, "is-face-active");
      slideCta.setAttribute("aria-label", `${meta.label} (${face})`);
    }

    hero.querySelectorAll("[data-hero-face-buttons] [data-face]").forEach((btn) => {
      const on = btn.dataset.face === face;
      btn.classList.toggle("is-pressed", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function playDinoAnim(face) {
    if (!canAnimate || !dino) return;

    dinoTween?.kill();
    gsap.set(dino, { x: 0, y: 0, rotate: 0, scale: 1, scaleX: 1, scaleY: 1 });

    const tl = gsap.timeline({
      defaults: { overwrite: "auto" },
      onComplete: () => {
        gsap.set(dino, { x: 0, y: 0, rotate: 0, scale: 1, scaleX: 1, scaleY: 1 });
      },
    });

    switch (face) {
      case "A":
        // Slam / attack
        tl.to(dino, { scaleY: 0.82, scaleX: 1.12, duration: 0.12, ease: "power2.in" })
          .to(dino, { y: -70, scaleY: 1.12, scaleX: 0.9, duration: 0.22, ease: "power2.out" })
          .to(dino, { y: 0, scaleY: 0.88, scaleX: 1.1, duration: 0.18, ease: "power3.in" })
          .to(dino, { scaleY: 1, scaleX: 1, duration: 0.35, ease: "elastic.out(1, 0.45)" });
        break;
      case "B":
        // Shield shake
        tl.to(dino, { scale: 0.92, duration: 0.1 })
          .to(dino, {
            x: "+=14",
            duration: 0.05,
            yoyo: true,
            repeat: 7,
            ease: "none",
          })
          .to(dino, { scale: 1.08, duration: 0.15 })
          .to(dino, { scale: 1, x: 0, duration: 0.3, ease: "elastic.out(1, 0.5)" });
        break;
      case "X":
        // Spin special
        tl.to(dino, { rotate: 360, scale: 1.12, duration: 0.55, ease: "power2.inOut" })
          .to(dino, { scale: 1, duration: 0.25, ease: "back.out(2)" })
          .set(dino, { rotate: 0 });
        break;
      case "Y":
        // Jump
        tl.to(dino, { scaleY: 0.85, scaleX: 1.1, duration: 0.1 })
          .to(dino, { y: -110, scaleY: 1.08, scaleX: 0.94, rotate: -8, duration: 0.32, ease: "power2.out" })
          .to(dino, { y: -110, rotate: 8, duration: 0.12 })
          .to(dino, { y: 0, rotate: 0, scaleY: 0.9, scaleX: 1.08, duration: 0.28, ease: "power3.in" })
          .to(dino, { scaleY: 1, scaleX: 1, duration: 0.35, ease: "elastic.out(1, 0.45)" });
        break;
      default:
        break;
    }

    dinoTween = tl;
  }

  function triggerFace(face) {
    const key = String(face || "A").toUpperCase();
    if (!faceMeta[key]) return;
    setActiveFace(key);
    playDinoAnim(key);
    showToast(faceMeta[key].toast);
  }

  const menuLabels = {
    shop: "Shop",
    messages: "Messages",
    album: "Album",
    gamepad: "Games",
  };

  const batteryStates = ["", "is-low", "is-off"];
  let batteryIndex = 0;

  // Sidebar menu icons — exclusive active
  hero.querySelectorAll("[data-hero-menu] .menu-icon").forEach((btn) => {
    btn.addEventListener("click", () => {
      hero.querySelectorAll("[data-hero-menu] .menu-icon").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      pressPop(btn);
      showToast(menuLabels[btn.dataset.menu] || "Menu");
    });
  });

  // Pagination groups
  hero.querySelectorAll("[data-hero-pagination]").forEach((group) => {
    group.querySelectorAll(".current").forEach((dot) => {
      dot.addEventListener("click", () => {
        group.querySelectorAll(".current").forEach((d) => d.classList.remove("is-active"));
        dot.classList.add("is-active");
        pressPop(dot);
        showToast("Switched page");
      });
    });
  });

  // Status cards
  const statusItems = hero.querySelectorAll('[data-hero-action="status"]');
  statusItems.forEach((item) => {
    item.addEventListener("click", () => {
      statusItems.forEach((el) => {
        el.classList.remove("is-active");
        el.setAttribute("aria-pressed", "false");
      });
      item.classList.add("is-active");
      item.setAttribute("aria-pressed", "true");
      pressPop(item);
      const label = item.querySelector("h4")?.textContent?.replace(/\s+/g, " ").trim() || "Status";
      showToast(label);
    });
  });

  // Face buttons A/B/X/Y
  hero.querySelectorAll("[data-hero-face-buttons] [data-face]").forEach((btn) => {
    btn.addEventListener("click", () => {
      pressPop(btn);
      triggerFace(btn.dataset.face);
    });
  });

  // Keyboard support while hero is in view
  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === "a" || key === "b" || key === "x" || key === "y") {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      triggerFace(key.toUpperCase());
    }
  });

  hero.addEventListener("click", (event) => {
    const target = event.target.closest("[data-hero-action]");
    if (!target || !hero.contains(target)) return;

    const action = target.dataset.heroAction;

    switch (action) {
      case "play-toggle": {
        pressPop(target);
        toggleMusic();
        break;
      }

      case "wifi-toggle": {
        const off = target.classList.toggle("is-off");
        target.setAttribute("aria-pressed", String(!off));
        pressPop(target);
        showToast(off ? "Wi-Fi off" : "Wi-Fi on");
        break;
      }

      case "battery-toggle": {
        batteryIndex = (batteryIndex + 1) % batteryStates.length;
        target.classList.remove("is-low", "is-off");
        if (batteryStates[batteryIndex]) {
          target.classList.add(batteryStates[batteryIndex]);
        }
        target.setAttribute("aria-pressed", String(batteryIndex !== 2));
        pressPop(target);
        showToast(
          batteryIndex === 0 ? "Battery full" : batteryIndex === 1 ? "Battery low" : "Battery empty"
        );
        break;
      }

      case "start": {
        pressPop(target);
        triggerFace(activeFace || "A");
        break;
      }

      case "settings": {
        pressPop(target);
        toggleVolumePopover();
        break;
      }

      case "power": {
        const off = content?.classList.toggle("is-powered-off");
        target.classList.toggle("is-power-off", Boolean(off));
        target.setAttribute("aria-pressed", String(Boolean(off)));
        pressPop(target);
        if (off && !music.paused) {
          music.pause();
        }
        showToast(off ? "Console off" : "Console on");
        break;
      }

      case "home": {
        target.classList.add("is-active");
        pressPop(target);
        showToast("Home");
        setTimeout(() => target.classList.remove("is-active"), 500);
        break;
      }

      default:
        break;
    }
  });

  // Default active face under the dino
  setActiveFace("A");
})();
