(() => {
  const eye = document.querySelector("#hat-eye");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (eye && !reduceMotion.matches) {
    let targetX = -0.12;
    let targetY = 0;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const pointEye = (clientX, clientY) => {
      const rect = eye.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY) || 1;
      const strength = Math.min(distance / 260, 1);

      targetX = (deltaX / distance) * strength;
      targetY = (deltaY / distance) * strength;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      eye.style.setProperty("--eye-x", `${currentX * 92}%`);
      eye.style.setProperty("--eye-y", `${currentY * 72}%`);
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", (event) => pointEye(event.clientX, event.clientY), { passive: true });
    document.documentElement.addEventListener("mouseleave", () => {
      targetX = -0.12;
      targetY = 0;
    });
    window.addEventListener("blur", () => {
      targetX = -0.12;
      targetY = 0;
    });

    frame = requestAnimationFrame(animate);
    window.addEventListener("pagehide", () => cancelAnimationFrame(frame), { once: true });
  }

  const packs = [...document.querySelectorAll(".game-pack")];
  const openingLayer = document.querySelector("#pack-opening");
  const openingPack = document.querySelector("#opening-pack");
  const openingCode = document.querySelector("#opening-code");
  const openingTitle = document.querySelector("#opening-title");
  let opening = false;

  const openGamePack = (pack) => {
    if (opening || !openingLayer || !openingPack || !openingCode || !openingTitle) return;

    opening = true;
    const href = pack.dataset.href || "./game.html";
    const game = pack.dataset.game || "01";
    const title = pack.dataset.title || "游戏项目";
    const reduced = reduceMotion.matches;

    openingPack.dataset.variant = game;
    const cover = pack.querySelector(".pack-art")?.getAttribute("src") || "./assets/card-pack.png";
    openingPack.querySelectorAll("img").forEach((image) => { image.src = cover; });
    openingCode.textContent = `GAME / ${game}`;
    openingTitle.textContent = title;
    openingPack.classList.remove("is-tearing");
    openingLayer.hidden = false;
    openingLayer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-pack-opening");

    window.setTimeout(() => openingPack.classList.add("is-tearing"), reduced ? 80 : 620);
    window.setTimeout(() => window.location.assign(href), reduced ? 180 : 1250);
  };

  packs.forEach((pack) => pack.addEventListener("click", () => openGamePack(pack)));
})();
