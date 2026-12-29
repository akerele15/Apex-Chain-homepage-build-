'use client'

import { useEffect, useRef, useState } from 'react'
import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const SLIDES = [
  { kind: 'merit', text: 'Limited supply of 21 million coins.' },
  { kind: 'merit', text: 'Can be sent worldwide without a bank.' },
  { kind: 'merit', text: 'Trades 24 hours every day.' },
  { kind: 'demerit', text: 'Price is very volatile and can fall fast.' },
  { kind: 'demerit', text: 'Transactions cannot be reversed if sent to a wrong address.' },
  { kind: 'demerit', text: 'Fees and confirmation times can rise when the network is busy.' },
] as const

export function BtcCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 4000)
    return () => clearInterval(id)
  }, [paused])

  const go = (delta: number) => setIndex((i) => (i + delta + SLIDES.length) % SLIDES.length)

  return (
    <section aria-labelledby="carousel-heading" className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="flex flex-col gap-1 pb-5">
        <h2 id="carousel-heading" className="text-2xl font-bold tracking-tight text-forest md:text-3xl">
          Bitcoin: merits and demerits
        </h2>
        <p className="text-sm text-muted-foreground">Educational information only, not financial advice.</p>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Bitcoin merits and demerits"
        className="overflow-hidden rounded-2xl shadow-soft"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX
          setPaused(true)
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current !== null) {
            const dx = e.changedTouches[0].clientX - touchStartX.current
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
          }
          touchStartX.current = null
          setPaused(false)
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live={paused ? 'polite' : 'off'}
        >
          {SLIDES.map((slide, i) => {
            const merit = slide.kind === 'merit'
            const Icon = merit ? ThumbsUp : ThumbsDown
            return (
              <div
                key={slide.text}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SLIDES.length}`}
                aria-hidden={i !== index}
                className={cn(
                  'flex min-h-44 w-full shrink-0 flex-col justify-center gap-4 p-6 md:min-h-52 md:p-10',
                  merit ? 'bg-forest text-forest-foreground' : 'border-l-0 bg-card text-foreground',
                )}
              >
                <span
                  className={cn(
                    'inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider',
                    merit ? 'bg-lime text-forest' : 'bg-loss text-primary-foreground',
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {merit ? 'Merit' : 'Demerit'}
                </span>
                <p
                  className={cn(
                    'text-pretty text-xl font-semibold leading-snug md:text-3xl',
                    !merit && 'text-loss',
                  )}
                >
                  {slide.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex justify-center gap-2 pt-4">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.text}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className="flex size-6 items-center justify-center"
          >
            <span
              className={cn(
                'block h-2 rounded-full transition-all',
                i === index ? 'w-6 bg-primary' : 'w-2 bg-forest/25',
              )}
            />
          </button>
        ))}
      </div>
    </section>
  )
}
