(() => {
  document.documentElement.classList.add("js-ready");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.remove("js-ready");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const pop = "back.out(1.7)";
  const slam = "back.out(2.2)";
  const soft = "power3.out";

  /* ---------- helpers ---------- */
  function floatIdle(targets, amp = 10, dur = 2.4) {
    gsap.to(targets, {
      y: `+=${amp}`,
      duration: dur,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      stagger: { each: 0.25, yoyo: true, repeat: -1 },
    });
  }

  /* ---------- Header + Hero boot sequence ---------- */
  const heroTl = gsap.timeline({ defaults: { ease: pop } });

  heroTl
    .from("header .logo", {
      scale: 0,
      rotate: -20,
      duration: 0.65,
    })
    .from(
      "header .menu li",
      {
        y: -40,
        opacity: 0,
        rotate: -8,
        stagger: 0.08,
        duration: 0.5,
      },
      "-=0.35"
    )
    .from(
      "header .header-cta .btn",
      {
        scale: 0,
        stagger: 0.1,
        duration: 0.45,
        ease: slam,
      },
      "-=0.3"
    )
    // Joy-Cons snap onto the console
    .fromTo(
      ".hero-media",
      { x: -160, rotate: -12, autoAlpha: 0 },
      { x: 0, rotate: 0, autoAlpha: 1, duration: 0.85, ease: slam },
      "-=0.15"
    )
    .fromTo(
      ".hero-controller",
      { x: 160, rotate: 12, autoAlpha: 0 },
      { x: 0, rotate: 0, autoAlpha: 1, duration: 0.85, ease: slam },
      "<"
    )
    .fromTo(
      ".hero-content",
      { scale: 0.7, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 0.75, ease: pop },
      "-=0.55"
    )
    .from(
      ".hero-content-controll-bar > *",
      {
        y: -20,
        opacity: 0,
        stagger: 0.06,
        duration: 0.4,
      },
      "-=0.35"
    )
    .from(
      ".hero .description h2, .hero .description p",
      {
        x: -40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
      },
      "-=0.2"
    )
    .from(
      ".hero .content-img",
      {
        scale: 0,
        rotate: -25,
        duration: 0.8,
        ease: "elastic.out(1, 0.45)",
      },
      "-=0.35"
    )
    .from(
      ".hero .slide-cta",
      {
        scale: 0,
        duration: 0.5,
        ease: slam,
      },
      "-=0.45"
    )
    .from(
      ".hero .friend-img, .hero .list-count",
      {
        scale: 0,
        stagger: 0.08,
        duration: 0.45,
        ease: "elastic.out(1, 0.5)",
      },
      "-=0.35"
    )
    .from(
      ".hero .status-item",
      {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.45,
      },
      "-=0.45"
    )
    .from(
      ".hero .menu-icon, .hero .menu-btn",
      {
        scale: 0,
        stagger: 0.05,
        duration: 0.35,
        ease: pop,
      },
      "-=0.3"
    )
    .from(
      ".hero-controller .media-tags button, .hero-controller .media-tags span, .hero-media .pagination .current, .hero-controller .pagination .current",
      {
        scale: 0,
        stagger: { each: 0.06, from: "random" },
        duration: 0.4,
        ease: "elastic.out(1, 0.55)",
      },
      "-=0.35"
    );

  // Ensure center console is visible even if a tween is interrupted
  heroTl.eventCallback("onComplete", () => {
    gsap.set(".hero-media, .hero-content, .hero-controller", {
      autoAlpha: 1,
      clearProps: "visibility",
    });
  });

  // Idle life: float dino, pulse Start, blink pagination
  floatIdle(".hero .content-img", 14, 2.6);
  floatIdle(".favaroute-image", 12, 3);

  gsap.to(".hero .slide-cta span, .favaroute .slide-cta > span", {
    scale: 1.12,
    duration: 0.55,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
    delay: heroTl.duration() * 0.5,
  });

  gsap.to(".hero .play-btn, .favaroute .play-btn", {
    scale: 1.08,
    boxShadow: "0 0 0 10px rgba(253, 242, 14, 0.12)",
    duration: 1.1,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
    delay: 1,
  });

  // Pagination “marquee” blink
  gsap.to(".pagination .current:not(.is-active)", {
    opacity: 0.25,
    stagger: { each: 0.18, repeat: -1, yoyo: true },
    duration: 0.35,
    ease: "steps(1)",
  });

  /* ---------- Interactive micro-moves ---------- */
  // ABXY / face buttons: press + spring
  document
    .querySelectorAll(
      ".media-tags button, .media-tags span, .slide-cta span, .hero .slide-cta, .hero .menu-icon, .hero .menu-btn, .play-btn, .hero .wifi-img, .hero .battery, .hero .status-item, .hero-controller-menu-bar, .favaroute .wifi-img, .favaroute .battery, .favaroute-content-status-item, .favaroute-controller-menu-bar, .branding .item, .pokemon .card, .btn"
    )
    .forEach((el) => {
      el.style.cursor = "pointer";
      el.addEventListener("mouseenter", () => {
        gsap.to(el, {
          scale: 1.1,
          duration: 0.25,
          ease: pop,
          overwrite: "auto",
        });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(el, {
          scale: 1,
          duration: 0.35,
          ease: "elastic.out(1, 0.5)",
          overwrite: "auto",
        });
      });
      el.addEventListener("mousedown", () => {
        gsap.to(el, { scale: 0.9, duration: 0.08, overwrite: "auto" });
      });
      el.addEventListener("mouseup", () => {
        gsap.to(el, {
          scale: 1.08,
          duration: 0.35,
          ease: "elastic.out(1, 0.4)",
          overwrite: "auto",
        });
      });
    });

  // 3D tilt on pokemon cards
  document.querySelectorAll(".pokemon .card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(card, {
        rotateY: x * 16,
        rotateX: -y * 12,
        transformPerspective: 700,
        transformOrigin: "center",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
    });
  });

  /* ---------- Favorite section ---------- */
  const favTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".favaroute",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
  });

  favTl
    .from(".favaroute-description h3", {
      scale: 0,
      rotate: -20,
      duration: 0.5,
      ease: slam,
    })
    .from(
      ".favaroute-description h2",
      {
        y: 60,
        opacity: 0,
        skewY: 6,
        duration: 0.75,
        ease: soft,
      },
      "-=0.2"
    )
    .from(
      ".favaroute-description p",
      {
        y: 24,
        opacity: 0,
        duration: 0.45,
      },
      "-=0.35"
    )
    .from(
      ".favaroute-image",
      {
        scale: 0,
        rotate: -30,
        duration: 0.8,
        ease: "elastic.out(1, 0.45)",
      },
      "-=0.55"
    )
    .from(
      ".favaroute-wrapper",
      {
        y: 100,
        rotate: 4,
        autoAlpha: 0,
        duration: 0.9,
        ease: pop,
      },
      "-=0.5"
    )
    .from(
      ".favaroute .cta-wrapper svg",
      {
        scale: 0,
        rotate: () => gsap.utils.random(-40, 40),
        stagger: 0.12,
        duration: 0.55,
        ease: slam,
      },
      "-=0.35"
    );

  // Cycle highlight on the triple-press stars
  gsap.to(".favaroute .cta-wrapper svg", {
    filter: "drop-shadow(0 0 12px rgba(253,242,14,0.85))",
    scale: 1.08,
    stagger: { each: 0.45, repeat: -1, yoyo: true },
    duration: 0.45,
    ease: "sine.inOut",
    scrollTrigger: {
      trigger: ".favaroute-wrapper",
      start: "top 70%",
      toggleActions: "play none none pause",
    },
  });

  /* ---------- Branding — sticker smash ---------- */
  gsap.from(".branding > .container > .inner > h2", {
    scrollTrigger: {
      trigger: ".branding",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    scale: 0.2,
    opacity: 0,
    duration: 0.7,
    ease: slam,
  });

  gsap.from(".branding > .container > .inner > h4", {
    scrollTrigger: {
      trigger: ".branding",
      start: "top 78%",
      toggleActions: "play none none reverse",
    },
    y: 30,
    opacity: 0,
    duration: 0.55,
    delay: 0.15,
    ease: soft,
  });

  gsap.from(".branding .item", {
    scrollTrigger: {
      trigger: ".brands-wrapper",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    scale: 0,
    rotate: () => gsap.utils.random(-25, 25),
    y: () => gsap.utils.random(40, 90),
    stagger: { each: 0.07, from: "center", grid: "auto" },
    duration: 0.65,
    ease: slam,
  });

  // SWITCH letters hop in like a score ticker
  gsap.from(".brand-footer span", {
    scrollTrigger: {
      trigger: ".brand-footer",
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
    y: -80,
    opacity: 0,
    rotateX: -90,
    transformOrigin: "bottom",
    stagger: 0.09,
    duration: 0.55,
    ease: "bounce.out",
  });

  gsap.to(".brand-footer span", {
    y: -6,
    stagger: { each: 0.12, repeat: -1, yoyo: true },
    duration: 0.45,
    ease: "sine.inOut",
    scrollTrigger: {
      trigger: ".brand-footer",
      start: "top 90%",
      toggleActions: "play none none pause",
    },
  });

  /* ---------- Black — title slam + image float ---------- */
  gsap.from(".black h2", {
    scrollTrigger: {
      trigger: ".black",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    scale: 2.2,
    opacity: 0,
    filter: "blur(12px)",
    duration: 0.85,
    ease: "power4.out",
  });

  gsap.from(".black-image", {
    scrollTrigger: {
      trigger: ".black",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    y: 80,
    scale: 0.85,
    opacity: 0,
    duration: 0.9,
    ease: pop,
  });

  gsap.to(".black-image", {
    y: -18,
    duration: 2.8,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
    scrollTrigger: {
      trigger: ".black",
      start: "top 70%",
      toggleActions: "play none none pause",
    },
  });

  /* ---------- Joy Coins ---------- */
  const joyTitle = document.querySelector(".joy-coins h2");
  const joyCloud = document.querySelector(".joy-coins .joy-o");
  const joyChars = gsap.utils.toArray(".joy-coins .joy-char");

  if (joyTitle) {
    gsap.set(joyTitle, {
      "--joy-left-x": "-160px",
      "--joy-left-y": "70px",
      "--joy-left-rot": "-48deg",
      "--joy-left-scale": 0.25,
      "--joy-left-opacity": 0,
      "--joy-right-x": "180px",
      "--joy-right-y": "80px",
      "--joy-right-rot": "42deg",
      "--joy-right-scale": 0.25,
      "--joy-right-opacity": 0,
      skewX: 12,
    });
  }
  if (joyCloud) {
    gsap.set(joyCloud, {
      "--joy-cloud-scale": 0,
      "--joy-cloud-rot": "-50deg",
      "--joy-cloud-opacity": 0,
    });
  }

  const joyTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".joy-coins",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
  });

  joyTl
    // Letters explode in from random angles
    .from(joyChars, {
      y: () => gsap.utils.random(100, 220),
      x: () => gsap.utils.random(-40, 40),
      rotate: () => gsap.utils.random(-55, 55),
      scale: 0,
      opacity: 0,
      stagger: { each: 0.055, from: "center" },
      duration: 0.95,
      ease: "elastic.out(1, 0.42)",
    })
    // Rubber-band settle on the whole word
    .to(
      joyTitle,
      {
        skewX: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.35)",
      },
      "-=0.55"
    )
    .fromTo(
      joyTitle,
      { scaleX: 1.1, scaleY: 0.86 },
      {
        scaleX: 1,
        scaleY: 1,
        duration: 0.65,
        ease: "elastic.out(1, 0.4)",
      },
      "<"
    )
    // Side art spins in hard
    .to(
      joyTitle,
      {
        "--joy-left-x": "0px",
        "--joy-left-y": "0px",
        "--joy-left-rot": "0deg",
        "--joy-left-scale": 1,
        "--joy-left-opacity": 1,
        duration: 1.05,
        ease: "elastic.out(1, 0.45)",
      },
      "-=0.5"
    )
    .to(
      joyTitle,
      {
        "--joy-right-x": "0px",
        "--joy-right-y": "0px",
        "--joy-right-rot": "0deg",
        "--joy-right-scale": 1,
        "--joy-right-opacity": 1,
        duration: 1.05,
        ease: "elastic.out(1, 0.45)",
      },
      "<0.08"
    )
    .to(
      joyCloud,
      {
        "--joy-cloud-scale": 1,
        "--joy-cloud-rot": "0deg",
        "--joy-cloud-opacity": 1,
        duration: 0.85,
        ease: "elastic.out(1, 0.32)",
      },
      "-=0.7"
    )
    .from(
      ".joy-coins p",
      {
        y: 40,
        rotate: -2,
        opacity: 0,
        duration: 0.6,
        ease: pop,
      },
      "-=0.45"
    );

  // Scrub: wild peel + little title lean
  if (joyTitle) {
    gsap.to(joyTitle, {
      "--joy-left-x": "-72px",
      "--joy-left-y": "-40px",
      "--joy-left-rot": "-16deg",
      "--joy-right-x": "80px",
      "--joy-right-y": "36px",
      "--joy-right-rot": "14deg",
      skewX: -3,
      ease: "none",
      scrollTrigger: {
        trigger: ".joy-coins",
        start: "top 55%",
        end: "bottom top",
        scrub: 0.7,
      },
    });
  }

  // Funky idles after entrance (letters + cloud only — keeps scrub free)
  let joyCharWave;
  let joyCloudIdle;

  joyTl.eventCallback("onComplete", () => {
    joyCharWave?.kill();
    joyCloudIdle?.kill();

    joyCharWave = gsap.to(joyChars, {
      y: -14,
      rotate: () => gsap.utils.random(-4, 4),
      duration: 1.15,
      stagger: { each: 0.07, yoyo: true, repeat: -1 },
      ease: "sine.inOut",
    });

    if (joyCloud) {
      joyCloudIdle = gsap.to(joyCloud, {
        "--joy-cloud-scale": 1.14,
        "--joy-cloud-rot": "10deg",
        duration: 1.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }
  });

  joyTl.eventCallback("onReverseComplete", () => {
    joyCharWave?.kill();
    joyCloudIdle?.kill();
    gsap.set(joyChars, { y: 0, rotate: 0, x: 0, scale: 1, opacity: 1 });
    if (joyCloud) {
      gsap.set(joyCloud, {
        "--joy-cloud-scale": 0,
        "--joy-cloud-rot": "-50deg",
        "--joy-cloud-opacity": 0,
      });
    }
  });

  /* ---------- Pokemon ---------- */
  const pokeTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".pokemon",
      start: "top 72%",
      toggleActions: "play none none reverse",
    },
  });

  pokeTl
    .from(".pokemon-menu-bar", {
      x: -80,
      rotate: -4,
      opacity: 0,
      duration: 0.7,
      ease: pop,
    })
    .from(
      ".pokemon-content-top .description > *",
      {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
      },
      "-=0.35"
    )
    .from(
      ".pokemon-content-top .image-wrapper",
      {
        x: 80,
        scale: 0.6,
        opacity: 0,
        duration: 0.75,
        ease: "elastic.out(1, 0.5)",
      },
      "-=0.4"
    )
    .from(
      ".pokemon .card",
      {
        y: 90,
        rotate: () => gsap.utils.random(-8, 8),
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: slam,
      },
      "-=0.35"
    );

  floatIdle(".pokemon-content-top .image-wrapper", 16, 2.8);

  /* ---------- Coin volume ---------- */
  gsap.from(".coin-volume-head > *", {
    scrollTrigger: {
      trigger: ".coin-volume",
      start: "top 78%",
      toggleActions: "play none none reverse",
    },
    y: 30,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: soft,
  });

  gsap.from(".coin-volume-body .volume span", {
    scrollTrigger: {
      trigger: ".coin-volume",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    scaleY: 0,
    transformOrigin: "bottom center",
    stagger: { each: 0.006, from: "start" },
    duration: 0.45,
    ease: "power2.out",
  });

  gsap.from(".coin-volume-body h4", {
    scrollTrigger: {
      trigger: ".coin-volume",
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    opacity: 0,
    y: 16,
    duration: 0.5,
    ease: soft,
  });

  // Orange fill grows like a volume slider while scrolling the section
  const volumeEl = document.querySelector(".coin-volume-body .volume");
  if (volumeEl) {
    const volumeState = { fill: 0 };
    gsap.to(volumeState, {
      fill: 100,
      ease: "none",
      scrollTrigger: {
        trigger: ".coin-volume",
        start: "top 70%",
        end: "bottom 20%",
        scrub: 0.6,
      },
      onUpdate: () => {
        volumeEl.style.setProperty("--volume-fill", `${volumeState.fill}%`);
      },
    });
  }

  /* ---------- Footer ---------- */
  const footerTitle = document.querySelector(".footer-top h2");
  const footerCharsTop = gsap.utils.toArray(".footer-top .foot-line:not(.foot-watching) .foot-char");
  const footerCharsWatch = gsap.utils.toArray(".footer-top .foot-watching .foot-char");
  const footerChars = gsap.utils.toArray(".footer-top .foot-char");

  if (footerTitle) {
    gsap.set(footerTitle, {
      "--foot-coin-x": "-110px",
      "--foot-coin-y": "40px",
      "--foot-coin-rot": "-28deg",
      "--foot-coin-scale": 0.35,
      "--foot-coin-opacity": 0,
      "--foot-turtle-x": "120px",
      "--foot-turtle-y": "50px",
      "--foot-turtle-rot": "22deg",
      "--foot-turtle-scale": 0.4,
      "--foot-turtle-opacity": 0,
      skewX: 8,
    });
  }

  const footerTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".footer",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
  });

  footerTl
    // "Thanks for" letters explode in
    .from(footerCharsTop, {
      y: () => gsap.utils.random(80, 180),
      x: () => gsap.utils.random(-36, 36),
      rotate: () => gsap.utils.random(-48, 48),
      scale: 0,
      opacity: 0,
      stagger: { each: 0.05, from: "center" },
      duration: 0.9,
      ease: "elastic.out(1, 0.42)",
    })
    // "Watching" pops up next with bounce
    .from(
      footerCharsWatch,
      {
        y: () => gsap.utils.random(70, 160),
        rotate: () => gsap.utils.random(-40, 40),
        scale: 0,
        opacity: 0,
        stagger: { each: 0.045, from: "start" },
        duration: 0.85,
        ease: "elastic.out(1, 0.4)",
      },
      "-=0.55"
    )
    .to(
      footerTitle,
      {
        skewX: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.35)",
      },
      "-=0.6"
    )
    .fromTo(
      footerTitle,
      { scaleX: 1.08, scaleY: 0.9 },
      {
        scaleX: 1,
        scaleY: 1,
        duration: 0.6,
        ease: "elastic.out(1, 0.4)",
      },
      "<"
    )
    .to(
      footerTitle,
      {
        "--foot-coin-x": "0px",
        "--foot-coin-y": "0px",
        "--foot-coin-rot": "0deg",
        "--foot-coin-scale": 1,
        "--foot-coin-opacity": 1,
        duration: 0.95,
        ease: "elastic.out(1, 0.48)",
      },
      "-=0.45"
    )
    .to(
      footerTitle,
      {
        "--foot-turtle-x": "0px",
        "--foot-turtle-y": "0px",
        "--foot-turtle-rot": "0deg",
        "--foot-turtle-scale": 1,
        "--foot-turtle-opacity": 1,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
      },
      "<0.1"
    );

  // Scrub: coin lifts + spins, turtle drifts as you leave the footer
  if (footerTitle) {
    gsap.to(footerTitle, {
      "--foot-coin-y": "-42px",
      "--foot-coin-rot": "14deg",
      "--foot-turtle-x": "-36px",
      "--foot-turtle-y": "28px",
      "--foot-turtle-rot": "-8deg",
      skewX: -2,
      ease: "none",
      scrollTrigger: {
        trigger: ".footer",
        start: "top 50%",
        end: "bottom top",
        scrub: 0.85,
      },
    });
  }

  // Soft letter wave after entrance
  let footerCharWave;

  footerTl.eventCallback("onComplete", () => {
    footerCharWave?.kill();
    footerCharWave = gsap.to(footerChars, {
      y: -10,
      rotate: () => gsap.utils.random(-3, 3),
      duration: 1.2,
      stagger: { each: 0.06, yoyo: true, repeat: -1 },
      ease: "sine.inOut",
    });
  });

  footerTl.eventCallback("onReverseComplete", () => {
    footerCharWave?.kill();
    gsap.set(footerChars, { y: 0, rotate: 0, x: 0, scale: 1, opacity: 1 });
  });

  gsap.from(".footer-bottom hr", {
    scrollTrigger: {
      trigger: ".footer-bottom",
      start: "top 98%",
      toggleActions: "play none none reverse",
    },
    scaleX: 0,
    opacity: 0,
    duration: 0.75,
    ease: soft,
  });

  gsap.from(".footer-bottom .content > p", {
    scrollTrigger: {
      trigger: ".footer-bottom",
      start: "top 96%",
      toggleActions: "play none none reverse",
    },
    x: -28,
    opacity: 0,
    duration: 0.55,
    ease: soft,
  });

  gsap.from(".footer-bottom .right-cta a", {
    scrollTrigger: {
      trigger: ".footer-bottom",
      start: "top 96%",
      toggleActions: "play none none reverse",
    },
    y: 22,
    opacity: 0,
    stagger: 0.07,
    duration: 0.45,
    ease: pop,
  });

  /* ---------- Subtle section parallax scrub ---------- */
  gsap.utils.toArray(".hero-content, .favaroute-wrapper, .black-image").forEach((el) => {
    gsap.to(el, {
      yPercent: -6,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });
})();
