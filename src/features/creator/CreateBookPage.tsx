import { useState, type FormEvent } from 'react'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TextArea } from '@/components/ui/TextArea'
import { routes } from '@/lib/routes'

export function CreateBookPage() {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [description, setDescription] = useState('')
  const [genre, setGenre] = useState('')
  const [visibility, setVisibility] = useState<'private' | 'unlisted' | 'public'>('private')
  const [status, setStatus] = useState<'draft' | 'published'>('draft')
  const [coverUrl, setCoverUrl] = useState<string>()
  const [savedNote, setSavedNote] = useState<string>()

  function onCoverChange(file: File | undefined) {
    if (coverUrl) URL.revokeObjectURL(coverUrl)
    if (!file) {
      setCoverUrl(undefined)
      return
    }
    setCoverUrl(URL.createObjectURL(file))
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSavedNote(
      `Local preview only: “${title || 'Untitled'}” marked ${status} / ${visibility}. Cover stays in this browser; R2 upload is not connected.`,
    )
  }

  return (
    <section className="py-10">
      <Container className="max-w-2xl">
        <SectionHeading
          eyebrow="Create book"
          title="Start a manuscript"
          description="Studio form with local draft state. Nothing is uploaded to a server."
        />
        <SampleNotice className="mt-4" />
        <form className="mt-8 space-y-5" onSubmit={onSubmit}>
          <Input
            label="Book title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            label="Subtitle"
            name="subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
          />
          <TextArea
            label="Description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Input
            label="Genre"
            name="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Book cover</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onCoverChange(e.target.files?.[0])}
            />
            <p className="text-charcoal/65 text-xs">
              Preview uses a local object URL. Secure R2 uploads require Worker grants later.
            </p>
            {coverUrl ? (
              <img
                src={coverUrl}
                alt="Local cover preview"
                className="border-forest/15 mt-2 aspect-[3/4] w-40 rounded-md border object-cover"
              />
            ) : null}
          </div>
          <fieldset className="border-forest/15 rounded-md border p-3">
            <legend className="text-sm font-medium">Visibility</legend>
            {(['private', 'unlisted', 'public'] as const).map((value) => (
              <label key={value} className="mt-2 flex items-center gap-2 text-sm capitalize">
                <input
                  type="radio"
                  name="visibility"
                  checked={visibility === value}
                  onChange={() => setVisibility(value)}
                />
                {value}
              </label>
            ))}
          </fieldset>
          <fieldset className="border-forest/15 rounded-md border p-3">
            <legend className="text-sm font-medium">Status</legend>
            {(['draft', 'published'] as const).map((value) => (
              <label key={value} className="mt-2 flex items-center gap-2 text-sm capitalize">
                <input
                  type="radio"
                  name="status"
                  checked={status === value}
                  onChange={() => setStatus(value)}
                />
                {value}
              </label>
            ))}
          </fieldset>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Save locally (preview)</Button>
            <ButtonLink to={routes.creator} variant="secondary">
              Back to dashboard
            </ButtonLink>
          </div>
          {savedNote ? (
            <p className="border-forest/15 bg-sand/40 rounded-md border p-3 text-xs leading-relaxed">
              {savedNote}
            </p>
          ) : null}
        </form>
      </Container>
    </section>
  )
}
