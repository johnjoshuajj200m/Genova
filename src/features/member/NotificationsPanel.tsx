import { SampleNotice } from '@/components/ui/SampleNotice'
import { sampleNotifications } from '@/lib/sampleMemberData'

export function NotificationsPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="border-sand bg-ivory absolute inset-x-0 top-full z-30 border-b shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-4 lg:px-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg">Notifications</h2>
          <button type="button" className="text-terracotta text-sm" onClick={onClose}>
            Close
          </button>
        </div>
        <SampleNotice className="mt-2" />
        <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto">
          {sampleNotifications.map((note) => (
            <li
              key={note.id}
              className={`border-forest/10 rounded-md border p-3 ${note.unread ? 'bg-sand/40' : ''}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-terracotta text-xs tracking-wide uppercase">{note.kind}</p>
                  <p className="font-medium">{note.title}</p>
                  <p className="text-charcoal/75 mt-1 text-sm">{note.body}</p>
                </div>
                <span className="text-charcoal/55 shrink-0 text-xs">{note.timeLabel}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
