import type { ComponentType } from 'react'

const DECORATIVE_STARS = 3

const SunIcon = ({ className = '' }: { className?: string }) => (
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

const TentIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3 21 19H3Z" stroke="#4570af" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 3v16" stroke="#4570af" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M3 19h18" stroke="#4570af" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const DrivingDistanceIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 11 21 3l-8 18-2-8-8-2Z" stroke="#4570af" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

const WeatherIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M7 15a4 4 0 0 1 .5-7.94A5.5 5.5 0 0 1 18 9.5 3.5 3.5 0 0 1 17.5 16H7Z"
      stroke="#4570af"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2" stroke="#4570af" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

interface TravelTip {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
}

const TRAVEL_TIPS: TravelTip[] = [
  {
    title: 'Best Travel Seasons',
    description: 'Aim for Spring (Sept-Nov) or Autumn (March-May) for the perfect balance of mild weather and fewer crowds.',
    icon: SunIcon,
  },
  {
    title: 'Camping Essentials',
    description: 'Pack high-quality linens, a versatile multi-tool, and always carry extra fresh water for off-grid stays.',
    icon: TentIcon,
  },
  {
    title: 'Driving Distances',
    description: 'Australia is vast. Plan for 3-4 hours of driving per day to truly soak in the landscapes without fatigue.',
    icon: DrivingDistanceIcon,
  },
  {
    title: 'Weather Tips',
    description: 'Coastal weather shifts quickly. Check the BOM app daily and always have a windbreaker ready for cliffside views.',
    icon: WeatherIcon,
  },
]

export const TravelTips = () => (
  <section className="w-full bg-main-blue py-24">
    <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center">
      <h2 className="font-display text-8xl font-semibold uppercase leading-tight tracking-tighter text-main-yellow">
        Pro<br />Travel Tips
      </h2>

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {TRAVEL_TIPS.map(({ title, description, icon: Icon }) => (
          <div key={title} className="flex flex-col items-center gap-4 py-10 px-6 rounded-2xl bg-white text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-graybg">
              <Icon className="w-5 h-5" />
            </div>
            <p className="font-display text-lg font-bold text-main-black">{title}</p>
            <p className="font-body text-sm leading-relaxed text-light-gray">{description}</p>
          </div>
        ))}
      </div>

      <p className="mt-16 font-ui text-xl tracking-[0.1em] text-main-yellow">
        {Array.from({ length: DECORATIVE_STARS }).fill('*').join(' ')}
      </p>
    </div>
  </section>
)
