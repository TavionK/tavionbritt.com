---
title: "Why 4.5:1 isn't enough: contrast for real users"
dek: "WCAG AA sets a floor, not a ceiling. I test beyond the minimum and here's why it matters."
pubDate: 2024-10-02
series: Accessibility
readTime: 6 min read
---

4.5:1. That's the contrast ratio WCAG 2.1 AA requires for normal-sized text. Pass that number and most auditing tools give you a green checkmark. Ship it, done.

Except it's not done — not for everyone. The 4.5:1 threshold was derived from studies on people with 20/40 vision under ideal conditions. It's a reasonable minimum for a legal baseline. It's a poor target for a site you actually want people to be able to read.

Here's what I think about when I'm looking at contrast beyond the pass/fail number.

## What 4.5:1 actually looks like

Open your browser's color picker and find a gray that passes AA against white. `#767676` is the classic example — exactly 4.5:1 on white. Stare at it on a paragraph of body text for thirty seconds.

It's readable. It's also noticeably more effortful than black text on white (21:1). Now imagine reading it with a screen in direct sunlight, or on a laptop with a cheap panel, or while your eyes are tired at the end of a long day, or with mild contrast sensitivity from early cataracts or diabetic retinopathy.

The minimum is called a minimum for a reason. I aim for 7:1 (AAA) on body copy wherever the design allows it. Not because clients require it — most don't — but because it costs nothing and benefits a lot of real people.

## The cases WCAG doesn't cover well

WCAG defines contrast as a ratio between two flat colors. Real UIs are more complicated.

**Large text gets a lower threshold (3:1 for ≥18pt or ≥14pt bold).** This is scientifically sound — larger letterforms are easier to read at lower contrast. But I still see 24px bold headings in a 2.8:1 gray that technically passes, looks washed out, and fails anyone with low vision.

**Placeholder text in form inputs** is exempt from contrast requirements in WCAG 2.1 because it's considered "inactive UI." In practice, a lot of users read placeholder text as the label, especially when the actual label disappears on focus. I test placeholder contrast regardless.

**Disabled states** are explicitly excluded — WCAG says disabled controls don't need to meet contrast requirements. I disagree with the reasoning here. If a button is visually present, some users will try to interact with it and need to understand what it does. I keep disabled text at or above 3:1 and add a visible affordance (cursor, tooltip) that explains *why* it's disabled.

## Text over images and gradients

A product hero with white text over a full-bleed photo. A card with a text overlay on a user-uploaded image. A gradient background behind a headline.

These are the cases automated tools miss entirely, because automated tools compare two colors and your background isn't one color — it shifts across the text.

My approach: I sample the background color directly beneath the text at the lightest point (for dark text) or darkest point (for light text) using the macOS color picker. That's the worst-case ratio. If that passes, everything else across the gradient is better.

For user-generated content — profile banners, custom backgrounds — I enforce a semi-transparent scrim between the image and the text at the CSS level. `background: rgba(0,0,0,0.5)` underneath white text turns any image into a readable combination.

## Testing tools and what they miss

I use three things in combination:

**axe DevTools** catches flat-color contrast failures reliably and is part of my standard audit workflow. Zero false positives in my experience, but it won't catch gradients, images, or components that calculate their colors in JavaScript.

**Firefox Accessibility Panel** has a contrast ratio display that updates in real time as I hover over elements. I use this for the manual checks axe can't automate.

**APCA** (Advanced Perceptual Contrast Algorithm) is the contrast model proposed for WCAG 3.0. It accounts for font size and weight, polarity (light-on-dark vs. dark-on-light), and uses a different perceptual model than the current WCAG ratio. I reference it when I'm making judgment calls on edge cases. For now it's advisory, not required.

## The conversation with designers

Contrast failures that land in my audit report almost always originated in a design file that wasn't checked before dev. The fix is upstream: I ask design teams to run a contrast check as part of their own review, the same way they'd check for consistent spacing or type scale.

The easiest intervention is a Figma plugin — I use Stark — that shows contrast ratios inline as you work. Getting the check into the design phase means it costs a conversation, not a rework ticket.

Contrast is one of the highest-leverage accessibility improvements you can make. It benefits people with low vision, people on cheap or sun-washed displays, aging users, and frankly everyone reading in a suboptimal context. The 4.5:1 floor is a starting point. Build from there.
