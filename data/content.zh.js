/* =========================================================
   LEI QIYU · Portfolio — 内容源文件（中文站）
   ------------------------------------------------------------
   站内所有文案与项目数据都只在这里维护：
   · 项目（标题/描述/职责/成果/图片/视频/标签）→ projects
   · 岗位版本（项目排序 / 首页介绍 / 展示重点）→ roles.versions
   · 页面文案 → 各页面顶层字段

   规则：
   1. 新增项目 = 往 projects 里加一条 + 素材放进 assets/img/ 对应目录；
      不需要改动任何 HTML 或 JS。
   2. 切换岗位版本：?role=planning | ?role=sns（默认 roles.default）。
   3. 内部是严格 JSON 语法（仅外层为 window.SITE = ），
      可用 tools/check_content.py 校验。
   ========================================================= */

window.SITE = {
  meta: {
    lang: "zh",
    htmlLang: "zh-Hans",
    title: "LEI QIYU · 作品集",
    description:
      "LEI QIYU — 内容创作者 · 剪辑 · 摄影师。视频策划与制作、SNS 平台运营、演出与活动企划。首尔常驻，中韩英三语。",
    langSwitch: { href: "index.ko.html", label: "한국어", aria: "切换到韩文版" }
  },

  /* =======================================================
     界面文案（组件里不写死语言，全部来这里取）
     ======================================================= */
  ui: {
    catalogLabel: "作品目录",
    catalogTitle: "Catalog",
    catalogYear: "2026",
    catalogSub: "Of Works",
    caseLabels: {
      background: "项目背景",
      role: "个人职责",
      approach: "解决方案",
      result: "结果"
    },
    copy: "复制",
    copied: "已复制",
    copyFail: "复制失败，请手动选中复制",
    close: "关闭",
    openExternal: "打开原链接"
  },

  /* =======================================================
     岗位版本：控制项目排序、首页介绍与展示重点
     ======================================================= */
  roles: {
    default: "planning",
    versions: {
      planning: {
        label: "公演企划 · SNS 运营",
        hero: {
          kicker: "CONTENT CREATOR · EDITOR · PHOTOGRAPHER",
          title: "LEI QIYU",
          tagline: "我做视频与 SNS，也做演出企划。",
          intro: "首尔常驻 · 中韩英三语 · 从内容生产线到演出现场都能接。"
        },
        navOrder: ["contents", "event", "film", "photo", "about"],
        focus: ["event", "contents"]
      },
      sns: {
        label: "SNS 运营 · 内容制作",
        hero: {
          kicker: "CONTENT CREATOR · EDITOR · PHOTOGRAPHER",
          title: "LEI QIYU",
          tagline: "一个人做四个平台，从拍摄剪到数据复盘。",
          intro: "首尔常驻 · 中韩英三语 · YouTube / 小红书 / 抖音 / Bilibili 同步运营。"
        },
        navOrder: ["contents", "about", "event", "photo", "film"],
        focus: ["contents", "photo"]
      }
    }
  },

  /* =======================================================
     首页 5 个入口
     ======================================================= */
  nav: [
    { id: "about", label: "ABOUT ME", sub: "自我介绍 · 能力概览", href: "#about", preview: "assets/img/about/me.jpg" },
    { id: "contents", label: "CONTENTS", sub: "频道与内容运营", href: "#contents", preview: "assets/img/channel/linktree.jpg" },
    { id: "event", label: "EVENT", sub: "演出与活动企划", href: "#event", preview: "assets/img/concert/poster.jpg" },
    { id: "film", label: "FILM", sub: "短片创作", href: "#film", preview: "assets/img/project/film-poster.jpg" },
    { id: "photo", label: "PHOTO", sub: "写真合集", href: "#photo", preview: "assets/img/photos/forest-1.jpg" }
  ],

  /* =======================================================
     ABOUT ME
     ======================================================= */
  about: {
    title: "ABOUT ME",
    photo: "assets/img/about/me.jpg",
    photoAlt: "LEI QIYU portrait",
    /* 只渲染 lang 与当前站点语言一致的面板；保留 EN 文案备用 */
    panels: [
      {
        lang: "zh",
        text: "你好！我是 LEI QIYU，一名内容创作者兼摄影师。我从事视频策划·制作·剪辑，社交媒体平台运营，以及演出和活动策划等多方面的工作。我具有多语言能力（中文·韩文·英文）并熟练使用设计·剪辑·AI 工具进行创作以及 Vibe Coding。",
        cta: "查看更多作品 →",
        ctaHref: "#index"
      },
      {
        lang: "ko",
        text: "안녕하세요! 저는 콘텐츠 크리에이터이자 포토그래퍼 LEI QIYU입니다. 영상 기획·제작·편집, SNS 플랫폼 운영, 공연 및 행사 기획 등 다양한 분야에서 활동하고 있습니다. 한국어·영어·중국어 3개 국어에 능통하며, 영상 편집·디자인·AI 도구(Vibe Coding)까지 능숙하게 활용합니다.",
        cta: "더 많은 작품 보기 →",
        ctaHref: "#index"
      },
      {
        lang: "en",
        text: "Hello! I'm LEI QIYU, a content creator and photographer. I specialize in video planning, production, editing, SNS platform operation, and performance & event planning. I am fluent in English, Chinese and Korean. I am also proficient in editing, design tools, and AI tools including Codex and MiniMax, with Vibe Coding skills.",
        cta: "View more works →",
        ctaHref: "#index"
      }
    ],
    chips: ["视频策划 · Planning", "拍摄 · Shooting", "剪辑 · Editing", "SNS 运营", "演出企划", "海报 · Poster", "AI 工具 · Vibe Coding"],
    facts: [
      { key: "학력", value: "高丽大学 媒体学부 · 人文学与文化产业融合专业" },
      { key: "어학", value: "中文（母语）· 韩语 TOPIK 6 级 · 英语 IELTS 7" },
      { key: "경력", value: "2023 年起持续运营 YouTube / 小红书 / 抖音 / Bilibili" }
    ]
  },

  /* =======================================================
     CONTENTS（索引页）
     ======================================================= */
  contents: {
    title: "CONTENTS",
    lead: "我的个人账号与内容运营——一个人把四个平台做起来。",
    cards: [
      {
        num: "CHANNEL 01",
        name: "我的内容账号",
        desc: "YouTube、小红书、抖音、B 站——中韩英三条线同时在跑。",
        href: "#channel1",
        tone: "green"
      },
      {
        num: "CHANNEL 02",
        name: "《嗨皮海恩》中文版",
        desc: "我负责编辑和运营，把韩国综艺搬到了中国的平台上。",
        href: "#channel2",
        tone: "blue"
      }
    ]
  },

  /* =======================================================
     CHANNEL 01（三栏：PLATFORM / SHORT / LONG）
     ======================================================= */
  channel1: {
    title: "我的内容矩阵",
    lead: "YouTube · 小红书 · 抖音 · Bilibili——拍摄、剪辑、封面、发布、数据复盘，都是我自己做。",
    columns: [
      {
        key: "platform",
        label: "PLATFORM",
        blocks: [
          {
            type: "image",
            src: "assets/img/channel/linktree.jpg",
            alt: "linktr.ee/raykiyo — Kiyo Ray",
            caption: "我的 Linktree 主页：8K 位关注者从这里进入我的小红书、B 站、抖音与邮箱。",
            href: "https://linktr.ee/raykiyo"
          },
          {
            type: "link",
            label: "more about me",
            host: "linktr.ee",
            handle: "raykiyo",
            href: "https://linktr.ee/raykiyo"
          },
          {
            type: "list",
            items: [
              { name: "YouTube", handle: "@lei_kiyo", stat: "2023 ~ · 2,500+ 订阅" },
              { name: "小红书", handle: "@kiyo不kiyo", stat: "1.4 万粉丝 · 52.3 万个赞" },
              { name: "Bilibili", handle: "kiyo不kiyo 的个人空间", stat: "中文长视频" },
              { name: "抖音", handle: "kiyo不kiyo", stat: "短视频 · 街访 · 备考" }
            ]
          },
          {
            type: "tags",
            items: ["일상 브이로그", "뷰티", "ASMR", "사진", "커버"]
          }
        ]
      },
      {
        key: "short",
        label: "SHORT",
        blocks: [
          {
            type: "media",
            poster: "assets/img/channel/dy-1.jpg",
            alt: "圣水篇",
            title: "圣水篇",
            sub: "首尔圣水洞街访 · 24.2 万播放",
            href: "https://v.douyin.com/_SDBhTviz54/"
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-2.jpg",
            alt: "龙山篇",
            title: "龙山篇",
            sub: "龙山城市漫游 · 14.2 万播放",
            href: "https://v.douyin.com/PW96ikQTf8w/"
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-3.jpg",
            alt: "纯自学雅思 7.0",
            title: "纯自学雅思 7.0",
            sub: "备考经验与 tips · 5.9 万播放",
            href: "https://v.douyin.com/XJDy-A0UsxE/"
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-4.jpg",
            alt: "day in my life",
            title: "day in my life",
            sub: "一天的生活记录 · 6.7 万播放",
            href: "https://v.douyin.com/Rjt4odleUSw/"
          }
        ]
      },
      {
        key: "long",
        label: "LONG",
        blocks: [
          {
            type: "media",
            poster: "assets/img/channel/yt-1.jpg",
            alt: "Living alone in Seoul",
            title: "Living alone in Seoul｜room tour",
            sub: "首尔独居：房间 tour 到出门的一整天",
            href: "https://youtu.be/Qlp0CXD1NWE",
            embed: "Qlp0CXD1NWE"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-2.jpg",
            alt: "Living Alone Diary",
            title: "Living Alone Diary｜self-care",
            sub: "独居日记：自我护理、期末自习、一个人剪头发",
            href: "https://youtu.be/F6EyYGLiOUA",
            embed: "F6EyYGLiOUA"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-3.jpg",
            alt: "KoR VLOG",
            title: "KoR VLOG｜date with me",
            sub: "韩国约会日与烟花祭的周末",
            href: "https://www.youtube.com/watch?v=eMHE3sdVcBU",
            embed: "eMHE3sdVcBU"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-4.jpg",
            alt: "Vlog: back to school",
            title: "Vlog｜back to school…moving on",
            sub: "开学季 · 一个人的新阶段",
            href: "https://www.youtube.com/watch?v=3yWtm9xEwsw",
            embed: "3yWtm9xEwsw"
          }
        ]
      }
    ],
    analytics: {
      title: "数据复盘",
      sub: "YOUTUBE ANALYTICS",
      note: "代表作《Living alone in Seoul》后台数据",
      stats: [
        { num: "30,832", label: "播放次数" },
        { num: "986.5", unit: " 小时", label: "观看时长" },
        { num: "1,271", label: "带来的订阅" },
        { num: "594,617", label: "缩略图曝光" },
        { num: "3.9", unit: "%", label: "缩略图点击率" }
      ],
      comment:
        "复盘方式：把每条片子的曝光与点击率对照标题、封面一起看，决定下一条用什么角度切入；平台之间按“能拍什么”分配题材，而不是同一素材平均分发。"
    }
  },

  /* =======================================================
     EVENT（索引页）
     ======================================================= */
  event: {
    title: "EVENT",
    lead: "演出与活动企划——把演出信息结构化，管好票务渠道与 SNS 宣传节奏。",
    cards: [
      {
        num: "CONCERT",
        name: "THE Dreamers",
        desc: "首尔 K-POP 故事演唱会：13 个场次、每周六晚 7 点开演。演出企划与内容营销团队的一员。",
        href: "#concert",
        tone: "orange"
      }
    ],
    facts: [
      { key: "기간", value: "2026.11.21 – 2027.02.13" },
      { key: "공연", value: "매주 토요일 7 PM" },
      { key: "장소", value: "팝틴스트홀 POPTINST HALL" },
      { key: "LINE UP", value: "DIGNITY · AIMERS" }
    ]
  },

  /* =======================================================
     项目库
     新增项目 = 加一条 + 放素材，不改页面代码
     ======================================================= */
  projects: [
    {
      id: "concert",
      kind: "event",
      eyebrow: "EVENT / CONCERT",
      title: "THE Dreamers",
      titleAlt: "",
      summary: "K-POP STORY CONCERT — A story of rising K-POP idols, live on stage.",
      tags: ["公演企划", "SNS 宣传", "票务信息管理"],
      meta: [
        { key: "기간", value: "2026.11.21 – 2027.02.13", note: "13회차 공연" },
        { key: "공연", value: "매주 토요일 7 PM" },
        { key: "장소", value: "팝틴스트홀 POPTINST HALL", note: "서울 종로구 자하문로 307 지하3층" },
        { key: "진행", value: "Presented by LEQWORKS" },
        { key: "담당", value: "공연 기획 & 콘텐츠 마케팅팀" },
        { key: "안내", value: "@kpop.thedreamers", note: "Instagram · TikTok · YouTube" }
      ],
      case: {
        background:
          "《THE Dreamers》是一档以“出道中的 K-POP 偶像”为题的常设故事型演唱会，在首尔 팝틴스트홀 每周六固定开演，13 个场次连续进行。我所在的团队负责这场演出的企划与内容营销。",
        role:
          "在演出企划与内容营销团队中负责演出信息与宣传内容：把日程、场地、场次与出演组合整理成对外可用的结构化信息，维护官方宣传账号与售票导流页面，向观众同步每一场的出演组合变化。",
        approach:
          "演出信息只维护一份结构化数据（期间 / 时间 / 场地 / 场次 / 出演 / 售票渠道），再由它派生海报、公告与宣传帖，避免同一信息在多处出错；售票渠道按国内外分开（韩国 NOL·Naver·Coupang，海外 KKday·Trip.com），并在官方 Linktree 上把申请、购票与咨询集中到一个入口。",
        result:
          "13 个场次持续进行，售票与宣传信息由同一份数据驱动，海外购票者也能通过同一入口完成预约与咨询。官方宣传账号 @kpop.thedreamers 与 Linktree 页面上线并持续更新。"
      },
      sections: [
        {
          type: "split",
          left: {
            type: "figure",
            src: "assets/img/concert/poster.jpg",
            alt: "THE Dreamers 公演海报",
            caption: "官方演出海报 · THE Dreamers（Presented by LEQWORKS）"
          },
          right: {
            type: "stack",
            items: [
              {
                type: "embed",
                label: "TICKETS & INFO",
                host: "linktr.ee / thedreamers.show",
                href: "https://linktr.ee/thedreamers.show?utm_source=linktree_profile_share&ltsid=0669c44c-e554-4a8c-8f64-23ac8e69e6d6",
                note: "官方 Linktree：票务渠道、演出申请与联系方式集中在一页。"
              },
              {
                type: "list",
                title: "TICKETS",
                items: [
                  { label: "Domestic", value: "NOL 티켓 · 네이버 예약 · 쿠팡" },
                  { label: "Global", value: "KKday · Trip.com" },
                  { label: "Pre-show", value: "Application Form (사전 신청)" }
                ]
              },
              {
                type: "cast",
                title: "LINE UP",
                figure: { src: "assets/img/concert/cast.jpg", alt: "THE Dreamers CAST — DIGNITY / AIMERS" },
                items: [
                  {
                    name: "디그니티",
                    alias: "DIGNITY",
                    desc: "2024년 7월 데뷔 · 공식 팬덤명 ‘티어(TYer)’"
                  },
                  {
                    name: "에이미스",
                    alias: "AIMERS",
                    desc: "2022년 11월 데뷔 · 공식 팬덤명 ‘에이미밍(AIMING)’"
                  }
                ],
                note: "※ 출연 그룹은 회차마다 다릅니다. 구매하신 날짜의 세트리리스트를 꼭 확인해 주세요."
              }
            ]
          }
        }
      ]
    },
    {
      id: "channel2",
      kind: "content",
      eyebrow: "CONTENTS / CHANNEL 02",
      title: "<嗨皮海恩>",
      titleAlt: "해피해은 · HAEPPY",
      summary: "把韩国综艺的 YouTube 视频翻成中文，在 B 站等中国平台做起来。",
      tags: ["中文本地化", "内容编辑", "账号运营"],
      meta: [
        { key: "기간", value: "2023.12 – 2024.06" },
        { key: "담당", value: "운영 | 편집" },
        { key: "채널", value: "Bilibili · 哔哩哔哩《嗨皮海恩》" },
        { key: "링크", value: "https://b23.tv/975VwbQ", href: "https://b23.tv/975VwbQ" }
      ],
      case: {
        background:
          "韩国综艺《해피해은(HAEPPY)》在 YouTube 持续更新，但中文观众缺少一个稳定的中文入口，节目组需要在中国平台建立自己的内容线。",
        role:
          "负责该节目主要中文版本的编辑与账号运营——把 YouTube 视频全数本地化为中文（翻译、剪辑、包装），并在中国平台（B 站等）持续发布。",
        approach:
          "建立一条可复用的中文本地化流程：选片 → 翻译与校对 → 剪辑与字幕包装 → 标题与封面 → 分发节奏。",
        result:
          "中文内容线稳定运转，成为节目在中文市场持续曝光的窗口。以下为已上线的中文版本。"
      },
      sections: [
        {
          type: "grid",
          items: [
            {
              type: "media",
              poster: "assets/img/project/bili-1.jpg",
              alt: "嗨皮海恩 中文字幕版 01",
              title: "中文字幕版 01",
              sub: "中文配音与字幕同步整理",
              href: "https://www.bilibili.com/video/BV1qDE36kEjh"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-2.jpg",
              alt: "嗨皮海恩 中文字幕版 02",
              title: "中文字幕版 02",
              sub: "同一梗的中文化表达处理",
              href: "https://www.bilibili.com/video/BV1aDTc6kEJv"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-3.jpg",
              alt: "嗨皮海恩 中文字幕版 03",
              title: "中文字幕版 03",
              sub: "剪辑节奏按中文语感重排",
              href: "https://www.bilibili.com/video/BV19A8n6dE97"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-4.jpg",
              alt: "嗨皮海恩 中文字幕版 04",
              title: "中文字幕版 04",
              sub: "标题与封面本地化",
              href: "https://www.bilibili.com/video/BV1cLYg6UEag"
            }
          ]
        }
      ]
    },
    {
      id: "film",
      kind: "film",
      eyebrow: "FILM",
      title: "<불청객>",
      titleAlt: "DOMANI BULANCE",
      summary:
        "一部关于“在城市的背街小巷游荡、与陌生女性相遇却什么都没发生”的短片——我第一次从企划到后期全程参与。",
      tags: ["摄影", "剪辑", "独立电影"],
      meta: [
        { key: "장르", value: "단편영화" },
        { key: "기간", value: "2024" },
        { key: "담당", value: "촬영 (Dir. of Photography) · 편집 (Editors)" },
        { key: "제작", value: "HYBE MEDIA STUDIO" },
        { key: "영상", value: "YouTube", href: "https://www.youtube.com/watch?v=csOuJyHe0Xs" }
      ],
      award: "*제14회 충무로 단편, 독립영화제-심사위원 특별상",
      case: {
        background:
          "《불청객》由 HYBE MEDIA STUDIO 制作，导演 성호 윤화。这是我第一次从企划到后期全程参与的短片。",
        role:
          "企划阶段与 5 名组员一起做剧本研究与分镜（콘티），协助导演进行演员选定与道具准备；拍摄前负责器材租赁与相机／灯光设置；拍摄当日提前到场准备，与导演协作完成全天拍摄；后期担任剪辑，发现天气导致的画面问题后与导演商议并补拍，同时清理录音噪点。片尾职员表署名：촬영 / 편집。",
        approach:
          "在 5 人小队、无专职灯光与美术的条件下跑通一条完整生产链：剧本研究 → 分镜 → 器材与布光预置 → 现场拍摄 → 天气应急预案（补拍）→ 声音清理交付。",
        result:
          "入选第 14 届忠武短片独立电影节，获评审委员特别赏（심사위원 특별상）；完整成片公开于 YouTube。"
      },
      sections: [
        {
          type: "split",
          left: {
            type: "figure",
            src: "assets/img/project/film-poster.jpg",
            alt: "불청객 poster",
            caption: "官方海报 · DOMANI BULANCE（HYBE MEDIA STUDIO）"
          },
          right: {
            type: "stack",
            items: [
              {
                type: "note",
                text: "*제14회 충무로 단편, 독립영화제-심사위원 특별상"
              },
              {
                type: "figure",
                src: "assets/img/project/film-crew.jpg",
                alt: "불청객 crew list",
                caption: "片尾职员表：本人担任摄影（촬영）与剪辑（편집）"
              }
            ]
          }
        }
      ]
    }
  ],

  /* =======================================================
     PHOTO — Portrait Photo Book
     ======================================================= */
  photo: {
    title: "Portrait Photo Book",
    lead: "个人写真集——拍摄、造型与后期整理出来的六个组。",
    groups: [
      {
        key: "retro",
        name: "Retro Warm Tone",
        caption: "暖调的复古质感，光线偏柔的一组。",
        cover: "assets/img/photos/retro-1.jpg",
        photos: [
          "assets/img/photos/retro-1.jpg",
          "assets/img/photos/retro-2.jpg",
          "assets/img/photos/retro-3.jpg",
          "assets/img/photos/retro-4.jpg",
          "assets/img/photos/retro-5.jpg",
          "assets/img/photos/retro-6.jpg",
          "assets/img/photos/retro-7.jpg"
        ]
      },
      {
        key: "silk",
        name: "Silk & Classic",
        caption: "丝质与经典造型，安静的一组。",
        cover: "assets/img/photos/silk-1.jpg",
        photos: [
          "assets/img/photos/silk-1.jpg",
          "assets/img/photos/silk-2.jpg",
          "assets/img/photos/silk-3.jpg",
          "assets/img/photos/silk-4.jpg",
          "assets/img/photos/silk-5.jpg",
          "assets/img/photos/silk-6.jpg"
        ]
      },
      {
        key: "midnight",
        name: "Midnight Romance",
        caption: "夜色与情绪，画面偏暗的一组。",
        cover: "assets/img/photos/midnight-1.jpg",
        photos: [
          "assets/img/photos/midnight-1.jpg",
          "assets/img/photos/midnight-2.jpg",
          "assets/img/photos/midnight-3.jpg",
          "assets/img/photos/midnight-4.jpg",
          "assets/img/photos/midnight-5.jpg",
          "assets/img/photos/midnight-6.jpg"
        ]
      },
      {
        key: "friends",
        name: "Friends",
        caption: "和朋友一起拍，记录关系的一组。",
        cover: "assets/img/photos/friends-1.jpg",
        photos: [
          "assets/img/photos/friends-1.jpg",
          "assets/img/photos/friends-2.jpg",
          "assets/img/photos/friends-3.jpg",
          "assets/img/photos/friends-4.jpg",
          "assets/img/photos/friends-5.jpg",
          "assets/img/photos/friends-6.jpg"
        ]
      },
      {
        key: "forest",
        name: "White Horse in the Forest",
        caption: "森林与白马之间的白纱写真。숲과 흰 말, 웨딩 스틸.",
        cover: "assets/img/photos/forest-1.jpg",
        photos: [
          "assets/img/photos/forest-1.jpg",
          "assets/img/photos/forest-2.jpg",
          "assets/img/photos/forest-3.jpg",
          "assets/img/photos/forest-4.jpg",
          "assets/img/photos/forest-5.jpg",
          "assets/img/photos/forest-6.jpg"
        ]
      },
      {
        key: "swing",
        name: "Swing in the Meadow",
        caption: "草坪秋千上的两张脸。들판의 그네 위, 두 사람의 표정.",
        cover: "assets/img/photos/swing-1.jpg",
        photos: ["assets/img/photos/swing-1.jpg"]
      }
    ]
  },

  /* =======================================================
     MY SKILL
     ======================================================= */
  skill: {
    title: "MY SKILL",
    columns: ["구분", "활용능력(상/중/하)", "프로그램명"],
    rows: [
      { key: "영상", rank: "상", programs: "프리미어, Final Cut, CapCut, 애프터 이펙트" },
      { key: "기획", rank: "중", programs: "기획안 · 대본 · 콘티 · 씬브레이크다운 · 구성안 작성" },
      { key: "그래픽", rank: "중", programs: "포토샵, 일러스트" },
      { key: "촬영", rank: "중", programs: "Mirrorless ILC (Sony a7C II), Digital Camera (Canon G7X II)" },
      { key: "음향", rank: "중", programs: "프로툴스, Logic Pro" },
      { key: "컴퓨터", rank: "상", programs: "워드, 엑셀, PPT, 한글, Canva, Notion" }
    ],
    langRow: {
      key: "어학",
      cells: ["한국어(TOPIK)", "6급", "영어(IELTS)", "7", "중국어", "모국어"]
    },
    foot: "TOPIK 6급 · IELTS 7 · 중국어 모국어 —— 中文·韩文·英文三语，能直接写企划案与 SNS 文案。"
  },

  /* =======================================================
     CONTACT ME
     ======================================================= */
  contact: {
    title: "CONTACT ME",
    thanks: "Thank you for taking the time to explore my work.",
    items: [
      { key: "Email", value: "lkiyoo04567@gmail.com", href: "mailto:lkiyoo04567@gmail.com", copy: true },
      { key: "Phone", value: "+82 010-4683-0901", href: "tel:+8201046830901" },
      { key: "Links", value: "linktr.ee/raykiyo", href: "https://linktr.ee/raykiyo" }
    ],
    copyTip: "点击「复制」按钮一键复制邮箱地址"
  }
};
