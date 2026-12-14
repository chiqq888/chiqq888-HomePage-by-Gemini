import peopleProfilesImg from '../../assets/moradk/people-profiles.webp'
import { CalloutStage, EditorialHeading, type CalloutItem } from './MoradkEditorialPrimitives'

const peopleCallouts: readonly CalloutItem[] = [
  {
    id: 'professor-profile',
    label: 'Professor Profile',
    mobileDetail: 'Verified academic rank, department, office room, extension, and official KMITL email.',
    pillX: 260,
    pillY: 232,
    targetX: 386,
    targetY: 325,
    side: 'left',
  },
  {
    id: 'author-profile',
    label: 'Author Profile',
    mobileDetail: 'Verified student badge, optional social links, and an archive of previous course reviews.',
    pillX: 916,
    pillY: 552,
    targetX: 793,
    targetY: 457,
    side: 'right',
  },
]

function MoradkPeopleSection() {
  return (
    <section
      id="people"
      aria-labelledby="moradk-people-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#d9d9d9] py-14 sm:py-16 md:scroll-mt-24 md:py-20 lg:py-24"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <EditorialHeading id="moradk-people-heading" barTone="white" uppercase>
          PEOPLE BEHIND THE EXPERIENCE
        </EditorialHeading>
        <p className="mt-5 max-w-[78ch] text-xs font-normal leading-relaxed text-[#111111]/85 sm:text-sm lg:text-[15px]">
          Get to know the professors behind each course and the students sharing their real experiences.
        </p>

        <div className="mt-10 md:mt-12 lg:mt-14">
          <CalloutStage
            viewWidth={1200}
            viewHeight={720}
            surface="gray"
            image={{
              src: peopleProfilesImg,
              alt: 'MORADK Professor and Student Author profile screens displayed on floating iPhone 16 Pro frames',
              width: 2000,
              height: 1934,
              leftPct: 20.225,
              topPct: 2,
              widthPct: 59.55,
              heightPct: 96,
            }}
            callouts={peopleCallouts}
            mobileImageClassName="max-w-[520px]"
          />
        </div>
      </div>
    </section>
  )
}

export default MoradkPeopleSection
