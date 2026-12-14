import shareReviewImg from '../../assets/moradk/share-review.webp'
import { CalloutStage, EditorialHeading, type CalloutItem } from './MoradkEditorialPrimitives'

const shareCallouts: readonly CalloutItem[] = [
  {
    id: 'subject-name',
    label: 'Subject Name',
    mobileDetail: 'Search and select official KMITL course titles so reviews stay unified.',
    pillX: 305,
    pillY: 120,
    targetX: 553,
    targetY: 156,
    side: 'left',
  },
  {
    id: 'subject-code',
    label: 'Subject Code',
    mobileDetail: 'Pair each review with its verified course code for instant lookup.',
    pillX: 905,
    pillY: 62,
    targetX: 726,
    targetY: 105,
    side: 'right',
  },
  {
    id: 'write-review',
    label: 'Write Review',
    mobileDetail: 'Add a concise topic header and honest insights on workload, projects, and exams.',
    pillX: 365,
    pillY: 279,
    targetX: 625,
    targetY: 279,
    side: 'left',
  },
  {
    id: 'upload-file',
    label: 'Upload File',
    mobileDetail: 'Attach PDF study sheets, PNG notes, or helpful course links before publishing.',
    pillX: 485,
    pillY: 505,
    targetX: 662,
    targetY: 376,
    side: 'left',
  },
]

function MoradkShareSection() {
  return (
    <section
      id="share"
      aria-labelledby="moradk-share-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#d9d9d9] pt-14 sm:pt-16 md:scroll-mt-24 md:pt-20 lg:pt-24"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <EditorialHeading id="moradk-share-heading" barTone="white">
          Share Your Experience
        </EditorialHeading>
        <p className="mt-4 max-w-[74ch] text-xs font-normal leading-relaxed text-[#111111]/85 sm:text-sm lg:text-[14.5px]">
          Students can contribute by sharing reviews, ratings, and useful learning materials.
        </p>
      </div>

      {/* Edge-to-edge stage inside the framed poster so hand & forearm meet the right/bottom border seamlessly */}
      <div className="mt-8 w-full px-6 pb-14 sm:px-10 md:mt-4 md:px-0 md:pb-0">
        <CalloutStage
          viewWidth={1280}
          viewHeight={680}
          surface="gray"
          enterFrom="bottom-right"
          image={{
            src: shareReviewImg,
            alt: 'Hand holding iPhone displaying MORADK Add Review submission form with orange Submit your Review button',
            width: 1900,
            height: 1608,
            leftPct: 37.23,
            topPct: 0,
            widthPct: 62.77,
            heightPct: 100,
          }}
          callouts={shareCallouts}
          mobileImageClassName="max-w-[460px]"
        />
      </div>
    </section>
  )
}

export default MoradkShareSection
