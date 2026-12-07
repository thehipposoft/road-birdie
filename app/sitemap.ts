import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/metadata'
import { getCampers } from '@/lib/wordpress/campers'
import { getDestinations } from '@/lib/wordpress/destinations'

const STATIC_ROUTES = ['', '/about', '/destinations']

// Si WordPress falla, el sitemap igual sale con las rutas estáticas
const safeSlugs = async (fetcher: () => Promise<{ slug: string }[]>): Promise<string[]> => {
  try {
    const items = await fetcher()
    return items.map(({ slug }) => slug)
  } catch {
    return []
  }
}

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const [camperSlugs, destinationSlugs] = await Promise.all([
    safeSlugs(getCampers),
    safeSlugs(getDestinations),
  ])

  const lastModified = new Date()

  return [
    ...STATIC_ROUTES.map((route) => ({ url: `${SITE_URL}${route}`, lastModified })),
    ...camperSlugs.map((slug) => ({ url: `${SITE_URL}/campers/${slug}`, lastModified })),
    ...destinationSlugs.map((slug) => ({ url: `${SITE_URL}/destinations/${slug}`, lastModified })),
  ]
}

export default sitemap
