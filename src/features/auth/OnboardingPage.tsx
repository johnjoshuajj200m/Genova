import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/features/auth/AuthLayout'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { routes } from '@/lib/routes'

export function OnboardingPage() {
  const navigate = useNavigate()
  const { session, enterPreview, isPreview } = usePreviewSession()
  const [displayName, setDisplayName] = useState(session?.profile.displayName ?? '')
  const [bio, setBio] = useState('')
  const [visibility, setVisibility] = useState<'public' | 'private'>('public')

  if (!isPreview || !session) {
    return <Navigate to={routes.signup} replace />
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    enterPreview({
      ...session!.profile,
      displayName: displayName.trim() || session!.profile.displayName,
    })
    navigate(routes.memberHome)
  }

  return (
    <AuthLayout
      title="Set your public presence"
      description="Choose how you appear in the community. Your email stays private. Preview only — nothing is saved on a server."
    >
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        <Input
          label="Display name"
          name="displayName"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <Input
          label="Short bio"
          name="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          hint="Optional for this preview."
        />
        <fieldset className="border-forest/15 rounded-md border p-3">
          <legend className="text-sm font-medium">Profile visibility</legend>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="visibility"
              checked={visibility === 'public'}
              onChange={() => setVisibility('public')}
            />
            Public
          </label>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="visibility"
              checked={visibility === 'private'}
              onChange={() => setVisibility('private')}
            />
            Private
          </label>
        </fieldset>
        <Button type="submit" size="lg" className="w-full">
          Enter member preview
        </Button>
      </form>
    </AuthLayout>
  )
}
