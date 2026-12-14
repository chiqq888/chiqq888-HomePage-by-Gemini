import moradkLogo from '../../assets/ALL SVG WHITE/svg_moradk.svg'
import Link from '../../components/routing/Link'

const BEHANCE_URL =
  'https://www.behance.net/gallery/255584129/-(MORADK)-Student-Powered-Course-Review-App'

function MoradkCreditsSection() {
  return (
    <section
      id="credits"
      aria-label="Project credits"
      className="w-full scroll-mt-20 bg-white py-12 sm:py-14 md:scroll-mt-24 md:py-16"
    >
      <div className="flex w-full flex-col justify-between gap-10 px-6 sm:px-10 md:flex-row md:items-center lg:px-12">
        <div className="text-xs font-medium leading-[1.7] text-[#111111] sm:text-[13px]">
          <p className="font-semibold">MORADK - Student Powered Course Review App</p>
          <p className="text-[#111111]/80">UI/UX Design · Mobile-First Web App</p>
          <p className="text-[#111111]/80">Designed for KMITL Students</p>
          <p className="text-[#111111]/80">Project Showcase · chiqq888</p>

          <p className="mt-4 text-[11px] font-normal text-[#111111]/60">
            © 2026 MORADK. All rights reserved.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#111111]">
            <Link
              to="/#works"
              className="inline-flex items-center gap-1.5 underline-offset-4 transition-opacity hover:underline hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <span>Back to All Works</span>
            </Link>
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline-offset-4 transition-opacity hover:underline hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              <span>View on Behance</span>
            </a>
          </div>
        </div>

        <div className="shrink-0 md:self-center">
          <img
            src={moradkLogo}
            alt="ม.รดก (MORADK) logo"
            loading="lazy"
            className="h-11 w-auto object-contain brightness-0 sm:h-14 md:h-16"
          />
        </div>
      </div>
    </section>
  )
}

export default MoradkCreditsSection
