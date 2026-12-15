# User Flows — GENOVA

Architecture flows only. No live authentication or payments in this phase.

## 1. Visitor → member (public site)

1. Land on `/` (public brand + mission).
2. Explore sample or future catalogue via `/explore`.
3. Read About / Privacy / Safety.
4. Choose **Sign up** or **Log in** (planned CTAs → auth wireframes today).
5. After successful auth (future): redirect into authenticated app home.

## 2. Registration

1. Enter email + password + accept policies.
2. Choose intended public handle (pseudonym).
3. Submit → create unverified account (server).
4. Email verification required before full social privileges.
5. Onboarding: privacy defaults, interests, optional avatar.
6. Enter reader dashboard.

**Rules:** private email ≠ public identity. Do not expose email on profiles.

## 3. Login

1. Email + password.
2. Session cookie issued by Worker (future).
3. Redirect to last safe deep link or `/app` home feed.
4. Failed attempts: generic error + rate limit.

## 4. Password recovery

1. Request reset with email.
2. Always show neutral confirmation (no account enumeration).
3. Time-limited single-use token via email.
4. Set new password → revoke other sessions (recommended).

## 5. Email verification

1. Click link / enter code from email.
2. Mark account verified.
3. Unlock posting, messaging requests, publishing.

## 6. Account recovery

1. Alternate path when email access is lost (support / secondary factor — TBD).
2. High-friction; audited; never public.

## 7. Authenticated reading day

1. Open Home feed (publications, chapters, discussions, author updates).
2. Continue reading from right rail / mobile sheet.
3. Discover books/authors; follow; react; comment.
4. Open Messages → only accepted threads; new contacts via **message request**.
5. Optional: open Creator Studio without leaving reader capabilities.

## 8. Message request (privacy)

1. User A sends request to User B (short note, rate-limited).
2. User B accepts → conversation opens; or declines / blocks.
3. A never writes into B’s private inbox without acceptance.

## 9. Creator publish path

1. Studio → create book → upload cover (R2 grant) → write chapter draft.
2. Save draft → preview → publish chapter.
3. Analytics show reads/followers (authorized to owner only).
4. Future: paid chapters / coins — design only for now.

## 10. Safety

1. Block user → hide content and prevent messages.
2. Report content/user → moderation queue.
3. Account deletion → scheduled purge of private data; public content policy TBD via ADR.
