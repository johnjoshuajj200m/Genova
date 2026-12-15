import { Button, ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextArea } from '@/components/ui/TextArea'
import { routes } from '@/lib/routes'

export function CreateBookPage() {
  return (
    <section className="py-10">
      <Container className="max-w-2xl">
        <SectionHeading
          eyebrow="Create book"
          title="New manuscript placeholder"
          description="This form demonstrates studio controls only. Submitting does not create a book or call a backend."
        />
        <SampleNotice className="mt-4" />
        <form
          className="mt-8 space-y-5"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <Input
            label="Working title"
            name="title"
            placeholder="e.g. Letters from the Orange Grove"
            hint="Illustrative field — not saved."
          />
          <Input
            label="Genre"
            name="genre"
            placeholder="Literary fiction"
            hint="Illustrative field — not saved."
          />
          <TextArea
            label="Synopsis"
            name="synopsis"
            placeholder="A short description of the work…"
            hint="Illustrative field — not saved."
          />
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Save draft (preview)</Button>
            <ButtonLink to={routes.creator} variant="secondary">
              Back to dashboard
            </ButtonLink>
          </div>
          <p className="text-charcoal/65 text-xs">
            Publishing tools, file uploads and persistence are Coming Soon and intentionally
            inactive.
          </p>
        </form>
      </Container>
    </section>
  )
}
