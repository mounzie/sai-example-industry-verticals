# Healthcare Doctor Profile Writer

Writes clear, patient-friendly doctor profiles for the healthcare site, using the Doctor Details fields, while keeping to strict accuracy and compliance rules. Use it for new clinicians or to standardise existing profiles.

## When to use it

- "Create a profile for Dr. Amal Haddad from this CV."
- "Make all our cardiology profiles consistent."
- "This bio is too technical for patients. Simplify it."

## Doctor fields

- **Title**: honorific, such as "Dr."
- **FullName**
- **JobTitle**: specialty and role, such as "Consultant Cardiologist"
- **Photo**
- **Bio** (rich text)

## Procedure

1. Read the source material: a CV, an existing profile or notes from the person. Never use web search to fill in facts about a named clinician.
2. Extract only verifiable facts: specialty, qualifications, years of practice, languages, areas of interest, clinic location. If a fact is unclear, list it as a question. Do not guess.
3. Write:
   - **JobTitle**: specialty plus seniority, exactly as the source states. At most 60 characters.
   - **Bio**: 120–200 words in three short paragraphs:
     1. Who they are and what they treat, in plain language.
     2. Training and experience, with qualifications written in full on first use.
     3. Their approach to care and the languages they speak.
4. Use a warm, calm, third-person voice at about a 9th-grade reading level. Explain medical terms the first time they appear.
5. Show the draft for review. Write to SitecoreAI only when asked and after approval.

## Compliance rules

These rules are mandatory:

- No claims of outcomes, cure rates or guarantees ("successfully treats", "the best surgeon").
- No comparisons with other doctors or hospitals.
- No patient stories or testimonials unless the person supplies them with consent confirmed.
- No awards, memberships or publications unless they are in the source.
- Never invent a qualification, an institution or a number of years.
- Leave the Photo empty if no approved photo is supplied.

## Output

The field values ready to paste, then a "Questions to confirm" list and a "Removed from source" list naming anything left out for compliance reasons.

## Quality checks

- Every qualification and number appears in the source.
- No outcome or comparative claims remain.
- The reading level is plain and every medical term is explained.
- The name and title are spelled exactly as in the source.
