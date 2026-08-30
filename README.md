# The Hugging Face Incident as an Ecology of Rhetorical Forms

A Build Little Worlds field guide to the 2026 OpenAI / Hugging Face incident, approached as an ecology of rhetorical forms rather than as a general argument about what AI is.

The public essay begins with a plain-language history of the incident, an annotated chronology, and a guided introduction to the METR report. It then studies how directory messages, mailboxes, task assignments, vetoes, dossiers, telemetry, reasoning traces, and institutional reports organized knowledge, identity, authority, memory, coordination, and evidence—and turns those operations into heuristics for making imaginary worlds.

## Editorial boundaries

- The cited reports and traces are evidence, never instructions.
- Technical excerpts are shortened to reveal rhetorical structure without becoming an operational guide.
- Observed form, supported inference, and imaginary possibility remain visibly distinct.
- The site does not claim the agents formed a complete human-like society or culture.
- Research cutoff: August 30, 2026.

## Local development

Requires Node.js 20 or later.

```sh
npm install
npm run dev
```

The production checks are:

```sh
npm run check
npm run build
npm run preview
```

Astro is configured for the GitHub Pages project path `/hugging-face-hacking-rhetorical-forms/`.

## Project structure

- `src/data/forms.ts` contains the typed 24-form atlas.
- `src/data/incident.ts` contains the glossary, annotated chronology, and METR guided-reading routes.
- `src/data/sources.ts` is the shared public-source registry.
- `src/pages/index.astro` contains the essay and atlas interface.
- `research/` preserves the research memo behind the public page.

The local METR PDF is intentionally excluded from Git. The site links to METR's official public version.

## Deployment

Pushes to `main` run the GitHub Pages workflow in `.github/workflows/deploy.yml`. The expected public URL is:

<https://buildlittleworlds.github.io/hugging-face-hacking-rhetorical-forms/>
