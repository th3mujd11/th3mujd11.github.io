[![Build and deploy site to Pages](https://github.com/th3mujd11/th3mujd11.github.io/actions/workflows/pages-deploy.yml/badge.svg)](https://github.com/th3mujd11/th3mujd11.github.io/actions/workflows/pages-deploy.yml)

Source of [th3mujd11.dev](https://th3mujd11.dev), built with Jekyll and the [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) theme.

- Run locally: `bundle install`, then `bash tools/run.sh`
- Build and check links: `bash tools/test.sh`
- New writeup or note: copy a file from `templates/` to `_posts/YYYY-MM-DD-name.md`
- Unlisted page: copy `templates/HIDDEN_TEMPLATE.md` to `hidden/`
- Article hosted on hacktheart.ro: copy a `_posts/*-hacktheart-*.md` file and change `redirect_to`
