# the-vision

Static pharmacy-themed website for **The T house**, built with HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Structure

- `index.html`, `about.html`, `projects.html`, `contact.html`, `health-library.html`, `health-entry.html`, `academy.html`, `health-tools.html`, `resources.html` — site pages
- `404.html` — custom not-found page for GitHub Pages
- `assets/css/` — shared styling and the pharmacy theme
- `assets/js/` — shared and page-specific scripts, including health library search, guide rendering, calculators, symptom navigation, and article data
- `assets/images/` — favicon, profile, and social preview image assets
- `data/projects.json` — source of truth for project cards
- `assets/js/health-data.js` — source of truth for condition, medicine, and wellness articles

## Local usage

This is a static site, so you can run it with any static file server.

Example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Updating care information

Use `health-library.html` to search the health library by condition, medicine, symptom, or wellness topic. Each result links to a shareable guide rendered by `health-entry.html`. The `academy.html` page has introductory lessons and practice cases; `health-tools.html` contains educational calculators, a library-grounded guide finder, and a non-diagnostic symptom navigator; `resources.html` lists external support services. Update articles in `assets/js/health-data.js`; keep medical content general, link to authoritative resources, and do not present it as a substitute for professional advice.

The health tools run entirely in the browser. The educator matches questions to existing articles and does not use a generative AI service. Calculator inputs and navigator answers are not stored or sent to a service. User accounts and health tracking are not implemented.

## Contact form behavior

`contact.html` submits messages directly to Formspree without opening an email app:

- validates required fields client-side
- includes a honeypot field + minimum submit delay as lightweight spam protection
- routes each selected inbox to its own Formspree endpoint
- reports success and failure states in-page
- lists both email addresses as direct `mailto:` links

The endpoint IDs are configured in `assets/js/contact.js`. Each Formspree form must be active and configured to deliver to its corresponding verified inbox.

## Deployment notes

- Built for GitHub Pages relative paths.
- Keep images inside `assets/images/`.
- The site uses relative paths for GitHub Pages.

## Quick manual QA checklist

- Verify all footer links resolve (no `#` placeholders)
- Verify care page content and internal links
- Search for a condition, symptom, medicine, and wellness topic in the health library
- Check academy category links and reveal a case-study answer
- Test each calculator with ordinary values and boundary/invalid values
- Try a cough pathway in the symptom navigator and a medicine question in the guide finder
- Verify resource links open the intended organisation
- Verify contact form validation and status feedback
- Verify `404.html` renders on unknown routes
