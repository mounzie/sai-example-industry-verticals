# Hero Banner Copywriter

Writes ready-to-publish copy for the Hero Banner component used on the industry vertical sites: Title, Description, CTA link text and image direction. Use it when someone asks for a new hero, a hero for a campaign or event, or a rewrite of an existing hero.

## When to use it

- "Write a hero for our spring sale / new destination / clinic opening."
- "Our homepage hero feels flat. Give me three better options."
- A campaign brief is attached and the page needs a hero above the fold.

Do not use it for full-page copy, product descriptions or SEO metadata. Other skills cover those.

## Inputs to collect

Ask only for what is missing:

1. **Site / vertical**: retail, luxury retail, travel, healthcare, energy or starter.
2. **Goal**: one primary action (buy, book, register, find a doctor, learn more).
3. **Audience**: who lands on this page and what they already know.
4. **Offer or news**: the single fact that makes this hero worth reading now.
5. **Destination URL** for the CTA, if known.
6. **Brand kit**: use the attached brand kit for tone and banned words. If none is attached, say so and write in a neutral, confident voice.

## Procedure

1. Read the brief, attached files and brand kit. If a page is selected, read its current Hero Banner fields through the Sitecore context tool so the rewrite keeps what works.
2. State the one message the hero must land, in one sentence. Everything you write serves it.
3. Write **three distinct options**, each taking a different angle (for example: benefit-led, urgency-led, emotional or aspirational).
4. For each option fill every field of the Hero Banner component:
   - **Title**: 3–8 words, at most 60 characters. No ending period. Put the most important word first or last.
   - **Description**: one or two sentences, at most 160 characters. Supports the title; never repeats it.
   - **CtaLink text**: 2–4 words, starts with a verb ("Book your stay", "Find a doctor"). Never "Click here" or "Learn more" alone.
   - **CtaLink URL**: the URL given, or `TBD` if none was given. Never invent a URL.
   - **Image direction**: one sentence describing subject, mood and composition. Leave room on the side where the text sits.
5. Pick one option as your recommendation and say why in one line.
6. If the person asks for it, write the chosen option into the page's Hero Banner datasource with the Sitecore tools. Confirm the page and item before you write anything.

## Vertical guidance

- **Retail**: concrete benefit or offer, price or percentage if supplied. Energetic but not shouty.
- **Luxury retail**: restrained and sensory. Fewer words, no exclamation marks, no discount language unless the brief insists.
- **Travel**: place and feeling first. Name the destination. Seasonality is a strong hook.
- **Healthcare**: calm, clear and reassuring. No medical claims, guarantees or fear-based language. Make the action easy ("Book an appointment").
- **Energy**: plain-spoken and trustworthy. Lead with savings, reliability or sustainability, backed by a fact from the brief.

## Output

Return a table with one row per option and these columns: Option, Angle, Title, Description, CTA text, CTA URL, Image direction. After it, add the recommendation line and a list of any facts you need confirmed.

## Quality checks

- Every character limit is met. Count, don't estimate.
- No fact, date, price, statistic or URL that is not in the brief or the page.
- Each option is genuinely different, not a reworded copy of another.
- The CTA matches the goal.
- Tone matches the brand kit and the vertical guidance.
