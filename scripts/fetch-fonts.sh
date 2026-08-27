#!/usr/bin/env bash
# Google Fonts 를 public/fonts/ 로 내려받고 src/app/fonts.css 를 다시 만듭니다.
# 오프라인(앱 패키징)에서도 글꼴이 깨지지 않도록 자체 호스팅합니다.
#
#   bash scripts/fetch-fonts.sh
#
# 실제로 쓰는 굵기만 받습니다.
#   Cinzel 500·700        표제와 라벨
#   Gowun Batang 400      본문
#   Nanum Gothic Coding 400  출력문
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
URL='https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Gowun+Batang&family=Nanum+Gothic+Coding&display=swap'
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$ROOT/public/fonts"
curl -sL -A "$UA" "$URL" -o "$TMP/gf.css"

python3 - "$TMP/gf.css" "$ROOT" "$TMP/list.txt" <<'PY'
import re, sys, io, os
css = io.open(sys.argv[1], encoding="utf-8").read()
root, listfile = sys.argv[2], sys.argv[3]
pairs = []
def local(m):
    url = m.group(0)
    name = url.split("/s/", 1)[1].replace("/", "-")
    pairs.append((url, name))
    return "/fonts/%s" % name
out = re.sub(r'https://fonts\.gstatic\.com/[^)]*?\.woff2', local, css)
io.open(os.path.join(root, "src/app/fonts.css"), "w", encoding="utf-8").write(
    "/* Google Fonts 자체 호스팅 — scripts/fetch-fonts.sh 로 생성됩니다. 직접 고치지 마세요. */\n" + out)
with io.open(listfile, "w") as f:
    for url, name in sorted(set(pairs)):
        f.write(url + "\t" + name + "\n")
print("font faces:", len(pairs))
PY

cd "$ROOT/public/fonts"
while IFS=$'\t' read -r url name; do
  curl -sfL -o "$name" "$url" &
  while [ "$(jobs -rp | wc -l)" -ge 12 ]; do wait -n; done
done < "$TMP/list.txt"
wait

echo "내려받음: $(ls -1 ./*.woff2 | wc -l) 개 / $(du -sh . | cut -f1)"
