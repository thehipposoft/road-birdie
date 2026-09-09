"use client"

import { useState } from 'react'

type FaqItemData = {
  id: string
  question: string
  answer: string
}

const FAQS: FaqItemData[] = [
  {
    id: 'kilometers',
    question: 'How many kilometers are included in the rental?',
    answer:
      "200 km per day are included, which accumulate across your entire rental period. You don't have to stay under 200 km each individual day; the limit is calculated based on the total number of days in your booking. For example, if you rent the van for 5 days, you will have 1,000 km included to use however you like throughout your trip. If you exceed the total allowance, an additional fee of $0.15 will apply per extra kilometer.",
  },
  {
    id: 'mechanical',
    question: 'What happens if the van has a mechanical issue during the trip?',
    answer:
      "If the van experiences a mechanical breakdown not caused by the customer, you will not have to pay for the repair. If necessary, roadside assistance/towing and repairs will be arranged so you can continue your journey as soon as possible. Additionally, any travel days lost due to the mechanical issue will be added to your booking so you don't miss out on your trip. Our vans are well-maintained and receive regular servicing to minimize these types of issues.",
  },
  {
    id: 'included',
    question: 'What is included in the campervan rental?',
    answer:
      'We want you to have all the essentials to hit the road. The van includes bed sheets, pillows, and a blanket; cooking utensils; pots, cups, glasses, and plates; 2 gas canisters (no need to refill or replace them); 2 chairs and a table; USB and USB-C ports for phone charging; water for cleaning; basic cleaning supplies; a fan and exhaust fan; interior and exterior lighting; and storage space / drawers.',
  },
  {
    id: 'insurance',
    question: 'How does insurance work, and how much is the excess?',
    answer:
      "Customers can choose between different insurance options. The excess amount depends on the plan selected: $20 per day insurance has a $4,000 excess, and $40 per day insurance has a $500 excess. In the event of an incident covered by insurance, the customer's financial liability is determined by the excess corresponding to their chosen plan.",
  },
  {
    id: 'requirements',
    question: 'What do I need to rent a Road Birdie?',
    answer:
      "To rent a van, you need a valid driver's license, a passport (if your driver's license is non-Australian), payment of the corresponding deposit, and an active insurance selection.",
  },
  {
    id: 'pickup',
    question: 'Where and when do I pick up and return the van?',
    answer:
      'Pick-up and drop-off take place at the same location in Eaglemont VIC 3084. Pick-up occurs on the start date of your booking, and we strive to offer flexible hours based on your needs. The same applies to the return. Exact times are coordinated in advance to properly organize the van handoff and return.',
  },
]

interface FaqItemProps extends FaqItemData {
  defaultOpen?: boolean
}

const FaqItem = ({ question, answer, defaultOpen = false }: FaqItemProps) => {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="py-5 border-b border-white/10 hover:bg-main-blue/20 duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-5 w-full text-left cursor-pointer"
      >
        {/* Ícono: dos líneas → cruz cerrada, superpuestas abiertas */}
        <div className="relative shrink-0 w-4 h-4">
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/50 transition-transform duration-300 ease-out" />
          <span
            className={[
              'absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/50',
              'transition-transform duration-300 ease-out',
              open ? 'rotate-0' : 'rotate-90',
            ].join(' ')}
          />
        </div>

        <span className="font-ui text-base font-semibold text-white">{question}</span>
      </button>

      {/* Expansión animada con grid-rows */}
      <div
        className={[
          'grid transition-[grid-template-rows] duration-300 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        ].join(' ')}
      >
        <div className="overflow-hidden min-h-0"
          onClick={() => setOpen(!open)}
        >
          {answer && (
            <p className="pt-3 pb-1 pl-9 font-body text-sm leading-relaxed text-white/60">
              {answer}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export const Faq = () => (
  <section className="w-full bg-main-navy py-20" id='faqs'>
    <div className="max-w-[1200px] mx-auto px-6">

      <h2 className="font-display text-7xl text-main-yellow font-extrabold">FAQs</h2>

      <div className="mt-12 grid lg:grid-cols-2 gap-x-16">
        <div>
          {FAQS.slice(0, 3).map((faq, i) => (
            <FaqItem key={faq.id} {...faq} defaultOpen={i === 0} />
          ))}
        </div>
        <div>
          {FAQS.slice(3).map((faq) => (
            <FaqItem key={faq.id} {...faq} />
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-1">
        <div className="h-1 w-full bg-main-blue" />
        <div className="h-1 w-full bg-main-yellow" />
        <div className="h-1 w-full bg-main-blue" />
      </div>

    </div>
  </section>
)
