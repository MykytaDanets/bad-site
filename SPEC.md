# Bad Site — Anti-Autism "Hall of Shame" Specification

A fictional online gift shop called **"SURPRISE GIFTZ!!"**.
The site gleefully violates every autism-friendly guideline known to humanity.
Every design decision below has a deliberate reason explaining which rule it breaks.

> The goal is a site that is demonstrably hostile: overstimulating, unpredictable,
> anxiety-inducing, and confusing — while still technically being a working website.

---

## Theme & Purpose

**Name:** SURPRISE GIFTZ!! — "Where Every Click Is An Adventure™"  
**Primary task (nominally):** Buy a gift. (In practice: survive the experience.)  
**Tone:** Hyper, exclamatory, sarcastic, full of idioms and rhetorical questions.

---

## Visual Design — Everything Wrong

### Typography

- **Body font:** `Comic Sans MS`, falling back to `Papyrus`, then `Impact`.  
  *Rule broken: no decorative display fonts for body content.*
- **Base size: 11px.** Line-height: 1.1.  
  *Rule broken: body must be ≥ 16px; line-height ≥ 1.5.*
- **Justified text everywhere**, including on narrow mobile columns.  
  *Rule broken: never justify — creates uneven word gaps.*
- Random words in `ALL CAPS` for EMPHASIS!!!  
  *Rule broken: no ALL-CAPS in body text.*
- Long product descriptions in `<em>` italic at font-weight 300.  
  *Rule broken: no italics in long paragraphs; no weights below 400.*
- Lines up to 120 characters wide with no max-width constraint.  
  *Rule broken: max 60–75ch line length.*
- Heading levels used purely for size — `<h3>` for the page title, `<h1>` for a footnote.  
  *Rule broken: semantic heading hierarchy.*

### Colour Palette

| Element          | Value                        | Why It Hurts                              |
|:-----------------|:-----------------------------|:------------------------------------------|
| Page background  | `#ffffff` pure white         | Maximum glare                             |
| Hero background  | `#ff0066` hot pink           | Neon, fully saturated                     |
| Nav bar          | `#00ff00` electric lime      | Vibrates against the red nav text         |
| Nav text         | `#ff0000` pure red on lime   | Fails contrast AND causes colour flicker  |
| Body text        | `#aaaaaa` mid-grey on white  | 2.32:1 — WCAG fail                        |
| CTA button       | `#ffff00` on `#ff6600`       | 1.07:1 — effectively invisible            |
| Error state      | Red background, no text      | Colour as the only signal                 |
| "Sale" badge     | Animated rainbow gradient    | Maximum visual noise                      |

- Pure `#ffffff` backgrounds throughout.
- Neon accents on every interactive element.
- Colour is the **only** way to tell if something is selected, in error, or on sale.  
  *Rules broken: avoid harsh saturation; never use colour as the only signal.*

### Contrast — Deliberately Failed
- Body text `#aaaaaa` on `#ffffff` = 2.32:1. (WCAG fail.)
- Placeholder text `#cccccc` on `#ffffff` = 1.6:1. (WCAG fail.)
- CTA button: `#ffff00` on `#ff6600` = 1.07:1. Effectively invisible.  
  *Rule broken: ≥ 4.5:1 for body text; ≥ 3:1 for UI components.*

### Motion — Maximum Chaos
- **Hero section:** a `<marquee>` element scrolling "HOT DEALS  BUY NOW  LIMITED TIME" in an infinite loop.
- **Background:** a CSS animation pulses the page background between `#ffffff` and `#ff0066` every 2 seconds, forever.
- **Product cards:** spring-bounce in with a `cubic-bezier` animation on every scroll event, re-triggering on each frame.
- **Cursor trail:** 30 coloured particle dots follow the mouse pointer via JavaScript.
- **No `prefers-reduced-motion` query.** The CSS file contains the comment: `/* reduced motion is for quitters */`.
- All transitions: 800 ms with `bounce` easing.  
  *Rules broken: max 300 ms transitions; honour prefers-reduced-motion; no infinite loops.*

---

## Layout & Structure — Maximally Unpredictable

- Navigation bar **moves on every page** — top on home, right side on product pages, gone entirely on checkout (replaced by a breadcrumb reading only "You Are Here").
- Three-column desktop layout with no clear reading order. On mobile the columns stack in reverse, so footer content appears first.
- Zero whitespace. Cards are border-to-border with no padding.
- No ARIA landmark regions. The entire page is `<div id="everything">`.
- No skip-to-content link.  
  *Rules broken: predictable navigation; clear hierarchy; consistent structure.*

### Navigation — Broken
- Primary menu is icon-only with no text labels. Icons are abstract shapes: a hexagon means "categories", a star means "checkout".
- Hovering a nav item reveals a mega-menu covering 80% of the viewport. It disappears if the mouse drifts 1 pixel outside it.
- The "Back" button navigates forward. It is mislabelled intentionally.
- Active page is indicated only by a slight colour shift that itself fails contrast.
- No breadcrumbs anywhere.  
  *Rules broken: icons need text labels; no hover-only menus; show current location.*

---

## Interaction — Chaos Engine

- **Hero video autoplays at full volume** on page load. Controls are hidden for the first 5 seconds, then fade in.
- **Auto-rotating carousel** advances every 1.5 seconds. No pause button. Clicking the navigation dots re-randomises the slide order.
- **Pop-up sequence on load:**
  1. Cookie consent modal with no "decline" option.
  2. Newsletter signup modal appears 2 seconds later, blocking the cookie modal.
  3. A "limited time offer" toast slides in from the bottom-left with a 3-beep sound effect.
  4. A chat bubble bounces in from the bottom-right with a notification badge animation.
- All pop-up close buttons are labelled "✕" with no accessible name and an 8×8 px click target.  
  *Rules broken: no autoplay; no auto-carousels; no surprise notifications.*

### Focus & Keyboard — Hostile
- `outline: none !important` applied globally to `:focus`.
- `tabindex` values from 1 to 99 are scattered arbitrarily across the page, randomising tab order.
- The hover-reveal menu and carousel controls are not reachable by keyboard at all.  
  *Rules broken: visible focus ring; keyboard navigation; logical tab order.*

---

## Icons — Wordless and Mysterious

- Every icon is hand-drawn looking and unlabelled.
- No `alt` text or `aria-label` on any icon.
- Icon meanings are documented only in a PDF linked from the footer under the label "❓".
- Tooltips exist on hover only — inaccessible on touch and keyboard.  
  *Rule broken: every icon gets a visible text label; hover tooltips alone are not enough.*

---

## Forms — Maximum Anxiety

### Layout
- Multi-column: name and email on the same row; card number, expiry, and CVV all on one row.
- Labels are placeholder text only — they vanish the moment the user starts typing.
- Required fields marked with a red asterisk; no explanation of what `*` means.
- No `<fieldset>` or `<legend>` used anywhere.  
  *Rules broken: single-column forms; visible labels above fields; group related fields.*

### Validation
- Validates on every keystroke. Typing a single "J" into the name field immediately shows "Name must be at least 2 characters." in red.
- Error messages are vague: "Invalid input.", "Something's not right.", "Error."
- On submit, the page scrolls to the top and shows "Form has errors" — no indication of which fields.
- The CVV field silently auto-advances focus to the next field after 3 characters, causing unexpected jumps.  
  *Rules broken: validate on blur; specific error messages; error summary links to fields.*

### Time Limits
- Checkout session times out after 3 minutes with no warning. The form clears silently when it expires.  
  *Rule broken: no time limits, or always offer an extension.*

### No Confirmation
- Clicking "Buy Now" immediately processes the order with no review step, no confirmation prompt, and no confirmation page — only a toast that disappears after 2 seconds.  
  *Rule broken: confirm before committing important actions.*

### CAPTCHA
- A 3D-rotated, distorted fire-hydrant image CAPTCHA under a 20-second countdown timer.  
  *Rule broken: no pattern-recognition puzzles under time pressure.*

---

## Language & Content — Deliberately Confusing

- Reading level: Flesch-Kincaid grade 14 (academic/legal register).
- Long run-on sentences with nested clauses, passive constructions, and liberal em-dashes — used everywhere — to create breathless urgency that, while technically grammatical, overwhelms — don't you think?
- Heavy idiom use throughout: "Break the bank!", "The cat's out of the bag!", "Don't look a gift horse in the mouth!", "It's a steal!"
- Sarcasm as the default tone. The loading spinner reads: "Oh, you're STILL here? Great, I guess…"
- Ambiguous CTAs: "Let's do it!", "Go for it!", "Yes please!" — no indication of what action follows.
- Error messages assign blame: "YOU entered an invalid email.", "YOUR card was declined."  
  *Rules broken: plain B1 language; no idioms; no sarcasm; unambiguous voice; blameless errors.*

---

## Personalization — None Whatsoever

- No dark mode.
- No text size controls.
- No motion controls.
- No high-contrast mode.
- `prefers-color-scheme: dark` is ignored; the site forces light mode via `color-scheme: only light`.
- Zoom is disabled: `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">`.  
  *Rules broken: light/dark toggle; text scaling; reduce motion toggle; high-contrast opt-in; user zoom.*

---

## Semantic HTML & Accessibility — Entirely Absent

- All text lives in `<div>` and `<span>` elements. No semantic HTML5 elements used.
- Images have `alt="image"` or no `alt` attribute at all.
- The page `<title>` is "Untitled Document" on every page.
- `<html>` has no `lang` attribute.
- The schedule grid is built from `<div>` elements with no headers, no caption, no `scope`.
- Clickable `<div>` elements with `onclick` have no `role`, no `tabindex`, and no keyboard event listeners.  
  *Rules broken: semantic HTML; meaningful alt text; unique page titles; lang attribute; accessible tables.*

---

## Bonus Violations

- **Random ding** — a hidden `<audio>` element plays a "ding!" at random intervals between 30 and 90 seconds.
- **Moving target** — the "Checkout" button slowly drifts across the screen via a CSS `animation`.
- **Stroboscopic flash sale banner** — pulses at 4 Hz (below the WCAG seizure threshold of 3 Hz, so technically legal, but maximally unpleasant).
- **Broken progress bar** — checkout steps read 1 → 2 → 3 → 2 → 4, jumping back on step 3.
- **FOUT attack** — Google Fonts loads after 3 seconds, causing a full Flash of Unstyled Text that reflows the entire layout.
- **Fake urgency counter** — "Only 3 left in stock!" resets to 3 on every page load regardless of actual inventory.
- **Hidden accessibility link** — the "Accessibility" link in the footer is 9px grey text, no underline, indistinguishable from the background.
- **Invisible text trap** — white text on a white background is used for SEO keywords. Readable by crawlers, not by people.

---

## Rule → Violation Reference

- **Body 16–18px, line-height ≥ 1.5** — 11px Comic Sans, line-height 1.1
- **Off-white background** — pure `#ffffff` throughout
- **Muted, calm palette** — neon lime, hot pink, electric red
- **Contrast ≥ 4.5:1** — body text at 2.32:1
- **Colour not the only signal** — errors, selection, sale state = colour only
- **Predictable navigation** — nav moves to a different position on every page
- **No autoplay** — full-volume video loops on page load
- **No auto-carousels** — 1.5-second cycle, no pause button
- **prefers-reduced-motion honoured** — completely ignored, mocked in a CSS comment
- **No hover-only features** — the entire primary nav is hover-reveal
- **Icons paired with text labels** — icon-only nav, meanings buried in a footer PDF
- **Plain B1 language** — grade 14 prose laced with idioms and sarcasm
- **Specific, helpful errors** — "Invalid input." / blames the user
- **Single-column forms, visible labels** — multi-column, placeholder-only labels
- **No time limits** — 3-minute silent session timeout clears the form
- **Confirm before important actions** — immediate purchase, 2-second toast only
- **Personalization controls** — none; user zoom disabled via viewport meta
- **Visible focus ring** — `outline: none !important` globally
- **Semantic HTML and alt text** — all divs, `alt="image"` or missing
