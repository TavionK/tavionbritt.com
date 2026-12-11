---
title: "From building features to fixing barriers"
dek: "The moment I realized accessibility wasn't a checklist — and what I changed about how I work."
pubDate: 2024-09-10
series: "A Coder's Journey"
readTime: 5 min read
---

There's a version of learning accessibility that goes like this: you read the WCAG guidelines, you add `alt` attributes to your images, you run Lighthouse, you get a 100. Done.

That was me for a while. I understood accessibility in the same way I understood SEO — a set of technical requirements to satisfy before shipping. Use semantic HTML. Add ARIA labels. Pass the automated check. Move on.

The shift happened on a client project about a year into my career.

## The moment I noticed

I was building a dropdown navigation component. Custom, from scratch — a `<div>` with click handlers, CSS transitions, the works. It looked exactly like the design. It worked perfectly with a mouse.

I ran axe DevTools out of habit. Zero issues. I was about to merge when something made me try using it with just the keyboard.

I could Tab to the parent link. I could not get inside the dropdown at all. The submenu links — four of them, including the primary product page — were unreachable unless you used a mouse.

Axe hadn't caught it because there was no ARIA violation, no missing label, no measurable contrast failure. The component was just functionally invisible to keyboard navigation. And since the client's analytics showed about 3% of their users navigating by keyboard, that meant roughly 1 in 30 visitors couldn't access a core section of the site.

I fixed it. But it changed how I thought about the work.

## What I started doing differently

The first thing I changed was how I tested. I started every interactive component review with a keyboard pass — literally unplugging my mouse — before I ran any automated tool. axe and Lighthouse are good at catching what they're built to catch. They're not substitutes for using the thing.

The second thing: I started reading the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) when building custom components, not after. The APG documents the expected keyboard behavior for every common widget pattern. A disclosure widget behaves differently from a menu button. A combobox has different Tab behavior than a listbox. Getting that right from the start is faster than retrofitting it.

The third thing was slower: I got better at understanding *why* a barrier exists before I fixed it. The root cause of the dropdown failure wasn't a missing ARIA attribute — it was that the component was modeled entirely on mouse interaction. The fix wasn't to sprinkle in some keyboard handlers; it was to rethink the interaction model from scratch.

## The tools that changed my workflow

I spend a lot of time in the **Firefox Accessibility Panel**. It shows the full accessibility tree alongside the DOM, lets me inspect computed accessible names and roles, and updates as I interact with the page. Chrome's accessibility tools are good too, but Firefox's implementation feels more complete for the kind of exploratory audit work I do.

**axe DevTools** is my baseline scan. I run it on every page before I call an audit done. Zero issues in axe is a necessary condition, not a sufficient one — it catches maybe 30-40% of real-world issues. But it's fast, it has no false positives, and it documents issues in a format I can hand to a developer or a client with clear remediation steps.

For color contrast, I keep the macOS color picker on my dock. I use it to sample colors from screenshots, designs, and gradients that automated tools can't evaluate.

**VoiceOver on macOS** is my screen reader of choice for testing, mostly because it's always there. I use it in conjunction with Safari (which has the tightest integration on Mac) and test the golden path: can I navigate to this page, understand its structure, and complete its primary action without a mouse and without seeing the screen?

## Where I'm going from here

I want to be the person on a team who makes accessibility not feel like a tax. The version of this work I find most useful isn't the one that produces a 50-item audit report and hands it to developers — it's the one that gets into the design and planning phases early, asks the right questions before the wrong components get built, and helps teams develop the intuitions to catch barriers on their own.

That means writing about what I find. It means being specific about the failure modes, the tools, the fixes. It means making the knowledge transferable, not just demonstrating that I have it.

That's what this series is for. I'll keep updating it as I learn things that feel worth writing down.
