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
    workDirection: "작업 방향",
    dutiesTitle: "업무 설명",
    copy: "복사",
    copied: "복사됨",
    copyFail: "복사되지 않았습니다. 직접 선택해 복사해 주세요",
    close: "닫기",
    openExternal: "원본 링크 열기",
    folderOrder: ["about", "contents", "event", "photo"]
  },

  /* =======================================================
     직무 버전: 프로젝트 정렬, ABOUT 소개, 노출 포인트 제어
     ======================================================= */
  roles: {
    default: "planning",
    versions: {
      planning: {
        label: "공연 기획 · SNS 운영",
        navOrder: ["contents", "event", "photo", "about"],
        contentsOrder: ["channel1", "channel2"],
        eventOrder: ["concert"],
        focus: ["concert", "channel1"]
      },
      sns: {
        label: "SNS 운영 · 콘텐츠 제작",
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
    { id: "about", label: "ABOUT ME", sub: "자기소개 · 역량 소개", href: "#about" },
    { id: "contents", label: "CONTENTS", sub: "개인 채널 · 중국 채널 운영", href: "#contents" },
    { id: "event", label: "EVENT", sub: "공연 및 행사 기획", href: "#event" },
    { id: "photo", label: "PHOTO", sub: "포토 컬렉션", href: "#photo" }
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
        desc: "총 33K+ 구독자, 6개 플랫폼 보유. 브이로그, 숏폼, ASMR 등 콘텐츠",
        href: "#channel1",
        tone: "green"
      },
      channel2: {
        num: "CHANNEL 02",
        name: "嗨皮海恩",
        desc: "嗨皮海恩 · 중국 플랫폼 운영",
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
    lead: "총 33K+ 구독자, 6개 플랫폼 보유. 브이로그, 숏폼, ASMR 등 콘텐츠",
    meta: [{ key: "담당", value: "SNS 운영 & 콘텐츠 제작" }],
    columns: [
      {
        key: "platform",
        label: "PLATFORM",
        blocks: [
          {
            type: "heading",
            title: "개인 채널 기획 및 운영",
            sub: "총 33K+ 구독자, 6개 플랫폼 보유. 브이로그, 숏폼, ASMR 등 콘텐츠"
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
            href: "https://www.douyin.com/user/self?modal_id=7659081146257543802",
            stats: [
              { label: "조회수", value: "269K+" },
              { label: "좋아요", value: "13,819" },
              { label: "공유", value: "6,430" },
              { label: "댓글", value: "394" },
              { label: "저장", value: "11,503" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-2.jpg",
            alt: "韩国生活成本｜月租 4000+ 的 Loft 测评",
            title: "韩国生活成本｜月租 4000+ 的 Loft 测评",
            href: "https://www.xiaohongshu.com/explore/68df75e3000000000401094c?xsec_token=YB64o4PZSex_1lgm3zid-BPabMYCTk5iYKQriOVFNLINM=&xsec_source=pc_creatormng",
            stats: [
              { label: "조회수", value: "668K+" },
              { label: "좋아요", value: "5,555" },
              { label: "공유", value: "276" },
              { label: "댓글", value: "179" },
              { label: "저장", value: "239" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-3.jpg",
            alt: "韩娱打工人*男团演唱会策划的一日vlog",
            title: "韩娱打工人*男团演唱会策划的一日vlog #vlog日常 #韩国生活",
            href: "https://www.douyin.com/user/self?modal_id=7710477744106497727",
            stats: [
              { label: "조회수", value: "68K+" },
              { label: "좋아요", value: "2,970" },
              { label: "공유", value: "353" },
              { label: "댓글", value: "51" },
              { label: "저장", value: "249" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-4.jpg",
            alt: "韩国黑五｜购物教程",
            title: "韩国黑五｜购物教程",
            href: "https://www.xiaohongshu.com/explore/6a32ae92000000000701268f?xsec_token=YBEeUTnIOBvdU4YjRKTmdLs-STaYd6_F7gGdZDYodTRaE=&xsec_source=pc_creatormng",
            stats: [
              { label: "조회수", value: "45K+" },
              { label: "좋아요", value: "3,172" },
              { label: "공유", value: "488" },
              { label: "댓글", value: "57" },
              { label: "저장", value: "2,076" }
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
            embed: "Qlp0CXD1NWE",
            stats: [
              { label: "재생 횟수", value: "30,832" },
              { label: "좋아요", value: "1,733" },
              { label: "영상 길이", value: "10:34" },
              { label: "시청 시간", value: "986.5 시간" },
              { label: "구독자 증가", value: "1,271" },
              { label: "썸네일 노출", value: "594,617" },
              { label: "썸네일 클릭률", value: "3.9%" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-2.jpg",
            alt: "Living Alone Diary",
            title: "Living Alone Diary｜self-care",
            href: "https://youtu.be/F6EyYGLiOUA",
            embed: "F6EyYGLiOUA",
            stats: [
              { label: "재생 횟수", value: "2,455" },
              { label: "좋아요", value: "193" },
              { label: "영상 길이", value: "14:16" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-3.jpg",
            alt: "KoR VLOG",
            title: "KoR VLOG｜date with me",
            href: "https://www.youtube.com/watch?v=eMHE3sdVcBU",
            embed: "eMHE3sdVcBU",
            stats: [
              { label: "재생 횟수", value: "1,489" },
              { label: "좋아요", value: "100" },
              { label: "영상 길이", value: "12:13" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-4.jpg",
            alt: "Vlog back to school",
            title: "Vlog｜back to school…moving on",
            href: "https://www.youtube.com/watch?v=3yWtm9xEwsw",
            embed: "3yWtm9xEwsw",
            stats: [
              { label: "재생 횟수", value: "1,415" },
              { label: "좋아요", value: "77" },
              { label: "영상 길이", value: "7:14" }
            ]
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-5.jpg",
            alt: "OLIVE YOUNG shopping haul",
            title: "OLIVE YOUNG｜shopping haul",
            href: "https://creator.douyin.com/creator-micro/work-management/work-detail/7708999174800428339?enter_from=content&work_card_context=5d28460a-c8f7-4b28-969f-e63f2fc63e05",
            stats: [
              { label: "조회수", value: "87K+" },
              { label: "좋아요", value: "6,464" },
              { label: "공유", value: "1,841" },
              { label: "댓글", value: "300" },
              { label: "저장", value: "1,353" }
            ]
          }
        ]
      }
    ]
  },

  /* =======================================================
     EVENT(인덱스 페이지)
     ======================================================= */
  event: {
    title: "EVENT",
    lead: "공연 기획 & 콘텐츠 마케팅",
    projects: {
      concert: {
        num: "CONCERT",
        name: "THE Dreamers",
        desc: ["K-POP STORY CONCERT", "CAST: AIMERS, DIGNITY"],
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
      summary: ["K-POP STORY CONCERT", "CAST: AIMERS, DIGNITY"],
      tags: ["공연 기획", "콘텐츠 마케팅", "SNS 홍보"],
      meta: [
        { key: "담당", value: "공연 기획 & 콘텐츠 마케팅팀" },
        { key: "기간", value: "2026.11.21 – 2027.02.13", note: "13회차 공연" },
        { key: "공연", value: "매주 토요일 7 PM" },
        { key: "장소", value: "POPTINST HALL", note: "서울 종로구 자하문로 307 지하3층" },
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
          "프로그램 기획: 콘서트 인터랙션 구성, 대본 제작, 현장 세팅 등",
          "콘텐츠 기획: 촬영 콘텐츠(롱폼/숏폼) 기획, 대본 및 스토리보드 제작 등",
          "카피 기획: 홍보 카피, 인터뷰 스크립트, 초대장, 메인 슬로건 등",
          "신규 미디어 SNS 운영: Instagram, YouTube, 틱톡, 샤오홍슈 등 플랫폼 콘텐츠 운영",
          "미디어 연결: 미디어 및 Influencer 초대, B2B 업무 협상 등",
          "사진·영상 촬영: 현장 메이크업 사진, 현장 사진, 비하인드 촬영 등"
        ]
      },
      sections: [
        {
          type: "split",
          left: {
            type: "figure",
            src: "assets/img/concert/poster.jpg",
            alt: "THE Dreamers 공연 포스터",
            href: "https://linktr.ee/thedreamers.show?utm_source=linktree_profile_share&ltsid=0669c44c-e554-4a8c-8f64-23ac8e69e6d6"
          },
          right: {
            type: "cast",
            figure: { src: "assets/img/concert/cast.jpg", alt: "THE Dreamers CAST — DIGNITY / AIMERS" }
          }
        }
      ]
    },
    {
      id: "channel2",
      kind: "content",
      eyebrow: "CONTENTS / CHANNEL 02",
      title: "嗨皮海恩",
      titleAlt: "",
      tags: ["중국어 현지화", "콘텐츠 편집", "계정 운영"],
      meta: [
        { key: "담당", value: "SNS 운영 & 콘텐츠 제작" },
        { key: "링크", value: "https://b23.tv/975VwbQ", href: "https://b23.tv/975VwbQ" }
      ],
      duties: {
        title: "업무 설명",
        items: [
          "영상 편집, 색보정, 보충 촬영, 오디오 처리 등",
          "홈페이지 관리, 커버 제작, 제목 기획 등"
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
    title: "Photo Book",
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
        name: "Forest Cool Tone",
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
        name: "Gothic",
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
        name: "Film Cinematic",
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
        name: "Dreamy",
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
        name: "Minimalist",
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
