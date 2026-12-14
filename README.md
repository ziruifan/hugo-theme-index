# hugo-theme-index

A photo portfolio theme for Hugo 0.154 or newer.

Try it with the example content (the first run takes about a minute while photos are resized):

```
hugo server -s exampleSite
```

## Usage

Put this folder in your site's `themes/` folder and start from `exampleSite/hugo.toml`. Delete its `themesDir` line.

## Content

Where a page sits decides how it looks:

```
content/
  about/index.md                 About page, plus a portrait
  category-1/_index.md           Category
  category-1/project-01/index.md Project
  category-1/project-01/01.jpg   Its photos, shown in filename order
```

The home page and menu list every category, then pages such as About, then languages. Set the order with `weight`. Projects are sorted by `date`, newest first.

**Project with appendices:** name the project file `_index.md` instead of `index.md`, then add `appendix-1.md`, or `appendix-1/index.md` if it has figures. They are listed at the end of the project page; set `appendixList: false` in the project's front matter (or in `[params]` for the whole site) to hide the list. In an appendix, each `##` heading starts a section, and that section's images sit beside it. Write captions as `![description](figure.jpg "Caption")`.

**Translations:** add the language code to the filename, e.g. `index.zh.md`. Translate your name with `title` under that language in `hugo.toml`.

**Search results:** each page is described by the start of its text. Set `description` in a page's front matter to write your own. Pages without text, such as the home page and categories, use the site's `description`, set under `[languages.<code>.params]` in `hugo.toml`. English and Chinese labels are included.

**Photo rows:** by default every photo gets its own full-width row. To arrange them yourself, list the rows in the project's front matter:

```yaml
rows:
  - photos: 01.jpg
  - photos: [02.jpg, 03.jpg]
  - photos: 04.jpg
    width: 60%
```

Photos in a row are sized to share one height and fill the row. `width` is the width of the whole row, 100% if left out. Once you list rows, photos that are not in one are not shown. On phones every photo is shown full width, one per line, whatever the rows say; category pages do the same with project covers.

Optional front matter:

```yaml
cover: 04.jpg          # photo used in lists; the default is the first one
resources:             # photo captions
  - src: 01.jpg
    title: Caption
    params:
      alt: What the photo shows, for screen readers
links:                 # About page only, shown as "Instagram: @you"
  - label: Instagram    # optional text before the link
    name: "@you"
    url: https://www.instagram.com/you
```

**Favicon:** by default the browser tab shows the first letter of your site name, in colours that match the browser's light or dark theme. To use your own, put `favicon.svg`, `favicon.png` or `favicon.ico` in your site's `assets/` folder; a PNG is also used as the home-screen icon on iPhones and iPads. To have your own icon follow the browser's theme too, use an SVG with a `@media (prefers-color-scheme: dark)` style inside it.

## Settings

Under `[params]` in your `hugo.toml`; the defaults are in this theme's `hugo.toml`: `margin`, `gap`, `colorScheme`, `appendixList`, `fonts`.

Export photos as sRGB JPEGs.

## License

[MIT](LICENSE)
