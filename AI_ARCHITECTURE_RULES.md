<!-- projectdocs:generated doc=AI_ARCHITECTURE_RULES schema=1 -->
# AI Architecture Rules

> **Purpose:** Structural conventions derived from this codebase. Follow them unless a decision record says otherwise.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.conventions hash=2cb1f0dac9 -->
## Conventions to follow

- HTTP handlers live in framework route files (e.g. [src/app/api/admin/orders/route.js](src/app/api/admin/orders/route.js)); keep shared logic in library/utility modules (e.g. [src/lib/access.js](src/lib/access.js)).
- Use ES module `import`/`export` syntax, consistent with existing files.
- Use the configured path alias `@/…` for internal imports, as existing files do.
- Use the existing data layer (Prisma). Do not introduce another ORM or query builder.
- UI styling uses Tailwind CSS; do not add a different styling system.
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.conventions -->

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.hotspots hash=513090edcb -->
## High fan-in modules (change carefully)

| Module | Imported by |
| --- | --- |
| [src/lib/prisma.js](src/lib/prisma.js) | 10 |
| [src/lib/validation.js](src/lib/validation.js) | 8 |
| [src/lib/authOptions.js](src/lib/authOptions.js) | 6 |
| [src/contexts/CartContext.js](src/contexts/CartContext.js) | 6 |
| [src/components/ProductCard.js](src/components/ProductCard.js) | 6 |
| [src/lib/admin.js](src/lib/admin.js) | 5 |
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.hotspots -->

<!-- projectdocs:begin id=AI_ARCHITECTURE_RULES.decisions hash=9fbb846dea -->
## Accepted decisions

_None recorded._

Do not change an accepted decision silently. Propose a superseding record with `projectdocs decision add --supersedes <ID>` and get human approval.
<!-- projectdocs:end id=AI_ARCHITECTURE_RULES.decisions -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
