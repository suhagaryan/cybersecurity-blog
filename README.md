# Aryan Suhag’s cybersecurity blog

Short articles about web, API and AI security. Built with Jekyll for [GitHub Pages](https://suhagaryan.github.io/cybersecurity-blog/). The existing portfolio is a separate project.

## Publish the site

In this repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/ (root)**, and save. The Pages build appears under **Actions**.

## Publish an article from GitHub

1. Open [the posts folder](_posts) and choose **Add file → Create new file**.
2. Use a filename like `2026-12-25-session-timeouts.md`. Change the date and slug for each post.
3. Copy the template below. Replace the sample text and commit the file to the publishing branch.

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

With Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve --baseurl ""`. Open the address printed by Jekyll.

Run `./new-post "My title"` for a new Markdown file or `./new-post -d "My title"` for a local draft. The draft folder is ignored by Git. Move finished drafts to `_posts` with a dated filename.

## Configuration

The project path is set in `_config.yml`. Update `baseurl` if the repository is renamed. The templates live in `_layouts` and `_includes`. Fonts, illustrations, CSS and JavaScript are local to `assets/cyber`. Font licences are included there. Search and the permissions demo run entirely in the browser.
