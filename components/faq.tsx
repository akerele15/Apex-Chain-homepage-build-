import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'What is the minimum deposit?',
    a: 'The minimum deposit is $10 or €10. Deposits are not available in this demo.',
  },
  {
    q: 'How do withdrawals work?',
    a: 'Withdrawals are sent to a verified bank account in your own name, usually within 1 to 3 business days.',
  },
  {
    q: 'Why do I need to verify my identity?',
    a: 'Regulated exchanges must confirm who their customers are to prevent fraud and money laundering.',
  },
  {
    q: 'What fees do you charge?',
    a: 'A trading fee is shown on the order screen before you confirm. There is no fee to create an account.',
  },
]

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl px-4 py-14 md:px-6">
      <h2 id="faq-heading" className="pb-6 text-2xl font-bold tracking-tight text-forest md:text-3xl">
        Frequently asked questions
      </h2>
      <div className="flex flex-col gap-3">
        {FAQS.map((item) => (
          <details key={item.q} className="group rounded-2xl bg-card shadow-soft">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-forest [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown
                className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
