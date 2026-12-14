import { useRef } from 'react'
import discoverResultsImg from '../../assets/moradk/discover-results.webp'
import discoverSearchImg from '../../assets/moradk/discover-search.webp'
import { gsap, useGSAP } from '../../lib/gsap'
import { EditorialHeading, HalfBlackStrip } from './MoradkEditorialPrimitives'

function MoradkDiscoverSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const leftPhone = section.querySelector<HTMLElement>('[data-discover-phone="left"]')
        const rightPhone = section.querySelector<HTMLElement>('[data-discover-phone="right"]')

        if (leftPhone) {
          gsap.fromTo(
            leftPhone,
            { y: 56, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: leftPhone,
                start: 'top 86%',
                once: true,
              },
            },
          )
        }

        if (rightPhone) {
          gsap.fromTo(
            rightPhone,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              delay: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: rightPhone,
                start: 'top 86%',
                once: true,
              },
            },
          )

          gsap.fromTo(
            rightPhone,
            { yPercent: 2 },
            {
              yPercent: -3,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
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
      id="discover"
      aria-labelledby="moradk-discover-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-white md:scroll-mt-24"
    >
      {/* Main 50/50 split canvas (#d9d9d9 left / #ffffff right on md+) */}
      <div className="relative w-full">
        {/* Desktop left half solid gray backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-[#d9d9d9] md:block"
        />

        {/* Editorial header spanning smoothly across the 50/50 gray-to-white seam */}
        <div className="relative z-20 bg-[#d9d9d9] md:bg-transparent">
          <div className="w-full px-6 pt-12 pb-6 sm:px-10 sm:pt-14 md:pt-16 md:pb-8 lg:px-12 lg:pt-18">
            <EditorialHeading id="moradk-discover-heading" barTone="white">
              Discover Courses & Reviews
            </EditorialHeading>
            <p className="mt-4 max-w-[104ch] text-xs font-normal leading-relaxed text-[#111111]/85 sm:text-sm lg:text-[14.5px]">
              Students can search courses by name or code, filter by most reviewed or rating,
              {' '}and scan concise semester-tagged reviews.
            </p>
          </div>
        </div>

        {/* Two phones side-by-side: cropped angled search phone left, floating results phone right */}
        <div className="relative z-10 grid w-full grid-cols-1 md:grid-cols-2">
          {/* Left 50% (#d9d9d9): large angled phone bleeding cleanly off the bottom edge */}
          <div className="flex items-end justify-center overflow-hidden bg-[#d9d9d9] px-6 pt-6 sm:px-10 md:bg-transparent md:pt-4 lg:px-12">
            <div
              data-discover-phone="left"
              className="-mb-[26%] w-[78%] max-w-[400px] sm:w-[68%] md:-mb-[28%] md:w-[76%] md:max-w-[460px] lg:max-w-[500px]"
            >
              <img
                src={discoverSearchImg}
                alt="MORADK live course search interface showing filter chips and review counts per subject"
                width={651}
                height={1500}
                loading="lazy"
                className="block h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.16)]"
              />
            </div>
          </div>

          {/* Right 50% (#ffffff): centered straight-on results phone floating on pure white */}
          <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-10 sm:py-16 md:bg-transparent md:py-14 lg:px-12 lg:py-18">
            <div
              data-discover-phone="right"
              className="w-[74%] max-w-[330px] sm:w-[62%] md:w-[66%] md:max-w-[360px] lg:max-w-[395px]"
            >
              <img
                src={discoverResultsImg}
                alt="MORADK search results interface displaying Foundation English review cards with star ratings"
                width={652}
                height={1070}
                loading="lazy"
                className="block h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right half-split solid black transition strip */}
      <HalfBlackStrip className="relative z-20 bg-white">
        Sort by Most Reviewed, Popularity, or Rating — with live semester tags.
      </HalfBlackStrip>
    </section>
  )
}

export default MoradkDiscoverSection
