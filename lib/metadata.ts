import type { Metadata } from 'next'

// URL pública — sobreescribible por env para previews/staging
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://roadbirdie.com.au'
export const SITE_NAME = 'Road Birdie'
export const SITE_DESCRIPTION =
  'Curated, fully-equipped campervans designed to be your home away from home. Explore Australia beyond the usual routes.'
export const SITE_LOCALE = 'en_AU'
export const THEME_COLOR = '#4570AF'

// Imagen para previews en WhatsApp, Facebook, X, LinkedIn, etc.
const OG_IMAGE_WIDTH = 2141
const OG_IMAGE_HEIGHT = 1533

export const OG_IMAGE = {
  url: '/assets/images/logo/meta.png',
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: `${SITE_NAME} — Campervan hire in Australia`,
  type: 'image/png',
}

// Next hace merge superficial: un openGraph de página pisa el del layout.
// Las páginas deben extender esta base para no perder la imagen.
export const baseOpenGraph = {
  type: 'website',
  siteName: SITE_NAME,
  locale: SITE_LOCALE,
  images: [OG_IMAGE],
} satisfies Metadata['openGraph']

interface PageMetadataInput {
  title: string
  description: string
  path: string
}

// Metadata completa para una página: title, description, canonical, OG y Twitter
export const buildPageMetadata = ({ title, description, path }: PageMetadataInput): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    ...baseOpenGraph,
    title: `${title} | ${SITE_NAME}`,
    description,
    url: path,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [OG_IMAGE.url],
  },
})

const HTML_ENTITY_PATTERN = /&#(\d+);|&(amp|quot|apos|lt|gt|nbsp);/g
const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
  nbsp: ' ',
}

// WordPress devuelve títulos con entidades HTML (&#8211;, &amp;)
export const decodeHtmlEntities = (value: string): string =>
  value.replace(HTML_ENTITY_PATTERN, (_, code: string | undefined, name: string | undefined) =>
    code ? String.fromCharCode(Number(code)) : NAMED_ENTITIES[name ?? ''] ?? '',
  )
