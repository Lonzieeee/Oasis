import SectionHeading from './SectionHeading'

const RESOURCES = [
  {
    category: 'Self-Care',
    title: '5 Grounding Techniques for Anxious Moments',
    readTime: '4 min read',
  },
  {
    category: 'Understanding',
    title: 'When to Seek Professional Mental Health Support',
    readTime: '6 min read',
  },
  {
    category: 'Wellness',
    title: 'Building a Daily Mindfulness Practice That Sticks',
    readTime: '5 min read',
  },
]

export default function Resources() {
  return (
    <section id="resources" className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading label="From Our Team" title="Insights & Resources" />

        <div className="grid gap-6 lg:grid-cols-3">
          {RESOURCES.map((resource) => (
            <article
              key={resource.title}
              className="flex flex-col border border-neutral-100 bg-white p-8"
            >
              <p className="mb-3 text-[11px] font-semibold tracking-[0.18em] text-teal-brand uppercase">
                {resource.category}
              </p>
              <h3 className="mb-4 flex-1 font-serif text-xl leading-snug text-purple-brand">
                {resource.title}
              </h3>
              <div className="flex items-center justify-between border-t border-neutral-100 pt-5">
                <span className="text-xs text-neutral-400">{resource.readTime}</span>
                <a
                  href="#"
                  className="text-[11px] font-semibold tracking-[0.15em] text-purple-brand uppercase transition-colors hover:text-teal-brand"
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
