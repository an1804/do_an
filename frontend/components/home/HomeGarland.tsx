const TILES = 6

const BULBS = [
  { x: 78, y: 59.7, tone: 'gold' },
  { x: 198, y: 62.9, tone: 'red' },
  { x: 318, y: 57.2, tone: 'gold' },
  { x: 438, y: 48.3, tone: 'red' },
  { x: 558, y: 45.1, tone: 'gold' },
  { x: 678, y: 50.8, tone: 'red' },
] as const

export default function HomeGarland() {
  return (
    <div className="home-garland" aria-hidden="true">
      {Array.from({ length: TILES }, (_, tile) => (
        <div className="home-garland-tile" key={tile}>
          <img src="/banners/home-season-garland.svg?v=4" alt="" />
          {BULBS.map((bulb, index) => (
            <span
              key={`${tile}-${bulb.x}`}
              className={`home-garland-bulb home-garland-bulb-${bulb.tone}`}
              style={{
                left: `${(bulb.x / 720) * 100}%`,
                top: `${(bulb.y / 84) * 100}%`,
                animationDelay: `${((tile * BULBS.length + index) % 6) * 0.28}s`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
