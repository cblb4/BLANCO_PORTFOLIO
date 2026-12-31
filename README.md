# Carlos Benedict Blanco — Portfolio

A static website: open `index.html`, no build step needed.

## Where things live

| File | What it is |
| --- | --- |
| `js/content.js` | **All your text, links and image paths.** This is the file you edit. |
| `js/components.js` | Turns the content into HTML (cards, folders, badges…). |
| `js/app.js` | Behaviour: theme toggle, hero animation, filters, design viewer, dock. |
| `js/tech-icons.js` | Logos for the tech stack (floating tiles and scrolling bar). |
| `css/styles.css` | All styling, with day and night colour tokens at the top. |
| `tools/build-thumbs.py` | Makes light preview images for the project cards. |

## Add a design

1. Put the image in `assets/poster/` (or `assets/merch/`, `assets/websites/`).
2. Run `python tools/build-thumbs.py` (needs `pip install pillow`). This makes a small copy in
   `assets/thumbs/` so the cards load fast. Your original is still what visitors see full size.
3. Add an entry to `projects` in `js/content.js`:

```js
{
  category: 'graphic',
  sub: 'Marketing Materials',
  title: 'My Design',
  description: 'One or two sentences about the design.',
  tags: ['Figma', 'Poster', 'Event Promotion'],   // tools, format, purpose, style
  thumb: 'assets/poster/my-design.png'
}
```

## Designs with several images (brochure, infographic, merch set…)

Add `pages`. The card shows a "3 pages" badge and the viewer shows a page strip:

```js
pages: [
  { src: 'assets/merch/front.png', label: 'Front' },
  { src: 'assets/merch/back.png',  label: 'Back' }
]
```

## Browsing in the viewer

Visitors can use the arrows, the left and right arrow keys, or swipe. Moving past the last page
continues into the next design in the list they were looking at. **Back to gallery** (or Esc)
returns to that design's card.
