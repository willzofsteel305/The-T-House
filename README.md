# the-vision

Static pharmacy education website for **The T house**, built with HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Structure

- `index.html`, `about.html`, `contact.html`, `health-library.html`, `health-entry.html`, `academy.html`, `health-tools.html`, `resources.html` — site pages
- `404.html` — custom not-found page for GitHub Pages
- `assets/css/` — shared styling and the pharmacy theme
- `assets/js/` — shared and page-specific scripts, including health library search, guide rendering, calculators, symptom navigation, and article data
- `assets/images/` — favicon, profile, and social preview image assets
- `assets/js/health-data.js` — source of truth for general condition, medicine, and wellness articles; general condition guides include assessment prompts, differentials, red flags, safety-netting, NICE-linked stepped medication pathways, dose examples, drug actions/adverse effects, monitoring and follow-up; medicine guides cover common adult indication-specific doses, kidney/liver impairment, pregnancy/breastfeeding, adverse effects, monitoring, and BNF/eMC references
- `assets/js/pom-medicine-data.js` — prescription-only medicine catalogue grouped into cardiovascular, diabetes/endocrine, mental-health/neurological, respiratory, gastrointestinal, musculoskeletal, liver, kidney and skin categories, with mechanisms of action, indication notes, counselling, cautions and BNF/eMC links
- `assets/js/otc-data.js` — source of truth for common OTC condition and medicine learning guides, including pharmacy-supply context, brand/formulation-specific dose examples, contraindications and links to current medicine information
- `assets/js/otc-condition-data.js` — source of truth for OTC condition assessment guides and safety-netting, with linked OTC Consult and NHS references
- `assets/js/pharmacy-first-data.js` — source of truth for the seven NHS Pharmacy First clinical pathways, including age eligibility, consultation checks, stepwise dose/formulation/duration summaries, pregnancy-specific choices, counselling and referral triggers; verify all supply against current signed PGDs and NICE guidance
- `assets/js/antibiotics-data.js` — source of truth for common primary-care antibiotic learning guides, with indication-specific adult and child doses, formulations, durations, adverse effects, counselling, safety-netting and NICE references; confirm every regimen against current local guidance and product information

## Local usage

This is a static site, so you can run it with any static file server.

Example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Updating care information

Use `health-library.html` to search health and OTC guides by condition, medicine, symptom, or wellness topic. Each result links to a shareable guide rendered by `health-entry.html`. The `academy.html` page has introductory lessons and practice cases; `health-tools.html` contains educational calculators (including an alcohol-units estimate), a library-grounded guide finder, and a non-diagnostic symptom navigator; `resources.html` links to the BNF and its Treatment Summaries, NICE Clinical Knowledge Summaries (CKS), eMC, Stockley’s Interactions Checker, OTC Consult and external support services. OTC condition guides combine linked OTC Consult, CKS and BNF Treatment Summary references where relevant and include symptom-based clues to distinguish differential diagnoses, first- and second-line OTC options, age/formulation-specific example doses, contraindications, counselling and referral points. Source scope and age groups vary, and not every condition has a dedicated BNF summary. Keep dose examples clearly scoped by age and formulation, link to current authoritative resources and product information, and do not present educational content as personalised advice. Always check current OTC Consult guidance, the BNF, eMC, NHS guidance and product leaflet before using medicine information in practice.

The health tools run entirely in the browser. The educator matches questions to existing articles and does not use a generative AI service. Calculator inputs and navigator answers are not stored or sent to a service. The alcohol calculator uses the UK units formula (volume in ml × ABV ÷ 1,000) and compares the amount entered with the UK 14-unit weekly guideline; it is an estimate, not a personal limit or a safe-drinking threshold. User accounts and health tracking are not implemented.

## Contact form behavior

`contact.html` submits site feedback directly to Formspree without opening an email app; it is not a clinical advice channel:

- validates required fields client-side
- includes a honeypot field + minimum submit delay as lightweight spam protection
- routes each selected inbox to its own Formspree endpoint
- reports success and failure states in-page
- lists the site feedback email as a direct `mailto:` link

The endpoint IDs are configured in `assets/js/contact.js`. Each Formspree form must be active and configured to deliver to its corresponding verified inbox.

## Deployment notes

- Built for GitHub Pages relative paths.
- Keep images inside `assets/images/`.
- The site uses relative paths for GitHub Pages.

## Quick manual QA checklist

- Verify all footer links resolve (no `#` placeholders)
- Verify navigation and internal links
- Search for a condition, OTC medicine, symptom, and wellness topic in the health library
- Check academy category links and reveal a case-study answer
- Test each calculator with ordinary values and boundary/invalid values
- Try a cough pathway in the symptom navigator and a medicine question in the guide finder
- Verify resource links open the intended organisation
- Verify contact form validation and status feedback
- Verify `404.html` renders on unknown routes
