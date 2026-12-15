import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

type StaticInfoPageProps = {
  eyebrow: string
  title: string
  paragraphs: string[]
}

export function StaticInfoPage({ eyebrow, title, paragraphs }: StaticInfoPageProps) {
  return (
    <section className="py-section-sm sm:py-section">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="text-charcoal/85 mt-8 space-y-4 text-base leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </section>
  )
}
