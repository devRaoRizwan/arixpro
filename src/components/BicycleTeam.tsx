import { useEffect, useRef, useState } from 'react'

const SPOKE_ANGLES = [0, 60, 120, 180, 240, 300]

export default function BicycleTeam() {
  const [isDrawn, setIsDrawn] = useState(false)
  const illustrationRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const illustration = illustrationRef.current
    if (!illustration) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    if (!('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(illustration)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={illustrationRef}
      className={`bicycle-illustration${isDrawn ? ' is-drawn' : ''}`}
      viewBox="0 0 720 320"
      role="img"
      aria-label="Equal-sized bicycle wheels labeled Rizwan and Aneeq"
    >
      <g className="bicycle-linework bicycle-wheel">
        <circle cx="170" cy="220" r="78" pathLength="1" />
        <circle cx="550" cy="220" r="78" pathLength="1" />
      </g>

      <g className="bicycle-linework bicycle-spokes">
        {([170, 550] as const).flatMap((cx) =>
          SPOKE_ANGLES.map((angle) => {
            const radians = (angle * Math.PI) / 180
            return (
              <line
                key={`${cx}-${angle}`}
                x1={cx}
                y1="220"
                x2={cx + Math.cos(radians) * 73}
                y2={220 + Math.sin(radians) * 73}
                pathLength="1"
              />
            )
          }),
        )}
      </g>

      <g className="bicycle-linework bicycle-details">
        <circle cx="170" cy="220" r="4" pathLength="1" />
        <circle cx="550" cy="220" r="4" pathLength="1" />
        <circle cx="350" cy="220" r="5" pathLength="1" />
        <path d="M288 92h50m-36 0 11 12" pathLength="1" />
        <path d="M450 119 466 97h27m-33 22 17-11" pathLength="1" />
      </g>

      <g className="bicycle-linework bicycle-frame">
        <path d="M170 220 310 104 350 220 170 220" pathLength="1" />
        <path d="M310 104 450 119 350 220" pathLength="1" />
        <path d="M450 119 456 146" pathLength="1" />
      </g>

      <g className="bicycle-names">
        <text x="170" y="226" textAnchor="middle">Rizwan</text>
        <text x="550" y="226" textAnchor="middle">Aneeq</text>
      </g>
    </svg>
  )
}
