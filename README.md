# The live UK price of a Pokémon card, on your page

**We're on Product Hunt today.** [Come and say what you think.](https://www.producthunt.com/posts/whattrack)

[![Gholdengo 142: UK price on WhatTrack](https://whattrack.io/card/badge/0255cf83-94c8-4c67-b06f-71b852209fdf.svg)](https://whattrack.io/card/0255cf83-94c8-4c67-b06f-71b852209fdf)

**Show your visitors what a card sells for in the UK, right beside your own words.** Paste one line. The price keeps itself up to date.

Free. No key, no sign-up, no cookies.

## Paste one line

Find your card on [whattrack.io](https://whattrack.io), press **Put this price on your site** and copy the code. Or write it yourself, with the id from the card's address:

**HTML**, for a blog, shop or forum

```html
<a href="https://whattrack.io/card/0255cf83-94c8-4c67-b06f-71b852209fdf" rel="nofollow"><img src="https://whattrack.io/card/badge/0255cf83-94c8-4c67-b06f-71b852209fdf.svg" width="360" height="80" alt="Gholdengo 142: UK price on WhatTrack"></a>
```

**Markdown**, for a README

```md
[![Gholdengo 142: UK price on WhatTrack](https://whattrack.io/card/badge/0255cf83-94c8-4c67-b06f-71b852209fdf.svg)](https://whattrack.io/card/0255cf83-94c8-4c67-b06f-71b852209fdf)
```

## Many cards? Use the package

```
npm install whattrack-badge
```

**As a tag**, in any project with a bundler (Vite, Next and so on). For a plain page, paste the one line above.

```js
import "whattrack-badge"; // once, in your browser code
```

```html
<whattrack-price card="0255cf83-94c8-4c67-b06f-71b852209fdf" name="Gholdengo 142"></whattrack-price>
```

**React**

```jsx
import { parts } from "whattrack-badge";

export function CardPrice({ card, name }) {
  const { link, image, ...size } = parts(card, { name });
  return <a href={link} rel="nofollow"><img src={image} {...size} /></a>;
}
```

**On your server**, as text

```js
import { badge, badgeMarkdown } from "whattrack-badge";

badge("0255cf83-94c8-4c67-b06f-71b852209fdf", { name: "Gholdengo 142" }); // HTML
```

**Python**: `pip install whattrack`, then `whattrack.badge("0255cf83-94c8-4c67-b06f-71b852209fdf")`.

## Choose the price

| Option | Example | |
|---|---|---|
| `finish` | `holo` | `normal`, `holo`, `reverse_holo` and so on. Without it: the price the card's page shows first |
| `grader`, `grade` | `PSA`, `10` | A graded card, together with `finish` |
| `theme` | `light` | A light badge. Without it: dark |
| `name` | `Gholdengo 142` | For people who cannot see the picture |

## What it shows

The same price as the card's own page: from real UK sales, in pounds, with their number, or marked as our estimate. The day of the price stands beside it, and a click opens the card's page.

One badge shows one card. Need prices in your own design, or for a whole collection? That is the [price API](https://whattrack.io/api/), with a free plan.

The code is under the MIT licence. Made by HiveCore Ltd, trading as WhatTrack: support@whattrack.io. Independent, not affiliated with, endorsed or sponsored by Nintendo or The Pokémon Company.
