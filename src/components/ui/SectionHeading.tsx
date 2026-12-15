type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-terracotta text-sm font-medium tracking-[0.18em] uppercase">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="mt-2 text-3xl text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-charcoal/85 mt-3 text-base leading-relaxed">{description}</p>
      ) : null}
    </div>
  )
}
