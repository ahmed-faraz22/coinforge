(() => {
  const section = document.querySelector(".favaroute");
  if (!section) return;

  const canAnimate = typeof gsap !== "undefined";
  const activeFaceEl = section.querySelector("[data-fav-active-face]");
  const progressWrap = section.querySelector("[data-fav-progress]");
  const stars = [...section.querySelectorAll(".progress-star")];
  const promptEl = section.querySelector("[data-fav-prompt]");
  const slideCta = section.querySelector(".slide-cta");
  const inner = section.querySelector(".favaroute-content-inner");

  const toast =
    document.querySelector(".hero-toast") ||
    (() => {
      const el = document.createElement("div");
      el.className = "hero-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
      return el;
    })();

  let toastTimer;
  let lastFace = null;
  let streak = 0;
  let locked = false;
  const batteryStates = ["", "is-low", "is-off"];
  let batteryIndex = 0;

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
    const timeEl = section.querySelector("[data-fav-time]");
    const meridiemEl = section.querySelector("[data-fav-meridiem]");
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

  function setProgress(count) {
    const lit = Math.max(0, Math.min(3, count));
    stars.forEach((star, i) => {
      const on = i < lit;
      star.classList.toggle("is-lit", on);
      if (canAnimate && on) {
        gsap.fromTo(
          star,
          { scale: 0.7, rotate: -12 },
          { scale: 1, rotate: 0, duration: 0.35, ease: "back.out(2)", overwrite: "auto" }
        );
      }
    });
    progressWrap?.setAttribute("aria-label", `Progress ${lit} of 3`);
  }

  function setActiveFace(face) {
    if (activeFaceEl) {
      activeFaceEl.textContent = face;
      if (canAnimate) {
        gsap.fromTo(
          activeFaceEl,
          { scale: 0.75, y: 8 },
          { scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", overwrite: "auto" }
        );
      }
    }

    slideCta?.classList.add("is-face-active");

    section.querySelectorAll("[data-fav-face-buttons] [data-face]").forEach((btn) => {
      const on = btn.dataset.face === face;
      btn.classList.toggle("is-pressed", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function resetChallenge(message) {
    lastFace = null;
    streak = 0;
    setProgress(0);
    if (message) showToast(message);
    if (promptEl) {
      promptEl.innerHTML = "<span>Press</span> the same button three times";
    }
    inner?.classList.remove("is-success");
  }

  function celebrateWin(face) {
    locked = true;
    if (promptEl) {
      promptEl.innerHTML = `<span>Nice!</span> Button ${face} unlocked`;
    }
    inner?.classList.add("is-success");
    showToast(`Completed with ${face}!`);

    if (canAnimate && slideCta) {
      gsap.fromTo(
        slideCta,
        { scale: 1 },
        { scale: 1.05, duration: 0.18, yoyo: true, repeat: 3, ease: "power2.inOut" }
      );
      gsap.fromTo(
        stars,
        { y: 0 },
        { y: -10, duration: 0.2, yoyo: true, repeat: 3, stagger: 0.05, ease: "power2.out" }
      );
    }

    setTimeout(() => {
      locked = false;
      resetChallenge("Try another button");
    }, 1800);
  }

  function handleFace(face) {
    if (locked) return;
    const key = String(face || "").toUpperCase();
    if (!["A", "B", "C", "D"].includes(key)) return;

    setActiveFace(key);

    if (key === lastFace) {
      streak += 1;
    } else {
      lastFace = key;
      streak = 1;
    }

    setProgress(streak);
    showToast(`${key} × ${streak}`);

    if (streak >= 3) {
      celebrateWin(key);
    }
  }

  // Face buttons
  section.querySelectorAll("[data-fav-face-buttons] [data-face]").forEach((btn) => {
    btn.addEventListener("click", () => {
      pressPop(btn);
      handleFace(btn.dataset.face);
    });
  });

  // Keyboard when section is near viewport
  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (!["a", "b", "c", "d"].includes(key)) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    if (!inView) return;

    handleFace(key.toUpperCase());
  });

  // Pagination
  section.querySelectorAll("[data-fav-pagination]").forEach((group) => {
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
  const statusItems = section.querySelectorAll('[data-fav-action="status"]');
  statusItems.forEach((item) => {
    item.addEventListener("click", () => {
      statusItems.forEach((el) => {
        el.classList.remove("is-active");
        el.setAttribute("aria-pressed", "false");
      });
      item.classList.add("is-active");
      item.setAttribute("aria-pressed", "true");
      pressPop(item);
      const label =
        item.querySelector("h4")?.textContent?.replace(/\s+/g, " ").trim() ||
        item.querySelector("h5")?.textContent ||
        "Status";
      showToast(label);
    });
  });

  section.addEventListener("click", (event) => {
    const target = event.target.closest("[data-fav-action]");
    if (!target || !section.contains(target)) return;

    const action = target.dataset.favAction;

    switch (action) {
      case "minus":
      case "plus": {
        target.classList.add("is-active");
        pressPop(target);
        showToast(action === "plus" ? "Plus" : "Minus");
        setTimeout(() => target.classList.remove("is-active"), 400);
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

      default:
        break;
    }
  });

  setProgress(0);
})();
