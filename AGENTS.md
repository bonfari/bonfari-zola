# Working on bonfari.net

Website of Stichting Bonfari, a small Dutch charity with projects in The Gambia. Zola 0.23.6 builds it, Netlify hosts it. **A merge to `master` is live within a minute.**

## Two languages, always

Every published page exists in Dutch and English. The build stops when a translation is missing, and the last good site stays online.

| | Dutch (default) | English |
|---|---|---|
| Address | `/projecten/watertoren/` | `/en/projecten/watertoren/` |
| Posts and projects | `2019-09-11-watertoren.nl.md` | `2019-09-11-watertoren.en.md` |
| Other pages and `_index` | `doneren.md` | `doneren.en.md` |

Posts and projects end in `.nl.md` because the CMS needs it.

When you add or change text:

1. Change both files in the same commit. Keep the same file name, date and `draft` value.
2. Keep amounts, dates, bank details, links and `reference` the same. Donors use one transfer description. Only `share_image` may differ, because the title is printed on the picture.
3. In English, link to `/en/...`. Mark a link to a Dutch document with "(in Dutch)".
4. Leave quotes and letters that are already in English as they are.
5. In a post, `project` is the Dutch project title in both files. Budget `status` and `taxonomies.type` also stay Dutch: the templates translate them.
6. Never put text in a template. Add a key to `[translations]` and `[languages.en.translations]` in `config.toml`, then use `trans(key="...", lang=lang)`.
7. Components do not know the language. Pass `lang`, or use `page.lang`.
8. Links in templates: `get_url(path="/projecten/", lang=lang, trailing_slash=true)`. Leave `lang` out for images, CSS and scripts.

Each blog post has one short English `slug`, the same in both files, which sets its address: `/blog/water-tower-committee/` and `/en/blog/water-tower-committee/`. Do not change a slug after publishing. If you must, add the old address to `static/_redirects`.

Saving a post or project in the CMS with an empty English side stops the build. The live site then stays as it was until the English is filled in.

The homepage sends browsers set to English to `/en/` (`netlify.toml`). The NL / EN button stores the choice in the cookie `nf_lang`, which wins. Other pages never redirect, so a shared link always opens the page that was shared. This works only on Netlify, not locally.

## Writing

- Friendly, short sentences. English is British English. Keep the name "Stichting Bonfari".
- Never invent amounts, results, dates or numbers of people helped. Leave an unknown amount empty: the page then shows "to follow".
- No names of local officials, and no names of people in care.
- The board reads new text about donations, tax or medical care before it goes live.

## Design

Stay close to the existing look: orange, white, Open Sans. Reuse the components in `templates/components.html`. Every page must fit from 320 pixels wide.

## Commands

```bash
zola serve --drafts
zola build
```

## Before you publish

1. `zola build` succeeds.
2. Look at the changed pages in both languages, on a phone width and a computer width.
3. Open a pull request. Netlify makes a test site, with drafts included. Check it there.
4. Ask the owner before you commit, push or merge.
