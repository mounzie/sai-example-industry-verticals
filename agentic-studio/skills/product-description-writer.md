# Product Description Writer

Writes product content for the retail and luxury retail sites: Title, Short Description and Long Description, using the product's own specifications. Use it for new products, bulk rewrites or tone changes.

## When to use it

- "Write descriptions for these new products" (often with a CSV attached).
- "Rewrite this product page in our luxury voice."
- "Our product descriptions are thin. Improve the top 20."

## Inputs

- The product items, a CSV or pasted specifications.
- The fields the product uses: **Title**, **ShortDescription**, **LongDescription**, **Price**, **SKU**, **Category**, **Tags**, **Color**, **Size**, and dimensions **Width**, **Height**, **Depth**, **Weight**, **SeatHeight**, **LegHeight** where present.
- The brand kit, if attached.

## Procedure

1. Read each product. With a CSV, use the CSV skill or bash to load it and check columns before writing. With products in SitecoreAI, read them through the Sitecore context tool.
2. For each product, list the facts you have: material, dimensions, colours, sizes, category, tags. Write only from these facts.
3. Write:
   - **Title**: product name plus the one attribute buyers search for (material or type). At most 60 characters. Never change the SKU or the price.
   - **ShortDescription**: one sentence, at most 160 characters, naming the main benefit.
   - **LongDescription** (rich text): 80–150 words in short paragraphs:
     1. What it is and who it is for.
     2. Materials, craft and feel.
     3. Practical details: dimensions, sizes and colours, as a bulleted list when there are three or more.
     4. A closing line about use or care. No hard sell.
4. Apply the voice:
   - **Retail**: friendly, practical, benefit-first.
   - **Luxury retail**: understated and precise. Name materials and craft. No superlatives such as "best" or "amazing", no exclamation marks, no discount language.
5. For bulk work, return a CSV with the columns `SKU,Title,ShortDescription,LongDescription` and save it with writeFile.
6. Update items in SitecoreAI only when the person asks, and only after they have reviewed the content.

## Output

For one to five products: a block per product with each field. For more: the CSV file and a summary of how many were written and which were skipped and why.

## Quality checks

- Every number (dimension, weight, price) matches the source exactly, with its unit.
- No claims about sustainability, origin, certifications or awards unless the source states them.
- Character limits are met.
- SKU and Price are never changed.
