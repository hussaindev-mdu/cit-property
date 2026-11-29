# CIT Property Developer — Website

Marketing website for **CIT Property Developer** and its featured project, **Neerora Township** (Guduvancherry, Tamil Nadu).

Built with React 19, Vite, React Router (HashRouter), Tailwind CSS 4, Framer Motion and Lucide icons. Deploys to GitHub Pages.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

Requires Node.js 20.19 or newer.

## Configure before launch

Everything you need to change lives in **`src/data/siteConfig.js`**:

| Setting | What it does |
| --- | --- |
| `contact.phone`, `contact.email`, `contact.address`, `contact.hours` | Shown in the footer, contact page and mobile menu. Empty values stay hidden. |
| `contact.whatsapp` | Digits with country code, e.g. `919876543210`. Turns the floating button and the contact-page card into WhatsApp chats. Until it is set, the floating button opens the Contact page. |
| `form.endpoint` | URL that accepts a JSON `POST` (Formspree, Web3Forms, Getform or your own API). Receives **contact enquiries and brochure-download leads**. Without it, brochure leads are not recorded anywhere. |
| `social.*` | Instagram / Facebook / LinkedIn / YouTube URLs for the footer. |
| `map.embedUrl`, `map.linkUrl` | Currently show the Guduvancherry locality. Replace with the exact project pin. |
| `siteUrl` | Public URL, used for Open Graph links. |

Project content (villas, floor plans, specifications, gallery) is in `src/data/projects.js`; amenities in `src/data/amenities.js`; location data in `src/data/location.js`. To add a project, append an object to `projects` in `projects.js`.

### Brochure download

The brochure PDF is at `public/brochure/neerora-township-brochure.pdf`. Visitors give their name, phone and email before downloading; the details are sent to `form.endpoint`. To replace the brochure, overwrite that file (keep the name) or update `brochure.file` in `siteConfig.js`.

The form is a lead-capture step, not access control: the PDF is a public file, so anyone with its direct link can open it.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to `https://<user>.github.io/<repo>/`.

The site uses a relative base path (`base: './'` in `vite.config.js`) and hash-based routes (`/#/about`), so it works under any repository name or a custom domain without changes.

## Structure

```
src/
  assets/        brand logos, home hero, Neerora images, floor plans, keyplan
  components/    Navbar, Footer, Button, Glass*, Lightbox, ImageGallery, BrochureModal, …
  context/       BrochureContext (opens the brochure modal from any button)
  data/          siteConfig, projects, amenities, location
  hooks/         usePageMeta (per-page title, description and Open Graph tags)
  layouts/       MainLayout
  lib/           leads (form submission helper)
  pages/         Home, About, Projects, NeeroraTownship, Amenities, Location, Contact, NotFound
  sections/      homepage and project-page sections
  styles/        index.css (brand tokens and the Liquid Glass system)
```

Images are artist's impressions taken from the Neerora Township brochure. Floor plans, villa details and specifications are reproduced as printed in the brochure.
