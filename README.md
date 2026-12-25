# Aryan Suhag’s cybersecurity blog

Short articles about web, API and AI security. Built with Jekyll for [GitHub Pages](https://suhagaryan.github.io/cybersecurity-blog/). The existing portfolio is a separate project.

[Read the blog](https://suhagaryan.github.io/cybersecurity-blog/) · [Write a new post](https://github.com/suhagaryan/cybersecurity-blog/new/gh-pages/_posts) · [Edit a published post](https://github.com/suhagaryan/cybersecurity-blog/tree/gh-pages/_posts)

## Publish an article from GitHub

GitHub Pages publishes from the root of **`gh-pages`**. Choose this branch when editing the live blog. Changes made only on `main` stay off the live site.

1. Open [the new post editor](https://github.com/suhagaryan/cybersecurity-blog/new/gh-pages/_posts) while signed in to GitHub.
2. Use a filename like `2026-12-25-session-timeouts.md`. Change the date and slug for each post.
3. Copy the template below. Replace the sample text and commit the file to **gh-pages**. Watch [the Pages build](https://github.com/suhagaryan/cybersecurity-blog/actions) to see when it goes live.

```markdown
---
title: "How long should a session last?"
topic: Web Security
tags: [cookies, sessions]
description: "A short summary for the homepage."
cover: /assets/cyber/post-1.webp
image: /assets/cyber/post-1.webp
minutes: 2
---

Write your introduction here.

## A concrete example

Explain a decision, show an example and link to the supporting documentation.
```

Use **Web Security**, **API Security** or **AI Security** for an existing topic. A new topic appears in the filters automatically. Upload cover images to `assets/cyber/` first and set both image paths in the new post. The homepage, full-text search, archive and Atom feed update when Pages builds.

## Write locally

Switch to the publishing branch with `git switch gh-pages`. With Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve --baseurl ""`. Open the address printed by Jekyll.

Run `./new-post "My title"` for a new Markdown file or `./new-post -d "My title"` for a local draft. The draft folder is ignored by Git. Move finished drafts to `_posts` with a dated filename.

## Configuration

The project path is set in `_config.yml`. Update `baseurl` if the repository is renamed. The templates live in `_layouts` and `_includes`. Fonts, illustrations, CSS and JavaScript are local to `assets/cyber`. Font licences are included there. Search and the [security projects](https://suhagaryan.github.io/cybersecurity-blog/projects/) run entirely in the browser. The header checker accepts text only. The log redactor is a demonstration for synthetic JSON. Neither tool contacts an external service.
