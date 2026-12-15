# Route Map — GENOVA

## Public

| Path                                          | Notes                                         |
| --------------------------------------------- | --------------------------------------------- |
| `/`                                           | Landing (preserved)                           |
| `/explore`                                    | Sample bookstore                              |
| `/about` `/privacy` `/safety`                 | Static info                                   |
| `/auth-setup`                                 | What real auth requires                       |
| `/signup` `/login` `/recover` `/verify-email` | Auth UI (client validation only)              |
| `/preview-ack`                                | Explicit illustrative preview acknowledgement |
| `/onboarding`                                 | Preview onboarding → member home              |

## Member (illustrative preview session required)

| Path                | Notes                                   |
| ------------------- | --------------------------------------- |
| `/app`              | Literary discovery home (shelves)       |
| `/app/discover`     | Full sample catalogue                   |
| `/app/community`    | Literary social feed (≠ Following)      |
| `/app/following`    | Personalized activity from follows      |
| `/app/bookshelf`    | Personal library shelves                |
| `/app/read/:bookId` | Chapter reading UI (preview)            |
| `/app/groups`       | Reading circles (linked from Community) |
| `/app/messages`     | Messages                                |
| `/app/profile`      | Profile                                 |
| `/app/settings`     | Preview settings                        |
| `/studio`           | Creator dashboard                       |
| `/studio/create`    | Create book (local preview)             |

## Admin (UI only — not authorization)

`/admin/*` — overview, users, publications, reports, verification, safety, analytics, settings.

## Archive wireframes

`/wireframes/*` retained for architecture reference.
