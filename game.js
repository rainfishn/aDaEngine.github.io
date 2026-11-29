(() => {
  const projects = {
    "01": { color: "#85b0b6", title: "幸运牌" },
    "02": { color: "#efb33f", title: "牛顿牌" },
    "03": { color: "#b6d59b", title: "花园之外" },
    "04": { color: "#80d9b0", title: "请标注" },
    "05": { color: "#a8c8bf", title: "技能推箱子" },
    "06": { color: "#e8d995", title: "Soul Rabbit" },
    "07": { color: "#83def2", title: "推箱似海" },
  };
  const params = new URLSearchParams(window.location.search);
  const id = Object.hasOwn(projects, params.get("id")) ? params.get("id") : "01";
  const project = projects[id];
  const title = document.querySelector("#detail-title");
  const code = document.querySelector("#detail-code");
  const packCode = document.querySelector(".detail-pack-code");
  const detailPack = document.querySelector(".detail-pack");

  document.documentElement.style.setProperty("--game-accent", project.color);
  document.title = `${project.title}｜游点达工作室`;
  if (title) title.textContent = project.title;
  if (code) code.textContent = `GAME PROJECT / ${id}`;
  if (packCode) packCode.textContent = `GAME / ${id}`;
  if (detailPack) detailPack.dataset.variant = id;
  if (id === "01") {
    document.body.classList.add("lucky-detail");
    document.querySelector('.detail-heading > p:last-child').textContent = '刺激翻牌 · 见好就收。既吃牌运，也吃运营的 Roguelike 卡牌策略游戏。';
    const play = document.createElement('a');
    play.className = 'lucky-play'; play.href = 'https://www.taptap.cn/app/865021'; play.textContent = '游玩 · 前往 TapTap ↗';
    document.querySelector('.detail-heading').append(play);
    document.querySelector('.detail-pack-art').src = './assets/lucky-cards-pack.png';
    const paragraphs = document.querySelectorAll('.detail-content article > p');
    paragraphs[0].textContent = '《幸运牌》是游点达工作室制作的 Roguelike 卡牌策略游戏。围绕翻牌与收手的选择，在牌运与策略之间寻找属于你的节奏。';
    paragraphs[1].textContent = '刺激翻牌，见好就收。继续尝试，还是及时收手？每次选择都考验你对机会的判断；既要一点好运，也需要用心运营。';
    paragraphs[2].textContent = '开发：游点达工作室 / aDa阿达。TapTap 页面提供试玩 DEMO 相关入口；具体下载方式与可用平台请以 TapTap 当前页面为准。';
    document.querySelector('.detail-media').innerHTML = '<div><p class="overline">LUCKY CARDS</p><h2>TRY YOUR LUCK<small>下一张，会是好运吗？</small></h2><p>刺激翻牌 · 见好就收</p><a class="lucky-play" href="https://www.taptap.cn/app/865021">游玩 · 前往 TapTap ↗</a><p class="lucky-source">游戏资料来自 <a href="https://www.taptap.cn/app/865021">TapTap《幸运牌》官方页面</a>。卡包为本站制作的宣传插画。</p></div><img class="lucky-promo" src="./assets/lucky-cards-pack.png" alt="幸运牌专属卡包宣传封面" />';
    document.querySelector('meta[name="description"]').content = '幸运牌：刺激翻牌、见好就收的 Roguelike 卡牌策略游戏。游点达工作室制作，前往 TapTap 游玩。';
  }
  if (id === "02") {
    document.body.classList.add("lucky-detail", "newton-detail");
    document.querySelector('.detail-heading > p:last-child').textContent = '卡牌搜打撤：翻牌探索、搜集材料，在继续深入与及时撤离之间做出选择。';
    document.querySelector('.detail-pack-art').src = './assets/newton-pack.png';
    const play = document.createElement('a');
    play.className = 'lucky-play'; play.href = 'https://www.taptap.cn/app/898376?os=pc'; play.textContent = '游玩 · 前往 TapTap ↗';
    document.querySelector('.detail-heading').append(play);
    const paragraphs = document.querySelectorAll('.detail-content article > p');
    paragraphs[0].textContent = '《牛顿牌》将搜打撤体验浓缩为一次次翻牌探索。搜集材料、建设庇护所，寻找定律宝物，让每一次出发都有新的目标。';
    paragraphs[1].textContent = '翻开的卡牌可能带来资源，也可能让你遭遇疯狂牛顿。判断眼前的收益与危险，决定继续探索还是撤离，再用收获升级庇护所，为下一次出发做准备。';
    paragraphs[2].textContent = '游点达工作室 / aDa阿达制作。TapTap 提供试玩 DEMO 入口。游戏已进行 PC 界面适配，并加入存档、预加载与宝物获取保底机制；后续持续完善体验。';
    document.querySelector('.detail-media').innerHTML = '<div><p class="overline">EXPLORE / COLLECT / EXTRACT</p><h2>再翻一张？<small>见好就收，还是继续深入。</small></h2><p>探索搜集 · 庇护所升级 · 定律宝物</p><a class="lucky-play" href="https://www.taptap.cn/app/898376?os=pc">游玩 · 前往 TapTap ↗</a><p class="lucky-source">游戏资料来自 <a href="https://www.taptap.cn/app/898376?os=pc">TapTap《牛顿牌》官方页面</a>。</p></div><img class="newton-banner" src="./assets/newton-banner.png" alt="牛顿牌：卡牌搜打撤，牛顿角色群像" />';
    document.querySelector('meta[name="description"]').content = '牛顿牌，游点达工作室制作的翻牌搜打撤游戏。探索搜集、升级庇护所、寻找定律宝物，前往 TapTap 试玩。';
  }
  if (id === "03") {
    document.body.classList.add("lucky-detail", "garden-detail");
    document.querySelector('.detail-heading > p:last-child').textContent = '在由 Bug 构建的花园里探索、解谜，寻找通往花园之外的答案。';
    document.querySelector('.detail-pack-art').src = './assets/garden-pack.png';
    const play = document.createElement('a');
    play.className = 'lucky-play'; play.href = 'https://www.taptap.cn/app/779436?os=pc'; play.textContent = '游玩 · 前往 TapTap ↗';
    document.querySelector('.detail-heading').append(play);
    const paragraphs = document.querySelectorAll('.detail-content article > p');
    paragraphs[0].textContent = '《花园之外》是一款像素风探索解谜游戏。在这座由 Bug 构成的巨大花园中，收集四叶草，与动物交流、调查物品，逐步拼出花园的秘密。';
    paragraphs[1].textContent = '观察场景、推动箱子、破解机关，并尝试利用看似不合理的 Bug 机制找到新的解法。探索不同区域，寻找四叶草与隐藏内容，在对话中了解花园里的居民。';
    paragraphs[2].textContent = '游点达工作室 / aDa阿达制作，参与聚光灯 GameJam。TapTap 标注上线日期为 2025 年 10 月 27 日，并提供试玩 DEMO 入口。';
    document.querySelector('.detail-media').innerHTML = '<div><p class="overline">BEYOND THE GARDEN</p><h2>走出花园<small>答案，藏在看似不合理的地方。</small></h2><p>像素探索 · Bug 解谜 · 四叶草收集</p><a class="lucky-play" href="https://www.taptap.cn/app/779436?os=pc">游玩 · 前往 TapTap ↗</a><p class="lucky-source">游戏资料来自 <a href="https://www.taptap.cn/app/779436?os=pc">TapTap《花园之外》官方页面</a>。</p></div><img class="garden-cover" src="./assets/garden-cover.png" alt="花园之外官方竖版封面，森林中的黑猫、白鸭与昆虫" />';
    document.querySelector('meta[name="description"]').content = '花园之外，游点达工作室制作的像素探索解谜游戏。收集四叶草，利用 Bug 破解谜题，寻找花园的真相。';
  }
  if (id === "04") {
    document.body.classList.add("lucky-detail", "mark-detail");
    document.querySelector('.detail-heading > p:last-child').textContent = '在有限信息中探索地图，寻找目标物品，并标注它们的位置。';
    document.querySelector('.detail-pack-art').src = './assets/please-mark-pack.png';
    const play = document.createElement('a');
    play.className = 'lucky-play'; play.href = 'https://www.gcores.com/games/179899'; play.textContent = '游玩 · 前往机核 ↗';
    document.querySelector('.detail-heading').append(play);
    const articles = document.querySelectorAll('.detail-content article');
    articles[0].querySelector('p').textContent = '《请标注》是一款围绕探索与地图标记展开的订单类游戏。借助终端和有限的环境信息寻找要求的物品，再将物品所在位置记录在地图上。';
    articles[1].querySelector('p').textContent = '接取任务，探索场景，寻找物品并提交标记。地形遮挡和视野限制影响信息获取，让地图认知在探索中逐渐清晰，形成“任务—寻找—提交”的玩法循环。';
    articles[2].querySelector('h2').innerHTML = 'MY ROLE<small>项目职责</small>';
    articles[2].querySelector('p').textContent = '系统策划 / 美术。主导系统设计与需求文档编写，协同程序实现玩法；使用 Unity 搭建三维关卡，通过地形与视野安排探索节奏；独立完成场景、UI、物品标识等全部美术资源及游戏画面整体设计。';
    document.querySelector('.detail-media').innerHTML = '<div><p class="overline">PLEASE MARK</p><h2>寻找，然后标注<small>让未知的地图，逐步清晰。</small></h2><p>有限信息 · 场景探索 · 地图标记</p><a class="lucky-play" href="https://www.gcores.com/games/179899">游玩 · 前往机核 ↗</a><p class="lucky-source">介绍依据项目说明与游戏画面整理。<a href="https://www.gcores.com/games/179899">查看机核游戏页面 ↗</a></p></div><img class="mark-screens" src="./assets/please-mark-screens.png" alt="请标注游戏画面：像素终端、绿色地图网格、场景监视器与任务档案" />';
    document.querySelector('meta[name="description"]').content = '请标注：在有限信息下探索场景、寻找物品并标注地图位置。aDa阿达负责系统策划与美术，前往机核查看游戏。';
  }
  if (id === "05") {
    document.body.classList.add('lucky-detail', 'sokoban-detail');
    document.querySelector('.detail-heading > p:last-child').textContent = 'Skill Sokoban · 购买技能，推动解谜，在探索中成长。';
    document.querySelector('.detail-pack-art').src = './assets/skill-sokoban-pack.png';
    const badge = document.createElement('p');
    badge.className = 'sokoban-status';
    badge.textContent = '校内 GameJam 第二名 · 三天独立开发';
    document.querySelector('.detail-heading').append(badge);
    const articles = document.querySelectorAll('.detail-content article');
    articles[0].querySelector('p').textContent = '《技能推箱子》（Skill Sokoban）是一款 2D 像素风区域探索与推箱解谜游戏。围绕探索、经济与技能成长展开，在不同区域寻找解谜的突破口。';
    articles[1].querySelector('p').textContent = '探索区域，购买技能，再借助技能推动箱子、破解谜题。以“购买技能—推动解谜—继续探索”的循环，将角色成长与关卡解谜相结合。';
    articles[2].querySelector('h2').innerHTML = 'MY ROLE<small>项目贡献</small>';
    articles[2].querySelector('p').textContent = '主导“解谜—经济—技能”循环系统设计，让玩法与成长机制相互衔接。三天内独立完成从原型搭建到完整关卡的全流程开发，验证设计可行性；项目获得校内 GameJam 第二名。';
    document.querySelector('.detail-media').innerHTML = '<div><p class="overline">SKILL SOKOBAN</p><h2 id="media-title">技能打开新思路<small>探索 · 购买技能 · 推箱解谜</small></h2><p class="sokoban-status">已有可运行压缩包，游玩入口后续开放。</p><p class="lucky-source">以下为实际游戏画面。卡包为本站制作的宣传插画；项目信息依据作者提供的项目说明整理。</p></div><div class="sokoban-gallery"><img src="./assets/skill-sokoban-title.png" alt="Skill Sokoban 游戏标题画面，白色像素角色想着面包" /><img class="sokoban-screens" src="./assets/skill-sokoban-screens.png" alt="技能推箱子实际画面：区域关卡、箱子与技能购买终端" loading="lazy" /></div>';
    document.querySelector('meta[name="description"]').content = '技能推箱子 Skill Sokoban：2D 像素风探索与推箱解谜，购买技能推动解谜。三天独立开发，校内 GameJam 第二名。';
  }
  if (id === "06") {
    document.body.classList.add("lucky-detail", "rabbit-detail");
    document.querySelector(".detail-heading > p:last-child").textContent = "以「灵魂控制」为核心的 2D 解谜游戏。";
    document.querySelector(".detail-pack-art").src = "./assets/soul-rabbit-pack.png";

    const award = document.createElement("p");
    award.className = "rabbit-status";
    award.textContent = "入围网易 2026 MiniGame 决赛";
    document.querySelector(".detail-heading").append(award);

    const [about, gameplay, contribution] = document.querySelectorAll(".detail-content article");
    about.querySelector("p").textContent = "《Soul Rabbit》是一款 2D 解谜游戏，以小兔与动物伙伴为主角，包含手绘剧情漫画与像素风关卡。";
    gameplay.querySelector("p").textContent = "玩家通过「灵魂控制」操控拥有不同能力的动物，借助它们各自的能力解开关卡谜题。";
    contribution.querySelector("h2").innerHTML = "MY ROLE<small>美术与机制设计</small>";
    contribution.querySelector("p").outerHTML = `
      <ul class="rabbit-contributions">
        <li><strong>美术产出</strong>　独立完成角色概念设计、动物形象及 UI 素材绘制。</li>
        <li><strong>效果沟通</strong>　协调美术与程序，传达画面效果及技术实现方案。</li>
        <li><strong>设计贡献</strong>　参与核心「灵魂控制」机制讨论，提出应用场景和关卡优化建议。</li>
      </ul>`;

    document.querySelector(".detail-media").innerHTML = `
      <div>
        <h2 id="media-title">MEDIA<small>游戏画面</small></h2>
        <p class="rabbit-status">游玩方式为下载压缩包，文件待上传。</p>
      </div>
      <img class="rabbit-screens" src="./assets/soul-rabbit-screens.png" width="1280" height="2810" alt="Soul Rabbit 游戏展示长图，包含主菜单、剧情漫画、海边与夜间关卡画面" loading="lazy" />`;
    document.querySelector('meta[name="description"]').content = "Soul Rabbit 是一款以灵魂控制为核心的 2D 解谜游戏，入围网易 2026 MiniGame 决赛。aDaEngine 阿达参与美术与机制设计。";
  }
  if (id === "07") {
    document.body.classList.add("lucky-detail", "cargo-detail");
    const subtitle = document.createElement("small");
    subtitle.lang = "en";
    subtitle.textContent = "Cargo Tides";
    title.append(subtitle);
    document.querySelector(".detail-heading > p:last-child").textContent = "在码头接下装货任务，把货物推上船。";
    document.querySelector(".detail-pack-art").src = "./assets/cargo-tides-pack-v2.png";

    const [about, gameplay, play] = document.querySelectorAll(".detail-content article");
    about.querySelector("p").textContent = "《推箱似海》（Cargo Tides）是一款以航海码头装货为主题的类推箱子解谜游戏。";
    gameplay.querySelector("p").textContent = "按照任务要求，将具有不同机制的货物箱子推到指定船只上的对应位置，完成关卡。";
    play.querySelector("h2").innerHTML = "PLAY<small>游玩方式</small>";
    play.querySelector("p").textContent = "下载压缩包游玩。文件待上传。";

    document.querySelector(".detail-media").innerHTML = `
      <div>
        <h2 id="media-title">MEDIA<small>实机演示与游戏画面</small></h2>
      </div>
      <video class="cargo-media" width="960" height="540" controls playsinline preload="none" poster="./assets/cargo-tides-poster.jpg" aria-label="推箱似海实机演示">
        <source src="./assets/cargo-tides-demo.mp4" type="video/mp4" />
      </video>
      <img class="cargo-media" src="./assets/cargo-tides-screens.jpg" width="1280" height="2864" alt="推箱似海游戏展示长图，包含主菜单、航海地图、码头对话和装船解谜画面" loading="lazy" />`;
    document.querySelector('meta[name="description"]').content = "《推箱似海》（Cargo Tides）是以航海码头装货为主题的类推箱子解谜游戏，展示实机演示和游戏长图。";
  }
})();
