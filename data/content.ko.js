/* =========================================================
   LEI QIYU · Portfolio — 콘텐츠 소스 파일 (한국어 버전)
   ------------------------------------------------------------
   사이트 내 모든 문구와 프로젝트 데이터는 여기에서만 관리합니다:
   · 프로젝트(제목/설명/역할/결과/이미지/영상/태그) → projects
   · 직무 버전(프로젝트 정렬 / 홈 소개 / 노출 포인트) → roles.versions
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
    catalogSub: "Of Works",
    caseLabels: {
      background: "프로젝트 배경",
      role: "담당 역할",
      approach: "해결 방식",
      result: "결과"
    },
    copy: "복사",
    copied: "복사됨",
    copyFail: "복사되지 않았습니다. 직접 선택해 복사해 주세요",
    close: "닫기",
    openExternal: "원본 링크 열기"
  },

  /* =======================================================
     직무 버전: 프로젝트 정렬, 홈 소개, 노출 포인트 제어
     ======================================================= */
  roles: {
    default: "planning",
    versions: {
      planning: {
        label: "공연 기획 · SNS 운영",
        hero: {
          kicker: "CONTENT CREATOR · EDITOR · PHOTOGRAPHER",
          title: "LEI QIYU",
          tagline: "영상과 SNS 콘텐츠를 만들고, 공연 기획도 함께 맡고 있습니다.",
          intro: "서울 거주 · 한국어·영어·중국어 3개 국어 · 콘텐츠 제작부터 공연 현장까지 모두 담당할 수 있습니다."
        },
        navOrder: ["contents", "event", "film", "photo", "about"],
        focus: ["event", "contents"]
      },
      sns: {
        label: "SNS 운영 · 콘텐츠 제작",
        hero: {
          kicker: "CONTENT CREATOR · EDITOR · PHOTOGRAPHER",
          title: "LEI QIYU",
          tagline: "혼자서 네 개의 플랫폼을 운영하며, 촬영·편집부터 데이터 복기까지 직접 합니다.",
          intro: "서울 거주 · 한국어·영어·중국어 3개 국어 · YouTube / 샤오홍슈 / 더우인 / Bilibili 동시 운영."
        },
        navOrder: ["contents", "about", "event", "photo", "film"],
        focus: ["contents", "photo"]
      }
    }
  },

  /* =======================================================
     홈 5개 진입점
     ======================================================= */
  nav: [
    { id: "about", label: "ABOUT ME", sub: "자기소개 · 역량 소개", href: "#about", preview: "assets/img/about/me.jpg" },
    { id: "contents", label: "CONTENTS", sub: "채널과 콘텐츠 운영", href: "#contents", preview: "assets/img/channel/linktree.jpg" },
    { id: "event", label: "EVENT", sub: "공연 및 행사 기획", href: "#event", preview: "assets/img/concert/poster.jpg" },
    { id: "film", label: "FILM", sub: "단편 영화 제작", href: "#film", preview: "assets/img/project/film-poster.jpg" },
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
    chips: ["영상 기획 · Planning", "촬영 · Shooting", "편집 · Editing", "SNS 운영", "공연 기획", "포스터 · Poster", "AI 도구 · Vibe Coding"],
    facts: [
      { key: "학력", value: "고려대학교 미디어학부 · 인문학·문화산업 융합전공" },
      { key: "어학", value: "중국어(모국어) · 한국어 TOPIK 6급 · 영어 IELTS 7" },
      { key: "경력", value: "2023년부터 YouTube / 샤오홍슈 / 더우인 / Bilibili 지속 운영" }
    ]
  },

  /* =======================================================
     CONTENTS(인덱스 페이지)
     ======================================================= */
  contents: {
    title: "CONTENTS",
    lead: "제 개인 채널과 콘텐츠 운영 — 혼자서 네 개의 플랫폼을 만들어 왔습니다.",
    cards: [
      {
        num: "CHANNEL 01",
        name: "제 콘텐츠 채널",
        desc: "YouTube, 샤오홍슈, 더우인, Bilibili — 중국어·한국어·영어 세 가지 라인을 동시에 운영합니다.",
        href: "#channel1",
        tone: "green"
      },
      {
        num: "CHANNEL 02",
        name: "《嗨皮海恩》 중국어 버전",
        desc: "편집과 채널 운영을 담당하며, 한국 예능을 중국 플랫폼으로 옮겼습니다.",
        href: "#channel2",
        tone: "blue"
      }
    ]
  },

  /* =======================================================
     CHANNEL 01 (3단 구성: PLATFORM / SHORT / LONG)
     ======================================================= */
  channel1: {
    title: "제 콘텐츠 매트릭스",
    lead: "YouTube · 샤오홍슈 · 더우인 · Bilibili — 촬영, 편집, 커버, 업로드, 데이터 복기까지 모두 직접 합니다.",
    columns: [
      {
        key: "platform",
        label: "PLATFORM",
        blocks: [
          {
            type: "image",
            src: "assets/img/channel/linktree.jpg",
            alt: "linktr.ee/raykiyo — Kiyo Ray",
            caption: "제 Linktree 페이지: 팔로워 8K명이 여기에서 제 샤오홍슈, Bilibili, 더우인, 이메일로 들어옵니다.",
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
              { name: "YouTube", handle: "@lei_kiyo", stat: "2023 ~ · 2,500+ 구독자" },
              { name: "샤오홍슈", handle: "@kiyo不kiyo", stat: "1.4만 팔로워 · 52.3만 개의 좋아요" },
              { name: "Bilibili", handle: "kiyo不kiyo의 개인 공간", stat: "중국어 롱폼 영상" },
              { name: "더우인", handle: "kiyo不kiyo", stat: "숏폼 · 거리 인터뷰 · 시험 준비" }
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
            alt: "성수편",
            title: "성수편",
            sub: "서울 성수동 거리 인터뷰 · 24.2만 재생",
            href: "https://v.douyin.com/_SDBhTviz54/"
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-2.jpg",
            alt: "용산편",
            title: "용산편",
            sub: "용산 도시 산책 · 14.2만 재생",
            href: "https://v.douyin.com/PW96ikQTf8w/"
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-3.jpg",
            alt: "독학 IELTS 7.0",
            title: "독학 IELTS 7.0",
            sub: "시험 준비 경험과 팁 · 5.9만 재생",
            href: "https://v.douyin.com/XJDy-A0UsxE/"
          },
          {
            type: "media",
            poster: "assets/img/channel/dy-4.jpg",
            alt: "day in my life",
            title: "day in my life",
            sub: "하루의 일과 기록 · 6.7만 재생",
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
            sub: "서울 1인 생활: 룸 투어부터 외출까지 하루",
            href: "https://youtu.be/Qlp0CXD1NWE",
            embed: "Qlp0CXD1NWE"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-2.jpg",
            alt: "Living Alone Diary",
            title: "Living Alone Diary｜self-care",
            sub: "1인 비일기: 셀프케어, 기말고사 공부, 혼자 머리 자르기",
            href: "https://youtu.be/F6EyYGLiOUA",
            embed: "F6EyYGLiOUA"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-3.jpg",
            alt: "KoR VLOG",
            title: "KoR VLOG｜date with me",
            sub: "한국 데이트 데이와 불꽃축제가 있는 주말",
            href: "https://www.youtube.com/watch?v=eMHE3sdVcBU",
            embed: "eMHE3sdVcBU"
          },
          {
            type: "media",
            poster: "assets/img/channel/yt-4.jpg",
            alt: "Vlog: back to school",
            title: "Vlog｜back to school…moving on",
            sub: "개학 시즌 · 한 사람의 새로운 단계",
            href: "https://www.youtube.com/watch?v=3yWtm9xEwsw",
            embed: "3yWtm9xEwsw"
          }
        ]
      }
    ],
    analytics: {
      title: "데이터 복기",
      sub: "YOUTUBE ANALYTICS",
      note: "대표작 《Living alone in Seoul》 백엔드 데이터",
      stats: [
        { num: "30,832", label: "재생 횟수" },
        { num: "986.5", unit: " 시간", label: "시청 시간" },
        { num: "1,271", label: "구독자 증가" },
        { num: "594,617", label: "썸네일 노출" },
        { num: "3.9", unit: "%", label: "썸네일 클릭률" }
      ],
      comment:
        "복기 방식: 영상마다 노출과 클릭률을 제목·커버와 함께 비교해, 다음 영상은 어떤 각도로 진입할지 결정합니다. 플랫폼별로 '무엇을 찍을 수 있는가'를 기준으로 주제를 배분하며, 같은 소재를 평균적으로 나누지 않습니다."
    }
  },

  /* =======================================================
     EVENT(인덱스 페이지)
     ======================================================= */
  event: {
    title: "EVENT",
    lead: "공연 및 행사 기획 — 공연 정보를 구조화하고, 티켓 채널과 SNS 홍보 일정을 관리합니다.",
    cards: [
      {
        num: "CONCERT",
        name: "THE Dreamers",
        desc: "서울 K-POP 스토리 콘서트: 13회차, 매주 토요일 밤 7시 공연. 공연 기획·콘텐츠 마케팅 팀으로 참여했습니다.",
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
      summary: "K-POP STORY CONCERT — 떠오르는 K-POP 아이돌의 이야기, 무대 위에서.",
      tags: ["공연 기획", "SNS 홍보", "티켓 정보 관리"],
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
          "《THE Dreamers》는 '데뷔 중인 K-POP 아이돌'을 주제로 한 상설 스토리 콘서트입니다. 서울 팝틴스트홀에서 매주 토요일 고정으로 열리며, 총 13회차가 차례로 진행됩니다. 제가 속한 팀은 이 공연의 기획과 콘텐츠 마케팅을 담당합니다.",
        role:
          "공연 기획 및 콘텐츠 마케팅 팀에서 공연 정보와 홍보 콘텐츠를 담당합니다. 일정, 장소, 회차, 출연 그룹을 외부에 쓸 수 있는 구조화된 정보로 정리하고, 공식 홍보 계정과 티켓 유입 페이지를 관리하며, 회차마다 달라지는 출연 그룹을 관객에게 안내합니다.",
        approach:
          "공연 정보는 구조화된 데이터 한 벌로만 관리합니다(기간 / 시간 / 장소 / 회차 / 출연 / 예매 채널). 여기에서 포스터, 공지, 홍보 게시물을 파생해 같은 정보가 여러 군데에서 어긋나는 일을 막습니다. 예매 채널은 국내·해외로 나눕니다(국내 NOL·Naver·Coupang, 해외 KKday·Trip.com). 그리고 공식 Linktree 한 곳으로 신청, 구매, 문의 진입점을 모읍니다.",
        result:
          "13회차가 계속 이어졌고, 예매와 홍보 정보는 하나의 데이터로 구동됩니다. 해외 구매자도 같은 진입점에서 예약과 문의를 마칠 수 있었습니다. 공식 홍보 계정 @kpop.thedreamers와 Linktree 페이지를 오픈해 지속적으로 업데이트하고 있습니다."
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
      titleAlt: "해피해은 · HAEPPY",
      summary: "한국 예능의 YouTube 영상을 중국어로 옮겨, Bilibili 등 중국 플랫폼에서 이어 나갔습니다.",
      tags: ["중국어 현지화", "콘텐츠 편집", "계정 운영"],
      meta: [
        { key: "기간", value: "2023.12 – 2024.06" },
        { key: "담당", value: "운영 | 편집" },
        { key: "채널", value: "Bilibili · 哔哩哔哩《嗨皮海恩》" },
        { key: "링크", value: "https://b23.tv/975VwbQ", href: "https://b23.tv/975VwbQ" }
      ],
      case: {
        background:
          "한국 예능 《해피해은(HAEPPY)》은 YouTube에서 계속 업데이트되고 있지만, 중국어 관객에게 안정적인 중국어 진입점이 없었습니다. 프로그램 팀은 중국 플랫폼에 자체 콘텐츠 라인을 만들어야 했습니다.",
        role:
          "이 프로그램의 주요 중국어 버전 편집과 계정 운영을 담당했습니다. YouTube 영상 전량을 중국어로 현지화(번역, 편집, 패키징)하고, Bilibili 등 중국 플랫폼에 계속 게시했습니다.",
        approach:
          "재사용 가능한 중국어 현지화 프로세스를 구축했습니다: 선편 → 번역·교정 → 편집·자막 패키징 → 제목·커버 → 배포 일정.",
        result:
          "중국어 콘텐츠 라인이 안정적으로 이어지면서, 프로그램이 중국 시장에서 지속 노출되는 창구가 되었습니다. 아래는 이미 공개된 중국어 버전입니다."
      },
      sections: [
        {
          type: "grid",
          items: [
            {
              type: "media",
              poster: "assets/img/project/bili-1.jpg",
              alt: "嗨皮海恩 중국어 자막 버전 01",
              title: "중국어 자막 버전 01",
              sub: "중국어 더빙과 자막을 함께 정리",
              href: "https://www.bilibili.com/video/BV1qDE36kEjh"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-2.jpg",
              alt: "嗨皮海恩 중국어 자막 버전 02",
              title: "중국어 자막 버전 02",
              sub: "같은 밈의 중국어 맥락 처리",
              href: "https://www.bilibili.com/video/BV1aDTc6kEJv"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-3.jpg",
              alt: "嗨皮海恩 중국어 자막 버전 03",
              title: "중국어 자막 버전 03",
              sub: "중국어 리듬에 맞춰 편집 흐름 재구성",
              href: "https://www.bilibili.com/video/BV19A8n6dE97"
            },
            {
              type: "media",
              poster: "assets/img/project/bili-4.jpg",
              alt: "嗨皮海恩 중국어 자막 버전 04",
              title: "중국어 자막 버전 04",
              sub: "제목과 커버 현지화",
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
        "도시의 뒷골목을 헤매며 낯선 여성을 만나도 아무 일도 일어나지 않는 이야기를 담은 단편 영화입니다. 기획부터 후반작업까지 처음부터 끝까지 참여한 첫 프로젝트입니다.",
      tags: ["촬영", "편집", "독립영화"],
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
          "《불청객》은 HYBE MEDIA STUDIO가 제작하고, 감독은 성호 윤화입니다. 기획부터 후반작업까지 처음부터 끝까지 참여한 첫 단편 영화입니다.",
        role:
          "기획 단계에서 5명의 팀원들과 함께 대본 리서치와 콘티를 진행하고, 배우 캐스팅과 소품 준비를 감독을 보조했습니다. 촬영 전에는 장비 렌탈과 카메라·조명 세팅을 담당했고, 촬영 당일에는 일찍 현장에 도착해 준비한 뒤 감독과 협력해 하루 종이 촬영을 마쳤습니다. 후반작업에서는 편집을 맡아 날씨로 인한 화면 문제를 발견하면 감독과 상의해 보정 촬영을 진행했으며, 녹음 잡음도 정리했습니다. 엔딩 크레딧에는 촬영 / 편집으로 표기되었습니다.",
        approach:
          "5인 소규모 팀, 조명·미술 전문 인력이 없는 조건에서 완전한 제작 공정을 만들어냈습니다: 대본 리서치 → 콘티 → 장비·조명 프리셋 → 현장 촬영 → 날씨 대비 계획(보정 촬영) → 사운드 정리 및 납품.",
        result:
          "제14회 충무로 단편, 독립영화제에 진출해 심사위원 특별상을 수상했습니다. 완성본은 YouTube에 공개했습니다."
      },
      sections: [
        {
          type: "split",
          left: {
            type: "figure",
            src: "assets/img/project/film-poster.jpg",
            alt: "불청객 포스터",
            caption: "공식 포스터 · DOMANI BULANCE(HYBE MEDIA STUDIO)"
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
                alt: "불청객 스태프 목록",
                caption: "엔딩 크레딧: 촬영(촬영)과 편집(편집)을 담당"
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
    lead: "개인 포토북 — 촬영, 스타일링, 후반작업으로 정리한 여섯 개의 그룹.",
    groups: [
      {
        key: "retro",
        name: "Retro Warm Tone",
        caption: "따뜻한 톤의 레트로 감성, 빛이 부드러운 그룹.",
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
        caption: "실크와 클래식한 스타일링, 차분한 그룹.",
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
        caption: "야경과 감성, 어둡게 처리한 그룹.",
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
        caption: "친구와 함께 찍은, 관계를 기록한 그룹.",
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
        caption: "숲과 흰 말, 웨딩 스틸.",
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
        caption: "들판의 그네 위, 두 사람의 표정.",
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
    thanks: "제 작업을 살펴봐 주셔서 감사합니다.",
    items: [
      { key: "Email", value: "lkiyoo04567@gmail.com", href: "mailto:lkiyoo04567@gmail.com", copy: true },
      { key: "Phone", value: "+82 010-4683-0901", href: "tel:+8201046830901" },
      { key: "Links", value: "linktr.ee/raykiyo", href: "https://linktr.ee/raykiyo" }
    ],
    copyTip: "「복사」 버튼을 누르면 이메일 주소가 복사됩니다"
  }
};
