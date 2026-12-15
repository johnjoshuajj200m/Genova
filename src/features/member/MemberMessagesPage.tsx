import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { sampleThreads } from '@/lib/sampleMemberData'

export function MemberMessagesPage() {
  const [threads, setThreads] = useState(sampleThreads)
  const [activeId, setActiveId] = useState(sampleThreads[0]?.id)
  const active = threads.find((t) => t.id === activeId) ?? threads[0]
  const [draft, setDraft] = useState('')

  function send() {
    if (!active || !draft.trim()) return
    const message = {
      id: `local-${Date.now()}`,
      fromMe: true,
      body: draft.trim(),
      timeLabel: 'now',
    }
    setThreads((list) =>
      list.map((thread) =>
        thread.id === active.id
          ? {
              ...thread,
              preview: message.body,
              messages: [...thread.messages, message],
              unread: false,
            }
          : thread,
      ),
    )
    setDraft('')
  }

  return (
    <div>
      <h1 className="text-3xl">Messages</h1>
      <p className="text-charcoal/75 mt-1 text-sm">
        Accepted conversations only. Message requests are a future server rule — this preview shows
        sample threads.
      </p>
      <SampleNotice className="mt-4" />
      <div className="border-forest/10 mt-6 grid min-h-[28rem] overflow-hidden rounded-md border lg:grid-cols-[16rem_1fr]">
        <ul className="border-forest/10 divide-forest/10 divide-y border-b lg:border-r lg:border-b-0">
          {threads.map((thread) => (
            <li key={thread.id}>
              <button
                type="button"
                className={`flex w-full items-start gap-3 px-3 py-3 text-left ${
                  thread.id === active?.id ? 'bg-sand/50' : 'hover:bg-sand/30'
                }`}
                onClick={() => setActiveId(thread.id)}
              >
                <img
                  src={thread.participantPortrait}
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                  width={40}
                  height={40}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{thread.participantName}</span>
                    <span className="text-charcoal/50 text-xs">{thread.timeLabel}</span>
                  </span>
                  <span className="text-charcoal/70 mt-0.5 block truncate text-xs">
                    {thread.preview}
                  </span>
                </span>
                {thread.unread ? (
                  <span className="bg-terracotta mt-1 h-2 w-2 shrink-0 rounded-full" />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-col">
          {active ? (
            <>
              <div className="border-forest/10 border-b px-4 py-3">
                <p className="font-medium">{active.participantName}</p>
              </div>
              <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {active.messages.map((message) => (
                  <li
                    key={message.id}
                    className={`max-w-[85%] rounded-md px-3 py-2 text-sm ${
                      message.fromMe ? 'bg-forest text-ivory ml-auto' : 'bg-sand text-charcoal'
                    }`}
                  >
                    <p>{message.body}</p>
                    <p
                      className={`mt-1 text-[0.65rem] ${message.fromMe ? 'text-ivory/70' : 'text-charcoal/55'}`}
                    >
                      {message.timeLabel}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="border-forest/10 flex gap-2 border-t p-3">
                <label className="sr-only" htmlFor="composer">
                  Message
                </label>
                <input
                  id="composer"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="border-forest/15 focus-visible:outline-terracotta flex-1 rounded-md border px-3 py-2 text-sm"
                  placeholder="Write a sample reply…"
                />
                <Button type="button" onClick={send}>
                  Send
                </Button>
              </div>
              <p className="text-charcoal/55 px-3 pb-3 text-xs">
                Messages append locally in this preview only.
              </p>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
