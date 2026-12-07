import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Faq } from '@/components/Faq'
import { Fleet } from '@/components/Fleet'
import { SingleCaravan } from '@/components/SingleCaravan'
import { buildPageMetadata, decodeHtmlEntities } from '@/lib/metadata'
import { getCamperBySlug } from '@/lib/wordpress/campers'

interface CampersSlugPageProps {
  params: Promise<{ slug: string }>
}

export const generateMetadata = async ({ params }: CampersSlugPageProps): Promise<Metadata> => {
  const { slug } = await params
  const camper = await getCamperBySlug(slug)

  if (!camper) {
    return { title: 'Camper not found' }
  }

  const name = decodeHtmlEntities(camper.title.rendered)

  return buildPageMetadata({
    title: name,
    description: `Hire the ${name} campervan — fully equipped and ready for your next Australian road trip.`,
    path: `/campers/${slug}`,
  })
}

export default async function CampersSlugPage({ params }: CampersSlugPageProps) {
  const { slug } = await params
  const camper = await getCamperBySlug(slug)

  if (!camper) {
    notFound()
  }

  return (
    <div>
      <SingleCaravan
        name={camper.title.rendered}
        image={`/assets/images/vans/${slug}.webp`}
        technicalSpecs={camper.acf.technical_specs}
        information={camper.acf.information}
        galleryImages={camper.gallery.map((image) => image.large)}
      />
      <Fleet
        titulo="Ready to hit the road?"
        descripcion="Curated, fully-equipped vans designed to be your home away from home."
      />
      <Faq />
    </div>
  )
}
