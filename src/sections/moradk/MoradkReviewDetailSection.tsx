import reviewDetailPairImg from '../../assets/moradk/review-detail-pair.webp'
import { CalloutStage, EditorialHeading, type CalloutItem } from './MoradkEditorialPrimitives'

const detailCallouts: readonly CalloutItem[] = [
  {
    id: 'review-content',
    label: 'Review Content',
    mobileDetail: 'Course code, semester tag, star rating, and long-form student writing.',
    pillX: 256,
    pillY: 162,
    targetX: 358,
    targetY: 223,
    side: 'left',
  },
  {
    id: 'professor-profile',
    label: 'Professor Profile',
    mobileDetail: 'Tap-through attribution card linking directly to the verified faculty profile.',
    pillX: 256,
    pillY: 368,
    targetX: 358,
    targetY: 414,
    side: 'left',
  },
  {
    id: 'course-material-files',
    label: 'Course Material Files',
    mobileDetail: 'Downloadable .PDF study sheets and .PNG visual notes shared by peers.',
    pillX: 256,
    pillY: 486,
    targetX: 358,
    targetY: 475,
    side: 'left',
  },
  {
    id: 'author-profile',
    label: 'Author Profile',
    mobileDetail: 'Masked KMITL student ID with quick jump to the reviewer profile.',
    pillX: 944,
    pillY: 232,
    targetX: 842,
    targetY: 194,
    side: 'right',
  },
  {
    id: 'review-comments',
    label: 'Review Comments',
    mobileDetail: 'Community discussion feed with live reply counter and 4.7-star consensus.',
    pillX: 944,
    pillY: 550,
    targetX: 842,
    targetY: 511,
    side: 'right',
  },
]

function MoradkReviewDetailSection() {
  return (
    <section
      id="review-detail"
      aria-labelledby="moradk-detail-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-white py-14 sm:py-16 md:scroll-mt-24 md:py-20 lg:py-24"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <EditorialHeading id="moradk-detail-heading" barTone="gray">
            Review Detail
          </EditorialHeading>
          <p className="max-w-[40ch] text-xs font-normal leading-relaxed text-[#111111]/80 sm:text-sm md:text-right lg:text-[15px]">
            Everything you need to know before enrolling.
          </p>
        </div>

        <div className="mt-10 md:mt-12 lg:mt-14">
          <CalloutStage
            viewWidth={1200}
            viewHeight={720}
            surface="white"
            image={{
              src: reviewDetailPairImg,
              alt: 'Dual iPhone mockup displaying MORADK Review Detail screen alongside the Rating and Comment screen',
              width: 1434,
              height: 1900,
              leftPct: 27.36,
              topPct: 0,
              widthPct: 45.28,
              heightPct: 100,
            }}
            callouts={detailCallouts}
            mobileImageClassName="max-w-[420px]"
          />
        </div>
      </div>
    </section>
  )
}

export default MoradkReviewDetailSection
