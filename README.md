# e-f-p

Personal site of Eden Fox Phillips, builder.

Live at [e-f-p.com](https://www.e-f-p.com/).

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, static output re-generated hourly)
- React 19, TypeScript
- Tailwind CSS 4
- JetBrains Mono, self-hosted

## Projects

The cards are written in [app/lib/projects.ts](app/lib/projects.ts): a tagline
of a few words, a description, the stack and links.

A repo of mine tagged with the `portfolio` topic that is not in that file is
added automatically from its GitHub name, description, topics and homepage,
re-read at most once an hour. A `.portfolio/project.json` in the repo can set
`title`, `order`, `tagline`, `stack`, `description` and `links`. Private
repos only appear this way when `GITHUB_TOKEN` is set to a fine-grained token
with read-only Contents and Metadata access.

The name in large letters is in [app/lib/banner.ts](app/lib/banner.ts), and the
404 page's drawing is in [app/lib/art.ts](app/lib/art.ts).

`curl -L e-f-p.com` gets the page as plain text, from
[app/lib/manual.ts](app/lib/manual.ts).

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
