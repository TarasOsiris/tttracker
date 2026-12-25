#!/usr/bin/env bash
# Make the small copies that cards and lists show in place of the full pictures:
#   public/equipment/players/x.webp        -> public/equipment/players/small/x.webp        (128 px wide)
#   public/equipment/photos/blades/x.webp  -> public/equipment/photos/blades/small/x.webp  (192 px box)
#   public/blog/x.webp                     -> public/blog/small/x.webp                     (800 px wide)
# Usage: scripts/small-images.sh [file.webp ...]   With no file, it makes only the copies that are missing.
# If you replace a picture and keep its name, give the file: the old copy stays without that.
# Needs ffmpeg with libwebp, or ImageMagick (convert).
set -euo pipefail
cd "$(dirname "$0")/.."
# Read the whole list first: with pipefail, "ffmpeg | grep -q" fails when grep stops before ffmpeg has written everything.
encoders="$(ffmpeg -hide_banner -encoders 2>/dev/null || true)"
make_small() {
  local in="$1" dir size; dir="$(dirname "$in")"
  case "$dir" in
    public/equipment/players) size="128x100000" ;;
    public/equipment/photos/*) size="192x192" ;;
    public/blog) size="800x100000" ;;
    *) echo "No small size for $in" >&2; return 1 ;;
  esac
  local out="$dir/small/$(basename "$in")"
  mkdir -p "$dir/small"
  if [[ "$encoders" == *" libwebp "* ]]; then
    ffmpeg -nostdin -loglevel error -y -i "$in" -frames:v 1 \
      -vf "scale='min(${size%x*},iw)':'min(${size#*x},ih)':force_original_aspect_ratio=decrease:flags=lanczos" -c:v libwebp -quality 76 "$out"
  else
    convert "$in" -resize "$size>" -quality 76 "$out"
  fi
}
if [ $# -gt 0 ]; then
  for f in "$@"; do make_small "$f"; done
else
  for f in public/equipment/players/*.webp public/equipment/photos/*/*.webp public/blog/*.webp; do
    [ -e "$(dirname "$f")/small/$(basename "$f")" ] || make_small "$f"
  done
fi
