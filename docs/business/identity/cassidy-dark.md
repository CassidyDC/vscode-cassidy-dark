# Cassidy Dark identity

- Revision: Approved by Jacob on Dec 29, 2026
- Scope: The symbol, the wordmark, and the two together. It adds no palette, type or voice rules
- Master: [`assets/design/logos/cassidy-dark.sketch`](../../../assets/design/logos/cassidy-dark.sketch). The Approved page holds a frame for each file below, and the Construction page holds the editable letters and pieces

The name is **Cassidy Dark**, always two words with two capitals.

## Which logo to use

| Mark         | Use it for                                                            | Smallest height | Clear space on each side         |
| ------------ | --------------------------------------------------------------------- | --------------- | -------------------------------- |
| Horizontal   | The default: website header, documentation                            | 20 px           | A quarter of the symbol's height |
| Stacked      | The README, and square or narrow spaces, such as a social image       | 48 px           | A quarter of the symbol's height |
| Wordmark     | Places that already show the symbol, or where only text fits          | 12 px           | Half the height of the capital C |
| Symbol       | Where the name is already written nearby, such as an avatar           | 20 px           | A sixth of its height            |
| Symbol small | The symbol from 16 to 19 px. Its gaps are drawn to stay open at 16 px | 16 px           | A sixth of its height            |

The extension's icon is the symbol on a dark tile. It's a separate file, `images/cassidy-dark-logo-512.png`, and doesn't follow this table.

## Which color to use

| Version  | Ink                              | Background                             |
| -------- | -------------------------------- | -------------------------------------- |
| Color    | Three whites and the code colors | `#242424` or a similar dark color only |
| Reversed | `#f8f8f8`                        | Dark, when only one color is possible  |
| Positive | `#242424`                        | White or another light color           |

The color version never goes on a light background, because its whites disappear there. Use the positive version. The wordmark has no color version, because its letters are always one color.

The colors run clockwise from the top of each half:

- **C, from top to bottom:** `#f8f8f8`, `#dedede`, `#c4c4c4`
- **D's curve, from top to bottom:** `#e0852b`, `#d7bb70`, `#74b24c`, `#38c4c4`, `#3b8ff4`, `#b669d7`
- **D's stem, from top to bottom:** `#e65c4a`, `#ee8bab`

## Files

Every file is in `assets/images/logos/`, named `cassidy-dark-<mark>-<version>`. The marks are `horizontal`, `stacked`, `wordmark`, `symbol` and `symbol-small`. The versions are `positive`, `reversed` and `color`.

- **SVG:** use it wherever you can. It works at any size.
- **PNG:** ends in `@2x.png` and has a transparent background. Show it at half its pixel size or smaller, but never below the smallest height above.
- **README:** `cassidy-dark-readme.png` is the stacked color logo on a `#242424` tile. The tile keeps the whites visible on any page, and the VS Code Marketplace doesn't accept SVG images in a README. Show it 320 px wide.

## Proportions

| Mark       | Width to height | Capitals                   | Space between symbol and name | Alignment                                          |
| ---------- | --------------- | -------------------------- | ----------------------------- | -------------------------------------------------- |
| Horizontal | 5.54 to 1       | 54% of the symbol's height | 24% of the symbol's height    | The capitals are centered on the symbol            |
| Stacked    | 1.51 to 1       | 31% of the symbol's height | 22% of the symbol's height    | The symbol is centered over the full name          |
| Wordmark   | 5.93 to 1       |                            |                               | Letter and word spacing are fixed, so never retype |

## What not to do

- Don't type the name in a font to replace the wordmark.
- Don't recolor any part, or color the letters.
- Don't stretch, crop, rotate, outline or add a shadow.
- Don't close the gaps in the symbol, or fill the space inside the C.
- Don't move or resize the symbol and the name separately. Use another version instead.
- Don't write CassidyDark or cassidy dark in text. The extension's ID, `cassidy-dark`, is the only exception.

## Accessible name

Use "Cassidy Dark" as the alternative text. If the name is already written beside the logo, or the logo repeats on the same page, hide it from screen readers with empty alternative text. The README keeps the text, because GitHub turns each image into a link and a link needs a name.
