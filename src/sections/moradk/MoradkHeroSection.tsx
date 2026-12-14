import { useRef } from 'react'
import moradkLogo from '../../assets/ALL SVG WHITE/svg_moradk.svg'
import heroHandImg from '../../assets/moradk/hero-hand.webp'
import { gsap, useGSAP } from '../../lib/gsap'
import { HalfBlackStrip } from './MoradkEditorialPrimitives'

const BEHANCE_URL =
  'https://www.behance.net/gallery/255584129/-(MORADK)-Student-Powered-Course-Review-App'

function MoradkHeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const handWrap = section.querySelector<HTMLElement>('[data-hero-hand]')
        const handParallax = section.querySelector<HTMLElement>('[data-hero-parallax]')
        const taglines = section.querySelectorAll<HTMLElement>('[data-hero-tagline]')
        const hairline = section.querySelector<HTMLElement>('[data-hero-hairline]')
        const headerItems = section.querySelectorAll<HTMLElement>('[data-hero-header]')

        if (headerItems.length) {
          gsap.fromTo(
            headerItems,
            { y: -10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
          )
        }

        if (handWrap) {
          gsap.fromTo(
            handWrap,
            { y: 48, opacity: 0, scale: 0.97 },
            { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out' },
          )
        }

        if (taglines.length) {
          gsap.fromTo(
            taglines,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, stagger: 0.12, delay: 0.28, ease: 'power3.out' },
          )
        }

        if (hairline) {
          gsap.fromTo(
            hairline,
            { scaleY: 0 },
            { scaleY: 1, duration: 0.9, delay: 0.45, ease: 'power3.out' },
          )
        }

        if (handParallax) {
          gsap.fromTo(
            handParallax,
            { y: 0 },
            {
              y: -20,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
              },
            },
          )
        }
      })

      return () => media.revert()
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="overview"
      aria-labelledby="moradk-hero-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-white md:scroll-mt-24"
    >
      <h1 id="moradk-hero-heading" className="sr-only">
        ม.รดก (MORADK) — Student-Powered Course Review Platform
      </h1>

      {/* Main pure-white editorial hero canvas */}
      <div className="relative flex min-h-[540px] w-full flex-col justify-between px-6 pt-5 sm:min-h-[600px] sm:px-10 md:h-[clamp(560px,calc(100svh-124px),740px)] md:pt-7 lg:px-12">
        {/* Top corner lockups: MORADK brand left, subtle case-study link right */}
        <div className="relative z-20 flex items-center justify-between gap-4">
          <div data-hero-header className="flex items-center gap-3">
            <img
              src={moradkLogo}
              alt="ม.รดก"
              className="h-7 w-auto object-contain brightness-0 sm:h-8"
            />
          </div>

          <div data-hero-header className="flex items-center gap-4 text-xs font-medium text-[#111111]/75 sm:gap-5">
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <span>Behance</span>
            </a>
          </div>
        </div>

        {/* Mobile compact taglines above the hand mockup */}
        <div className="relative z-20 mt-6 flex flex-col gap-1.5 text-center md:hidden">
          <p data-hero-tagline className="text-xs font-medium text-[#111111]/90">
            A student-powered course review platform.
          </p>
          <p data-hero-tagline className="text-xs font-normal text-[#111111]/65">
            Honest insights from real university experiences.
          </p>
        </div>

        {/* Desktop flanking editorial taglines + delicate vertical hairline */}
        <div className="pointer-events-none absolute inset-x-6 top-[47%] z-20 hidden -translate-y-1/2 items-start justify-between sm:inset-x-10 md:flex lg:inset-x-12">
          <div className="relative max-w-[220px] lg:max-w-[255px]">
            <p
              data-hero-tagline
              className="text-xs font-medium leading-snug tracking-[-0.01em] text-[#111111] lg:text-[13px]"
            >
              A student-powered course review platform.
            </p>
            <span
              aria-hidden="true"
              data-hero-hairline
              className="mt-8 ml-10 block h-24 w-px origin-top bg-black/15 lg:mt-10 lg:ml-14 lg:h-32"
            />
          </div>

          <div className="max-w-[220px] text-right lg:max-w-[255px]">
            <p
              data-hero-tagline
              className="text-xs font-medium leading-snug tracking-[-0.01em] text-[#111111] lg:text-[13px]"
            >
              Real insights from real university experiences.
            </p>
          </div>
        </div>

        {/* Centered hand-holding-iPhone anchored flush to the bottom edge */}
        <div className="relative z-10 mt-6 flex flex-1 items-end justify-center md:mt-0 md:min-h-0">
          <div
            data-hero-hand
            className="flex h-full w-full items-end justify-center"
          >
            <div
              data-hero-parallax
              className="flex h-full w-full items-end justify-center"
            >
              <img
                src={heroHandImg}
                alt="Hand holding iPhone displaying MORADK Review Detail screen for Human-Computer Interaction"
                width={1309}
                height={1800}
                className="block h-auto max-h-[470px] w-[82%] max-w-[360px] object-contain object-bottom sm:max-h-[540px] sm:max-w-[420px] md:h-[calc(100%+2.5rem)] md:max-h-none md:w-auto md:max-w-[54%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right half-split solid black transition strip overlapping hero bottom-right */}
      <HalfBlackStrip className="relative z-20 bg-white md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent">
        Student-powered course reviews, verified professors &amp; study guides.
      </HalfBlackStrip>
    </section>
  )
}

export default MoradkHeroSection
