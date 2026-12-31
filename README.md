# LEI QIYU · Personal Portfolio

求职导向的个人作品集（目标岗位：**公演企划 / SNS 运营**）。
内容创作者 · 剪辑 · 摄影师，首尔常驻，中韩英三语。

- 韩文站（默认入口）：`index.html`
- 中文站：`index.zh.html`
- 无构建步骤：纯 HTML + CSS + 原生 JavaScript，`file://` 双击也能直接打开
- **开工前先读 [`AGENTS.md`](./AGENTS.md)**：本项目的长期协作规则（改哪些、怎么改、改完怎么验）

---

## 一、分层架构：内容 / 组件 / 行为 / 样式

```
portfolio/
├── index.html            # 韩文站页面壳（默认入口，内容由 JS 注入）
├── index.zh.html         # 中文站页面壳（结构与韩文站完全一致，只差语言与内容文件）
├── index.ko.html         # 旧韩文站直链的跳转页（meta refresh → ./），避免旧链接 404
│
├── AGENTS.md             # 本项目的长期协作规则（每轮开工前先读）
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
│   │   ├── channel/      #  频道封面（抖音竖版 dy-1~4 / YouTube 横版 yt-1~5）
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

`封面` → `ABOUT ME` → `Catalog` → `THE Dreamers` → `嗨皮海恩` → `PHOTO` → `MY SKILL` → `CONTACT ME`

> 第十四轮起下线了 `CONTENTS` / `CHANNEL 01` / `EVENT` 三个中转页：
> 目录页（Catalog）直接收纳 `THE Dreamers` / `嗨皮海恩` / `PHOTO` 三个作品入口，
> 封面上的四个文件夹与 CONTACT 页脚图标同步改成 `ABOUT ME` / `THE Dreamers` / `嗨皮海恩` / `PHOTO`。

---

## 二、怎么加内容（不用改页面代码）

### 新增一个项目

1. 把素材放进 `assets/img/project/`（或对应目录）；
2. 在 `data/content.zh.js` 的 `projects[]` 里加一条（韩文版 `content.ko.js` 同步加一条）；
3. 在 `nav[]` 里登记它的 `id` / 标签 / 跳转地址（目录页与封面文件夹自动出现该入口）；
4. 完事。页面、样式、交互全部自动生效。

`projects[]` 一条数据的字段：

| 字段 | 作用 |
| --- | --- |
| `id` / `kind` / `eyebrow` | 标识与页眉小字（`kind`：`content` / `event`） |
| `title` / `titleAlt` / `summary` | 标题、副标题、一句话摘要。`summary` 可传字符串或**字符串数组**（数组会渲染成多行 `.summary-line`） |
| `tags` | 顶部标签 |
| `meta[]` | 期间 / 负责 / 场地等键值表（`key` / `value` / `note`，`href` 可选，会渲染成外链） |
| `duties.{title,items}` | 职责说明；`items` 可以是纯字符串，也可以是 `{key, value}` 键值对。渲染为「小标题 + 单栏正文」 |
| `columns[]` | 视频分组：`{key, label, blocks[]}`，渲染成「LONG / SHORT」分组卡（整行一个分组，卡片横排） |
| `sections[]` | 正文：`split`（左右分栏）或 `grid`（2–3 栏） |

### 页面小字（eyebrow）走「壳声明 + 内容填充」

章节名（`THE Dreamers` / `嗨皮海恩` / …）显示在窗口标题栏右侧、与 `NEXT` 按钮同一排：

- **壳**（`index.html` / `index.zh.html`）只声明占位：`<span class="window-eyebrow" data-eyebrow="concert"></span>`；
- **内容层**提供文案：`projects[]` 里对应条目的 `eyebrow = "EVENT / CONCERT"`；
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
| `focus` | 该版本要重点展示的项目（卡片底色更实） |

切换方式：`index.html?role=planning` / `index.html?role=sns`（默认 `roles.default`；中文站同参数，写成 `index.zh.html?role=planning`），
页内点击按钮即可切换，**不刷新页面**；切换后封面文件夹与目录页顺序同步更新。

### 内容块类型（`sections[].items[]` / `columns[].blocks[]`）

`image` · `figure` · `media` · `embed` · `cast` · `note` · `stack`

- `media` 支持：
  - `stats[]`（`{label, value}`）→ 在缩略图下方罗列播放量 / 点赞 / 视频时长等数据；
  - `ratio`（`portrait` / `landscape`）→ 单条覆盖该栏的默认画幅；
  - `embed`（YouTube 视频 ID）→ 点击封面在页内插入播放器（窄屏不内嵌，直接走外链）；
- `cast` 不写 `items` 时只出标题 + 图片，不输出空的名单列表；
- `figure` / `image` 带 `href` 时图片本身变成外链；
- 新增类型只需在 `js/components.js` 里加一个 `blockXxx()`，再在数据里用 `type` 指定。

> ⚠️ `split` / `grid` 是 CSS grid：**一个内容块必须整体占据一个格子**。
> 组件层已经给每栏、每格套了 `.split-col` / `.grid-col` 容器，
> 新增块类型时不要再往 `split` / `grid` 里直接塞多个根元素，否则会被拆散到不同格子。

### 项目页的视频分组（`projects[].columns[]`）

`columns[]` 渲染成**整行一个分组**（`.media-cols`），分组标题沿用站点既有的文件夹页签样式
（`LONG` 蓝、`SHORT` 橙），卡片横向排列、不内部滚动：

- **LONG**：横版封面（YouTube 原生 16:9），一行 2 张；
- **SHORT**：竖版封面（YouTube Shorts 竖版图），一行 3 张。

每条视频的数据写在对应 `media.stats[]` 里 —— 没有独立的「代表作后台数据」板块。

**当前数据（第十四轮）**：THE Dreamers 的 YouTube 频道共 5 条 —— LONG 2 条（首演 Behind The Scenes）、
SHORT 3 条。数据取自 YouTube 公开页面的结构化数据（播放数 / 点赞数 / 时长），
封面图由 `i.ytimg.com` 的 `maxresdefault`（横版）与 `oar2`（竖版）下载后压缩入 `assets/img/concert/`。

> ⚠️ `studio.youtube.com/video/<id>/edit` 是**后台编辑地址**（需登录），对外只放
> `youtube.com/watch?v=<id>` 公开观看地址；两者的 `<id>` 一致，后台地址只用于自己回查数据。

---

## 三、交互约定

| 需求 | 实现 |
| --- | --- |
| 不劫持滚动 | 完全使用浏览器原生锚点滚动（CSS `scroll-behavior: smooth`），无 JS 拦截 |
| 不做强制入场动画 | 已删除 ABOUT 的 IO 弹出动画与 JS 平滑滚动 |
| 装饰动效收敛 | 鼠标光点轨迹为**全站**生效（第五轮起）：单一 `position: fixed` 视口层画布挂在 `body` 末尾，滚到任何分区都继续跟随鼠标；`pointer-events: none`，不挡交互 |
| 动效降级 | `prefers-reduced-motion: reduce` 不绘制粒子；触屏（`(hover: hover)` 不匹配）不绘制；标签页隐藏时暂停绘制 |
| 目录悬停预览 | **已下线**（`.catalog-preview` 相关 CSS、渲染、数据一并删除） |
| 视频按需加载 | 默认只显示封面，点击才插入 `youtube-nocookie` iframe；关闭按钮移除 iframe → 资源释放 |
| 窄屏入口 | 视频卡下方常驻「打开原链接 ↗」，窄屏（≤700px）不内嵌，直接走外链 |
| 一键复制 | `navigator.clipboard` → `document.execCommand('copy')` → 选中文本提示手动复制，三级回退 |
| 小工具嵌入 | linktr.ee 返回 `X-Frame-Options: SAMEORIGIN`，无法 iframe 嵌套，改为外链药丸卡片 |
| 封面构图 | 16:9 纯窗口框 + 4 个散落文件夹，不放任何文案区 |
| 外部依赖 | **只有 Google Fonts 一个**。请求 3 个字族（Noto Serif KR / Noto Serif SC / Inter），是首屏最大开销来源，见「性能与素材」 |

### 字体依赖的取舍

CSS 里保留完整回退栈，但**只从 Google Fonts 请求真正用到的族**：

```css
--font-sans:  "Inter", "IBM Plex Sans", -apple-system, … ;
--font-serif: "Noto Serif KR", "Nanum Myeongjo", "Noto Serif SC", … ;
```

| 字族 | 在 CSS 栈里 | 从 Google 请求 | 理由 |
| --- | --- | --- | --- |
| Noto Serif KR | ✅ 第 1 位 | ✅ | 韩文正文（명조체），实际下载 1.70MB |
| Noto Serif SC | ✅ 第 3 位 | ✅ | 中文衬线正文，实际下载 642KB |
| Inter | ✅ 第 1 位 | ✅ | 拉丁/数字，实际下载 47KB |
| Nanum Myeongjo | ✅ 第 2 位（本地回退） | ❌ **不请求** | 网络日志证明整页 **0 下载**，请求它只是白白多 276 条 `@font-face` |
| IBM Plex Sans | ✅ 第 2 位（本地回退） | ❌ **不请求** | 同上，0 下载 |

- 保留在 CSS 栈里 = 用户本机若装了这套字，仍按原样生效；只是不再从网络下载。
- 删掉请求后 Google Fonts 的 CSS 响应 **821KB → 636KB**（未压缩），gzip 传输 **202KB → 163KB（-19%）**，`@font-face` 规则 1004 条 → 703 条。
- **判断依据是网络日志，不是推测**：改前在真实浏览器里滚完整页，确认这两族一次都没下载过。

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
# 韩文站 http://127.0.0.1:8765/
# 中文站 http://127.0.0.1:8765/index.zh.html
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
# 然后对 http://127.0.0.1:8765/_shot.zh.html#concert 截图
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
| `assets/img/channel/` | 1.2MB | 频道封面（dy-1~4 竖版 / yt-1~5 横版） |
| `assets/img/concert/` | 328KB | 海报 + CAST |
| `assets/img/about/` | 240KB | 头像 |
| `assets/video/cover.mp4` | 912KB | 首屏视频，`preload="metadata"` |
| **合计** | **9.9MB** | |

照片原图 20.3MB → 6.5MB（省 68%），JPEG 量化损失 PSNR 均值 40.0 dB（36.2 ~ 44.6），肉眼无损。

### 首屏真实加载量（中文站，真实浏览器实测）

| 项目 | 体积 | 说明 |
| --- | --- | --- |
| 站点自身（HTML+CSS×3+JS×2+数据+首屏 1 图） | 350KB | `loading="lazy"` 生效，其余图片不参与首屏（原始字节；GitHub Pages 走 gzip 后文本部分仅 31KB） |
| `assets/video/cover.mp4` | 911KB | 封面视频，`preload="metadata"` 但因 `autoplay` 仍会完整下载 |
| Google Fonts CSS（gzip 传输） | 163KB | 3 族 12 字重 → 703 条 `@font-face`（未压缩 636KB） |
| Google Fonts woff2 × 41 | 2,394KB | Noto Serif KR 1,705KB（31 片）/ Noto Serif SC 642KB（9 片）/ Inter 47KB（1 片） |
| **首屏合计** | **约 3.73MB** | **字体 2,557KB，占 67%** |

> 仓库里全部素材合计 9.9MB，但**首屏只加载 350KB 站点文件 + 911KB 视频 + 2.56MB 字体**。
> 写真图（6.5MB）全部懒加载，不进首屏。
>
> **清理前后同口径对比**（同一台机器、同一网络、同一浏览器实测）：
>
> | | 清理前 | 清理后 | 差异 |
> | --- | --- | --- | --- |
> | Fonts CSS（未压缩） | 821KB | 636KB | **−180.7KB（−22.5%）** |
> | Fonts CSS（gzip 传输） | 202KB | 163KB | **−37.7KB（−19.1%）** |
> | `@font-face` 规则数 | 1,004 条 | 703 条 | −301 条 |
> | 实际下载的 woff2 | 41 个 / 2,394KB | 41 个 / 2,394KB | **0 变化** |
> | 首屏合计 | 3.77MB | 3.73MB | −39KB |
>
> woff2 一个字节都没少 —— 因为删掉的两族**本来就没下载过**（网络日志实测下载次数为 0），
> 省下的只是 CSS 里 301 条永远不会命中的 `@font-face` 声明。

### 未被引用的素材（保留在盘上，待确认后再删）

| 文件 | 体积 | 状态 |
| --- | --- | --- |
| `assets/img/channel/dy-4.jpg` | 88KB | 韩国黑五短视频封面。第五轮 SHORT 改为 3 条后暂时没有引用；恢复第 4 条只需在 `data/content.*.js` 的 SHORT 里加回一条并指向它 |

---

## 七、发布

- **GitHub Pages**（主）：`https://leiqiyu.github.io/lei-qiyu-portfolio/` — Pages source：`main` / `/`
  - 根路径 `/` = **韩文站**（默认入口）
  - `/index.zh.html` = 中文站
  - `/index.ko.html` = 旧韩文站直链 → 自动跳回根路径
- 仓库：<https://github.com/LEIQIYU/lei-qiyu-portfolio>
- 备选：Vercel

发布前请先本地预览确认。

### 推送方式：账号级 SSH key（不再用 PAT）

本机发版走 SSH。仓库 `origin` 的 **push URL** 已设为 `git@github.com:LEIQIYU/lei-qiyu-portfolio.git`，
**fetch URL 仍是 HTTPS**（公开仓库免密，不受 SSH 状态影响）。日常发版就一条命令：

```bash
git push origin main
```

凭据说明：

- 私钥在 `~/.ssh/id_ed25519`（仓库目录之外，权限 `600`）。**不要提交、不要复制、不要外传。**
  公钥已加到 GitHub 账号的 SSH keys，标题 `LEIQIYU MacBook (portfolio deploy)`，
  指纹 `SHA256:crP4xdKI2R9EoIhscBcpcJGchBcrb7/oBfgrJJg8tUo`。
- 原来的两个 classic PAT（`portfolio-push` / `portfolio-push-v2`）**已全部删除**。
  classic PAT 的 `repo` 是全仓库读写权限，比 fine-grained 危险得多，而且会到期发提醒邮件。
- 此前「临时 deploy key → 推完即删」那套流程不再需要；deploy key 只在需要把写权限限制在单仓库时才用。
- 认证异常时先自查：`ssh -T git@github.com` 应返回 `Hi LEIQIYU! You've successfully authenticated`。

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
| `v14-content-refresh` | 求职导向第五轮：全站鼠标光点 / ABOUT ME 文案改写 / CONTENTS·Kiyo Ray 去掉 portrait 标签 / CHANNEL 01 换数据 / THE Dreamers 重排 / MY SKILL 去掉语言等级 |
| `v15-cleanup` | 第五轮收尾：清理死 CSS / SHORT 定稿 3 条 / 补 AGENTS.md 与 README |
| `v16-audit-cleanup` | 求职导向第六轮：无效依赖审计（Google Fonts 5 族 → 3 族）/ 色板 token 复用 / 首屏体积与移动端复查 |
| `v17-github-link` | 第七轮：CONTACT ME 增加 GitHub 仓库链接（双站同步）→ 同轮末已按用户要求撤回，见 `v18` |
| `v18-korean-default` | 第八轮：韩文站改为默认入口（`index.html`）/ 中文站移至 `index.zh.html` / CONTACT ME 撤回 GITHUB 行 |
| `v19-hash-landing` | 第九轮：修「带 hash 直开落错分区」缺陷 / 补 `index.ko.html` 旧链接跳转页 |
| `v20-ssh-publish` | 第十轮：删除两个 classic PAT（`portfolio-push` / `portfolio-push-v2`）/ 改用账号级 SSH key 发版 / README 补推送说明 |
| `v21-cn-phone` | 第十一轮：CONTACT ME 在 PHONE 之后增加 `+86 17392282383`（中韩双站同步） |
| `v22-restructure` | 第十四轮：下线 `CONTENTS` / `CHANNEL 01` / `EVENT` 三个中转页 → 目录页直接收纳 01 THE Dreamers / 02 嗨皮海恩 / 03 PHOTO；THE Dreamers 提到嗨皮海恩之前；THE Dreamers 页新增 YouTube 视频分组（LONG × 2 / SHORT × 3，真实播放与点赞数据）；死代码与死 CSS 一并清理 |

### 已知问题（尚未修，待确认）

**已修复：带 hash 的地址落点问题（`v19-hash-landing`）。**
原先直接打开 `index.html#photo`，浏览器会在各分区内容尚未由 JS 渲染时就把滚动位置定在 `#photo`，
JS 渲染完成后文档变高，滚动位置却停在旧坐标，于是视口停在错误的分区。
修法：`js/app.js` 新增 `scrollToHash()`，在 `boot()` 里 `renderAll()` 之后按 `location.hash`
重新定位一次对应 `section`，并临时关掉 `scroll-behavior: smooth` 避免二次动画。

- 实测（1128×804 视口，iframe 探针读视口中线所在分区）：
  修复前 `/#photo`→cover、`/#concert`→cover、`/#contact`→about；
  修复后 `/#photo`→photo、`/#concert`→concert、`/#contact`→contact，中韩双站一致。
- 站内点击（封面文件夹 → 分区）走的是同文档锚点，本来就正常，修复后未受影响（已回归验证）。

**首屏 2.4MB 的字体负载还没压（需用户定夺是否动）。**
Noto Serif KR 在 CSS 里被拆成 124 个 unicode-range 分片（3 个字重共用同一批文件），
本次实际用到 31 片（1.70MB）；Noto Serif SC 是 101 片里用到 9 片（642KB）。
可行的三条路都会动到排版或字体来源，因此**未擅自实施**：

1. **自托管 + 子集化**：把用到的字形子集化成本地 woff2，预计 2.4MB → 200KB 级；
   但要自己维护字体文件、失去 Google 的自动更新。
2. **中文站把 Noto Serif SC 提到 Noto Serif KR 前面**：中文正文直接命中 SC，
   不再下载 KR 的 CJK 分片，**但中文衬线的字形会变**（KR 与 SC 是两套字）。
3. **用 `text=` 参数按页面裁剪**：Google 支持按文本子集化，但内容一改就要重新生成 URL。

另外 `cover.mp4`（911KB）是站内最大的单个文件，可转成更短/更小码率，
但会改变封面观感，属于视觉变更 —— **已决定不压缩，保持现状**。

---

## License

Personal portfolio. Contents and assets © LEI QIYU.
