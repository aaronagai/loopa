#!/bin/sh
# Renders public/og.png (1200x630 link preview) from scripts/og/og.html.
# Uses the Mac's DIN Alternate, same as the site.
cd "$(dirname "$0")" && "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
  --screenshot="$PWD/../../public/og.png" && sips -s format jpeg -s formatOptions 86 ../../public/og.png --out ../../public/og.jpg >/dev/null && rm ../../public/og.png "file://$PWD/og.html"
