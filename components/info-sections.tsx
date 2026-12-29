import { Lock, Receipt, Radio } from 'lucide-react'

const STEPS = [
  { title: 'Create an account', body: 'Sign up with your email address and choose a strong password.' },
  { title: 'Verify your identity', body: 'Upload a photo ID and a proof of address so we can confirm it is you.' },
  { title: 'Start trading', body: 'Add funds and buy or sell digital assets at the price shown on screen.' },
]

const REASONS = [
  { icon: Radio, title: 'Live USD and EUR prices', body: 'Prices update every minute in both US dollars and euros.' },
  { icon: Receipt, title: 'Clear fees', body: 'The fee is shown before you confirm any order. No hidden charges.' },
  { icon: Lock, title: 'Secure account', body: 'Two factor sign in and alerts for every login and transfer.' },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h2 id="how-heading" className="pb-6 text-2xl font-bold tracking-tight text-forest md:text-3xl">
        How it works
      </h2>
      <ol className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 rounded-2xl bg-card p-6 shadow-soft">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-primary-foreground">
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold text-forest">{step.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function WhyApex() {
  return (
    <section aria-labelledby="why-heading" className="bg-forest text-forest-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 id="why-heading" className="pb-8 text-2xl font-bold tracking-tight md:text-3xl">
          Why Apex Chain
        </h2>
        <ul className="grid gap-8 md:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-3">
              <Icon className="size-6 text-lime" aria-hidden="true" />
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-forest-muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
