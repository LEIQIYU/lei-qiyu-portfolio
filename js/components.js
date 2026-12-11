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

  /* 区块小标题（标题 + 说明），用于栏内分区 */
  function blockHeading(b) {
    return (
      '<div class="block-heading">' +
      '<h2 class="block-heading-title">' + esc(b.title || "") + "</h2>" +
      (b.sub ? '<p class="block-heading-sub">' + esc(b.sub) + "</p>" : "") +
      "</div>"
    );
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

  /* 平台数据表：两列 —— 平台名 / 数据（粉丝数、点赞数等） */
  function platformTable(b) {
    var html = '<ul class="platform-list">';
    (b.items || []).forEach(function (it) {
      var stats = (it.stats || []).map(function (s) {
        return '<span class="p-stat">' + esc(s) + "</span>";
      }).join("");
      html +=
        "<li>" +
        '<span class="p-name">' + esc(it.name || "") + "</span>" +
        '<span class="p-stats">' + stats + "</span>" +
        "</li>";
    });
    html += "</ul>";
    return html;
  }

  /* 票务渠道列表：{ label, value } */
  function ticketList(b) {
    var html = "";
    if (b.title) html += '<h2 class="block-title">' + esc(b.title) + "</h2>";
    html += '<ul class="ticket-list">';
    (b.items || []).forEach(function (it) {
      html +=
        "<li>" +
        '<span class="ticket-region">' + esc(it.label || "") + "</span>" +
        '<span class="ticket-value">' + esc(it.value || "") + "</span>" +
        "</li>";
    });
    html += "</ul>";
    return html;
  }

  /* 键值列表（平台数据 / 票务渠道） */
  function blockList(b) {
    return b.tone === "platform" ? platformTable(b) : ticketList(b);
  }

  /* 标签 */
  function blockTags(b) {
    return '<ul class="chips panel-tags">' + (b.items || []).map(function (t) {
      return "<li>" + esc(t) + "</li>";
    }).join("") + "</ul>";
  }

  /* 媒体卡：默认展示封面，点击后加载播放（embed 存在时），否则外链
     —— 窄屏不内嵌，直接走 href；并始终保留一个"独立打开"入口
     stats：作品数据（播放量 / 点赞 / 评论 …），只罗列数字 */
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
      (b.stats && b.stats.length
        ? '<ul class="media-stats">' + b.stats.map(function (s) {
            return (
              "<li>" +
              '<span class="ms-label">' + esc(s.label) + "</span>" +
              '<span class="ms-value">' + esc(s.value) + "</span>" +
              "</li>"
            );
          }).join("") + "</ul>"
        : "") +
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
    var items = b.items || [];
    if (items.length) {
      html += '<ul class="cast-list">';
      items.forEach(function (it) {
        html +=
          "<li>" +
          '<span class="cast-name">' + esc(it.name) +
          (it.alias ? "<em>" + esc(it.alias) + "</em>" : "") +
          "</span>" +
          '<span class="cast-desc">' + esc(it.desc || "") + "</span>" +
          "</li>";
      });
      html += "</ul>";
    }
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
    heading: blockHeading,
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
      var tone = { about: "red", contents: "orange", event: "green", photo: "blue" }[id] || "blue";
      return (
        '<a href="' + esc(n.href) + '" class="folder folder-' + id + '" data-target="' + esc(n.id) + '" aria-label="' + esc(n.label) + '">' +
        '<span class="folder-icon folder-icon-' + tone + '"></span>' +
        '<span class="folder-name">' + esc(n.label) + "</span>" +
        "</a>"
      );
    }).join("");
  }

  /* ---- 岗位版本切换（ABOUT 页） ---- */
  function roleSwitch(role, roles) {
    var versions = (roles && roles.versions) || {};
    var keys = Object.keys(versions);
    if (keys.length < 2) return "";
    return (
      '<span class="role-switch">' +
      keys.map(function (k) {
        var v = versions[k];
        return (
          '<a href="?role=' + esc(k) + '" data-role="' + esc(k) + '"' +
          (k === role ? ' class="is-active"' : "") +
          ">" + esc(v.label) + "</a>"
        );
      }).join("") +
      "</span>"
    );
  }

  /* ---- ABOUT ---- */
  function about(a, role, roles) {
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
      '<div class="about-role">' +
      '<span class="about-role-label">' + esc(ui("workDirection", "Work Direction")) + "</span>" +
      roleSwitch(role, roles) +
      "</div>" +
      (facts ? '<ul class="about-facts">' + facts + "</ul>" : "") +
      '<ul class="chips about-chips">' + (a.chips || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
      "</div></div>" +
      (panel.cta
        ? '<div class="about-cta-row"><a class="about-cta" href="' + esc(panel.ctaHref || "#index") + '">' + esc(panel.cta) + "</a></div>"
        : "")
    );
  }

  /* ---- CONTENTS / EVENT 索引页 ---- */
  function hub(page, tone, order, focus) {
    var byId = page.projects || {};
    var ids = (order || []).filter(function (id) { return byId[id]; });
    Object.keys(byId).forEach(function (id) {
      if (ids.indexOf(id) < 0) ids.push(id);
    });

    var cards = ids.map(function (id) {
      var c = byId[id];
      var isFocus = focus && focus.indexOf(id) > -1;
      /* desc 可以是字符串，也可以是字符串数组（每行一条） */
      var descLines = Array.isArray(c.desc) ? c.desc : (c.desc ? [c.desc] : []);
      var desc = descLines.length
        ? '<span class="hub-card-desc">' + descLines.map(function (l) {
            return '<span class="hub-card-desc-line">' + esc(l) + "</span>";
          }).join("") + "</span>"
        : "";
      return (
        '<a class="hub-card hub-card-' + esc(c.tone || tone || "blue") + (isFocus ? " is-focus" : "") + '" href="' + esc(c.href) + '">' +
        '<span class="hub-card-num">' + esc(c.num) + "</span>" +
        '<span class="hub-card-name">' + esc(c.name) + "</span>" +
        desc +
        "</a>"
      );
    }).join("");

    return (
      '<h1 class="page-title">' + esc(page.title) + "</h1>" +
      '<p class="hub-lead">' + esc(page.lead || "") + "</p>" +
      '<div class="hub-grid">' + cards + "</div>"
    );
  }

  /* ---- CHANNEL 01：三栏文件夹 ---- */
  function channel1(c) {
    var cols = (c.columns || []).map(function (col) {
      var blocks = (col.blocks || []).map(function (b) {
        var html;
        if (b.type === "media") {
          html = blockMedia({
            poster: b.poster,
            alt: b.alt,
            title: b.title,
            sub: b.sub,
            href: b.href,
            embed: b.embed,
            stats: b.stats,
            /* 栏位决定默认画幅：SHORT 竖版、其余横版 */
            ratio: b.ratio || (col.key === "short" ? "portrait" : "landscape")
          });
        } else {
          html = renderBlock(b);
        }
        /* 每个内容块各自成组：缩略图与"打开原链接"不能被 grid 拆到不同格子 */
        return '<div class="panel-block panel-block-' + esc(b.type) + '">' + html + "</div>";
      }).join("");

      return (
        '<section class="folder-panel is-' + esc(col.key) + '">' +
        '<h2 class="folder-panel-tab">' + esc(col.label) + "</h2>" +
        '<div class="folder-panel-body" tabindex="0">' + blocks + "</div>" +
        "</section>"
      );
    }).join("");

    var meta = (c.meta || []).map(function (m) {
      return (
        "<li>" +
        '<span class="meta-key">' + esc(m.key) + "</span>" +
        '<span class="meta-val">' + esc(m.value) + "</span>" +
        "</li>"
      );
    }).join("");

    return (
      '<h1 class="page-title">' + esc(c.title) + "</h1>" +
      '<p class="section-lead">' + esc(c.lead || "") + "</p>" +
      (meta ? '<ul class="meta-list ch01-meta">' + meta + "</ul>" : "") +
      '<div class="ch01-grid">' + cols + "</div>"
    );
  }

  /* ---- 项目页（concert / channel2 共用） ---- */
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

    /* 标题下的一句话 / 几行：可以是字符串，也可以是字符串数组（每行一条） */
    var summary = "";
    if (p.summary) {
      var lines = Array.isArray(p.summary) ? p.summary : [p.summary];
      summary = lines
        .filter(function (l) { return l; })
        .map(function (l) { return '<p class="summary-line">' + esc(l) + "</p>"; })
        .join("");
    }

    /* 工作内容（업무 설명）：小标题 + 单栏正文，不做左右分栏 */
    var duties = "";
    if (p.duties && (p.duties.items || []).length) {
      var items = p.duties.items.map(function (it) {
        if (typeof it === "string") {
          return '<li class="duty-item"><span class="duty-text">' + esc(it) + "</span></li>";
        }
        return (
          '<li class="duty-item">' +
          '<span class="duty-key">' + esc(it.key) + "</span>" +
          '<span class="duty-val">' + esc(it.value) + "</span>" +
          "</li>"
        );
      }).join("");
      duties =
        '<div class="duties">' +
        '<h2 class="block-title">' + esc(p.duties.title || ui("dutiesTitle", "Duties")) + "</h2>" +
        '<ul class="duty-list">' + items + "</ul>" +
        "</div>";
    }

    var sections = (p.sections || []).map(function (s) {
      /* 左右两栏 / 每一格都必须各自包一层容器：
         否则标题、图、名单会各自变成 grid item 落到不同格子（版式错乱 + 大片留白） */
      if (s.type === "split") {
        return (
          '<div class="split">' +
          '<div class="split-col">' + renderBlock(s.left) + "</div>" +
          '<div class="split-col">' + renderBlock(s.right) + "</div>" +
          "</div>"
        );
      }
      if (s.type === "grid") {
        var cols = s.items && s.items.length === 3 ? "grid-3" : "grid-2";
        return (
          '<div class="' + cols + '">' +
          (s.items || []).map(function (it) {
            return '<div class="grid-col">' + renderBlock(it) + "</div>";
          }).join("") +
          "</div>"
        );
      }
      return "";
    }).join("");

    return (
      '<div class="project-head">' +
      '<h1 class="page-title project-title" style="margin-bottom:0">' + esc(p.title) +
      (p.titleAlt ? '<span class="project-title-alt">' + esc(p.titleAlt) + "</span>" : "") +
      "</h1>" +
      (p.tags && p.tags.length
        ? '<ul class="chips" style="margin-bottom:8px">' + p.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"
        : "") +
      "</div>" +
      (summary ? '<div class="project-summary">' + summary + "</div>" : "") +
      (meta ? '<ul class="meta-list project-meta">' + meta + "</ul>" : "") +
      duties +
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
        "</button>"
      );
    }).join("");

    return (
      '<h1 class="page-title photo-title">' + esc(ph.title) + "</h1>" +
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
  function contact(c) {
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

    /* 页脚小文件夹从左到右的顺序：由内容层 ui.folderOrder 决定 */
    var navIds = (S.ui && S.ui.folderOrder && S.ui.folderOrder.length)
      ? S.ui.folderOrder
      : ["about", "contents", "event", "photo"];
    var folders = navIds.map(function (id) {
      var n = null;
      (S.nav || []).forEach(function (x) { if (x.id === id) n = x; });
      if (!n) return "";
      var tone = { about: "red", contents: "orange", event: "green", photo: "blue" }[id] || "blue";
      return (
        '<a href="' + esc(n.href) + '" class="folder folder-mini folder-' + esc(n.id) + '" aria-label="' + esc(n.label) + '">' +
        '<span class="folder-icon folder-icon-' + tone + '"></span>' +
        '<span class="folder-name">' + esc(n.label) + "</span>" +
        "</a>"
      );
    }).join("");

    return (
      '<h1 class="page-title">' + esc(c.title) + "</h1>" +
      '<ul class="contact-list">' + items + "</ul>" +
      '<nav class="folders folders-mini">' + folders + "</nav>"
    );
  }

  /* ---- 目录页 ---- */
  function catalog() {
    var byId = {};
    (S.nav || []).forEach(function (n) { byId[n.id] = n; });
    var tones = { contents: "cat-1", event: "cat-2", photo: "cat-3" };

    /* 目录只收作品类入口（ABOUT ME 不进目录），编号按展示顺序递增 */
    var ids = (S.nav || [])
      .map(function (n) { return n.id; })
      .filter(function (id) { return id !== "about"; });

    var folders = ids.map(function (id, i) {
      var n = byId[id];
      if (!n) return "";
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      return (
        '<a href="' + esc(n.href) + '" class="catalog-folder ' + (tones[id] || "cat-1") + '">' +
        '<span class="catalog-num">' + num + "</span>" +
        '<span class="catalog-name">' + esc(n.label) + "</span>" +
        '<span class="catalog-desc">' + esc(n.sub || "") + "</span>" +
        "</a>"
      );
    }).join("");

    return (
      '<h1 class="index-title">' +
      '<span class="index-title-main">' + esc(ui("catalogTitle", "Catalog")) + "</span>" +
      "</h1>" +
      '<p class="index-label">' + esc(ui("catalogLabel", "作品目录")) + "</p>" +
      '<div class="catalog">' + folders + "</div>" +
      '<div class="index-footer"><span>LEI QIYU · PORTFOLIO</span></div>'
    );
  }

  /* ---- 页面小字（章节名）：显示在窗口栏、Next 同一行 ---- */
  function eyebrow(sectionId) {
    var byId = {};
    (S.projects || []).forEach(function (p) { byId[p.id] = p; });
    var src = byId[sectionId] || S[sectionId] || null;
    return (src && src.eyebrow) || "";
  }

  global.Components = {
    esc: esc,
    lang: lang,
    coverFolders: coverFolders,
    roleSwitch: roleSwitch,
    about: about,
    hub: hub,
    channel1: channel1,
    project: project,
    photo: photo,
    skill: skill,
    contact: contact,
    catalog: catalog,
    eyebrow: eyebrow,
    renderBlock: renderBlock
  };
})(window);
