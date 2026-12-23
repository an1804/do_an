const FLAKES = Array.from({ length: 42 }, (_, index) => ({
  left: (index * 19) % 100,
  delay: (index % 14) * 0.35,
  duration: 7 + (index % 8),
  size: 10 + (index % 5) * 3,
  opacity: 0.55 + (index % 4) * 0.1,
  drift: index % 2 === 0 ? 14 : -12,
}))

export default function HomeSnowfall() {
  return (
    <div className="home-snowfall" aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="home-snowflake"
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            ['--snow-drift' as string]: `${flake.drift}px`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}
