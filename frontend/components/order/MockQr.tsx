'use client'

function isFinder(x: number, y: number, size: number) {
  const inTopLeft = x < 7 && y < 7
  const inTopRight = x >= size - 7 && y < 7
  const inBottomLeft = x < 7 && y >= size - 7
  if (!inTopLeft && !inTopRight && !inBottomLeft) return null
  const fx = inTopRight ? x - (size - 7) : x
  const fy = inBottomLeft ? y - (size - 7) : y
  const border = fx === 0 || fy === 0 || fx === 6 || fy === 6
  const core = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4
  return border || core
}

/** QR giả lập cho demo — không quét thanh toán thật. */
export default function MockQr({ seed, label }: { seed: string; label?: string }) {
  const size = 21
  let hash = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }

  const cells: boolean[] = []
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const finder = isFinder(x, y, size)
      if (finder != null) {
        cells.push(finder)
        continue
      }
      const bit = (hash ^ Math.imul(x + 1, 73856093) ^ Math.imul(y + 1, 19349663)) >>> 0
      cells.push(bit % 3 !== 0)
    }
  }

  return (
    <div className="flex w-full flex-col items-center justify-center gap-2">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={180}
        height={180}
        className="block"
        shapeRendering="crispEdges"
        role="img"
        aria-label="QR thanh toán demo"
      >
        <rect width={size} height={size} fill="#fff" />
        {cells.map((on, index) =>
          on ? <rect key={index} x={index % size} y={Math.floor(index / size)} width="1" height="1" fill="#111827" /> : null,
        )}
      </svg>
      {label ? <span className="text-[11px] text-[#98A2B3]">{label}</span> : null}
    </div>
  )
}
