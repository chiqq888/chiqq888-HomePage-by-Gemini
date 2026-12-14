import { useRef } from 'react'
import spaceLikedImg from '../../assets/moradk/space-liked.webp'
import spaceReviewsImg from '../../assets/moradk/space-reviews.webp'
import spaceSubmissionImg from '../../assets/moradk/space-submission.webp'
import { gsap, useGSAP } from '../../lib/gsap'
import { EditorialHeading } from './MoradkEditorialPrimitives'

const mobileSpaceCards = [
  {
    id: 'liked',
    label: 'Saved & Liked',
    image: spaceLikedImg,
    alt: 'MORADK Review you like screen showing bookmarked Foundation English, Linear Algebra, and HCI reviews',
  },
  {
    id: 'submission',
    label: 'My Submission',
    image: spaceSubmissionImg,
    alt: 'MORADK My Submission screen showing approved HCI course review status',
  },
  {
    id: 'reviews',
    label: 'My Review',
    image: spaceReviewsImg,
    alt: 'MORADK My Review screen showing published HCI review metrics and 4.7 star average',
  },
] as const

function MoradkSpaceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const liked = section.querySelector<HTMLElement>('[data-mosaic-slide="liked"]')
        const submission = section.querySelector<HTMLElement>('[data-mosaic-slide="submission"]')
        const reviews = section.querySelector<HTMLElement>('[data-mosaic-slide="reviews"]')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        })

        // Each phone slides along its own local rotated axis into the 30° / -60° Swiss mosaic
        if (liked) {
          tl.fromTo(
            liked,
            { y: 72, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' },
            0,
          )
        }
        if (submission) {
          tl.fromTo(
            submission,
            { y: 72, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' },
            0.12,
          )
        }
        if (reviews) {
          tl.fromTo(
            reviews,
            { y: 72, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.95, ease: 'power3.out' },
            0.22,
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
      id="your-space"
      aria-labelledby="moradk-space-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-white md:scroll-mt-24"
    >
      {/* Desktop / Tablet: Iconic 3-phone 210° / 30° / -60° diagonal Swiss mosaic */}
      <div className="relative hidden aspect-[16/10.2] w-full md:block">
        {/* Top-left editorial header floating cleanly in the open white corner */}
        <div className="relative z-20 max-w-[420px] px-10 pt-14 lg:max-w-[470px] lg:px-12 lg:pt-16">
          <EditorialHeading id="moradk-space-heading" barTone="gray">
            Your Space
          </EditorialHeading>
          <p className="mt-5 text-xs font-normal leading-relaxed text-[#111111]/85 lg:text-[13.5px]">
            Manage your saved reviews, history, and submissions
          </p>
          <p className="mt-3.5 text-xs font-normal leading-relaxed text-[#111111]/85 lg:text-[13.5px]">
            all in one place.
          </p>
        </div>

        {/* Phone 1 (Top-center-right): Review you like — rotated 210deg, bleeding off top edge */}
        <div
          style={{
            left: '65.62%',
            top: '14.6%',
            width: '26.56%',
            transform: 'translate(-50%, -50%) rotate(210deg)',
          }}
          className="absolute z-10"
        >
          <div data-mosaic-slide="liked">
            <img
              src={spaceLikedImg}
              alt="MORADK Review you like screen showing bookmarked Foundation English, Linear Algebra, and HCI reviews"
              width={636}
              height={1300}
              loading="lazy"
              className="block h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-out hover:scale-[1.025]"
            />
          </div>
        </div>

        {/* Phone 2 (Bottom-left-center): My Submission — rotated 30deg, bleeding off bottom edge */}
        <div
          style={{
            left: '31.36%',
            top: '86.5%',
            width: '26.56%',
            transform: 'translate(-50%, -50%) rotate(30deg)',
          }}
          className="absolute z-10"
        >
          <div data-mosaic-slide="submission">
            <img
              src={spaceSubmissionImg}
              alt="MORADK My Submission screen showing approved HCI course review status"
              width={636}
              height={1300}
              loading="lazy"
              className="block h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-out hover:scale-[1.025]"
            />
          </div>
        </div>

        {/* Phone 3 (Bottom-right): My Review — rotated -60deg (perpendicular 90°), bleeding off right/bottom edges */}
        <div
          style={{
            left: '88.13%',
            top: '88.6%',
            width: '26.56%',
            transform: 'translate(-50%, -50%) rotate(-60deg)',
          }}
          className="absolute z-10"
        >
          <div data-mosaic-slide="reviews">
            <img
              src={spaceReviewsImg}
              alt="MORADK My Review screen showing published HCI review metrics and 4.7 star average"
              width={636}
              height={1300}
              loading="lazy"
              className="block h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-out hover:scale-[1.025]"
            />
          </div>
        </div>
      </div>

      {/* Mobile: Clean responsive showcase of all 3 personal space screens */}
      <div className="px-6 py-16 sm:px-10 md:hidden">
        <EditorialHeading barTone="gray">Your Space</EditorialHeading>
        <p className="mt-5 text-xs font-normal leading-relaxed text-[#111111]/85 sm:text-sm">
          Manage your saved reviews, history, and submissions all in one place.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-5">
          {mobileSpaceCards.map((card) => (
            <figure key={card.id} className="flex flex-col items-center">
              <img
                src={card.image}
                alt={card.alt}
                width={636}
                height={1300}
                loading="lazy"
                className="h-auto w-[68%] max-w-[240px] object-contain sm:w-full"
              />
              <figcaption className="mt-3 bg-black px-2.5 py-1 text-[11px] font-semibold text-white">
                {card.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MoradkSpaceSection
