import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
seed = json.loads((ROOT / "backend/src/main/resources/catalog-seed.json").read_text(encoding="utf-8"))
lines = ["BEGIN;"]
for item in seed:
    slug = item["slug"].replace("'", "''")
    image = item["image"].replace("'", "''")
    lines.append(f"UPDATE product SET image = '{image}' WHERE slug = '{slug}';")
lines.append(
    "UPDATE product SET image = '/products/' || slug || '.jpg' "
    "WHERE image LIKE 'https://images.unsplash.com/%';"
)
lines.append("COMMIT;")
out = ROOT / "scripts/update-product-images.sql"
out.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {out} ({len(seed)} slug updates)")
