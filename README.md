# LEI QIYU · Personal Portfolio

求职导向的个人作品集（目标岗位：**公演企划 / SNS 运营**）。
内容创作者 · 剪辑 · 摄影师，首尔常驻，中韩英三语。

- 中文站：`index.html`
- 韩文站：`index.ko.html`
- 无构建步骤：纯 HTML + CSS + 原生 JavaScript，`file://` 双击也能直接打开

---

## 一、分层架构：内容 / 组件 / 行为 / 样式

```
portfolio/
├── index.html            # 中文站页面壳（结构，内容由 JS 注入）
├── index.ko.html         # 韩文站页面壳（结构与中文站完全一致，只差语言与内容文件）
│
├── data/                 # ① 内容层：站内所有文案与项目数据只在这里
│   ├── content.zh.js     #    window.SITE = { ... }（内部是严格 JSON）
│   └── content.ko.js     #    同结构，韩文版
│
├── js/                   # ② 组件层 + ③ 行为层
│   ├── components.js     #    纯渲染函数：内容数据 → HTML 片段（不含任何文案）
│   └── app.js            #    引导脚本 + 交互行为（不含任何文案）
│
├── css/                  # ④ 样式层
│   ├── base.css          #    变量 / 重置 / 窗口框 / 排版 / 响应式
│   ├── components.css    #    复用组件：文件夹 / 目录卡 / 媒体卡 / 灯箱 / 表格 …
│   └── pages.css         #    各页面版式：封面 / 目录 / 关于 / 分栏 / 项目 / 写真 …
│
├── assets/
│   ├── img/
│   │   ├── about/        #  头像
│   │   ├── channel/      #  频道封面（抖音竖版 dy-1~3 / YouTube 横版 yt-1~4）
│   │   ├── concert/      #  演出海报 / CAST（同画幅 0.707，等宽等高）
│   │   ├── project/      #  项目素材（B 站封面、票务、职员表）
│   │   └── photos/       #  写真 6 组（长边 ≤1400px，q86 渐进式）
│   └── video/cover.mp4   #  首屏视频
│
└── tools/
    ├── check_content.py  # 内容校验：语法 / 中韩结构比对 / 素材路径存在性
    └── make_shot.py      # 截图辅助：生成单 section 的 _shot.*.html，验收后删掉
```

**依赖方向是单向的**：`data → components → app → 页面`。
组件与行为层永远不写死文案，一律从 `data/content.*.js` 取。

### 页面顺序（两站一致）

`封面` → `ABOUT ME` → `Catalog` → `CONTENTS` → `CHANNEL 01` → `CHANNEL 02` →
`EVENT` → `CONCERT` → `PHOTO` → `MY SKILL` → `CONTACT ME`

---

## 二、怎么加内容（不用改页面代码）

### 新增一个项目

1. 把素材放进 `assets/img/project/`（或对应目录）；
2. 在 `data/content.zh.js` 的 `projects[]` 里加一条（韩文版 `content.ko.js` 同步加一条）；
3. 在 `contents.projects` / `event.projects` 里登记它的 `id`；
4. 完事。页面、样式、交互全部自动生效。

`projects[]` 一条数据的字段：

| 字段 | 作用 |
| --- | --- |
| `id` / `kind` / `eyebrow` | 标识与页眉小字（`kind`：`content` / `event`） |
| `title` / `titleAlt` / `summary` | 标题、副标题、一句话摘要。`summary` 可传字符串或**字符串数组**（数组会渲染成多行 `.summary-line`） |
| `tags` | 顶部标签 |
| `meta[]` | 期间 / 负责 / 场地等键值表（`key` / `value` / `note`，`href` 可选，会渲染成外链） |
| `duties.{title,items}` | 职责说明；`items` 可以是纯字符串，也可以是 `{key, value}` 键值对。渲染为「小标题 + 单栏正文」 |
| `sections[]` | 正文：`split`（左右分栏）或 `grid`（2–3 栏） |

### 页面小字（eyebrow）走「壳声明 + 内容填充」

章节名（`CONTENTS` / `CHANNEL 01` / …）显示在窗口标题栏右侧、与 `NEXT` 按钮同一排：

- **壳**（`index.html` / `index.ko.html`）只声明占位：`<span class="window-eyebrow" data-eyebrow="channel1"></span>`；
- **内容层**提供文案：`channel1.eyebrow = "CHANNEL 01"`；
- **组件层**做映射：`C.eyebrow(sectionId)` 返回该 section 的小字；
- **行为层**（`js/app.js` → `renderEyebrows()`）只负责把文案写进占位。

这样换语言、换章节顺序都只改内容文件，壳里不会写死文案。

### 切换岗位版本

岗位切换按钮放在 **ABOUT ME 页**（「工作方向 / 작업 방향」标签下的两枚胶囊按钮），
数据在 `data/content.*.js` → `roles.versions.{planning,sns}` 控制：

| 字段 | 作用 |
| --- | --- |
| `label` | 按钮上的版本名 |
| `navOrder` | 封面文件夹与目录页的排列顺序 |
| `contentsOrder` | CONTENTS 页卡片顺序 |
| `eventOrder` | EVENT 页卡片顺序 |
| `focus` | 该版本要重点展示的项目（卡片底色更实） |

切换方式：`index.html?role=planning` / `index.html?role=sns`（默认 `roles.default`），
页内点击按钮即可切换，**不刷新页面**；切换后 CONTENTS / EVENT 卡片顺序同步更新。

### 内容块类型（`sections[].items[]` / `channel1.columns[].blocks[]`）

`image` · `figure` · `heading` · `link` · `list` · `tags` · `media` · `embed` · `cast` · `note` · `stack`

- `list` 支持 `tone: "platform"`，条目形如 `{name, stats[]}` → 渲染成六平台数据表；
- `media` 支持：
  - `stats[]`（`{label, value}`）→ 在缩略图下方罗列播放量 / 点赞 / 视频时长等数据；
  - `ratio`（`portrait` / `landscape`）→ 单条覆盖该栏的默认画幅；
- `cast` 不写 `items` 时只出标题 + 图片，不输出空的名单列表；
- `figure` / `image` 带 `href` 时图片本身变成外链；
- `hub` 卡的 `desc` 可传字符串或**字符串数组**（数组渲染成多行 `.hub-card-desc-line`）；
- 新增类型只需在 `js/components.js` 里加一个 `blockXxx()`，再在数据里用 `type` 指定。

> ⚠️ `split` / `grid` 是 CSS grid：**一个内容块必须整体占据一个格子**。
> 组件层已经给每栏、每格套了 `.split-col` / `.grid-col` 容器，
> 新增块类型时不要再往 `split` / `grid` 里直接塞多个根元素，否则会被拆散到不同格子。

### CHANNEL 01 的版面结构

`channel1.columns[]` 固定三块：`platform` / `short` / `long`，渲染成**两行**：

- **PLATFORM 横跨整行**（宽版式）：内部「标题 + linktr.ee 药丸」同行，下方是六平台数据表；
- **SHORT 与 LONG 并列**，各占一半、等宽等高（内部超长可滚动），LONG 用 YouTube 原生 16:9 封面，SHORT 用抖音原生竖版。

每条视频的数据统一写在对应 `media.stats[]` 里 —— 没有独立的「代表作后台数据」板块。

---

## 三、交互约定

| 需求 | 实现 |
| --- | --- |
| 不劫持滚动 | 完全使用浏览器原生锚点滚动（CSS `scroll-behavior: smooth`），无 JS 拦截 |
| 不做强制入场动画 | 已删除 ABOUT 的 IO 弹出动画与 JS 平滑滚动 |
| 装饰动效收敛 | 鼠标粒子轨迹只在封面页启用，封面滚出视口即停；媒体卡 / 写真卡不再悬停缩放 |
| 目录悬停预览 | **已下线**（`.catalog-preview` 相关 CSS、渲染、数据一并删除） |
| 视频按需加载 | 默认只显示封面，点击才插入 `youtube-nocookie` iframe；关闭按钮移除 iframe → 资源释放 |
| 窄屏入口 | 视频卡下方常驻「打开原链接 ↗」，窄屏（≤700px）不内嵌，直接走外链 |
| 一键复制 | `navigator.clipboard` → `document.execCommand('copy')` → 选中文本提示手动复制，三级回退 |
| 小工具嵌入 | linktr.ee 返回 `X-Frame-Options: SAMEORIGIN`，无法 iframe 嵌套，改为外链药丸卡片 |
| 封面构图 | 16:9 纯窗口框 + 4 个散落文件夹，不放任何文案区 |

---

## 四、兼容性基线

以微信内置浏览器（X5 / Chromium 57 级）为下限：

- 不用 flex `gap`、不用 `:has()` / `:is()`、不用 `inset` 简写；
- 图片比例用 `padding-top` 实现，`aspect-ratio` / `clamp()` / `backdrop-filter` 仅作渐进增强；
- 主布局用 grid，gap 同时写 `grid-gap` 兼容写法（含媒体查询里的覆盖）；
- 尊重 `prefers-reduced-motion`；
- 图片统一 `loading="lazy" decoding="async"`，首屏视频 `preload="metadata"`；
- `.window-content` 必须写 `width: 100%`：它是 `.window-frame` 的 flex 子项，
  只写 `margin: 0 auto` 会触发 shrink-to-fit，导致内容被挤到中间（EVENT 页曾经中空就是这个原因）。

> 说明：微信 X5 的真实环境无法在本地实测，以上靠降级写法保证。

---

## 五、本地运行

```bash
cd portfolio
python3 -m http.server 8765
# 中文站 http://127.0.0.1:8765/
# 韩文站 http://127.0.0.1:8765/index.ko.html
```

内容文件用 `.js` 而不是 `.json`，就是为了让 `file://` 双击打开也能直接用（避免 fetch 的跨域限制）。

### 校验内容文件

```bash
python3 tools/check_content.py
```

会检查：内容文件语法 → 中/韩键路径与数组长度逐条比对 → 所有 `assets/…` 路径是否真实存在 → 语言开关是否互指。

### 截图验收（可选）

整站是单页多 section，headless 截图滚动后不重绘，容易截到空白页。
`tools/make_shot.py` 会生成 `_shot.zh.html` / `_shot.ko.html`：
与正式页同结构，但只显示 URL hash 指向的那一个 section，视口固定 1440×900。

```bash
python3 tools/make_shot.py
# 然后对 http://127.0.0.1:8765/_shot.zh.html#channel1 截图
```

生成物已在 `.gitignore` 里，用完删掉即可。

> 测窄屏（≤560px）要用 **iframe 包装页**：新版 headless Chrome 的最小窗口宽是 500px，
> 直接 `--window-size=390` 会按 500px 布局再裁切，造成「假溢出」。
> iframe 内页面的 viewport = iframe 宽度，媒体查询才会正确生效。

---

## 六、性能与素材

| 目录 | 体积 | 说明 |
| --- | --- | --- |
| `assets/img/photos/` | 6.5MB | 32 张，长边 ≤1400px，JPEG q86 渐进式；原图在 git 历史里可取回 |
| `assets/img/project/` | 700KB | B 站封面等 |
| `assets/img/channel/` | 716KB | 频道封面 |
| `assets/img/concert/` | 328KB | 海报 + CAST |
| `assets/video/cover.mp4` | 912KB | 首屏视频，`preload="metadata"` |

照片原图 20.3MB → 6.5MB（省 68%），JPEG 量化损失 PSNR 均值 40.0 dB（36.2 ~ 44.6），肉眼无损。

---

## 七、发布

- **GitHub Pages**（主）：`https://leiqiyu.github.io/lei-qiyu-portfolio/` — Pages source：`main` / `/`
- 仓库：<https://github.com/LEIQIYU/lei-qiyu-portfolio>
- 备选：Vercel

发布前请先本地预览确认。

---

## 八、版本回退点

| Tag | 说明 |
| --- | --- |
| `v7-live-legacy` | 线上原版（16:9 构图基准） |
| `v8-job-portfolio` | 求职导向首版 |
| `v9-content-layer` | 四层分离（内容层落地） |
| `v10-pre-restructure` | v7 构图回退前的快照 |
| `v11-restyle` | v7 构图回退 + 简历重写（中韩同步） |
| `v12-job-focus` | 求职导向第三轮：目录简化 / 数据下沉到条目 / 演出页重排 / 分栏修正 |
| `v13-layout-cleanup` | 求职导向第四轮：章节小字进 chrome / CHANNEL 01 改版 / EVENT 左对齐 / 悬停预览与死代码下线 / 素材压缩 |

---

## License

Personal portfolio. Contents and assets © LEI QIYU.
