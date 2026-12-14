# Iftin Tutoring Centre: responsive landing page

A one-page, responsive landing page for **Iftin Tutoring Centre**, an
**invented** after-school tutoring centre in Eastleigh, Nairobi. The business,
its fees, address, phone number and email are all made up for this project.

Built for the "Responsive UI development" topic (Delhi College, AI-Powered
Full-Stack, Month 1).

## What it has

- **Mobile-first CSS.** Every rule outside a media query is the phone layout
  (one column). Two breakpoints are used everywhere: `640px` (tablet) and
  `1024px` (laptop).
- **Navigation bar that becomes a Menu button on phones.** Under 640px the
  links are hidden behind a "Menu" button (`aria-expanded` tells screen readers
  whether it is open). From 640px the button disappears and the links sit in a
  row.
- **Subjects grid with CSS Grid**: 1 column on phones, 2 on tablets, 3 on
  laptops.
- **Images that never overflow**: `img { max-width: 100%; height: auto; }`.
- **Dark mode** with `prefers-color-scheme: dark` (optional part).
- **Lighthouse Accessibility score of 100** (optional part, screenshot below).

| Screen | Width | Subjects grid | Navigation | Hero | About / hours | Contact cards |
|---|---|---|---|---|---|---|
| Phone | under 640px | 1 column | Menu button | 1 column | 1 column | 1 column |
| Tablet | 640px to 1023px | 2 columns | links in a row | 1 column | 2 columns | 2 columns |
| Laptop | 1024px and up | 3 columns | links in a row | 2 columns | 2 columns | 3 columns |

## Screenshots

### Phone (390px)

| Page | Menu open |
|---|---|
| <img src="screenshots/phone-390.png" width="260" alt="The page at 390px wide: everything in one column"> | <img src="screenshots/phone-390-menu-open.png" width="260" alt="The Menu button pressed, showing the four links in a list"> |

### Tablet (768px)

<img src="screenshots/tablet-768.png" width="480" alt="The page at 768px wide: links in a row and the subjects in two columns">

### Laptop (1280px)

<img src="screenshots/laptop-1280.png" width="760" alt="The page at 1280px wide: hero in two columns and the subjects in three columns">

### Dark mode

| Phone (390px) | Laptop (1280px) |
|---|---|
| <img src="screenshots/dark-phone-390.png" width="220" alt="Dark mode at 390px wide"> | <img src="screenshots/dark-laptop-1280.png" width="520" alt="Dark mode at 1280px wide"> |

### Lighthouse

<img src="screenshots/lighthouse-mobile.png" width="640" alt="Lighthouse report: Accessibility 100, Best Practices 100, SEO 100">

Lighthouse 13.8.0, mobile and desktop settings, run from the command line
against the production build (`npm run build`, then `npm run preview`). Both
runs scored Accessibility 100. Lighthouse loads the page in light mode, so the
dark colours were not scored by it. The Performance category was not run.

## How to run it

You need Node.js 20 or newer.

```bash
git clone https://github.com/Mahadupdalla/eastleigh-landing-page.git
cd eastleigh-landing-page
npm install
npm run dev
```

Then open the address the terminal prints (normally http://localhost:5173).

Other commands:

- `npm run build`: type-check and build for production
- `npm run preview`: serve the production build
- `npm run lint`: check the code with oxlint

To see the phone layout on a laptop, open Chrome DevTools and switch on device
mode (Ctrl+Shift+M, or Cmd+Shift+M on a Mac).

## Where things are

```
index.html               the viewport meta tag is here
src/index.css            colour variables, base styles, dark mode, .container, .button
src/App.tsx              puts the sections in order
src/services.ts          the six subjects (typed sample data)
src/components/
  Header.tsx + .css      navigation bar and Menu button (useState)
  Hero.tsx + .css        heading, two buttons and a picture
  Services.tsx + .css    the CSS Grid of subject cards
  About.tsx + .css       about text and opening hours
  Contact.tsx + .css     address, phone and email cards, footer styles
public/images/           seven SVG drawings (made for this project, no stock photos)
```

## AI tools and prompts

**Tool:** Claude (Anthropic), working as a coding agent.

**How it was used, honestly:** Claude wrote all the code, the drawings and this
README, and made the commits (each commit is marked `Co-Authored-By: Claude`).
I gave the instructions and I am studying the code so I can explain it.

**The prompts I gave:**

1. I sent Claude two screenshots of the build brief (the "You must", "Using AI
   well" and "Going further" lists) with the message "build ga" (Somali for
   "the build").
2. An instruction I had given earlier in the same conversation still applied:
   build the whole project in one go, with one commit per step, and include the
   optional parts.

That is all I wrote. The brief asks for "mobile-first" in the prompt, and that
word reached Claude through the brief itself. I did **not** list breakpoints in
my prompt: Claude chose 640px and 1024px, the same two that the lesson uses.

**Review of the CSS for fixed widths.** The brief says to ask the AI to review
the CSS for fixed widths that could break small phones. Claude did this by
searching every CSS file for widths set in pixels. It found only two, and both
are `max-width`, which lets the element shrink:

| File | Rule | Safe on a small phone? |
|---|---|---|
| `src/index.css` | `.container { max-width: 1120px }` | Yes: it is a maximum, and `width: 100%` applies below it |
| `src/components/Hero.css` | `.hero-grid img { max-width: 480px }` (tablet only) | Yes: inside a `min-width: 640px` media query |

There is no fixed `width` in pixels anywhere, and no `100vw`.

## What was checked, and how

Claude checked the production build in headless Chrome with a script, at
320, 360, 390, 640, 768, 1024 and 1280px wide, in light and in dark mode:

- no sideways scrolling at any width (page width equals screen width)
- no image wider than the screen
- grid columns: 1 at 320 to 390px, 2 at 640 and 768px, 3 at 1024 and 1280px
- Menu button visible only under 640px; tapping it opens the links, and
  tapping a link closes the menu and jumps to that section
- every button and navigation link is at least 44px tall
- no JavaScript errors in the console
- `npm run build` and `npm run lint` pass

**Not checked:** the page has not been opened on a real phone, and it has not
been checked by hand in DevTools device mode (the checks above were automated).
It is not deployed anywhere.

One problem turned up while checking: Lighthouse reported an invalid
`robots.txt` (SEO 92), because the preview server answered that address with the
HTML page. Adding `public/robots.txt` fixed it (see the commit history).
