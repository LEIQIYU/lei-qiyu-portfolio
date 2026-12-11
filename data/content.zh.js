/* =========================================================
   LEI QIYU · Portfolio — 内容源文件（中文站）
   ------------------------------------------------------------
   站内所有文案与项目数据都只在这里维护：
   · 项目（标题/描述/负责/工作内容/图片/视频/标签）→ projects
   · 岗位版本（项目排序 / 介绍 / 展示重点）→ roles.versions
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
    workDirection: "工作方向",
    dutiesTitle: "工作内容",
    copy: "复制",
    copied: "已复制",
    copyFail: "复制失败，请手动选中复制",
    close: "关闭",
    openExternal: "打开原链接"
  },

  /* =======================================================
     岗位版本：控制项目排序、ABOUT 介绍与展示重点
     ======================================================= */
  roles: {
    default: "planning",
    versions: {
      planning: {
        label: "公演企划 · SNS 运营",
        hero: {
          intro: "首尔常驻 · 中韩英三语 · 从内容生产线到演出现场都能接。"
        },
        navOrder: ["contents", "event", "photo", "about"],
        contentsOrder: ["channel1", "channel2"],
        eventOrder: ["concert"],
        focus: ["concert", "channel1"]
      },
      sns: {
        label: "SNS 运营 · 内容制作",
        hero: {
          intro: "首尔常驻 · 中韩英三语 · YouTube / 小红书 / 抖音 / Bilibili 同步运营。"
        },
        navOrder: ["contents", "photo", "about", "event"],
        contentsOrder: ["channel1", "channel2"],
        eventOrder: ["concert"],
        focus: ["channel1"]
      }
    }
  },

  /* =======================================================
     入口 4 个（封面文件夹 · 目录页 · CONTACT 图标共用）
     ======================================================= */
  nav: [
    { id: "about", label: "ABOUT ME", sub: "自我介绍 · 能力概览", href: "#about", preview: "assets/img/about/me.jpg" },
    { id: "contents", label: "CONTENTS", sub: "个人频道 · 中国平台运营", href: "#contents", preview: "assets/img/channel/yt-1.jpg" },
    { id: "event", label: "EVENT", sub: "演出与活动企划", href: "#event", preview: "assets/img/concert/poster.jpg" },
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
        text: "你好！我是 LEI QIYU，一名内容创作者兼摄影师。我从事影像企划·拍摄·剪辑与社交媒体平台运营，也凭借演出导演组的一线经验，具备演出与活动企划的执行能力。我熟练使用中·韩·英三种语言，并能把设计工具、剪辑软件与 AI 工具（Vibe Coding）一并用进创作。",
        cta: "查看更多作品 →",
        ctaHref: "#index"
      },
      {
        lang: "ko",
        text: "안녕하세요! 저는 콘텐츠 크리에이터이자 포토그래퍼 LEI QIYU입니다. 영상 기획·촬영·편집과 SNS 플랫폼 운영을 하며, 공연 연출팀 실무 경험으로 공연·행사 기획 역량도 갖추고 있습니다. 한국어·영어·중국어 3개 국어에 능통하며, 디자인·편집 툴과 AI 도구(Vibe Coding)까지 능숙하게 활용합니다.",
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
    chips: ["影像企划 · Planning", "拍摄 · Shooting", "剪辑 · Editing", "SNS 运营", "演出企划", "海报 · Poster", "AI 工具 · Vibe Coding"],
    facts: [
      { key: "学历", value: "高丽大学 媒体学部 · 人文学与文化产业融合专业（2022.03 ~ 2026.08）" },
      { key: "语言", value: "中文（母语）· 韩语 TOPIK 6 级 · 英语 IELTS 7.0" }
    ]
  },

  /* =======================================================
     CONTENTS（索引页）
     ======================================================= */
  contents: {
    title: "CONTENTS",
    lead: "影像企划·拍摄·剪辑 及 SNS 运营",
    projects: {
      channel1: {
        num: "CHANNEL 01",
        name: "Kiyo Ray",
        desc: "总计 33K+ 订阅者，6 个平台。Vlog、Shorts、ASMR、Portrait 等内容",
        href: "#channel1",
        tone: "green"
      },
      channel2: {
        num: "CHANNEL 02",
        name: "《嗨皮海恩》",
        desc: "<해피해은> 中国平台运营",
        href: "#channel2",
        tone: "blue"
      }
    }
  },

  /* =======================================================
     CHANNEL 01（3 栏：PLATFORM / SHORT / LONG）
     ======================================================= */
  channel1: {
    eyebrow: "CONTENTS / CHANNEL 01",
    title: "Kiyo Ray",
    lead: "总计 33K+ 订阅者，6 个平台。Vlog、Shorts、ASMR、Portrait 等内容",
    meta: [{ key: "负责", value: "SNS 运营 & 内容制作" }],
    columns: [
      {
        key: "platform",
        label: "PLATFORM",
        blocks: [
          {
            type: "heading",
            title: "个人频道企划及运营",
            sub: "总计 33K+ 订阅者，6 个平台。Vlog、Shorts、ASMR、Portrait 等内容"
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
            tone: "platform",
            items: [
              { name: "YouTube", stats: ["3K+ 订阅者", "500K+ 播放量"] },
              { name: "小红书", stats: ["16K+ 粉丝", "600K+ 点赞"] },
              { name: "抖音", stats: ["6K+ 粉丝", "250K+ 点赞"] },
              { name: "Bilibili", stats: ["3K+ 粉丝", "150K+ 点赞"] },
              { name: "TikTok", stats: ["3K+ 粉丝", "50K+ 点赞"] },
              { name: "Instagram", stats: ["1K+ 粉丝"] }
            ]
          },
          {
            type: "tags",
            items: ["VLOG", "BEAUTY", "ASMR", "COVER", "DANCE"]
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
            alt: "首尔必逛之“圣水”超全10min不绕路攻略",
            title: "首尔必逛之“圣水”超全10min不绕路攻略 #韩国旅游 #首尔旅行 #圣水洞",
            href: "https://v.douyin.com/_SDBhTviz54/",
            stats: [
              { label: "播放量", value: "269,515" },
              { label: "点赞", value: "13,819" },
              { label: "分享", value: "6,430" },
              { label: "评论", value: "394" },
              { label: "收藏", value: "11,503" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-2.jpg",
            alt: "首尔必逛街区之“龙山”篇一日攻略",
            title: "首尔必逛街区之“龙山”篇一日攻略 #韩国旅游 #旅游攻略扶持计划",
            href: "https://v.douyin.com/PW96ikQTf8w/",
            stats: [
              { label: "播放量", value: "149,437" },
              { label: "点赞", value: "6,688" },
              { label: "分享", value: "2,759" },
              { label: "评论", value: "134" },
              { label: "收藏", value: "4,589" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-3.jpg",
            alt: "韩娱打工人*男团演唱会策划的一日vlog",
            title: "韩娱打工人*男团演唱会策划的一日vlog #vlog日常 #韩国生活",
            href: "https://v.douyin.com/Rjt4odleUSw/",
            stats: [
              { label: "播放量", value: "67,579" },
              { label: "点赞", value: "2,970" },
              { label: "分享", value: "353" },
              { label: "评论", value: "51" },
              { label: "收藏", value: "249" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-4.jpg",
            alt: "韩剧般热血的🇰🇷大学生活",
            title: "韩剧般热血的🇰🇷大学生活 #高丽大学 #韩国校庆",
            href: "https://www.douyin.com/video/7642899349818761189",
            stats: [
              { label: "播放量", value: "230,163" },
              { label: "点赞", value: "9,116" },
              { label: "分享", value: "999" },
              { label: "评论", value: "41" },
              { label: "收藏", value: "810" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-5.jpg",
            alt: "当我读懂GD在吒新歌WDA的rap歌词",
            title: "当我读懂GD在吒新歌WDA的rap歌词！ #aespa #wda #权志龙",
            href: "https://v.douyin.com/ro7XU88f5TA/",
            stats: [
              { label: "播放量", value: "530,716" },
              { label: "点赞", value: "29,083" },
              { label: "分享", value: "3,661" },
              { label: "评论", value: "147" },
              { label: "收藏", value: "1,670" }
            ]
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
            href: "https://youtu.be/Qlp0CXD1NWE",
            embed: "Qlp0CXD1NWE"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-2.jpg",
            alt: "Living Alone Diary",
            title: "Living Alone Diary｜self-care",
            href: "https://youtu.be/F6EyYGLiOUA",
            embed: "F6EyYGLiOUA"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-3.jpg",
            alt: "KoR VLOG",
            title: "KoR VLOG｜date with me",
            href: "https://www.youtube.com/watch?v=eMHE3sdVcBU",
            embed: "eMHE3sdVcBU"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-4.jpg",
            alt: "Vlog back to school",
            title: "Vlog｜back to school…moving on",
            href: "https://www.youtube.com/watch?v=3yWtm9xEwsw",
            embed: "3yWtm9xEwsw"
          }
        ]
      }
    ],
    analytics: {
      title: "代表作《Living alone in Seoul》后台数据",
      sub: "YOUTUBE ANALYTICS",
      stats: [
        { num: "30,832", label: "播放次数" },
        { num: "986.5", unit: " 小时", label: "观看时长" },
        { num: "1,271", label: "订阅增长" },
        { num: "594,617", label: "缩略图曝光" },
        { num: "3.9", unit: "%", label: "缩略图点击率" }
      ]
    }
  },

  /* =======================================================
     EVENT（索引页）
     ======================================================= */
  event: {
    title: "EVENT",
    lead: "演出企划 & 内容营销 —— 把日程、场次与出演信息结构化，并管理宣传节奏。",
    projects: {
      concert: {
        num: "CONCERT",
        name: "THE Dreamers",
        desc: "K-POP STORY CONCERT —— 13 场，每周六 19:00。以演出企划与内容营销团队身份参与。",
        href: "#concert",
        tone: "orange"
      }
    }
  },

  /* =======================================================
     项目库
     新增项目 = 加一条 + 加素材，页面代码不改
     ======================================================= */
  projects: [
    {
      id: "concert",
      kind: "event",
      eyebrow: "EVENT / CONCERT",
      title: "THE Dreamers",
      titleAlt: "",
      tags: ["演出企划", "内容营销", "SNS 宣传"],
      meta: [
        { key: "负责", value: "演出企划 & 内容营销团队" },
        { key: "期间", value: "2026.11.21 – 2027.02.13", note: "13 场" },
        { key: "演出", value: "每周六 19:00" },
        { key: "场地", value: "粉红木马厅 POPTINST HALL", note: "首尔钟路区贞鹤路 307 号 B3" },
        {
          key: "演出详情",
          value: "linktr.ee/thedreamers.show",
          href: "https://linktr.ee/thedreamers.show?utm_source=linktree_profile_share&ltsid=0669c44c-e554-4a8c-8f64-23ac8e69e6d6"
        },
        { key: "账号", value: "@kpop.thedreamers", note: "Instagram · TikTok · YouTube" }
      ],
      duties: {
        title: "工作内容",
        items: [
          "搭建演唱会观众互动角，撰写脚本并完成现场布置",
          "长视频·短视频的拍摄企划、脚本与分镜制作",
          "宣传文案、采访脚本、邀请函与演出主标语制作",
          "Instagram、YouTube、TikTok、小红书等 SNS 平台内容制作与运营",
          "对接媒体与网红，处理 B2B 事务协商",
          "现场肖像拍摄、演出现场照片与幕后花絮拍摄"
        ]
      },
      sections: [
        {
          type: "split",
          left: {
            type: "figure",
            src: "assets/img/concert/poster.jpg",
            alt: "THE Dreamers 演出海报",
            caption: "官方演出海报 · THE Dreamers(Presented by LEQWORKS)"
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
                  { label: "Domestic", value: "NOL 票务 · Naver 预约 · Coupang" },
                  { label: "Global", value: "KKday · Trip.com" },
                  { label: "Pre-show", value: "Application Form（提前申请）" }
                ]
              },
              {
                type: "cast",
                title: "LINE UP",
                figure: { src: "assets/img/concert/cast.jpg", alt: "THE Dreamers 出演阵容 — DIGNITY / AIMERS" },
                items: [
                  {
                    name: "디그니티",
                    alias: "DIGNITY",
                    desc: "2024 年 7 月出道 · 官方粉丝名‘티어(TYer)’"
                  },
                  {
                    name: "에이미스",
                    alias: "AIMERS",
                    desc: "2022 年 11 月出道 · 官方粉丝名‘에이미밍(AIMING)’"
                  }
                ],
                note: "※ 出演组合每场不同。购买当日请务必确认 setlist。"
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
      titleAlt: "",
      tags: ["中文本地化", "内容剪辑", "账号运营"],
      meta: [
        { key: "负责", value: "SNS 运营 & 内容制作" },
        { key: "链接", value: "https://b23.tv/975VwbQ", href: "https://b23.tv/975VwbQ" }
      ],
      duties: {
        title: "工作内容",
        items: [
          { key: "编辑", value: "视频剪辑、调色、补拍推进、音频处理等" },
          { key: "账号运营", value: "频道页面管理、缩略图制作、视频标题企划等" }
        ]
      },
      sections: [
        {
          type: "grid",
          items: [
            {
              type: "media",
              poster: "assets/img/project/bili-1.jpg",
              alt: "大韩航空VS韩亚航空｜在韩国空乘面试的秘籍是…？",
              title: "大韩航空VS韩亚航空｜在韩国空乘面试的秘籍是…？",
              href: "https://www.bilibili.com/video/BV1qDE36kEjh"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-2.jpg",
              alt: "上海之旅｜当我第一次来到上海…",
              title: "上海之旅｜当我第一次来到上海…",
              href: "https://www.bilibili.com/video/BV1aDTc6kEJv"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-3.jpg",
              alt: "贤智啊 你怎么看待复合这件事?",
              title: "贤智啊 你怎么看待复合这件事?",
              href: "https://www.bilibili.com/video/BV19A8n6dE97"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-4.jpg",
              alt: "最近在家这样过",
              title: "最近在家这样过",
              href: "https://www.bilibili.com/video/BV1cLYg6UEag"
            }
          ]
        }
      ]
    }
  ],

  /* =======================================================
     PHOTO — Portrait Photo Book
     ======================================================= */
  photo: {
    eyebrow: "PHOTO",
    title: "Portrait Photo Book",
    groups: [
      {
        key: "retro",
        name: "Retro Warm Tone",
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
    columns: ["类别", "熟练度（上/中/下）", "软件与工具"],
    rows: [
      { key: "影像", rank: "上", programs: "Premiere, Final Cut, CapCut, After Effects" },
      { key: "企划", rank: "中", programs: "企划案 · 脚本 · 分镜 · 场景拆解 · 结构撰写" },
      { key: "平面", rank: "中", programs: "Photoshop, Illustrator" },
      { key: "拍摄", rank: "中", programs: "Mirrorless ILC (Sony a7C II), Digital Camera (Canon G7X II)" },
      { key: "音频", rank: "中", programs: "Pro Tools, Logic Pro" },
      { key: "办公", rank: "上", programs: "Word, Excel, PPT, 한글, Canva, Notion" }
    ],
    langRow: {
      key: "语言",
      cells: ["韩语(TOPIK)", "6级", "英语(IELTS)", "7", "中文", "母语"]
    },
    foot: "TOPIK 6 级 · IELTS 7 · 中文母语 —— 中·韩·英三语，企划案与 SNS 文案可直接产出。"
  },

  /* =======================================================
     CONTACT ME
     ======================================================= */
  contact: {
    title: "CONTACT ME",
    items: [
      { key: "Email", value: "lkiyoo04567@gmail.com", href: "mailto:lkiyoo04567@gmail.com", copy: true },
      { key: "Phone", value: "+82 010-4683-0901", href: "tel:+8201046830901" }
    ]
  }
};
