# Platform Engineering from First Principles

Short, hands-on lessons that take **Dristi**, a Kotlin/Spring Boot library app with its React admin app bundled in the jar, from a laptop to a live server on AWS, and explain every piece on the way.

**Read it:** https://harijoshi07.github.io/platform-engineering/

## What's here

| Path | What |
|---|---|
| `site/` | The course site (Astro Starlight). Lessons in `site/src/content/docs/lessons/`, reference sheets in `site/src/content/docs/reference/`. |
| `MISSION.md` | Why this course exists and what success looks like. |
| `RESOURCES.md` | The sources lessons are built from, and communities. |
| `GLOSSARY.md` | Terms, added only once they are understood. |
| `NOTES.md` | The teacher's notes on how lessons should be written. |

The course follows Matt Pocock's `teach` skill (`.claude/skills/teach/`).

## Run the site locally

Needs Node 24.

```sh
cd site
npm install
npm run dev   # http://localhost:4321/platform-engineering/
```

Pushing to `main` deploys the site to GitHub Pages (`.github/workflows/deploy-site.yml`).
