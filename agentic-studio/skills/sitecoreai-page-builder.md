# SitecoreAI Page Builder

Plans and creates a new page on an industry vertical site from components the site already has, then fills each component with content. Use it when someone wants a new landing page, campaign page, article or detail page built in SitecoreAI.

## When to use it

- "Create a landing page for our summer campaign on the travel site."
- "Build an article page from this copy."
- "Set up a page for the new clinic location."

## Procedure

1. **Confirm the site.** List the sites with the Sitecore tools and confirm the target site and language with the person. Never guess between sites.
2. **Pick the parent and template.** Find where similar pages live in the site tree, then use the template those pages use. Show the person the planned path, for example `/Home/Campaigns/Summer-2027`, before creating anything.
3. **Plan the layout.** Propose an ordered list of components, chosen only from the components available on the site and allowed in the target placeholder. Read the allowed components for the placeholder before proposing. A typical landing page is:
   1. Hero Banner
   2. Features or Content Block
   3. A listing or selected-items component for the vertical (see below)
   4. Promo
   5. Subscribe or Contact Form, if the site has one
4. **Write the content** for each component's fields. Use the brief, attached files and the brand kit. Keep a field empty rather than invent facts.
5. **Get approval.** Show the page path, template, component order and all field content in one review. Wait for a clear yes.
6. **Create.** Create the page, add the components in order, create or set their datasources, and fill the fields.
7. **Verify.** Read the page back, list the components and their datasources, and give the person the preview link.

## Components by vertical

Use only components the site really has. These are the vertical-specific ones in this solution:

- **Retail**: Product Listing, Selected Products, All Products Carousel, Offers, Reviews, Article Listing, Selected Articles, Subscribe, Contact Form, Breadcrumb.
- **Luxury retail**: Product Listing, Selected Products, Offers, Social Feed, Page Header.
- **Travel**: Destination Listing, Selected Destinations, Deals, Item Finder, Article Listing, Selected Articles, Subscribe.
- **Healthcare**: Doctors Listing, Doctor Details, Reviews.
- **Energy**: Grid Status Gauge, Grid Demand, Grid Conditions, Article Listing, Selected Articles.
- **All**: Hero Banner, Features, Content Block, Promo, Rich Text, Title, Image, Link List, Column Splitter, Row Splitter, Section Wrapper, Container.

## Output

A short summary with the page path and preview link, a table of components (order, component, datasource item, fields filled), and a list of anything left for a person to finish, such as images to upload or facts to confirm.

## Quality checks

- Nothing is created or changed before the person approves the plan.
- Every component was allowed in its placeholder.
- No invented prices, dates, statistics, doctor names or URLs.
- The page was read back after creation and matches the approved plan.
