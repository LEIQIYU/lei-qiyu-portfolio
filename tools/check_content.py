#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
内容文件校验器
==============

校验 data/content.*.js：

1. 语法：剥离 `window.SITE = ` 后按 JS 对象字面量解析，结构必须完整；
2. 结构：中文版与韩文版的键路径 / 数组长度逐条比对，找出遗漏或多出的字段；
3. 素材：内容里引用的所有 assets/… 路径必须在磁盘上真实存在；
4. 外链：href 以 http(s) 开头的只做格式提示，不做网络请求。

用法：
    python3 tools/check_content.py            # 校验 data/ 下全部内容文件
    python3 tools/check_content.py --quiet    # 只输出错误
"""

import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")


# ---------------------------------------------------------------- 解析器
class ParseError(Exception):
    pass


class _Parser:
    """极简 JS 对象字面量解析器（够用即可：对象 / 数组 / 字符串 / 数字 / 布尔 / null）"""

    def __init__(self, text):
        self.s = text
        self.i = 0
        self.n = len(text)

    def error(self, msg):
        line = self.s.count("\n", 0, self.i) + 1
        raise ParseError("第 %d 行: %s" % (line, msg))

    def skip(self):
        while self.i < self.n:
            c = self.s[self.i]
            if c in " \t\r\n":
                self.i += 1
            elif c == "/" and self.i + 1 < self.n and self.s[self.i + 1] == "/":
                while self.i < self.n and self.s[self.i] != "\n":
                    self.i += 1
            elif c == "/" and self.i + 1 < self.n and self.s[self.i + 1] == "*":
                end = self.s.find("*/", self.i + 2)
                if end < 0:
                    self.error("块注释未闭合")
                self.i = end + 2
            else:
                return

    def parse(self):
        self.skip()
        value = self.value()
        self.skip()
        if self.i < self.n:
            self.error("结尾有多余内容: %r" % self.s[self.i:self.i + 20])
        return value

    def value(self):
        self.skip()
        if self.i >= self.n:
            self.error("内容意外结束")
        c = self.s[self.i]
        if c == "{":
            return self.obj()
        if c == "[":
            return self.arr()
        if c in "\"'":
            return self.string()
        if self.s.startswith("true", self.i):
            self.i += 4
            return True
        if self.s.startswith("false", self.i):
            self.i += 5
            return False
        if self.s.startswith("null", self.i):
            self.i += 4
            return None
        if self.s.startswith("undefined", self.i):
            self.i += 9
            return None
        return self.number()

    def obj(self):
        self.i += 1  # {
        out = {}
        while True:
            self.skip()
            if self.i >= self.n:
                self.error("对象未闭合")
            if self.s[self.i] == "}":
                self.i += 1
                return out
            if self.s[self.i] == ",":
                self.i += 1
                continue
            if self.s[self.i] in "\"'":
                key = self.string()
            else:
                m = re.match(r"[A-Za-z_$][A-Za-z0-9_$]*", self.s[self.i:])
                if not m:
                    self.error("无法识别的键: %r" % self.s[self.i:self.i + 20])
                key = m.group(0)
                self.i += m.end()
            self.skip()
            if self.i >= self.n or self.s[self.i] != ":":
                self.error("键 %r 后面缺少 ':'" % key)
            self.i += 1
            out[key] = self.value()

    def arr(self):
        self.i += 1  # [
        out = []
        while True:
            self.skip()
            if self.i >= self.n:
                self.error("数组未闭合")
            if self.s[self.i] == "]":
                self.i += 1
                return out
            if self.s[self.i] == ",":
                self.i += 1
                continue
            out.append(self.value())

    def string(self):
        quote = self.s[self.i]
        self.i += 1
        buf = []
        while True:
            if self.i >= self.n:
                self.error("字符串未闭合")
            c = self.s[self.i]
            if c == "\\":
                self.i += 1
                e = self.s[self.i]
                mapping = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f",
                           "\\": "\\", '"': '"', "'": "'", "/": "/"}
                buf.append(mapping.get(e, e))
                self.i += 1
                continue
            if c == quote:
                self.i += 1
                return "".join(buf)
            buf.append(c)
            self.i += 1

    def number(self):
        m = re.match(r"-?\d+(\.\d+)?([eE][+-]?\d+)?", self.s[self.i:])
        if not m:
            self.error("无法识别的值: %r" % self.s[self.i:self.i + 20])
        text = m.group(0)
        self.i += m.end()
        return float(text) if ("." in text or "e" in text.lower()) else int(text)


def load_content(path):
    with open(path, "r", encoding="utf-8") as fh:
        raw = fh.read()
    # 跳过文件头部注释，定位 window.SITE 赋值（要求后面紧跟 {，避免命中注释里的字样）
    m = re.search(r"window\.SITE\s*=\s*\{", raw)
    if not m:
        raise ParseError("找不到 window.SITE 赋值")
    body = re.sub(r";\s*$", "", raw[m.end() - 1:].strip())
    return _Parser(body).parse()


# ---------------------------------------------------------------- 结构比对
def shape(node, prefix=""):
    """把数据摊平成 {键路径: 类型/长度} 的字典"""
    out = {}
    if isinstance(node, dict):
        out[prefix or "$"] = "object"
        for k, v in node.items():
            out.update(shape(v, (prefix + "." + k) if prefix else k))
    elif isinstance(node, list):
        out[prefix] = "array[%d]" % len(node)
        for idx, v in enumerate(node):
            out.update(shape(v, "%s[%d]" % (prefix, idx)))
    else:
        out[prefix] = type(node).__name__
    return out


# 有意为之的结构差异（设计决定，不算错误）
EXPECTED_DIFFS = {
    "about.panels": "韩文版按设计去掉 lang:'zh' 面板，只保留 ko / en",
}


def diff_shapes(a, b):
    """a = 基准(中文)，b = 对照(韩文)；返回 [(路径, 说明, 是否预期)]"""
    issues = []
    for path in sorted(set(a) | set(b)):
        ta = a.get(path)
        tb = b.get(path)
        expected = any(path == p or path.startswith(p + ".") or path.startswith(p + "[")
                       for p in EXPECTED_DIFFS)
        if ta is None:
            issues.append((path, "韩文版多出: %s (%s)" % (path, tb), expected))
        elif tb is None:
            issues.append((path, "韩文版缺少: %s" % path, expected))
        elif ta != tb and not ta.startswith("array[") and not tb.startswith("array["):
            issues.append((path, "类型不一致: %s 中文=%s 韩文=%s" % (path, ta, tb), expected))
        elif ta.startswith("array[") and tb.startswith("array[") and ta != tb:
            issues.append((path, "数组长度不一致: %s 中文=%s 韩文=%s" % (path, ta, tb), expected))
    return issues


# ---------------------------------------------------------------- 素材检查
ASSET_KEYS = {"src", "poster", "cover", "preview", "photo", "photos", "figure", "srcs"}


def collect_assets(node, path="", found=None):
    if found is None:
        found = []
    if isinstance(node, dict):
        for k, v in node.items():
            collect_assets(v, (path + "." + k) if path else k, found)
    elif isinstance(node, list):
        for idx, v in enumerate(node):
            collect_assets(v, "%s[%d]" % (path, idx), found)
    elif isinstance(node, str) and node.startswith("assets/"):
        found.append((path, node))
    return found


def collect_links(node, path="", found=None):
    if found is None:
        found = []
    if isinstance(node, dict):
        for k, v in node.items():
            collect_links(v, (path + "." + k) if path else k, found)
    elif isinstance(node, list):
        for idx, v in enumerate(node):
            collect_links(v, "%s[%d]" % (path, idx), found)
    elif isinstance(node, str) and node.startswith(("http://", "https://")):
        found.append((path, node))
    return found


# ---------------------------------------------------------------- 主流程
def main():
    quiet = "--quiet" in sys.argv

    files = sorted(f for f in os.listdir(DATA_DIR) if f.startswith("content.") and f.endswith(".js"))
    if not files:
        print("✗ data/ 下没有找到内容文件")
        return 1

    errors = 0
    warnings = 0
    loaded = {}

    for name in files:
        path = os.path.join(DATA_DIR, name)
        try:
            data = load_content(path)
        except ParseError as exc:
            print("✗ %s 解析失败 —— %s" % (name, exc))
            errors += 1
            continue
        loaded[name] = data
        print("✓ %s 解析通过（%d 个顶层键）" % (name, len(data)))

    # 结构比对（以中文版为基准）
    if "content.zh.js" in loaded:
        base = shape(loaded["content.zh.js"])
        for name, data in loaded.items():
            if name == "content.zh.js":
                continue
            issues = diff_shapes(base, shape(data))
            real = [it for it in issues if not it[2]]
            expected = [it for it in issues if it[2]]
            if real:
                errors += 1
                print("✗ %s 与中文版结构不一致（%d 处）" % (name, len(real)))
                for _, msg, _e in real[:40]:
                    print("    - %s" % msg)
                if len(real) > 40:
                    print("    … 另有 %d 处" % (len(real) - 40))
            else:
                print("✓ %s 与中文版结构一致" % name)
            for key, msg, _e in expected:
                base_key = next((p for p in EXPECTED_DIFFS
                                 if key == p or key.startswith(p + ".") or key.startswith(p + "[")),
                                key)
                print("  · %s（预期差异 %s：%s）" % (msg, base_key, EXPECTED_DIFFS[base_key]))

    # 素材路径检查
    for name, data in loaded.items():
        missing = []
        for path, rel in collect_assets(data):
            if not os.path.exists(os.path.join(ROOT, rel)):
                missing.append((path, rel))
        if missing:
            errors += 1
            print("✗ %s 引用了 %d 个不存在的素材：" % (name, len(missing)))
            for path, rel in missing:
                print("    - %s → %s" % (path, rel))
        else:
            count = len(collect_assets(data))
            print("✓ %s 素材路径全部存在（%d 条）" % (name, count))

    # 外链提示
    for name, data in loaded.items():
        links = collect_links(data)
        if links and not quiet:
            print("· %s 外链 %d 条" % (name, len(links)))

    # 语言开关互指
    if "content.zh.js" in loaded and "content.ko.js" in loaded:
        zh = loaded["content.zh.js"]["meta"].get("langSwitch", {})
        ko = loaded["content.ko.js"]["meta"].get("langSwitch", {})
        if zh.get("href") != "index.ko.html":
            print("✗ 中文版语言开关指向 %r，应为 index.ko.html" % zh.get("href"))
            errors += 1
        if ko.get("href") != "index.html":
            print("✗ 韩文版语言开关指向 %r，应为 index.html" % ko.get("href"))
            errors += 1
        if zh.get("href") == "index.ko.html" and ko.get("href") == "index.html":
            print("✓ 语言开关互指正确")

    print()
    if errors:
        print("✗ 校验未通过：%d 个错误" % errors)
        return 1
    print("✓ 全部通过")
    return 0


if __name__ == "__main__":
    sys.exit(main())
