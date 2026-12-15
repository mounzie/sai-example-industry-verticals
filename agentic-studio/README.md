# Agentic Studio skills

Custom skills for SitecoreAI Agentic Studio, written for the industry vertical sites in this repository. Each file in `skills/` is one skill: a single Markdown body with an H1 title and no frontmatter, so it can be uploaded as is.

## Add a skill to Agentic Studio

You need a Builder license.

1. In SitecoreAI, open **Agentic** and click **Settings** in the left sidebar.
2. Click **Skills**.
3. Either click **Upload MD** and choose a file from `skills/`, or click **Create skill** and paste the file's contents into the content editor.
4. Fill in the name, description and tags from the table below, and set the visibility.
5. Save.

Once saved, a skill can be selected in chat, assigned to a standard agent, or given to a subagent through an **Invoke agent** action in a workflow agent. Most of these skills read and write site content, so enable the **Marketer MCP** tools alongside them.

## Skills

| File | Name | Description | Tags |
|---|---|---|---|
| `hero-banner-copywriter.md` | Hero Banner Copywriter | Writes three Hero Banner options (title, description, CTA, image direction) for a campaign, event or page refresh. | copy, hero, campaign |
| `sitecoreai-page-builder.md` | SitecoreAI Page Builder | Plans, gets approval for, creates and fills a new page from the site's existing components. | pages, build, marketer-mcp |
| `product-description-writer.md` | Product Description Writer | Writes product titles and short and long descriptions for retail and luxury retail from real specifications. | retail, luxury, products |
| `travel-destination-writer.md` | Travel Destination Writer | Writes destination content with highlights, activities and travel tips, and flags facts that need confirmation. | travel, destinations |
| `healthcare-doctor-profile.md` | Healthcare Doctor Profile Writer | Writes patient-friendly doctor profiles from source material under strict compliance rules. | healthcare, doctors, compliance |
| `seo-metadata-optimizer.md` | SEO Metadata Optimizer | Audits pages and writes meta titles, meta descriptions and Open Graph text, returned as a CSV. | seo, metadata, audit |
| `content-brand-review.md` | Content and Brand Review | Reviews pages against the brand kit and a quality checklist, and reports graded issues with fixes. | review, brand, quality |

## Notes

- Field names in the skills match the components in `industry-verticals/` (for example `DestinationFields` in `travel/src/types/destination.ts` and `Product` in `retail/src/types/products.ts`). If you rename fields, update the skills too.
- Every skill that writes to SitecoreAI asks for approval first and never invents prices, dates, URLs or people's details.
