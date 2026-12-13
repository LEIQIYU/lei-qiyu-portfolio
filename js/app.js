/* =========================================================
   LEI QIYU · Portfolio — app.js
   引导脚本：读取内容文件 → 渲染各页 → 挂载交互行为
   ------------------------------------------------------------
   这里只放"行为"和"结构"，不放任何文案：
   · 文案 / 项目 / 排序 → data/content.*.js
   · 内容 → HTML 片段     → js/components.js
   · 样式                  → css/*.css
   ========================================================= */

(function () {
  "use strict";

  var S = window.SITE;
  var C = window.Components;
  if (!S || !C) return;

  var doc = document;
  var win = window;

  /* ---------- 兼容工具（微信内置浏览器 / 老内核） ---------- */
  function $(sel, root) {
    return (root || doc).querySelector(sel);
  }

  function matches(el, sel) {
    var m = el.matches || el.msMatchesSelector || el.webkitMatchesSelector;
    return m ? m.call(el, sel) : false;
  }

  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      if (matches(el, sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  function setHTML(sel, html) {
    var el = $(sel);
    if (el) el.innerHTML = html;
  }

  function uiText(key, fallback) {
    var u = S.ui || {};
    return u[key] !== undefined && u[key] !== null ? u[key] : fallback;
  }

  function isNarrow() {
    if (win.matchMedia) {
      try {
        return win.matchMedia("(max-width: 700px)").matches;
      } catch (e) {
        /* fall through */
      }
    }
    return win.innerWidth <= 700;
  }

  function reducedMotion() {
    if (!win.matchMedia) return false;
    try {
      return win.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  /* =======================================================
     岗位版本
     ======================================================= */
  function readRole() {
    var m = /[?&]role=([^&#]*)/.exec(win.location.search);
    var key = m ? decodeURIComponent(m[1]) : "";
    if (key && S.roles && S.roles.versions && S.roles.versions[key]) return key;
    return (S.roles && S.roles.default) || "planning";
  }

  var role = readRole();

  function roleCfg() {
    var versions = (S.roles && S.roles.versions) || {};
    return versions[role] || versions[(S.roles && S.roles.default)] || {};
  }

  /* 当前岗位版本下的入口顺序（首页文件夹 / CONTACT 小图标共用） */
  function navOrder() {
    var ids = (S.nav || []).map(function (n) { return n.id; });
    var cfg = roleCfg();
    var order = (cfg.navOrder || []).filter(function (id) {
      return ids.indexOf(id) > -1;
    });
    ids.forEach(function (id) {
      if (order.indexOf(id) < 0) order.push(id);
    });
    return order;
  }

  /* 当前岗位版本下的项目排序 / 展示重点 */
  function contentsOrder() {
    return roleCfg().contentsOrder || [];
  }

  function eventOrder() {
    return roleCfg().eventOrder || [];
  }

  function focus() {
    return roleCfg().focus || [];
  }

  function findProject(id) {
    var list = S.projects || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  /* =======================================================
     渲染
     ======================================================= */
  function renderRoleParts() {
    var order = navOrder();
    setHTML("#coverFolders", C.coverFolders(order));
    setHTML("#indexContent", C.catalog());
    setHTML("#contactContent", C.contact(S.contact));
  }

  function renderAbout() {
    setHTML("#aboutContent", C.about(S.about, role, S.roles));
  }

  function renderHubs() {
    setHTML("#contentsContent", C.hub(S.contents, null, contentsOrder(), focus()));
    setHTML("#eventContent", C.hub(S.event, "orange", eventOrder(), focus()));
  }

  function renderAll() {
    renderRoleParts();
    renderAbout();
    renderHubs();

    setHTML("#channel1Content", C.channel1(S.channel1));
    setHTML("#channel2Content", C.project(findProject("channel2")));
    setHTML("#concertContent", C.project(findProject("concert")));
    setHTML("#photoContent", C.photo(S.photo));
    setHTML("#skillContent", C.skill(S.skill));
  }

  /* =======================================================
     岗位版本切换（不刷新页面）
     ======================================================= */
  function setRoleParam(next) {
    try {
      /* 查询串必须放在 hash 之前，否则会被吞进锚点里，刷新后读不到 */
      var base = win.location.pathname;
      var hash = win.location.hash || "";
      win.history.replaceState(null, "", base + "?role=" + encodeURIComponent(next) + hash);
    } catch (e) {
      /* file:// 下部分内核禁用 history API —— 忽略，界面仍然切换 */
    }
  }

  doc.addEventListener("click", function (e) {
    var link = closest(e.target, "a[data-role]");
    if (!link) return;
    var next = link.getAttribute("data-role");
    if (!next || next === role) return;
    e.preventDefault();
    role = next;
    setRoleParam(next);
    renderRoleParts();
    renderAbout();
    renderHubs();
  });

  /* =======================================================
     视频：默认封面 → 点击加载播放；关闭后移除 iframe 释放资源
     窄屏不内嵌，直接走"打开原链接"
     ======================================================= */
  function buildEmbed(id, title) {
    var box = doc.createElement("div");
    box.className = "media-embed";

    var iframe = doc.createElement("iframe");
    iframe.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(id) +
      "?autoplay=1&rel=0&playsinline=1";
    iframe.title = title || "";
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    );
    iframe.setAttribute("allowfullscreen", "allowfullscreen");
    iframe.setAttribute("loading", "lazy");
    box.appendChild(iframe);

    var close = doc.createElement("button");
    close.type = "button";
    close.className = "media-close";
    close.setAttribute("aria-label", uiText("close", "Close"));
    close.innerHTML = "&times;";
    close.onclick = function () {
      closeEmbed(box);
    };
    box.appendChild(close);
    return box;
  }

  function closeEmbed(box) {
    var card = box.getAttribute("data-card-id");
    if (box.parentNode) box.parentNode.removeChild(box); /* iframe 随之移除 → 资源释放 */
    if (card) {
      var el = doc.getElementById(card);
      if (el) el.style.display = "";
    }
  }

  doc.addEventListener("click", function (e) {
    var card = closest(e.target, "[data-media]");
    if (!card) return;
    var id = card.getAttribute("data-embed");
    if (!id) return; /* 无内嵌源 → 走默认外链 */
    if (isNarrow()) return; /* 窄屏不内嵌：交给"打开原链接" */

    e.preventDefault();
    if (!card.id) card.id = "media-" + Math.random().toString(36).slice(2, 9);
    var titleEl = card.querySelector(".media-title");
    var box = buildEmbed(id, titleEl ? titleEl.textContent : "");
    box.setAttribute("data-card-id", card.id);
    card.parentNode.insertBefore(box, card);
    card.style.display = "none";
  });

  /* =======================================================
     一键复制（clipboard → execCommand → 手动选中提示）
     ======================================================= */
  function selectNode(node) {
    if (!node) return;
    var range = doc.createRange();
    range.selectNodeContents(node);
    var sel = win.getSelection ? win.getSelection() : null;
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(range);
    } else if (node.select) {
      node.select();
    }
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = doc.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.width = "1px";
      ta.style.height = "1px";
      ta.style.opacity = "0";
      ta.style.zIndex = "-1";
      doc.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = false;
      try {
        ok = doc.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      doc.body.removeChild(ta);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  doc.addEventListener("click", function (e) {
    var btn = closest(e.target, "[data-copy-value]");
    if (!btn) return;
    e.preventDefault();
    var value = btn.getAttribute("data-copy-value") || "";
    var reset = function (label) {
      btn.classList.remove("is-done");
      btn.classList.remove("is-fail");
      btn.textContent = label;
    };
    copyText(value).then(
      function () {
        btn.classList.add("is-done");
        btn.textContent = uiText("copied", "Copied");
        win.setTimeout(function () {
          reset(uiText("copy", "Copy"));
        }, 1800);
      },
      function () {
        btn.classList.add("is-fail");
        btn.textContent = uiText("copyFail", "Copy failed");
        var target = btn.parentNode ? btn.parentNode.querySelector("a") : null;
        selectNode(target);
      }
    );
  });

  /* =======================================================
     写真灯箱（数据来自内容文件）
     ======================================================= */
  var lb = { list: [], index: 0, name: "" };
  var lightboxEl = null;
  var lbImg = null;
  var lbCap = null;

  function renderLightbox() {
    if (!lbImg) return;
    var src = lb.list[lb.index];
    if (!src) return;
    lbImg.src = src;
    if (lbCap) lbCap.textContent = lb.name + " — " + (lb.index + 1) + " / " + lb.list.length;
  }

  function openLightbox(key) {
    var groups = (S.photo && S.photo.groups) || [];
    var g = null;
    groups.forEach(function (x) {
      if (x.key === key) g = x;
    });
    if (!g || !g.photos || !g.photos.length) return;
    lb.list = g.photos;
    lb.index = 0;
    lb.name = g.name || "";
    renderLightbox();
    if (!lightboxEl) return;
    lightboxEl.classList.add("is-open");
    lightboxEl.setAttribute("aria-hidden", "false");
    doc.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    doc.body.style.overflow = "";
    lbImg = null;
  }

  function stepLightbox(delta) {
    if (!lb.list.length) return;
    lb.index = (lb.index + delta + lb.list.length) % lb.list.length;
    renderLightbox();
  }

  doc.addEventListener("click", function (e) {
    var group = closest(e.target, "[data-group]");
    if (!group) return;
    e.preventDefault();
    openLightbox(group.getAttribute("data-group"));
  });

  function initLightbox() {
    lightboxEl = doc.getElementById("lightbox");
    if (!lightboxEl) return;
    lbImg = lightboxEl.querySelector(".lightbox-img");
    lbCap = lightboxEl.querySelector(".lightbox-cap");

    var close = lightboxEl.querySelector(".lightbox-close");
    var prev = lightboxEl.querySelector(".lightbox-prev");
    var next = lightboxEl.querySelector(".lightbox-next");
    if (close) close.addEventListener("click", closeLightbox);
    if (prev) prev.addEventListener("click", function () { stepLightbox(-1); });
    if (next) next.addEventListener("click", function () { stepLightbox(1); });
    lightboxEl.addEventListener("click", function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });

    doc.addEventListener("keydown", function (e) {
      if (!lightboxEl || !lightboxEl.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });

    var touchX = 0;
    lightboxEl.addEventListener(
      "touchstart",
      function (e) {
        touchX = e.touches[0].clientX;
      },
      { passive: true }
    );
    lightboxEl.addEventListener(
      "touchend",
      function (e) {
        var dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) < 40) return;
        stepLightbox(dx > 0 ? -1 : 1);
      },
      { passive: true }
    );
  }

  /* =======================================================
     封面视频 + 鼠标粒子轨迹（只存在于封面，不干扰正文阅读）
     ======================================================= */
  function initCoverVideo() {
    var cv = $(".cover-video");
    if (!cv) return;
    cv.muted = true;
    var p = cv.play();
    if (p && p.catch) p.catch(function () {});
  }

  function initParticles() {
    var canvas = doc.getElementById("pointerParticles");
    if (!canvas) return;
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    if (reducedMotion()) return;

    /* 触屏设备不画鼠标轨迹 */
    var hoverOK = true;
    if (win.matchMedia) {
      try {
        hoverOK = win.matchMedia("(hover: hover)").matches;
      } catch (e) {
        hoverOK = true;
      }
    }
    if (!hoverOK) return;

    var dpr = win.devicePixelRatio || 1;
    var w = 0;
    var h = 0;
    var particles = [];
    var mouseX = -1000;
    var mouseY = -1000;
    var lastX = -1000;
    var lastY = -1000;
    var visible = true;
    var MAX = 60;

    function resize() {
      w = canvas.clientWidth || win.innerWidth;
      h = canvas.clientHeight || win.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      if (ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(x, y) {
      particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        life: 1,
        size: 1.5 + Math.random() * 1.5,
        hue: 195 + Math.random() * 30
      });
    }

    function tick() {
      win.requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);

      var dx = mouseX - lastX;
      var dy = mouseY - lastY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (mouseX > 0 && mouseY > 0 && dist > 4) {
        var steps = Math.min(6, Math.floor(dist / 6));
        for (var i = 0; i < steps; i++) {
          var t = i / steps;
          spawn(lastX + dx * t, lastY + dy * t);
        }
        lastX = mouseX;
        lastY = mouseY;
      }

      if (particles.length > MAX) particles.splice(0, particles.length - MAX);

      for (var j = particles.length - 1; j >= 0; j--) {
        var p = particles[j];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.018;
        p.vx *= 0.96;
        p.vy *= 0.96;
        if (p.life <= 0) {
          particles.splice(j, 1);
          continue;
        }
        var alpha = p.life * 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "hsla(" + p.hue + ",90%,70%," + alpha + ")";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "hsla(" + p.hue + ",90%,70%," + alpha * 0.15 + ")";
        ctx.fill();
      }
    }

    function onMove(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (lastX < 0) {
        lastX = mouseX;
        lastY = mouseY;
      }
    }

    function onLeave() {
      mouseX = -1000;
      mouseY = -1000;
      lastX = -1000;
      lastY = -1000;
    }

    resize();
    win.addEventListener("resize", resize);
    doc.addEventListener("mousemove", onMove, { passive: true });
    doc.addEventListener("mouseleave", onLeave);
    win.requestAnimationFrame(tick);

    /* 全站生效：画布固定在视口层，滚到任何页面都继续跟随鼠标 */
    doc.addEventListener("visibilitychange", function () {
      visible = !doc.hidden;
    });
  }

  /* =======================================================
     页面小字：章节名放在窗口栏、Next 同一行
     ======================================================= */
  function renderEyebrows() {
    var slots = doc.querySelectorAll("[data-eyebrow]");
    Array.prototype.forEach.call(slots, function (el) {
      el.textContent = C.eyebrow(el.getAttribute("data-eyebrow") || "");
    });
  }

  /* =======================================================
     带 hash 直开时的落点修正
     ------------------------------------------------------------
     浏览器在内容注入之前就把滚动位置定在 #target 的旧坐标，
     JS 渲染完成后文档变高，视口就会停在错误的分区。
     这里在渲染完成后按 hash 重新定位一次。
     ======================================================= */
  function scrollToHash() {
    var raw = win.location.hash || "";
    if (raw.length < 2) return;
    var id = raw.slice(1);
    try { id = decodeURIComponent(id); } catch (e) { /* 非编码就直接用原值 */ }
    var el = doc.getElementById(id);
    if (!el) return;
    var root = doc.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto"; /* 关掉平滑滚动，避免二次动画 */
    try {
      el.scrollIntoView();
    } catch (e) {
      win.scrollTo(0, el.offsetTop - 24); /* 老内核兜底，对应 scroll-margin-top */
    }
    root.style.scrollBehavior = prev;
  }

  /* =======================================================
     启动
     ======================================================= */
  function boot() {
    renderAll();
    renderEyebrows();
    scrollToHash(); /* 内容已注入，按 hash 重新定位 */
    initLightbox();
    initCoverVideo();
    initParticles();

    /* 语言切换（中文页 → 韩文页，反之亦然） */
    var ls = S.meta && S.meta.langSwitch;
    if (ls && ls.href) {
      var switchers = doc.querySelectorAll("[data-lang-switch]");
      Array.prototype.forEach.call(switchers, function (el) {
        el.setAttribute("href", ls.href);
        el.textContent = ls.label || "";
        if (ls.aria) el.setAttribute("aria-label", ls.aria);
      });
    }
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
