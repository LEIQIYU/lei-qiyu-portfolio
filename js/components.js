/* =========================================================
   LEI QIYU · Portfolio — components.js
   页面组件（纯渲染函数）：把内容文件里的数据变成 HTML 片段
   ------------------------------------------------------------
   组件与内容分离：这里只认结构，不含具体文案。
   新增内容块类型 → 在这里加一个 blockXxx()，
   再在 data/content.*.js 里用 type 指定即可，无需改页面 HTML。
   ========================================================= */

(function (global) {
  "use strict";

  var S = global.SITE;

  /* ---------- 工具 ---------- */
  function esc(v) {
    if (v === null || v === undefined) return "";
    return String(v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function lang() {
    return (S && S.meta && S.meta.lang) || "zh";
  }

  /* 界面文案：全部来自内容文件的 ui 段，组件里不写死任何一种语言 */
  function ui(key, fallback) {
    var u = (S && S.ui) || {};
    return u[key] !== undefined && u[key] !== null ? u[key] : fallback;
  }

  function uiCase(key, fallback) {
    var c = (S && S.ui && S.ui.caseLabels) || {};
    return c[key] !== undefined && c[key] !== null ? c[key] : fallback;
  }

  /* =======================================================
     通用内容块
     ======================================================= */

  /* 图片 / 封面图 */
  function blockImage(b) {
    var img =
      '<img src="' + esc(b.src) + '" alt="' + esc(b.alt || "") + '" loading="lazy" decoding="async" />';
    if (b.href) {
      img = '<a href="' + esc(b.href) + '" target="_blank" rel="noopener">' + img + "</a>";
    }
    return (
      '<figure class="figure">' +
      img +
      (b.caption ? '<figcaption class="fig-cap">' + esc(b.caption) + "</figcaption>" : "") +
      "</figure>"
    );
  }

  /* 图片（figure 是 image 的别名，用于项目正文里的图片块） */
  function blockFigure(b) {
    return blockImage(b);
  }

  /* 链接药丸（linktr.ee 等） */
  function blockLink(b) {
    return (
      '<div class="bio-link">' +
      (b.label ? '<span class="bio-link-label">' + esc(b.label) + "</span>" : "") +
      '<a class="bio-pill" href="' + esc(b.href) + '" target="_blank" rel="noopener">' +
      '<span class="bio-pill-host">' + esc(b.host || "") + "</span>" +
      '<span class="bio-pill-sep">/</span>' +
      '<span class="bio-pill-handle">' + esc(b.handle || "") + "</span>" +
      '<span class="bio-pill-arrow" aria-hidden="true">↗</span>' +
      "</a></div>"
    );
  }

  /* 键值列表（平台数据、票务渠道等）
     两种数据形状都支持：
       平台型  { name, handle, stat }
       票务型  { label, value, note } */
  function blockList(b) {
    var platform = b.tone === "platform";
    var html = "";
    if (b.title) html += '<h2 class="block-title">' + esc(b.title) + "</h2>";
    html += '<ul class="' + (platform ? "platform-list" : "ticket-list") + '">';
    (b.items || []).forEach(function (it) {
      var name = it.label !== undefined ? it.label : it.name;
      var value = it.value !== undefined ? it.value : it.handle;
      var stat = it.stat !== undefined ? it.stat : it.note;
      html +=
        "<li>" +
        (name
          ? '<span class="' + (platform ? "p-name" : "ticket-region") + '">' + esc(name) + "</span>"
          : "") +
        '<span class="' + (platform ? "p-handle" : "") + '">' + esc(value) + "</span>" +
        (stat ? '<span class="p-stat">' + esc(stat) + "</span>" : "") +
        "</li>";
    });
    html += "</ul>";
    return html;
  }

  /* 标签 */
  function blockTags(b) {
    return '<ul class="chips panel-tags">' + (b.items || []).map(function (t) {
      return "<li>" + esc(t) + "</li>";
    }).join("") + "</ul>";
  }

  /* 媒体卡：默认展示封面，点击后加载播放（embed 存在时），否则外链
     —— 窄屏不内嵌，直接走 href；并始终保留一个"独立打开"入口 */
  function blockMedia(b) {
    var portrait = b.ratio === "portrait";
    var cls = portrait ? "is-portrait" : "is-landscape";
    var card =
      '<a class="media-card' + (b.embed ? " has-embed" : "") + '" href="' + esc(b.href) + '"' +
      ' target="_blank" rel="noopener"' +
      (b.embed ? ' data-embed="' + esc(b.embed) + '"' : "") +
      ' data-media>' +
      '<span class="media-frame ' + cls + '">' +
      '<img src="' + esc(b.poster) + '" alt="' + esc(b.alt || b.title || "") + '" loading="lazy" decoding="async" />' +
      '<span class="media-play" aria-hidden="true"></span>' +
      "</span>" +
      '<span class="media-title">' + esc(b.title || "") + "</span>" +
      (b.sub ? '<span class="media-sub">' + esc(b.sub) + "</span>" : "") +
      "</a>";

    if (!b.embed) return card;

    /* 独立打开入口：不依赖内嵌播放，窄屏 / 内嵌失败时都能用 */
    var open =
      '<a class="media-open" href="' + esc(b.href) + '" target="_blank" rel="noopener">' +
      esc(ui("openExternal", "打开原链接")) + " ↗</a>";
    return card + open;
  }

  /* 外链卡片（不能被 iframe 嵌套的站点用这个） */
  function blockEmbed(b) {
    return (
      '<div class="block embed-box">' +
      '<a class="pill" href="' + esc(b.href) + '" target="_blank" rel="noopener">' +
      '<span class="pill-label">' + esc(b.label) + "</span>" +
      '<span class="pill-host">' + esc(b.host || "") + "</span>" +
      '<span class="pill-arrow" aria-hidden="true">↗</span>' +
      "</a>" +
      (b.note ? '<p class="embed-note">' + esc(b.note) + "</p>" : "") +
      "</div>"
    );
  }

  /* 出演名单 */
  function blockCast(b) {
    var html = "";
    if (b.title) html += '<h2 class="block-title">' + esc(b.title) + "</h2>";
    if (b.figure) {
      html +=
        '<figure class="figure figure-dark" style="margin-bottom:16px">' +
        '<img src="' + esc(b.figure.src) + '" alt="' + esc(b.figure.alt || "") + '" loading="lazy" decoding="async" />' +
        "</figure>";
    }
    html += '<ul class="cast-list">';
    (b.items || []).forEach(function (it) {
      html +=
        "<li>" +
        '<span class="cast-name">' + esc(it.name) +
        (it.alias ? "<em>" + esc(it.alias) + "</em>" : "") +
        "</span>" +
        '<span class="cast-desc">' + esc(it.desc || "") + "</span>" +
        "</li>";
    });
    html += "</ul>";
    if (b.note) html += '<p class="cast-note">' + esc(b.note) + "</p>";
    return html;
  }

  /* 提示条 */
  function blockNote(b) {
    return '<p class="note-line">' + esc(b.text) + "</p>";
  }

  var BLOCKS = {
    image: blockImage,
    figure: blockFigure,
    link: blockLink,
    list: blockList,
    tags: blockTags,
    media: blockMedia,
    embed: blockEmbed,
    cast: blockCast,
    note: blockNote
  };

  function renderBlock(b) {
    if (!b) return "";
    if (b.type === "stack") {
      return (b.items || []).map(renderBlock).join("");
    }
    var fn = BLOCKS[b.type];
    return fn ? fn(b) : "";
  }

  /* =======================================================
     页面组件
     ======================================================= */

  /* ---- 首屏文件夹 ---- */
  function coverFolders(order) {
    var byId = {};
    (S.nav || []).forEach(function (n) { byId[n.id] = n; });
    return (order || []).map(function (id) {
      var n = byId[id];
      if (!n) return "";
      var tone = { about: "red", contents: "green", event: "orange", film: "blue", photo: "purple" }[id] || "blue";
      return (
        '<a href="' + esc(n.href) + '" class="folder folder-' + id + '" data-target="' + esc(n.id) + '" aria-label="' + esc(n.label) + '">' +
        '<span class="folder-icon folder-icon-' + tone + '"></span>' +
        '<span class="folder-name">' + esc(n.label) + "</span>" +
        "</a>"
      );
    }).join("");
  }

  /* ---- 首屏文案 + 岗位版本切换 ---- */
  function coverHero(role, roles) {
    var versions = (roles && roles.versions) || {};
    var keys = Object.keys(versions);
    var switcher = keys.length > 1
      ? '<div class="role-switch">' + keys.map(function (k) {
          var v = versions[k];
          return (
            '<a href="?role=' + esc(k) + '" data-role="' + esc(k) + '"' +
            (k === role ? ' class="is-active"' : "") +
            ">" + esc(v.label) + "</a>"
          );
        }).join("") + "</div>"
      : "";

    var r = versions[role] || { hero: {} };
    var h = r.hero || {};
    return (
      '<div class="cover-hero-main">' +
      '<p class="cover-hero-kicker">' + esc(h.kicker || "") + "</p>" +
      '<p class="cover-hero-tagline">' + esc(h.tagline || "") + "</p>" +
      '<p class="cover-hero-intro">' + esc(h.intro || "") + "</p>" +
      "</div>" +
      switcher
    );
  }

  /* ---- ABOUT ---- */
  function about(a) {
    var panel = (a.panels || []).filter(function (p) { return p.lang === lang(); })[0] ||
      (a.panels || [])[0] || { text: "", cta: "", ctaHref: "#index" };

    var facts = (a.facts || []).map(function (f) {
      return (
        "<li>" +
        '<span class="fact-key">' + esc(f.key) + "</span>" +
        '<span class="fact-value">' + esc(f.value) + "</span>" +
        "</li>"
      );
    }).join("");

    return (
      '<h1 class="page-title">' + esc(a.title) + "</h1>" +
      '<div class="about-grid">' +
      '<figure class="about-photo"><img src="' + esc(a.photo || "assets/img/about/me.jpg") + '" alt="' + esc(a.photoAlt || "LEI QIYU portrait") + '" loading="lazy" decoding="async" /></figure>' +
      '<div class="about-text">' +
      '<p class="about-bio">' + esc(panel.text) + "</p>" +
      (panel.cta ? '<a class="about-cta" href="' + esc(panel.ctaHref || "#index") + '">' + esc(panel.cta) + "</a>" : "") +
      '<ul class="chips about-chips">' + (a.chips || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
      (facts ? '<ul class="about-facts">' + facts + "</ul>" : "") +
      "</div></div>"
    );
  }

  /* ---- CONTENTS / EVENT 索引页 ---- */
  function hub(page, tone) {
    var cards = (page.cards || []).map(function (c) {
      return (
        '<a class="hub-card hub-card-' + esc(c.tone || tone || "blue") + '" href="' + esc(c.href) + '">' +
        '<span class="hub-card-num">' + esc(c.num) + "</span>" +
        '<span class="hub-card-name">' + esc(c.name) + "</span>" +
        '<span class="hub-card-desc">' + esc(c.desc) + "</span>" +
        "</a>"
      );
    }).join("");

    var facts = (page.facts || []).map(function (f) {
      return (
        '<li><span class="ef-key">' + esc(f.key) + '</span><span class="ef-val">' + esc(f.value) + "</span></li>"
      );
    }).join("");

    return (
      '<p class="page-eyebrow">' + esc(page.title) + "</p>" +
      '<h1 class="page-title">' + esc(page.title) + "</h1>" +
      '<p class="hub-lead">' + esc(page.lead || "") + "</p>" +
      '<div class="hub-grid' + ((page.cards || []).length === 1 ? " is-single" : "") + '">' + cards + "</div>" +
      (facts ? '<ul class="event-facts">' + facts + "</ul>" : "")
    );
  }

  /* ---- CHANNEL 01：三栏文件夹 ---- */
  function channel1(c) {
    var cols = (c.columns || []).map(function (col) {
      var blocks = (col.blocks || []).map(function (b) {
        if (b.type === "media") {
          return blockMedia({
            poster: b.poster,
            alt: b.alt,
            title: b.title,
            sub: b.sub,
            href: b.href,
            embed: b.embed,
            ratio: col.key === "short" ? "portrait" : "landscape"
          });
        }
        if (b.type === "list") {
          return blockList({ items: b.items, tone: "platform" });
        }
        if (b.type === "image") {
          return (
            '<a class="panel-image" href="' + esc(b.href) + '" target="_blank" rel="noopener">' +
            '<img src="' + esc(b.src) + '" alt="' + esc(b.alt || "") + '" loading="lazy" decoding="async" />' +
            '<span class="panel-image-cap">' + esc(b.caption || "") + "</span>" +
            "</a>"
          );
        }
        return renderBlock(b);
      }).join("");

      return (
        '<section class="folder-panel is-' + esc(col.key) + '">' +
        '<h2 class="folder-panel-tab">' + esc(col.label) + "</h2>" +
        '<div class="folder-panel-body" tabindex="0">' + blocks + "</div>" +
        "</section>"
      );
    }).join("");

    var stats = (c.analytics && c.analytics.stats || []).map(function (s) {
      return (
        "<li>" +
        '<span class="stat-num">' + esc(s.num) +
        (s.unit ? '<span class="stat-unit">' + esc(s.unit) + "</span>" : "") +
        "</span>" +
        '<span class="stat-label">' + esc(s.label) + "</span>" +
        "</li>"
      );
    }).join("");

    var analytics = c.analytics
      ? (
        '<section class="ch01-analytics">' +
        '<div class="ch01-analytics-head">' +
        "<h2>" + esc(c.analytics.title) + "<span>" + esc(c.analytics.sub || "") + "</span></h2>" +
        "<p>" + esc(c.analytics.note || "") + "</p>" +
        "</div>" +
        '<ul class="ch01-stats">' + stats + "</ul>" +
        (c.analytics.comment ? '<p class="ch01-analytics-note">' + esc(c.analytics.comment) + "</p>" : "") +
        "</section>"
      )
      : "";

    return (
      '<p class="page-eyebrow">CONTENTS / CHANNEL 01</p>' +
      '<h1 class="page-title">' + esc(c.title) + "</h1>" +
      '<p class="section-lead">' + esc(c.lead || "") + "</p>" +
      '<div class="ch01-grid">' + cols + "</div>" +
      analytics
    );
  }

  /* ---- 项目页（concert / channel2 / film 共用） ---- */
  function project(p) {
    var meta = (p.meta || []).map(function (m) {
      return (
        "<li>" +
        '<span class="meta-key">' + esc(m.key) + "</span>" +
        '<span class="meta-val">' +
        (m.href ? '<a href="' + esc(m.href) + '" target="_blank" rel="noopener">' + esc(m.value) + " ↗</a>" : esc(m.value)) +
        (m.note ? "<small>" + esc(m.note) + "</small>" : "") +
        "</span></li>"
      );
    }).join("");

    var caseHtml = p.case
      ? '<div class="case">' +
        ["background", "role", "approach", "result"].map(function (k) {
          if (!p.case[k]) return "";
          var label = uiCase(k, { background: "Background", role: "Role", approach: "Approach", result: "Result" }[k]);
          return (
            '<div class="case-block"><span class="case-label">' + esc(label) + "</span>" +
            "<p>" + esc(p.case[k]) + "</p></div>"
          );
        }).join("") +
        "</div>"
      : "";

    var sections = (p.sections || []).map(function (s) {
      if (s.type === "split") {
        return '<div class="split">' + renderBlock(s.left) + renderBlock(s.right) + "</div>";
      }
      if (s.type === "grid") {
        var cols = s.items && s.items.length === 3 ? "grid-3" : "grid-2";
        return '<div class="' + cols + '">' + (s.items || []).map(renderBlock).join("") + "</div>";
      }
      return "";
    }).join("");

    return (
      '<p class="page-eyebrow">' + esc(p.eyebrow || "") + "</p>" +
      '<div class="project-head">' +
      '<h1 class="page-title project-title" style="margin-bottom:0">' + esc(p.title) +
      (p.titleAlt ? '<span class="project-title-alt">' + esc(p.titleAlt) + "</span>" : "") +
      "</h1>" +
      (p.tags && p.tags.length
        ? '<ul class="chips" style="margin-bottom:8px">' + p.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"
        : "") +
      "</div>" +
      '<p class="project-summary">' + esc(p.summary || "") + "</p>" +
      (meta ? '<ul class="meta-list project-meta">' + meta + "</ul>" : "") +
      (p.award ? '<p class="note-line" style="margin-top:18px">' + esc(p.award) + "</p>" : "") +
      caseHtml +
      sections
    );
  }

  /* ---- PHOTO ---- */
  function photo(ph) {
    var groups = (ph.groups || []).map(function (g) {
      return (
        '<button class="photo-group" data-group="' + esc(g.key) + '" type="button">' +
        '<span class="photo-cover"><img src="' + esc(g.cover) + '" alt="' + esc(g.name) + '" loading="lazy" decoding="async" /></span>' +
        '<span class="photo-name">' + esc(g.name) + "</span>" +
        '<span class="photo-cap">' + esc(g.caption || "") + "</span>" +
        "</button>"
      );
    }).join("");

    return (
      '<p class="page-eyebrow">PHOTO</p>' +
      '<h1 class="page-title photo-title">' + esc(ph.title) + "</h1>" +
      '<p class="photo-lead">' + esc(ph.lead || "") + "</p>" +
      '<div class="photo-groups" id="photoGroups">' + groups + "</div>"
    );
  }

  /* ---- SKILL ---- */
  function skill(s) {
    var head = (s.columns || []).map(function (c) { return '<th class="data-th">' + esc(c) + "</th>"; }).join("");
    var rows = (s.rows || []).map(function (r) {
      return (
        "<tr>" +
        '<td class="data-td data-td-key">' + esc(r.key) + "</td>" +
        '<td class="data-td data-td-rank">' + esc(r.rank) + "</td>" +
        '<td class="data-td data-td-prog data-red">' + esc(r.programs) + "</td>" +
        "</tr>"
      );
    }).join("");

    var langCells = (s.langRow.cells || []).map(function (c) {
      return '<td class="lang-cell">' + esc(c) + "</td>";
    }).join("");

    return (
      '<h1 class="page-title skill-title">' + esc(s.title) + "</h1>" +
      '<div class="table-wrap"><table class="data-table"><thead><tr>' + head + "</tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      '<div class="table-wrap"><table class="data-table"><tbody><tr>' +
      '<td class="lang-cell lang-key">' + esc(s.langRow.key) + "</td>" + langCells +
      "</tr></tbody></table></div>" +
      (s.foot ? '<p class="skill-foot">' + esc(s.foot) + "</p>" : "")
    );
  }

  /* ---- CONTACT ---- */
  function contact(c, order) {
    var copyLabel = ui("copy", "Copy");
    var items = (c.items || []).map(function (it) {
      return (
        "<li>" +
        '<span class="contact-key">' + esc(it.key) + "</span>" +
        '<a href="' + esc(it.href) + '"' + (it.copy ? ' data-copy="' + esc(it.value) + '"' : "") + ">" + esc(it.value) + "</a>" +
        (it.copy ? '<button class="copy-btn" data-copy-value="' + esc(it.value) + '" type="button">' + esc(copyLabel) + "</button>" : "") +
        "</li>"
      );
    }).join("");

    var navIds = order && order.length ? order : (S.nav || []).map(function (n) { return n.id; });
    var folders = navIds.map(function (id) {
      var n = null;
      (S.nav || []).forEach(function (x) { if (x.id === id) n = x; });
      if (!n) return "";
      var tone = { about: "red", contents: "green", event: "orange", film: "blue", photo: "purple" }[id] || "blue";
      return (
        '<a href="' + esc(n.href) + '" class="folder folder-mini folder-' + esc(n.id) + '" aria-label="' + esc(n.label) + '">' +
        '<span class="folder-icon folder-icon-' + tone + '"></span>' +
        "</a>"
      );
    }).join("");

    return (
      '<h1 class="page-title">' + esc(c.title) + "</h1>" +
      '<p class="contact-thanks">' + esc(c.thanks || "") + "</p>" +
      (c.copyTip ? '<p class="contact-tip">' + esc(c.copyTip) + "</p>" : "") +
      '<ul class="contact-list">' + items + "</ul>" +
      '<nav class="folders folders-mini">' + folders + "</nav>"
    );
  }

  /* ---- 目录页 ---- */
  function catalog(order) {
    var byId = {};
    (S.nav || []).forEach(function (n) { byId[n.id] = n; });
    var tones = { about: "cat-1", contents: "cat-2", event: "cat-3", film: "cat-4", photo: "cat-5" };
    var nums = { about: "01", contents: "02", event: "03", film: "04", photo: "05" };

    var folders = (order || []).map(function (id) {
      var n = byId[id];
      if (!n) return "";
      return (
        '<a href="' + esc(n.href) + '" class="catalog-folder ' + (tones[id] || "cat-1") + '">' +
        (n.preview
          ? '<span class="catalog-preview"><img src="' + esc(n.preview) + '" alt="" loading="lazy" decoding="async" /></span>'
          : "") +
        '<span class="catalog-num">' + (nums[id] || "") + "</span>" +
        '<span class="catalog-name">' + esc(n.label) + "</span>" +
        '<span class="catalog-desc">' + esc(n.sub || "") + "</span>" +
        "</a>"
      );
    }).join("");

    var anchors = (order || []).map(function (id) {
      var n = byId[id];
      return n ? '<a href="' + esc(n.href) + '">' + (nums[id] || "") + " " + esc(n.label) + "</a>" : "";
    }).join("");

    var total = (order || []).length;
    var year = ui("catalogYear", "2026");

    return {
      title:
        '<h1 class="index-title">' +
        '<span class="index-title-main">' + esc(ui("catalogTitle", "Catalog")) + "</span>" +
        '<span class="index-title-slash">\\</span>' +
        '<span class="index-title-stack"><span class="index-title-year">' + esc(year) + "</span>" +
        '<span class="index-title-sub">' + esc(ui("catalogSub", "Of Works")) + "</span></span>" +
        '<span class="index-title-slash">/</span>' +
        "</h1>" +
        '<p class="index-label">' + esc(ui("catalogLabel", "作品目录")) + "</p>" +
        '<div class="catalog">' + folders + "</div>" +
        '<div class="index-footer"><span>LEI QIYU · PORTFOLIO ' + esc(year) + "</span>" +
        '<span class="index-pager">01 / ' + (total < 10 ? "0" + total : total) + "</span></div>",
      anchors: anchors
    };
  }

  global.Components = {
    esc: esc,
    lang: lang,
    coverFolders: coverFolders,
    coverHero: coverHero,
    about: about,
    hub: hub,
    channel1: channel1,
    project: project,
    photo: photo,
    skill: skill,
    contact: contact,
    catalog: catalog,
    renderBlock: renderBlock
  };
})(window);
