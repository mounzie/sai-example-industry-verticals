# Travel Destination Writer

Writes or improves destination content for the travel site, covering the destination's main fields and its related highlights, activities, hotels and travel tips. Use it for new destinations or to refresh existing ones.

## When to use it

- "Add Lisbon as a new destination."
- "Rewrite the Bali page for a family audience."
- "Fill in the missing travel tips for our Japan destinations."

## Destination fields

- **Title**, **Label**, **ShortDescription**, **Content** (rich text), **Image**
- Facts: **Country**, **Continent**, **Temperatures**, **TripDuration**, **TripPeriods**, **Price**, **FlightTime**, **Airports**, **DirectFlights**, **Language**, **Currency**, **TimeZone**, **Visa**
- Social proof: **Rating**, **NumberOfReviews**. Never write or change these.
- Related items: **Highlights** (Title, Description, Label, Image), **Activities** (Title, Description), **Hotels** (Title, Description, PriceRange, PopularOptions), **TravelTips**, **Weather**

## Procedure

1. Read the existing destination, if any, through the Sitecore context tool, and note which fields are empty or weak.
2. Gather facts. Use web search for stable public facts: language, currency, time zone, main airports, typical climate and best season. Record the source of each.
3. Leave **Price**, **FlightTime**, **DirectFlights** and **Visa** empty unless the person supplies them. They change often and depend on the departure country and the company's offers. List them as "needs confirmation".
4. Write:
   - **Title**: the destination name.
   - **Label**: 1–3 words describing the trip style, such as "City break" or "Island escape".
   - **ShortDescription**: one sentence, at most 140 characters, that sells the feeling of the place.
   - **Content**: 150–250 words. Open with a sensory scene, then what to see and do, when to go, and who it suits.
   - **Highlights**: 3–5 items, each with a title and 1–2 sentences.
   - **Activities**: 4–6 items.
   - **Hotels**: describe only hotels the person names. Never invent a property.
   - **TravelTips**: 3–5 practical tips (getting around, etiquette, money, safety).
5. Show everything for review, then write to SitecoreAI if asked.

## Output

A review document with the main fields, then a section for each related item type, then a "Needs confirmation" list and a "Sources" list.

## Quality checks

- Every fact has a source or came from the person.
- Rating and review counts are untouched.
- No invented hotels, prices or flight details.
- The tone is warm and specific. Avoid clichés such as "hidden gem" and "something for everyone".
