---
title: "Five keyboard navigation traps I find on every audit"
dek: "Most sites fail keyboard users in the same five ways. Here's what to look for and how to fix each one."
pubDate: 2024-11-15
series: Accessibility
readTime: 8 min read
---

The first thing I do on any accessibility audit is put the mouse down and start pressing Tab. No screen reader, no browser extension — just the keyboard and whatever the developer shipped. Within two minutes I've usually found at least three of the five issues I'm about to describe.

These aren't edge cases. They appear on marketing sites, dashboards, e-commerce checkouts, and SaaS apps alike. They are the most common ways sighted keyboard users — people with motor disabilities, power users, folks on a laptop with a broken trackpad — get stuck or give up.

## The modal that traps focus outside itself

A modal dialog opens. I press Tab. Focus moves to the browser address bar. Or to a link in the page underneath the overlay. The modal is visually prominent but completely ignores the keyboard.

The fix has two parts. When the modal opens, focus must move *into* it — typically to the first focusable element or to the dialog element itself if it has `tabindex="-1"`. While the modal is open, Tab and Shift+Tab must cycle only within the dialog. When it closes, focus must return to the element that opened it.

```js
// When opening: focus the dialog
dialog.focus()

// Trap Tab inside
dialog.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return
  const focusable = [...dialog.querySelectorAll('a, button, input, [tabindex]')]
  const first = focusable[0]
  const last = focusable.at(-1)
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
})
```

`aria-modal="true"` on the dialog element signals to screen readers that content outside should be treated as inert. Pair it with the `inert` attribute on the page background to enforce this in the DOM, not just ARIA.

## The skip link that goes nowhere

Skip links — those "Skip to main content" anchors that appear on first Tab press — are great when they work. They often don't. I press Tab, see the skip link appear, press Enter, and focus lands… back at the top of the page.

The problem is usually that the target element isn't focusable. Browsers will scroll to a non-interactive element with a matching ID, but they won't move *focus* there unless the element has `tabindex="-1"`.

```html
<!-- The link -->
<a href="#main-content">Skip to main content</a>

<!-- The target — tabindex makes it programmatically focusable -->
<main id="main-content" tabindex="-1">
```

One more failure mode: the skip link exists in the HTML but is styled `display: none` unconditionally, so it never shows at all. It should be visually hidden with `sr-only`-style CSS and only become visible on `:focus-visible`.

## Custom components that eat keystrokes

Dropdown menus, accordions, tab panels, date pickers — if a component was built from scratch using `<div>` and `<span>` elements, there's a reasonable chance it handles mouse events and nothing else. I Tab into it, the component gets focus, and then I'm stuck: Enter doesn't activate it, the arrow keys don't move through it, Escape doesn't close it.

The quickest diagnostic: open Chrome DevTools, switch to the Accessibility panel, and inspect the focused element. If the role is `generic` or the element has no accessible name, that's why keyboard users can't operate it.

The proper fix is to use the right native element (a `<button>` for anything you click to trigger an action, a `<select>` for a simple list of choices). When a native element isn't suitable, the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) documents exactly which keyboard interactions each widget pattern requires.

## Interactive elements missing from the tab order

I open a data table. There are row-level action buttons — edit, delete, view — but pressing Tab skips all of them. The buttons are there visually, but they have `tabindex="-1"` hardcoded, or they're `<div>` elements with click handlers and no `tabindex="0"`.

Counterintuitively, I also see the reverse: elements with `tabindex="2"` or higher that break the natural document tab order and send focus jumping around unpredictably.

The rule is simple. Use native interactive elements (`<a>`, `<button>`, `<input>`, etc.) and they're in the tab order automatically. If you must use a non-interactive element as a control, add `tabindex="0"` — never a positive integer. Remove `tabindex="-1"` from anything that should be reachable.

## Focus indicators removed by CSS reset

```css
*:focus {
  outline: none;
}
```

This line, or a variant of it, appears in a shocking number of stylesheets. It removes the browser's default focus ring from every element on the page. The intent is usually to get rid of the outline that appears on click for mouse users. The result is that keyboard users have no visible indication of where they are.

The fix since 2022 is straightforward: target `:focus-visible` instead of `:focus`. Browsers only apply `:focus-visible` when they determine the user is navigating by keyboard, so click-triggered outlines disappear naturally without you having to suppress them globally.

```css
/* Remove for mouse, keep for keyboard */
:focus:not(:focus-visible) {
  outline: none;
}

:focus-visible {
  outline: 3px solid var(--color-gold);
  outline-offset: 3px;
}
```

Style the ring to match your brand — just keep it at least 3px wide and high-contrast enough to be visible on whatever background it appears against.

## The common thread

Every one of these failures has the same root: the component was built and tested with a mouse. Adding keyboard support after the fact is harder than building it in from the start, which is why I push for accessibility to be part of the definition of done on every interactive feature, not a separate QA pass at the end.

If you want to run a quick audit on your own site, open it in a browser, disconnect your mouse, and try to complete one full user flow — sign up, make a purchase, fill out a form — using only Tab, Shift+Tab, Enter, and Escape. Where you get stuck is where your keyboard users get stuck.
