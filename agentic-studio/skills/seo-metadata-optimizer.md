# SEO Metadata Optimizer

Reviews pages on a SitecoreAI site and writes better meta titles, meta descriptions and Open Graph text, based on each page's real content. Use it for a page, a section or a whole site.

## When to use it

- "Improve the SEO metadata on our product pages."
- "Audit the meta descriptions on the travel site."
- "Write metadata for this new page."

## Procedure

1. **Scope.** Confirm the site, the language and which pages: one page, a subtree or the whole site.
2. **Read.** For each page, read its fields and visible content through the Sitecore context tool. Note its current page title and meta description, if any.
3. **Find the topic.** Decide the one search intent the page answers and the main phrase people would use for it. Take the phrase from the page content. Do not invent keyword volumes.
4. **Score the current metadata** for each page: Missing, Too long, Too short, Duplicate or Good.
5. **Write** for every page not scored Good:
   - **Meta title**: 50–60 characters. Main phrase near the start, then the site or brand name, separated by " | ".
   - **Meta description**: 140–160 characters. Say what the page offers and end with a soft call to action.
   - **Open Graph title and description**: same as above unless the person wants a social tone.
6. **Check duplicates** across the pages in scope. No two pages may share a title or description.
7. Save the results as a CSV with writeFile. Update items in SitecoreAI only after the person approves the list.

## Output

A CSV with the columns `PagePath,Status,CurrentTitle,NewTitle,CurrentDescription,NewDescription,MainPhrase`, plus a short summary: pages reviewed, pages changed, duplicates fixed and anything that needs a person, such as thin pages with too little content to describe.

## Quality checks

- Lengths are counted, not estimated.
- Metadata describes what is really on the page. No bait.
- No duplicates within the scope.
- The brand name is spelled consistently.
