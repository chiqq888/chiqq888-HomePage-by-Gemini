import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'

export type EditorialHeadingProps = {
  id?: string
  as?: 'h1' | 'h2' | 'h3'
  children: string
  barTone: 'white' | 'gray'
  uppercase?: boolean
  className?: string
}

/**
 * Editorial section title with the signature offset lower-half highlight bar
 * (white bar on #d9d9d9 surfaces, #d9d9d9 bar on white surfaces).
 */
export function EditorialHeading({
  id,
  as: Heading = 'h2',
  children,
  barTone,
  uppercase = false,
  className = '',
}: EditorialHeadingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = wrapperRef.current
      if (!el) return

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const bar = el.querySelector<HTMLElement>('[data-highlight-bar]')
        const label = el.querySelector<HTMLElement>('[data-heading-label]')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        })

        if (bar) {
          tl.fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.72, ease: 'power3.out' },
            0,
          )
        }

        if (label) {
          tl.fromTo(
            label,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
            0.08,
          )
        }
      })

      return () => media.revert()
    },
    { scope: wrapperRef },
  )

  return (
    <div ref={wrapperRef} className={`inline-block max-w-full ${className}`}>
      <Heading
        id={id}
        className={`relative inline-block font-bold leading-[1.12] tracking-[-0.025em] text-[#111111] text-[clamp(24px,2.7vw,38px)] ${
          uppercase ? 'uppercase tracking-[-0.015em]' : ''
        }`}
      >
        <span
          aria-hidden="true"
          data-highlight-bar
          className={`pointer-events-none absolute -left-2.5 right-[-2.25rem] bottom-[-0.1em] h-[0.62em] origin-left sm:-left-3 sm:right-[-4.25rem] ${
            barTone === 'white' ? 'bg-white' : 'bg-[#d9d9d9]'
          }`}
        />
        <span data-heading-label className="relative z-10 inline-block">
          {children}
        </span>
      </Heading>
    </div>
  )
}

export type HalfBlackStripProps = {
  children: string
  className?: string
}

/**
 * Right-half full-bleed solid black editorial caption bar
 * matching the reference transitions above and below the Discover split.
 */
export function HalfBlackStrip({ children, className = '' }: HalfBlackStripProps) {
  const stripRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const strip = stripRef.current
      if (!strip) return

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const inner = strip.querySelector<HTMLElement>('[data-strip-inner]')
        if (!inner) return

        gsap.fromTo(
          inner,
          { clipPath: 'inset(0 0 0 100%)' },
          {
            clipPath: 'inset(0 0 0 0%)',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: strip,
              start: 'top 95%',
              once: true,
            },
          },
        )
      })

      return () => media.revert()
    },
    { scope: stripRef },
  )

  return (
    <div ref={stripRef} className={`w-full overflow-hidden ${className}`}>
      <div
        data-strip-inner
        className="w-full bg-black px-5 py-2.5 text-center text-[11px] font-medium leading-snug tracking-[0.02em] text-white/95 md:ml-auto md:w-1/2 md:px-6 md:py-3 lg:text-xs"
      >
        <p className="md:truncate">{children}</p>
      </div>
    </div>
  )
}

export type CalloutItem = {
  id: string
  label: string
  /** Mobile helper note shown below the mockup on narrow screens */
  mobileDetail: string
  /** Anchor point where the black pill meets the leader line, in viewBox coords */
  pillX: number
  pillY: number
  /** Target point on the phone UI where the dot lands, in viewBox coords */
  targetX: number
  targetY: number
  /** Which side of the phone the pill sits on */
  side: 'left' | 'right'
}

export type CalloutStageProps = {
  viewWidth: number
  viewHeight: number
  image: {
    src: string
    alt: string
    width: number
    height: number
    /** Placement inside the stage viewBox (percentage of viewWidth / viewHeight) */
    leftPct: number
    topPct: number
    widthPct: number
    heightPct: number
  }
  callouts: readonly CalloutItem[]
  /** Surface tone for subtle mobile legend styling */
  surface: 'white' | 'gray'
  /** Optional extra class on the desktop stage container */
  stageClassName?: string
  /** Optional mobile image max-width class */
  mobileImageClassName?: string
  /** Whether the mockup enters from bottom-right (hand photo) or rises from below */
  enterFrom?: 'bottom' | 'bottom-right'
}

/**
 * Precision editorial callout diagram:
 * - On md+ screens: locked viewBox coordinates guarantee every dotted leader line
 *   and target dot hits its exact UI feature at every viewport width.
 * - On <md screens: renders a full-clarity mockup with a clean monochrome pill legend below.
 */
export function CalloutStage({
  viewWidth,
  viewHeight,
  image,
  callouts,
  surface,
  stageClassName = '',
  mobileImageClassName = 'max-w-[460px]',
  enterFrom = 'bottom',
}: CalloutStageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string | null>(null)

  useGSAP(
    () => {
      const container = containerRef.current
      if (!container) return

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const desktopStage = container.querySelector<HTMLElement>('[data-callout-desktop]')
        if (!desktopStage) return

        const visual = desktopStage.querySelector<HTMLElement>('[data-callout-visual]')
        const lines = desktopStage.querySelectorAll<SVGLineElement>('[data-leader-line]')
        const dots = desktopStage.querySelectorAll<SVGCircleElement>('[data-leader-dot]')
        const pills = desktopStage.querySelectorAll<HTMLElement>('[data-callout-pill]')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: desktopStage,
            start: 'top 80%',
            once: true,
          },
        })

        if (visual) {
          tl.fromTo(
            visual,
            enterFrom === 'bottom-right'
              ? { x: 48, y: 32, opacity: 0 }
              : { y: 36, opacity: 0, scale: 0.97 },
            { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' },
            0,
          )
        }

        if (lines.length) {
          tl.fromTo(
            lines,
            { opacity: 0 },
            { opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
            0.35,
          )
        }

        if (dots.length) {
          tl.fromTo(
            dots,
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.35, stagger: 0.08, ease: 'back.out(2)' },
            0.4,
          )
        }

        if (pills.length) {
          tl.fromTo(
            pills,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power3.out' },
            0.42,
          )
        }
      })

      return () => media.revert()
    },
    { scope: containerRef },
  )

  return (
    <div ref={containerRef} className="w-full">
      {/* Desktop / tablet precision poster diagram */}
      <div
        data-callout-desktop
        style={{ aspectRatio: `${viewWidth} / ${viewHeight}` }}
        className={`relative hidden w-full select-none md:block ${stageClassName}`}
      >
        {/* Mockup Image positioned in exact stage percentage coordinates */}
        <div
          data-callout-visual
          style={{
            left: `${image.leftPct}%`,
            top: `${image.topPct}%`,
            width: `${image.widthPct}%`,
            height: `${image.heightPct}%`,
          }}
          className="absolute"
        >
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="block size-full object-contain"
          />
        </div>

        {/* SVG dotted leader lines & endpoint dots */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${viewWidth} ${viewHeight}`}
          className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
        >
          {callouts.map((item) => {
            const isHighlighted = activeId === item.id
            const strokeColor = isHighlighted ? '#f16322' : '#111111'
            const startX = item.side === 'left' ? item.pillX + 6 : item.pillX - 6

            return (
              <g key={item.id}>
                <line
                  data-leader-line
                  x1={startX}
                  y1={item.pillY}
                  x2={item.targetX}
                  y2={item.targetY}
                  stroke={strokeColor}
                  strokeWidth={isHighlighted ? 2 : 1.35}
                  strokeDasharray="3.5 3.5"
                  strokeLinecap="round"
                  className="transition-[stroke,stroke-width] duration-200"
                />
                {isHighlighted && (
                  <circle
                    cx={item.targetX}
                    cy={item.targetY}
                    r={7.5}
                    fill="#f16322"
                    fillOpacity={0.22}
                  />
                )}
                <circle
                  data-leader-dot
                  cx={item.targetX}
                  cy={item.targetY}
                  r={isHighlighted ? 4.4 : 3.4}
                  fill={strokeColor}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  className="transition-[fill,r] duration-200"
                />
              </g>
            )
          })}
        </svg>

        {/* Crisp solid-black rectangular callout pills anchored to leader start */}
        {callouts.map((item) => {
          const isHighlighted = activeId === item.id
          const leftPct = (item.pillX / viewWidth) * 100
          const topPct = (item.pillY / viewHeight) * 100

          return (
            <button
              key={item.id}
              type="button"
              data-callout-pill
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(item.id)}
              onBlur={() => setActiveId(null)}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
              }}
              className={`absolute z-20 cursor-default whitespace-nowrap px-3 py-1.5 text-[11px] font-semibold leading-none tracking-[0.01em] text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:px-3.5 lg:py-[7px] lg:text-xs ${
                item.side === 'left' ? '-translate-x-full -translate-y-1/2' : '-translate-y-1/2'
              } ${isHighlighted ? 'bg-[#f16322]' : 'bg-black'}`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {/* Mobile clean stacked presentation */}
      <div className="md:hidden">
        <div className="flex justify-center">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className={`h-auto w-full object-contain ${mobileImageClassName}`}
          />
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {callouts.map((item) => (
            <li
              key={item.id}
              className={`flex flex-col items-start gap-2 p-3.5 ${
                surface === 'gray' ? 'bg-white/80' : 'bg-[#f4f4f4]'
              }`}
            >
              <span className="inline-block bg-black px-2.5 py-1 text-[11px] font-semibold leading-none text-white">
                {item.label}
              </span>
              <p className="text-xs font-normal leading-relaxed text-[#111111]/75">
                {item.mobileDetail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
