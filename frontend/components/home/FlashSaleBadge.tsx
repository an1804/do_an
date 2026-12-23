/** Vector badge — sharper than the source PNG. */
export default function FlashSaleBadge({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 168 74"
      className={className}
      role="img"
      aria-label="Flash Sale Giá Sốc"
    >
      <g fill="#E31C23" fontFamily="Arial Black, Impact, system-ui, sans-serif" fontWeight="900" fontSize="20">
        <text x="12" y="30">
          F
        </text>
        <text x="27" y="30">
          A
        </text>
        <text x="64" y="30">
          H
        </text>
        <text x="84" y="30">
          SALE
        </text>
      </g>
      <path d="M50 9 L41.5 27.5 H51 L43.5 48 L64 24 H53.5 L59.5 9 Z" fill="#E31C23" />
      <path d="M10 42 L20 51 L10 60 H158 L148 51 L158 42 Z" fill="#E31C23" />
      <text
        x="84"
        y="55.5"
        textAnchor="middle"
        fill="#FFF3BF"
        fontFamily="Arial Black, Impact, system-ui, sans-serif"
        fontWeight="900"
        fontSize="16"
        letterSpacing="1.2"
      >
        GIÁ SỐC
      </text>
    </svg>
  )
}
