'use client'

import Image from 'next/image'
import { useEffect, type CSSProperties, type MouseEvent } from 'react'

interface LightboxSlide {
  src: string
  alt: string
}

interface LightboxProps {
  slides: LightboxSlide[]
  activeIndex: number
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}

const ChevronIcon = ({ className = '', direction = 'left' }: { className?: string; direction?: 'left' | 'right' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={direction === 'left' ? 'M15 6L9 12L15 18' : 'M9 6L15 12L9 18'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const CloseIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const stopPropagation = (event: MouseEvent) => event.stopPropagation()

export const Lightbox = ({ slides, activeIndex, onClose, onPrevious, onNext }: LightboxProps) => {
  useEffect(() => {
    document.body.classList.add('overflow-hidden')

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrevious()
      if (event.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.classList.remove('overflow-hidden')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, onPrevious, onNext])

  return (
    <div className="fixed inset-0 z-50 bg-black/90" onClick={onClose}>
      <p className="absolute top-6 left-6 z-10 font-ui text-sm text-white/70">
        {activeIndex + 1} / {slides.length}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-6 right-6 z-10 flex items-center justify-center w-10 h-10 rounded-full text-white transition-colors hover:bg-white/10 cursor-pointer"
      >
        <CloseIcon className="w-6 h-6" />
      </button>

      <div className="relative flex h-full w-full items-center justify-center gap-4 px-6 md:px-20" onClick={stopPropagation}>
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous image"
          className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full text-white transition-colors hover:bg-white/10 cursor-pointer"
        >
          <ChevronIcon direction="left" className="w-7 h-7" />
        </button>

        <div className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-2xl">
          <div
            className="flex h-full w-full transition-transform duration-500 ease-in-out translate-x-[calc(var(--slide)*-100%)]"
            style={{ '--slide': activeIndex } as CSSProperties}
          >
            {slides.map((slide) => (
              <div key={slide.src} className="relative h-full w-full shrink-0">
                <Image src={slide.src} alt={slide.alt} fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full text-white transition-colors hover:bg-white/10 cursor-pointer"
        >
          <ChevronIcon direction="right" className="w-7 h-7" />
        </button>
      </div>
    </div>
  )
}
