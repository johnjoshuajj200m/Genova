# Route Map — GENOVA

## Current (Milestone 1 — live shells)

| Path             | Shell   | Notes                         |
| ---------------- | ------- | ----------------------------- |
| `/`              | Public  | Landing                       |
| `/explore`       | Public  | Sample bookstore grid         |
| `/about`         | Public  | Static info                   |
| `/privacy`       | Public  | Static info                   |
| `/safety`        | Public  | Static info                   |
| `/app`           | Reader  | Illustrative reader shell     |
| `/studio`        | Creator | Illustrative studio dashboard |
| `/studio/create` | Creator | Create-book placeholder       |

## Architecture wireframes (Phase 2 — no live auth)

| Path                             | Purpose                          |
| -------------------------------- | -------------------------------- |
| `/wireframes`                    | Index of architecture wireframes |
| `/wireframes/register`           | Registration layout              |
| `/wireframes/login`              | Login layout                     |
| `/wireframes/password-recovery`  | Password recovery layout         |
| `/wireframes/email-verification` | Email verification layout        |
| `/wireframes/account-recovery`   | Account recovery layout          |
| `/wireframes/onboarding`         | Post-verify onboarding layout    |
| `/wireframes/dashboard`          | Desktop authenticated app shell  |
| `/wireframes/dashboard-mobile`   | Mobile authenticated app shell   |

These routes render design-system layouts only. They do **not** create sessions.

## Planned authenticated routes (not implemented)

| Path                         | Purpose                                   |
| ---------------------------- | ----------------------------------------- |
| `/signup` `/login`           | Live auth (replace wireframes when ready) |
| `/verify-email`              | Verification                              |
| `/recover`                   | Password / account recovery               |
| `/onboarding`                | First-run                                 |
| `/app`                       | Home feed                                 |
| `/app/discover`              | Discovery                                 |
| `/app/bookshelf`             | Library / progress                        |
| `/app/following`             | Following feed                            |
| `/app/groups`                | Groups                                    |
| `/app/groups/:id`            | Group detail                              |
| `/app/messages`              | Inbox (accepted threads)                  |
| `/app/messages/requests`     | Message requests                          |
| `/app/messages/:threadId`    | Conversation                              |
| `/app/notifications`         | Notifications                             |
| `/app/profile`               | Own profile settings                      |
| `/app/u/:handle`             | Public profile                            |
| `/app/books/:bookId`         | Book page                                 |
| `/app/books/:bookId/c/:ch`   | Chapter reader                            |
| `/studio`                    | Creator dashboard                         |
| `/studio/books`              | Books & drafts                            |
| `/studio/books/:id`          | Book manage                               |
| `/studio/books/:id/chapters` | Chapter editor                            |
| `/studio/analytics`          | Analytics                                 |
| `/studio/earnings`           | Future — not built                        |

## Navigation architecture

### Desktop authenticated shell

- **Top bar:** logo, global search, messages, notifications, avatar
- **Left sidebar:** Home, Discover, Bookshelf, Following, Groups, Messages, My Profile, Creator Studio
- **Centre:** primary feed / page
- **Right sidebar:** Continue reading, suggested authors, trending, recently published

### Mobile authenticated shell

- Compact top bar (logo + search + overflow)
- Single column content
- Bottom nav: Home, Discover, Library, Messages, Profile
- Studio via Profile / dedicated entry

## CTA mapping (public → auth)

Public header/footer should eventually deep-link Sign up / Log in to live auth
routes. Until implementation approval, public CTAs may link to wireframes with
clear “architecture preview” labelling.
