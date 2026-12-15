# Project Overview — GENOVA

## Identity

**GENOVA** is a digital publishing and community platform dedicated initially to
African queer writers, readers and communities.

**Brand identity:** African Queer Stories & Community.

## Mission

Provide a place where people can:

- Discover stories
- Publish books
- Express themselves
- Connect with others
- Eventually earn income through creative work

## Audience and care

Genova is intended for a potentially vulnerable community. Privacy, safety,
moderation and consent are product requirements, not optional extras.

## Product scope (long-term)

Planned domains include publishing/bookstore experiences, community features,
messaging, creator income and carefully scoped AI assistance. These are not part
of Milestone 0.

## Visual identity (approved)

| Token             | Hex       |
| ----------------- | --------- |
| Deep Forest Green | `#253D35` |
| Warm Ivory        | `#F7F3EB` |
| Terracotta        | `#B65E50` |
| Charcoal          | `#292725` |
| Soft Sand         | `#E6DDD0` |

Typography: Playfair Display (editorial headings), Inter (navigation, body, UI).

The interface should feel welcoming, contemporary, literary and recognizable.
Avoid excessive gradients, unnecessary animation, generic dashboard layouts and
rainbow backgrounds.

## Engineering stance

Clean architecture. Modular monolith. Strict TypeScript. Tested changes.
Documented decisions. No silent database changes. No unpaid-to-paid service
activation without explicit approval.

## Repository & CI (Milestone 0)

- GitHub: `https://github.com/johnjoshuajj200m/Genova`
- Local verify gate is green; remote CircleCI requires owner setup (see
  `docs/CI_GITHUB_STATUS.md` and KI-001).
