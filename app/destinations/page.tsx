import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/metadata'
import { DestinationsPage } from '@/components/DestinationsPage'
import { Faq } from '@/components/Faq'

export const metadata: Metadata = buildPageMetadata({
  title: 'Destinations',
  description:
    "Explore Australia's most iconic regions — from Byron Bay to Uluru — best experienced on four wheels.",
  path: '/destinations',
})

export default function Destinations() {
  return (
    <div>
      <DestinationsPage />
      <Faq />
    </div>
  ) 
}
