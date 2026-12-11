# Adversarial Stance — complete edition

This redesign is based on the public repository `her0ness/her0ness.github.io` at commit `42266b3b41b9c66afcd8cf7739c0257e54f1828c` (branch `main`).

It is native Jekyll source — not the earlier single-page preview. It uses Liquid templates, Markdown posts, ordinary CSS and vanilla JavaScript. No React, build-time JavaScript, npm install, paid hosting service or external font dependency is needed.

## Clean installation on Kali Linux

Extract the complete source ZIP into a new directory. No previous redesign or upgrade archive is needed.

```bash
sudo apt update
sudo apt install -y ruby-full ruby-bundler build-essential zlib1g-dev libyaml-dev libffi-dev libssl-dev pkg-config unzip git

mkdir -p ~/Desktop/adversarial-stance-jekyll
unzip -o ~/Downloads/adversarial-stance-final.zip -d ~/Desktop/adversarial-stance-jekyll
cd ~/Desktop/adversarial-stance-jekyll

bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --livereload
```

Open http://127.0.0.1:4000/. Do not use sudo with Bundler or Jekyll. If you have downloaded the ZIP to a different directory, adjust the source path.

This archive includes all four original Markdown posts, images, About page, RSS template, config, license, final cinematic radar homepage, custom fingerprint Whoami profile, and redesigned, copyedited article pages, tag index and error page. The Collective navigation and homepage links have been removed. No `.git/`, generated `_site/`, credentials or dependencies are included.

To publish to the existing repository later, clone it and copy the archive contents into that clone while preserving its `.git/` directory and any new posts you added after the base commit. Delete the old `Gemfile.lock` if present (it referred to a missing local gemspec and a Windows-only platform).

## Publish on GitHub Pages

After inspecting the changes, commit the redesign branch:

```bash
git add -A
git commit -m "Redesign Adversarial Stance"
git push -u origin redesign/adversarial-stance
```

Open a pull request into `main` and review it. If GitHub Pages is already configured for the repository's `main` branch at `/(root)`, merging the PR triggers the built-in Jekyll publication. Verify the source in **Settings → Pages**, and the build under **Actions**. There is no need to change your existing blog URL or configure an external host.

See GitHub's [Jekyll setup guidance](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/creating-a-github-pages-site-with-jekyll).

## Analytics

The existing GA4 measurement ID in `_config.yml` is preserved. Development builds do not load analytics. The production tag appears once per generated page; verify delivery after deployment with Google Tag Assistant / GA4 Realtime from your own account. Cloudflare Web Analytics remains disabled unless you configure its token.

```bash
JEKYLL_ENV=production bundle exec jekyll build
```

Local syntax, route, assets and both development and production Jekyll builds were checked. Live-browser interaction testing and receipt of analytics events were not verified in the development environment.

## Maintenance

- `_posts/`: keep authoring Markdown. The homepage reads `site.posts`, newest-first, without hardcoded article links. All four existing posts and their permalinks are unchanged.
- For new posts, optionally set `research_category: Endpoint security` (or any label) in the post's YAML front matter. Categories are generated from the archive and filter automatically. The current EDR and infrastructure posts are categorized without editing their source.
- `_config.yml`: site name, author, social links, analytics, URL, timezone and the existing permalink setting.
- `_layouts/home.html`: homepage, hero and research archive.
- `_layouts/post.html`: article reader, sticky table of contents, reading time, previous/next links, and progress indicator.
- `_layouts/page.html`: About, tag index, and error pages.
- `_includes/stance-nav.html` / `stance-footer.html`: common navigation and footer.
- `assets/css/stance.css`: visual system, responsive layout and Rouge syntax coloring.
- `assets/css/stance-reader.css`: cinematic inner-page layout and reading experience.
- `assets/css/stance-publication.css`: approved publication headers, EDR series navigation and reading treatment.
- `assets/css/stance-whoami.css`: approved identity page.
- `assets/css/stance-body-type.css` and `assets/fonts/plex/`: self-hosted IBM Plex Sans for body text only, with the original headline and mono styles preserved.
- `assets/js/stance.js`: archive search and filters, legacy canvas helper (inactive on the radar homepage), code-copy controls and article navigation.
- `assets/css/stance-cinematic.css` and `assets/js/anomaly-radar.js`: the approved cinematic home design and interactive anomaly radar. 
- `assets/img/stance-emblem.svg`: custom favicon/emblem.

The original Beautiful Jekyll MIT license and attribution are retained. The previous theme files remain in the repository for history/compatibility, but the new base layout no longer depends on Bootstrap or the former theme's JS/CSS.

## Validation performed

- Successful Jekyll 4.3.4 source build in an isolated local runtime.
- The original code blocks, inline code, external URLs and heading anchors in the four posts were checked against the originals. The About page contains the author’s supplied updated biography; feed source is unchanged.
- Rendered article routes matched all four existing live URLs; homepage archive references the generated local routes.
- Homepage, four posts, About, tag index, 404, RSS and sitemap all generated; stylesheet/script references checked.
- New JavaScript passed Node syntax checking.
- Full browser interaction testing was unavailable because the local Chromium executable was missing. The GitHub Pages-managed dependency stack/build will be verified when the PR merges; local testing via the included Gemfile is recommended.
