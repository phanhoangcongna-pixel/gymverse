#!/usr/bin/env python3
"""Download the CDN images used by index.html into assets/img/ and point the page at them.

Safe to run again: links that fail are left as they are, finished ones are already local.
"""
import hashlib
import pathlib
import re
import urllib.request

root = pathlib.Path(__file__).resolve().parent.parent
page = root / "index.html"
out = root / "assets" / "img"
out.mkdir(parents=True, exist_ok=True)

html = page.read_text(encoding="utf-8")
urls = sorted(set(re.findall(r'https://[a-z0-9]+\.cloudfront\.net/[^"\s<>]+', html)))
failed = []

for number, url in enumerate(urls, 1):
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=60) as response:
            kind = response.headers.get_content_type()
            body = response.read()
        ext = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp"}.get(kind)
        if not ext:
            raise ValueError("not an image: " + kind)
        name = hashlib.sha1(url.split("?")[0].encode()).hexdigest()[:12] + "." + ext
        (out / name).write_bytes(body)
        html = html.replace(url, "assets/img/" + name)
        page.write_text(html, encoding="utf-8")
        print(f"[{number}/{len(urls)}] ok")
    except Exception as error:
        failed.append(url)
        print(f"[{number}/{len(urls)}] FAILED: {error}\n    {url[:120]}")

print(f"\nDownloaded {len(urls) - len(failed)} of {len(urls)} images, {len(failed)} failed.")
