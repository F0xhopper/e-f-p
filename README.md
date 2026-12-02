# e-f-p

Personal site of Eden Fox Phillips, builder.

Live at [e-f-p.com](https://www.e-f-p.com/).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, static output re-generated hourly)
- React 19, TypeScript
- Tailwind CSS 4
- JetBrains Mono, self-hosted

## How projects get on the site

The work section is not written in this repo. It is read from GitHub: every
repo of mine tagged with the `portfolio` topic becomes a card, so adding,
editing or removing a project only ever touches that project's own repo. The
page re-reads GitHub at most once an hour.

### Add a project

1. Add the `portfolio` topic to the repo (`gh repo edit --add-topic portfolio`).
2. Optionally add a `.portfolio/` folder to its default branch:

```
.portfolio/
  project.json   card copy
  cover.webp     screenshot or clip shown on the card
```

```json
{
  "title": "lumen",
  "year": "2026",
  "order": 40,
  "summary": "one or two sentences shown on the card.",
  "outcome": "the one-line result",
  "stack": ["typescript", "next.js"],
  "links": [{ "label": "site", "href": "https://example.com" }],
  "cover": { "src": "cover.webp", "alt": "what the image shows" }
}
```

Every field is optional. Without the file the card falls back to the repo:

| Field     | Fallback                                                        |
| --------- | --------------------------------------------------------------- |
| `title`   | repo name, lowercased                                           |
| `year`    | year the repo was created                                       |
| `summary` | repo description                                                |
| `stack`   | repo topics, else its main language                             |
| `links`   | repo homepage as `site`, plus `source` if the repo is public    |
| `order`   | none: ordered projects come first, the rest by most recent push |
| `cover`   | no image                                                        |

`cover.src` is a file inside `.portfolio/`: an image (webp, png, jpg, avif,
gif) or a video (mp4, webm). For a video, add `"poster": "cover.webp"` to show
a still until it plays. Aim for 16:10, around 1600px wide; keep clips short
and small, since they are streamed through this site. Covers are served by
`/media/<repo>/<file>`, which exposes the media files in a repo's `.portfolio/`
folder and nothing else, so treat that folder as public even when the repo is
private, for as long as it exists.

To take a project down, remove the topic.

### Private repos

Set `GITHUB_TOKEN` (locally in `.env.local`, and in the Vercel project) to a
fine-grained personal access token with read-only **Contents** and
**Metadata** access to the repos to show. Without it GitHub only returns public
repos, so the private ones (Importo, Acta, Lingua) are shown from copies kept
in `localProjects`; those copies do not follow changes made in the repos.
Private repos never get a `source` link.

### Work that is not in my GitHub account

Client and company projects are also listed in `localProjects` in
[app/lib/projects.ts](app/lib/projects.ts), with covers in `public/shots/`.

## Running locally

```sh
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```sh
npm run build        # production build
npm run lint         # eslint
npm run check:links  # verify all outbound links resolve
```
