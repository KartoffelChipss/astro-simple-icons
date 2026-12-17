# astro-simple-icons

[![NPM License](https://img.shields.io/npm/l/astro-simple-icons)](https://github.com/KartoffelChipss/astro-simple-icons/blob/main/LICENSE)
[![NPM Version](https://img.shields.io/npm/v/astro-simple-icons?label=version)](https://github.com/KartoffelChipss/astro-simple-icons/releases)
[![NPM Downloads](https://img.shields.io/npm/dm/astro-simple-icons)](https://www.npmjs.com/package/astro-simple-icons)
![GitHub Actions Workflow Status](https://img.shields.io/github/actions/workflow/status/KartoffelChipss/astro-simple-icons/ci.yml?branch=main&label=ci)

Every [Simple Icons](https://simpleicons.org) icon as a typed Astro component.

## Installation

```bash
pnpm add astro-simple-icons
```

Requires Astro 5 or later.

## Usage

```astro
---
import { SiAstro, SiGithub } from 'astro-simple-icons';
---

<SiAstro />
<SiGithub size={32} color="brand" class="logo" />
```

Component names are the Simple Icons export names with a capital `S` (`siGithub` → `SiGithub`).

Icons can also be imported individually by [slug](https://github.com/simple-icons/simple-icons/blob/master/slugs.md), so the dev server doesn't have to load the full set:

```astro
---
import Github from 'astro-simple-icons/icons/github';
---

<Github />
```

### Tree shaking

Both import styles are tree-shakable: only the icons you use end up in your server bundle, and no JavaScript is sent to the browser. Looking icons up dynamically from `import * as icons` bundles the full set (about 5 MB) into server-rendered sites.

### Props

| Prop    | Default          | Description                                                                                |
| ------- | ---------------- | ------------------------------------------------------------------------------------------ |
| `size`  | `24`             | Width and height                                                                           |
| `color` | `"currentColor"` | Any CSS color, or `"brand"` for the official brand color                                   |
| `title` | Brand name       | Accessible name. Use `title={false}` for decorative icons to hide them from screen readers |

All other attributes are passed to the `<svg>` element.

## Versioning

The major and minor version match the included Simple Icons version, so `16.41.x` contains the icons from Simple Icons `16.41`. The patch version is independent and also covers fixes to this package. The [release notes](https://github.com/KartoffelChipss/astro-simple-icons/releases) list the exact Simple Icons version.

New Simple Icons versions are released automatically. As in Simple Icons itself, a major version can remove or rename icons.

## Development

```bash
pnpm install
pnpm build      # compile src/ and generate the icons into dist/
pnpm test       # build, then run the tests
pnpm typecheck  # needs a build first, since the tests import from dist/
pnpm lint       # ESLint
pnpm format     # Prettier
```

## License

The code is released under the [MIT License](LICENSE).

## Icon Attribution

Icons are sourced from [Simple Icons](https://simpleicons.org/), released under the [CC0 1.0 Universal Public Domain Dedication](https://creativecommons.org/publicdomain/zero/1.0/). Individual icons may carry their own licenses.

## Trademark Notice

All brand logos and icons are trademarks or registered trademarks of their respective owners. This library and its maintainers are not affiliated with, endorsed by, or sponsored by any of the represented brands.

It is your responsibility to ensure that your use of any brand icon complies with the relevant brand's guidelines and applicable trademark law. Some brands place restrictions on how their logos may be used — please review the [Simple Icons disclaimer](https://github.com/simple-icons/simple-icons/blob/master/DISCLAIMER.md) and the individual brand guidelines before use.
