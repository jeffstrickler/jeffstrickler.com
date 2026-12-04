# Thoughts (blog posts)

Each post is one Markdown file in this folder. The file name is the URL:
`my-first-post.md` is published at `/thoughts/my-first-post/`.

```markdown
---
title: My first post
date: 2026-12-04
excerpt: One line shown on the Thoughts page card.
cover: /media/some-photo.jpg
coverAlt: What the photo shows
draft: false
---

The post itself, in Markdown. Blank line between paragraphs,
`- item` for bullets, [link text](https://example.com) for links.
```

- `cover`/`coverAlt` are optional; put the image in `public/media/`.
- `draft: true` keeps a post off the site.
- Newest `date` first. Commit and push to `main`; Render rebuilds automatically.

Projects (`src/content/projects/`) work the same way, with `tagline` in place
of `excerpt`.
