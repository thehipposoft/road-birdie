import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/metadata'
import { AboutPage } from '@/components/AboutPage'

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    "We're a community-driven Australian company that designs and turns vans into mobile homes — offering travellers from around the world a road trip beyond the usual routes, unlocking the freedom to explore Australia.",
  path: '/about',
})

export default function About() {
  return <AboutPage />
}
