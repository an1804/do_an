"""Download catalog seed images into frontend/public/products and rewrite URLs."""
from __future__ import annotations

import json
import ssl
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SEED = ROOT / "backend" / "src" / "main" / "resources" / "catalog-seed.json"
OUT_DIR = ROOT / "frontend" / "public" / "products"
PLACEHOLDER = OUT_DIR / "placeholder.svg"

USER_AGENT = "Mozilla/5.0 (compatible; TechStoreLocalizer/1.0)"


def download(url: str, dest: Path) -> bool:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=45) as resp:
            data = resp.read()
            if not data or len(data) < 200:
                return False
            dest.write_bytes(data)
            return True
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        print(f"  FAIL {dest.name}: {exc}")
        return False


def ensure_placeholder() -> None:
    if PLACEHOLDER.exists():
        return
    PLACEHOLDER.write_text(
        """<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#F2F4F7"/>
  <rect x="120" y="110" width="160" height="120" rx="12" fill="#D0D5DD"/>
  <circle cx="165" cy="150" r="18" fill="#98A2B3"/>
  <path d="M130 210l40-35 28 24 22-18 50 45H130z" fill="#98A2B3"/>
  <text x="200" y="280" text-anchor="middle" fill="#667085" font-family="Segoe UI,sans-serif" font-size="18">No image</text>
</svg>
""",
        encoding="utf-8",
    )


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ensure_placeholder()
    products = json.loads(SEED.read_text(encoding="utf-8"))
    mapping: dict[str, str] = {}
    ok = 0
    skip = 0
    fail = 0

    for product in products:
        slug = product["slug"]
        url = product.get("image") or ""
        local_path = f"/products/{slug}.jpg"
        dest = OUT_DIR / f"{slug}.jpg"
        mapping[slug] = local_path

        if dest.exists() and dest.stat().st_size > 200:
            product["image"] = local_path
            skip += 1
            print(f"  SKIP exists {slug}")
            continue

        if url.startswith("/products/"):
            product["image"] = url
            skip += 1
            continue

        print(f"  GET {slug}")
        if download(url, dest):
            product["image"] = local_path
            ok += 1
        else:
            product["image"] = "/products/placeholder.svg"
            mapping[slug] = "/products/placeholder.svg"
            fail += 1
        time.sleep(0.35)

    SEED.write_text(json.dumps(products, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    map_file = ROOT / "scripts" / "product-image-map.json"
    map_file.write_text(json.dumps(mapping, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Done. downloaded={ok} skipped={skip} failed={fail} total={len(products)}")
    print(f"Wrote {SEED}")
    print(f"Wrote {map_file}")


if __name__ == "__main__":
    main()
