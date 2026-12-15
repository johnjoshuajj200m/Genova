import { SAMPLE_DISCLAIMER } from '@/lib/sampleData'
import { Badge } from './Badge'

type SampleNoticeProps = {
  className?: string
}

export function SampleNotice({ className = '' }: SampleNoticeProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <Badge tone="warning">Illustrative sample</Badge>
      <p className="text-charcoal/75 text-xs">{SAMPLE_DISCLAIMER}</p>
    </div>
  )
}
