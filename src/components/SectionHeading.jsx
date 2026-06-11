export default function SectionHeading({ label, title, className = '' }) {
  return (
    <div className={['mx-auto mb-14 max-w-2xl text-center sm:mb-16', className].join(' ')}>
      <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-teal-brand uppercase">
        {label}
      </p>
      <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] leading-tight font-medium text-purple-brand">
        {title}
      </h2>
    </div>
  )
}
