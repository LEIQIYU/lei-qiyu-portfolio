#!/usr/bin/env python3
"""生成单页截图辅助文件（仅本地预览用，验收后删除）。

用法:
    /usr/bin/python3 tools/make_shot.py           # 同时生成 ko / zh 两份
    /usr/bin/python3 tools/make_shot.py ko        # 只生成韩文版

产出 _shot.ko.html / _shot.zh.html：与正式页面同结构，但只显示
URL hash 指向的那一个 section，并把视口固定为 1440×900，
避免 headless 截图滚动后不重绘导致整屏空白。
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TPL = """<!DOCTYPE html>
<html lang="{lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>{title}</title>
  <meta name="description" content="{desc}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;700&family=Nanum+Myeongjo:wght@400;700;800&family=Noto+Serif+SC:wght@400;500;600&family=Inter:wght@300;400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
    rel="stylesheet"
  />

  <link rel="stylesheet" href="css/base.css" />
  <link rel="stylesheet" href="css/components.css" />
  <link rel="stylesheet" href="css/pages.css" />
</head>
<body>
{body}
  <!-- 内容 → 组件 → 行为 -->
  <script src="data/content.{code}.js"></script>
  <script src="js/components.js"></script>
  <script src="js/app.js"></script>

<style>
/* 截图辅助：固定参考视口 1440x900，只显示目标 section */
html {{ scroll-behavior: auto !important; }}
.page {{ min-height: 900px !important; }}
.window-frame {{ min-height: 760px !important; }}
.cover-page {{ min-height: 900px !important; }}
.cover-frame {{ width: min(100%, 1240px, 1600px) !important; max-height: 876px !important; }}
.cover-stage {{ height: auto !important; max-height: none !important; }}
</style>
<script>
window.addEventListener("load", function () {{
  setTimeout(function () {{
    var id = (location.hash || "").replace("#", "");
    var secs = document.querySelectorAll("body > section");
    for (var i = 0; i < secs.length; i++) {{
      secs[i].style.display = (secs[i].id === id) ? "" : "none";
    }}
    window.scrollTo(0, 0);
  }}, 400);
}});
</script>
</body>
</html>
"""

LANGS = {"ko": "index.html", "zh": "index.zh.html"}


def build(lang):
    src = os.path.join(ROOT, LANGS[lang])
    with open(src, encoding="utf-8") as fh:
        html = fh.read()

    head = html.split("<body>", 1)[0]
    body = html.split("<body>", 1)[1].split("</body>", 1)[0]
    # 去掉正式页里的脚本引用（下面会按语言重新挂一次）
    body = re.sub(r'<script src="data/content\.[^"]+"></script>', "", body)
    body = re.sub(r'<script src="js/[^"]+"></script>', "", body)

    title = re.search(r"<title>(.*?)</title>", head, re.S)
    desc = re.search(r'name="description" content="(.*?)"', head, re.S)
    return TPL.format(
        lang="ko" if lang == "ko" else "zh-Hans",
        code=lang,
        title=title.group(1) if title else "LEI QIYU",
        desc=desc.group(1) if desc else "",
        body=body,
    )


def main():
    langs = [a for a in os.sys.argv[1:] if a in LANGS] or list(LANGS)
    for lang in langs:
        out = os.path.join(ROOT, "_shot.%s.html" % lang)
        with open(out, "w", encoding="utf-8") as fh:
            fh.write(build(lang))
        print("wrote", out)


if __name__ == "__main__":
    main()
