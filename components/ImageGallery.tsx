'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Lightbox } from '@/components/Lightbox'
import { ImagePlaceholder } from '@/components/Placeholder'

const GALLERY_TITLE = 'A Closer Look'

interface GalleryItem {
  id: string
  alt: string
  span: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'awning-setup', alt: 'Van with awning and camp chairs set up', span: 'col-span-2' },
  { id: 'bed', alt: 'Made-up bed inside the van', span: 'col-span-1' },
  { id: 'dinette', alt: 'Dinette with a window view', span: 'col-span-1 row-span-2' },
  { id: 'road-trip', alt: 'Van parked on an outback road', span: 'col-span-1' },
  { id: 'kitchen-setup', alt: 'Van side door open showing the outdoor kitchen setup', span: 'col-span-2' },
]

interface ImageGalleryProps {
  images: string[]
}

export const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  // El lightbox navega por TODAS las imágenes de la galería, no solo las 5 que se ven en la grilla
  const slides = images.map((src, index) => ({
    src,
    alt: GALLERY_ITEMS[index]?.alt ?? `${GALLERY_TITLE} ${index + 1}`,
  }))

  const goToPrevious = () => setActiveIndex((index) => (index === null ? null : (index - 1 + slides.length) % slides.length))
  const goToNext = () => setActiveIndex((index) => (index === null ? null : (index + 1) % slides.length))

  return (
    <section className="w-full bg-white pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="font-display text-4xl font-extrabold text-main-black">{GALLERY_TITLE}</h2>

        {/* Mobile: solo las primeras 2 imágenes apiladas + link al lightbox completo */}
        <div className="mt-10 flex flex-col gap-4 lg:hidden">
          {GALLERY_ITEMS.slice(0, 2).map((item, index) => {
            const src = images[index]

            return (
              <div
                key={item.id}
                onClick={src ? () => setActiveIndex(index) : undefined}
                className={`relative h-72 overflow-hidden rounded-2xl border border-main-black/10 ${src ? 'group cursor-pointer' : ''}`}
              >
                {src ? (
                  <>
                    <Image
                      src={src}
                      alt={item.alt}
                      fill
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <p className="font-ui text-sm font-semibold tracking-[0.2em] text-white uppercase">See more</p>
                    </div>
                  </>
                ) : (
                  <ImagePlaceholder className="h-full w-full" />
                )}
              </div>
            )
          })}

          {slides.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="font-ui text-sm font-semibold tracking-widest text-main-blue uppercase underline underline-offset-4 cursor-pointer self-center"
            >
              Full gallery
            </button>
          )}
        </div>

        {/* Desktop: grid completo de 4 columnas x 2 filas */}
        <div className="mt-10 hidden lg:grid grid-cols-4 grid-rows-2 gap-4 h-170">
          {GALLERY_ITEMS.map((item, index) => {
            const src = images[index]

            return (
              <div
                key={item.id}
                onClick={src ? () => setActiveIndex(index) : undefined}
                className={`${item.span} relative overflow-hidden rounded-2xl border border-main-black/10 ${src ? 'group cursor-pointer' : ''}`}
              >
                {src ? (
                  <>
                    <Image
                      src={src}
                      alt={item.alt}
                      fill
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <p className="font-ui text-sm font-semibold tracking-[0.2em] text-white uppercase">See more</p>
                    </div>
                  </>
                ) : (
                  <ImagePlaceholder className="h-full w-full" />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          slides={slides}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onPrevious={goToPrevious}
          onNext={goToNext}
        />
      )}
    </section>
  )
}
