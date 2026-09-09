import Image from 'next/image'
import type { ComponentType } from 'react'
import { CaravanInfo } from '@/components/CaravanInfo'
import { ImagePlaceholder } from '@/components/Placeholder'
import type { WordPressCamperTechnicalSpecs, WordPressDestinationCharacteristics } from '@/lib/wordpress/types'

const DistanceIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 11 21 3l-8 18-2-8-8-2Z" stroke="#4570af" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

const DurationIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9" stroke="#4570af" strokeWidth="1.5" />
    <path d="M12 7v5l3.5 2" stroke="#4570af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const BestSeasonIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="4" stroke="#4570af" strokeWidth="1.5" />
    <path
      d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
      stroke="#4570af"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
)

const PerfectVanIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 8h11v8H2z" stroke="#4570af" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M13 11h4l3 3v2h-7z" stroke="#4570af" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="6" cy="18" r="1.5" stroke="#4570af" strokeWidth="1.5" />
    <circle cx="17" cy="18" r="1.5" stroke="#4570af" strokeWidth="1.5" />
  </svg>
)

const StartingFromIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21s7-7.58 7-12a7 7 0 1 0-14 0c0 4.42 7 12 7 12Z" stroke="#4570af" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="12" cy="9" r="2.5" stroke="#4570af" strokeWidth="1.5" />
  </svg>
)

interface CharacteristicConfig {
  key: keyof WordPressDestinationCharacteristics
  label: string
  icon: ComponentType<{ className?: string }>
}

const CHARACTERISTIC_CONFIG: CharacteristicConfig[] = [
  { key: 'distance', label: 'Distance', icon: DistanceIcon },
  { key: 'duration', label: 'Duration', icon: DurationIcon },
  { key: 'best_season', label: 'Best Season', icon: BestSeasonIcon },
  { key: 'perfect_van', label: 'The Perfect Van', icon: PerfectVanIcon },
  { key: 'starting_from', label: 'Starting From', icon: StartingFromIcon },
]

// TODO(wordpress): esta data va a venir del backend, por ahora es mock del print
const RECOMMENDED_CAMPER_OVERVIEW = {
  title: 'The perfect match for this adventure.',
  description:
    "Sleep under the stars, cook your own meals, shower in the wild: this baby's got everything you need to live the road life your way...",
}

interface RecommendedCamper {
  name: string
  slug: string
  technicalSpecs: WordPressCamperTechnicalSpecs
}

interface DestinationsSingleProps {
  title: string
  subtitle: string
  banner: string | null
  characteristics: WordPressDestinationCharacteristics
  recommendedCamper: RecommendedCamper | null
}

export const DestinationsSingle = ({
  title,
  subtitle,
  banner,
  characteristics,
  recommendedCamper,
}: DestinationsSingleProps) => (
  <>
    <section className="relative mb-24">
      <div className="relative flex items-center justify-center min-h-screen rounded-4xl overflow-hidden">
        {banner ? (
          <Image src={banner} fill alt={title} className="object-cover -z-10" />
        ) : (
          <ImagePlaceholder className="absolute inset-0 -z-10" />
        )}
        <div className="absolute inset-0 bg-black/25" />

        <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
          <h1 className="font-display text-8xl font-extrabold uppercase leading-none text-white">{title}</h1>
          <p className="font-ui text-sm font-medium tracking-[0.3em] uppercase text-white/80">{subtitle}</p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex justify-center translate-y-1/2 px-6">
        <div className="flex divide-x divide-main-black/10 rounded-2xl bg-white shadow-xl">
          {CHARACTERISTIC_CONFIG.map(({ key, label, icon: Icon }) => (
            <div key={key} className="flex flex-col items-center gap-2 px-10 py-6 text-center">
              <Icon className="w-6 h-6" />
              <p className="font-ui text-[10px] font-medium tracking-widest text-light-gray uppercase">{label}</p>
              <p className="font-ui text-base font-semibold text-main-black">{characteristics[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {recommendedCamper && (
      <CaravanInfo
        name={`${recommendedCamper.name}.`}
        title={RECOMMENDED_CAMPER_OVERVIEW.title}
        description={RECOMMENDED_CAMPER_OVERVIEW.description}
        technicalSpecs={recommendedCamper.technicalSpecs}
        detailsHref={`/campers/${recommendedCamper.slug}`}
      />
    )}
  </>
)
