/* =========================================================
   LEI QIYU · Portfolio — 콘텐츠 소스 파일 (한국어 버전)
   ------------------------------------------------------------
   사이트 내 모든 문구와 프로젝트 데이터는 여기에서만 관리합니다:
   · 프로젝트(제목/설명/담당/업무 설명/이미지/영상/태그) → projects
   · 직무 버전(프로젝트 정렬 / 소개 / 노출 포인트) → roles.versions
   · 페이지 문구 → 각 페이지 최상위 필드

   규칙:
   1. 프로젝트 추가 = projects에 항목 하나를 추가 + 소재를 assets/img/ 의
      해당 폴더에 넣으면 됩니다. HTML이나 JS를 고칠 필요가 없습니다.
   2. 직무 버전 전환: ?role=planning | ?role=sns (기본값 roles.default).
   3. 내부는 엄격한 JSON 문법(외부만 window.SITE = ),
      tools/check_content.py로 검증할 수 있습니다.
   ========================================================= */

window.SITE = {
  meta: {
    lang: "ko",
    htmlLang: "ko",
    title: "LEI QIYU · 포트폴리오",
    description:
      "LEI QIYU — 콘텐츠 크리에이터 · 편집 · 포토그래퍼. 영상 기획과 제작, SNS 플랫폼 운영, 공연 및 행사 기획. 서울 거주, 한국어·영어·중국어 3개 국어 가능.",
    langSwitch: { href: "index.html", label: "中文", aria: "切换到中文版" }
  },

  /* =======================================================
     UI 문구 (컴포넌트에는 언어를 하드코딩하지 않음)
     ======================================================= */
  ui: {
    catalogLabel: "작품 카탈로그",
    catalogTitle: "Catalog",
    catalogYear: "2026",
    workDirection: "작업 방향",
    dutiesTitle: "업무 설명",
    copy: "복사",
    copied: "복사됨",
    copyFail: "복사되지 않았습니다. 직접 선택해 복사해 주세요",
    close: "닫기",
    openExternal: "원본 링크 열기"
  },

  /* =======================================================
     직무 버전: 프로젝트 정렬, ABOUT 소개, 노출 포인트 제어
     ======================================================= */
  roles: {
    default: "planning",
    versions: {
      planning: {
        label: "공연 기획 · SNS 운영",
        hero: {
          intro:
            "서울 거주 · 한국어·영어·중국어 3개 국어 · 콘텐츠 제작부터 공연 현장까지 모두 담당할 수 있습니다."
        },
        navOrder: ["contents", "event", "photo", "about"],
        contentsOrder: ["channel1", "channel2"],
        eventOrder: ["concert"],
        focus: ["concert", "channel1"]
      },
      sns: {
        label: "SNS 운영 · 콘텐츠 제작",
        hero: {
          intro:
            "서울 거주 · 한국어·영어·중국어 3개 국어 · YouTube / 샤오홍슈 / 더우인 / Bilibili 동시 운영."
        },
        navOrder: ["contents", "photo", "about", "event"],
        contentsOrder: ["channel1", "channel2"],
        eventOrder: ["concert"],
        focus: ["channel1"]
      }
    }
  },

  /* =======================================================
     진입점 4개 (커버 폴더 · 카탈로그 · CONTACT 아이콘共用)
     ======================================================= */
  nav: [
    { id: "about", label: "ABOUT ME", sub: "자기소개 · 역량 소개", href: "#about", preview: "assets/img/about/me.jpg" },
    { id: "contents", label: "CONTENTS", sub: "개인 채널 · 중국 채널 운영", href: "#contents", preview: "assets/img/channel/yt-1.jpg" },
    { id: "event", label: "EVENT", sub: "공연 및 행사 기획", href: "#event", preview: "assets/img/concert/poster.jpg" },
    { id: "photo", label: "PHOTO", sub: "포토 컬렉션", href: "#photo", preview: "assets/img/photos/forest-1.jpg" }
  ],

  /* =======================================================
     ABOUT ME
     ======================================================= */
  about: {
    title: "ABOUT ME",
    photo: "assets/img/about/me.jpg",
    photoAlt: "LEI QIYU portrait",
    /* 현재 사이트 언어와 lang이 같은 패널만 렌더링됩니다. EN 문구는 예비로 보관 */
    panels: [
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
    chips: ["영상 기획 · Planning", "촬영 · Shooting", "편집 · Editing", "SNS 운영", "공연 기획", "포스터 · Poster", "AI 도구 · Vibe Coding"],
    facts: [
      { key: "학력", value: "고려대학교 미디어학부 · 인문학과 문화산업 융합전공 (2022.03 ~ 2026.08)" },
      { key: "어학", value: "중국어(모국어) · 한국어 TOPIK 6급 · 영어 IELTS 7.0" }
    ]
  },

  /* =======================================================
     CONTENTS(인덱스 페이지)
     ======================================================= */
  contents: {
    title: "CONTENTS",
    lead: "영상 기획·촬영·편집 및 SNS 운영",
    projects: {
      channel1: {
        num: "CHANNEL 01",
        name: "Kiyo Ray",
        desc: "총 33K+ 구독자, 6개 플랫폼 보유. 브이로그, 숏폼, ASMR, 포트레이트 등 콘텐츠",
        href: "#channel1",
        tone: "green"
      },
      channel2: {
        num: "CHANNEL 02",
        name: "《嗨皮海恩》",
        desc: "<해피해은> 중국 플랫폼 운영",
        href: "#channel2",
        tone: "blue"
      }
    }
  },

  /* =======================================================
     CHANNEL 01 (3단 구성: PLATFORM / SHORT / LONG)
     ======================================================= */
  channel1: {
    eyebrow: "CONTENTS / CHANNEL 01",
    title: "Kiyo Ray",
    lead: "총 33K+ 구독자, 6개 플랫폼 보유. 브이로그, 숏폼, ASMR, 포트레이트 등 콘텐츠",
    meta: [{ key: "담당", value: "SNS 운영 & 콘텐츠 제작" }],
    columns: [
      {
        key: "platform",
        label: "PLATFORM",
        blocks: [
          {
            type: "heading",
            title: "개인 채널 기획 및 운영",
            sub: "총 33K+ 구독자, 6개 플랫폼 보유. 브이로그, 숏폼, ASMR, 포트레이트 등 콘텐츠"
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
              { name: "YouTube", stats: ["3K+ 구독자", "500K+ 조회수"] },
              { name: "샤오홍슈", stats: ["16K+ 팬", "600K+ 좋아요"] },
              { name: "더우인", stats: ["6K+ 팬", "250K+ 좋아요"] },
              { name: "Bilibili", stats: ["3K+ 팬", "150K+ 좋아요"] },
              { name: "TikTok", stats: ["3K+ 팬", "50K+ 좋아요"] },
              { name: "Instagram", stats: ["1K+ 팬"] }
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
              { label: "조회수", value: "269,515" },
              { label: "좋아요", value: "13,819" },
              { label: "공유", value: "6,430" },
              { label: "댓글", value: "394" },
              { label: "저장", value: "11,503" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-2.jpg",
            alt: "首尔必逛街区之“龙山”篇一日攻略",
            title: "首尔必逛街区之“龙山”篇一日攻略 #韩国旅游 #旅游攻略扶持计划",
            href: "https://v.douyin.com/PW96ikQTf8w/",
            stats: [
              { label: "조회수", value: "149,437" },
              { label: "좋아요", value: "6,688" },
              { label: "공유", value: "2,759" },
              { label: "댓글", value: "134" },
              { label: "저장", value: "4,589" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-3.jpg",
            alt: "韩娱打工人*男团演唱会策划的一日vlog",
            title: "韩娱打工人*男团演唱会策划的一日vlog #vlog日常 #韩国生活",
            href: "https://v.douyin.com/Rjt4odleUSw/",
            stats: [
              { label: "조회수", value: "67,579" },
              { label: "좋아요", value: "2,970" },
              { label: "공유", value: "353" },
              { label: "댓글", value: "51" },
              { label: "저장", value: "249" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-4.jpg",
            alt: "韩剧般热血的🇰🇷大学生活",
            title: "韩剧般热血的🇰🇷大学生活 #高丽大学 #韩国校庆",
            href: "https://www.douyin.com/video/7642899349818761189",
            stats: [
              { label: "조회수", value: "230,163" },
              { label: "좋아요", value: "9,116" },
              { label: "공유", value: "999" },
              { label: "댓글", value: "41" },
              { label: "저장", value: "810" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-5.jpg",
            alt: "当我读懂GD在吒新歌WDA的rap歌词",
            title: "当我读懂GD在吒新歌WDA的rap歌词！ #aespa #wda #权志龙",
            href: "https://v.douyin.com/ro7XU88f5TA/",
            stats: [
              { label: "조회수", value: "530,716" },
              { label: "좋아요", value: "29,083" },
              { label: "공유", value: "3,661" },
              { label: "댓글", value: "147" },
              { label: "저장", value: "1,670" }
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
      title: "대표작 《Living alone in Seoul》 백엔드 데이터",
      sub: "YOUTUBE ANALYTICS",
      stats: [
        { num: "30,832", label: "재생 횟수" },
        { num: "986.5", unit: " 시간", label: "시청 시간" },
        { num: "1,271", label: "구독자 증가" },
        { num: "594,617", label: "썸네일 노출" },
        { num: "3.9", unit: "%", label: "썸네일 클릭률" }
      ]
    }
  },

  /* =======================================================
     EVENT(인덱스 페이지)
     ======================================================= */
  event: {
    title: "EVENT",
    lead: "공연 기획 & 콘텐츠 마케팅 — 일정·회차·출연 정보를 구조화하고 홍보 일정을 관리합니다.",
    projects: {
      concert: {
        num: "CONCERT",
        name: "THE Dreamers",
        desc: "K-POP STORY CONCERT — 13회차, 매주 토요일 7시. 공연 기획·콘텐츠 마케팅 팀으로 참여했습니다.",
        href: "#concert",
        tone: "orange"
      }
    }
  },

  /* =======================================================
     프로젝트 라이브러리
     프로젝트 추가 = 항목 하나 + 소재 추가, 페이지 코드는 변경하지 않음
     ======================================================= */
  projects: [
    {
      id: "concert",
      kind: "event",
      eyebrow: "EVENT / CONCERT",
      title: "THE Dreamers",
      titleAlt: "",
      tags: ["공연 기획", "콘텐츠 마케팅", "SNS 홍보"],
      meta: [
        { key: "담당", value: "공연 기획 & 콘텐츠 마케팅팀" },
        { key: "기간", value: "2026.11.21 – 2027.02.13", note: "13회차 공연" },
        { key: "공연", value: "매주 토요일 7 PM" },
        { key: "장소", value: "팝틴스트홀 POPTINST HALL", note: "서울 종로구 자하문로 307 지하3층" },
        {
          key: "공연 상세",
          value: "linktr.ee/thedreamers.show",
          href: "https://linktr.ee/thedreamers.show?utm_source=linktree_profile_share&ltsid=0669c44c-e554-4a8c-8f64-23ac8e69e6d6"
        },
        { key: "안내", value: "@kpop.thedreamers", note: "Instagram · TikTok · YouTube" }
      ],
      duties: {
        title: "업무 설명",
        items: [
          "콘서트 관객 인터랙션 코너 구성, 대본 제작, 현장 세팅 등 진행",
          "롱폼·숏폼 영상 촬영 기획, 대본 및 콘티 제작",
          "홍보 문구, 인터뷰 대본, 초청장, 공연 메인 슬로건 제작",
          "인스타그램, 유튜브, 틱톡, 샤오홍슈 등 SNS 플랫폼 콘텐츠 제작 & 운영",
          "언론사 및 인플루언서 섭외, B2B 업무 연계 및 협의",
          "현장 프로필 촬영, 공연 현장 사진, 비하인드 컷 촬영 진행"
        ]
      },
      sections: [
        {
          type: "split",
          left: {
            type: "figure",
            src: "assets/img/concert/poster.jpg",
            alt: "THE Dreamers 공연 포스터",
            caption: "공식 공연 포스터 · THE Dreamers(Presented by LEQWORKS)"
          },
          right: {
            type: "stack",
            items: [
              {
                type: "embed",
                label: "TICKETS & INFO",
                host: "linktr.ee / thedreamers.show",
                href: "https://linktr.ee/thedreamers.show?utm_source=linktree_profile_share&ltsid=0669c44c-e554-4a8c-8f64-23ac8e69e6d6",
                note: "공식 Linktree: 티켓 채널, 공연 신청, 연락처를 한 페이지에 모았습니다."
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
      titleAlt: "",
      tags: ["중국어 현지화", "콘텐츠 편집", "계정 운영"],
      meta: [
        { key: "담당", value: "SNS 운영 & 콘텐츠 제작" },
        { key: "링크", value: "https://b23.tv/975VwbQ", href: "https://b23.tv/975VwbQ" }
      ],
      duties: {
        title: "업무 설명",
        items: [
          { key: "편집", value: "영상 편집, 색보정, 보충 촬영 진행, 오디오 처리 등" },
          { key: "계정 운영", value: "채널 페이지 관리, 썸네일 제작, 영상 타이틀 기획 등" }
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
    foot: "TOPIK 6급 · IELTS 7 · 중국어 모국어 — 중국어·한국어·영어 3개 국어 가능, 기획안과 SNS 카피를 바로 쓸 수 있습니다."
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
