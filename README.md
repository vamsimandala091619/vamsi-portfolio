# Vamsi Yadav — Personal Portfolio (upgraded)
This version refreshes the portfolio with an editorial charcoal-and-mint design, animated portrait layout, scroll progress, section reveals, interactive cards, active navigation, theme switch and back-to-top control, while retaining the original content, with a circular portrait, résumé link, social links, project screenshots, certificates, refreshed skill icons, WhatsApp, theme switch, accessible motion, freelance services and a contact form with service selection.

## 1. Preview
Extract this ZIP, then open index.html. The theme switch, navigation and scrolling work locally. The photo and screenshots appear automatically once the files below exist.

## 2. Add your personal files
Your uploaded portrait and résumé are already included. Add any remaining files to the assets folder using these exact names:
- profile-photo.webp
- resume.pdf
- foodkart-1.webp
- foodkart-2.jpg (optional)
- foodkart-3.jpg (optional)
- The HackerRank SQL (Advanced) certificate is already included.
- The five uploaded certificates are already included as WebP images.

## 3. Add your links
Open portfolio-config.js using Notepad. Fill in the empty values in quotation marks. Leave the commas, other punctuation and property names intact.
- email: your public professional email (configured)
- linkedIn: your existing profile URL is already present; verify it is correct
- github: your GitHub profile URL (configured)
- whatsapp: country code and phone number (configured). Leave blank to hide the button.
- calling: your public calling number (configured, same as WhatsApp).
- instagram: your Instagram profile URL (configured).
- resume: "assets/resume.pdf" after adding the actual PDF
- foodkartLive: already set to https://foodkart-vamsi.netlify.app/
- foodkartCode: the project's real repository URL, if public
- certificates.sql: public verification URL or the corresponding assets PDF path
- contactEndpoint: optional HTTPS Formspree form endpoint; leave blank to use an email-app handoff once email is provided

The contact form cannot directly deliver email on GitHub Pages without a third-party form endpoint. It opens the visitor's email app as an alternative; no false success message is shown. Do not paste private keys, passwords or secrets into this configuration.

## 4. Upload to your existing repository
Your downloaded repository ZIP contained an inner ZIP rather than the individual web files. Extract this new ZIP first. Upload its CONTENTS directly to your vamsi-portfolio repository root (not the ZIP and not a containing folder). The root must contain index.html, style.css, script.js, portfolio-config.js and the assets folder. README.md is optional.
On GitHub, select Add file > Upload files, drag the extracted files and folder, and commit changes. A desktop folder drag generally preserves the assets path. Keep Settings > Pages set to main and / (root). You do not need a new repository. If desired, delete the old nested ZIP after verifying the new version.

## Review before publishing
Check your education/CGPA and Foodkart status inherited from the original portfolio, the LinkedIn URL, both certificate names and the actual credential links. Missing links are disabled rather than sending visitors to fake URLs. The portrait shows initials if the photo is missing; the main project screenshot shows a coming-soon placeholder. Optional empty gallery images are hidden. Only add files and contact information you're comfortable publishing.

The website CGPA is updated to 7.5. Your previously uploaded resume PDF is unchanged; check its CGPA separately. Review the five certificate images for public identifiers before publishing; visitors can view them in full.

FoodKart is labeled as the B.Tech Mini Project; NEXORA AI is labeled as the ongoing B.Tech Main Project, with the supplied screenshot and technology stack. No live demo URL has been supplied for NEXORA AI.
