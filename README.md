# AWS Certifications Hub

> **AWS Student Builder Group REC** — Official Certification Portal

A React + Vite single-page application for tracking AWS certifications, exploring career pathways, and following personalized cloud certification roadmaps.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | ^19.2.6 | UI framework |
| Vite | ^8.0.16 | Build tool & dev server |
| Tailwind CSS | ^3.4.19 | Utility-first styling |
| PostCSS | ^8.5.15 | CSS processing |
| ESLint | ^10.3.0 | Linting |

---

## Project Structure

```
aws certifications 2/
├── index.html                        # HTML entry point
├── package.json                      # Dependencies & scripts
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind theme & custom tokens
├── postcss.config.js                 # PostCSS config
├── public/                           # Static assets (served at root)
│   ├── favicon.svg
│   ├── database.png
│   ├── logo.png
│   ├── icons.svg
│   ├── cloud-practitioner.png
│   ├── ai-practitioner.png
│   ├── solutions-architect.png
│   ├── solutions-architect-professional.png
│   ├── developer.png
│   ├── devops-engineer.png
│   ├── cloud-ops.png
│   ├── data-engineer.png
│   ├── machine-learning-associate.png
│   ├── security.png
│   ├── advanced-networking.png
│   └── generative-ai.png
└── src/
    ├── main.jsx                      # React DOM entry point
    ├── App.jsx                       # Root app component
    ├── App.css                       # App-level styles
    ├── index.css                     # Global styles
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    └── components/
        ├── Navbar.jsx
        ├── DashboardHeader.jsx
        ├── PathwaysGrid.jsx
        ├── CertificationRoadmap.jsx
        ├── CertificationModal.jsx
        ├── CertificateDisplay.jsx
        ├── HeroSection.jsx
        └── Footer.jsx
```

---

## App Layout & Routes

This is a **single-page application** with no client-side routing library. Navigation is handled via anchor links (`href="#section-id"`). The full page renders in a single scroll layout.

```
/  (Single Page)
│
├── <Navbar />             → sticky top navigation
├── <DashboardHeader />    → hero stats section
├── <PathwaysGrid />       → certification cards  (#pathways)
│     └── <CertificationModal />  → modal overlay on card click
├── <CertificationRoadmap />      → career path roadmap  (#roadmap)
└── <Footer />             → links and social
```

### Anchor Sections

| Anchor | Section | Component |
|---|---|---|
| `#` (Dashboard) | Welcome / stats overview | `DashboardHeader` |
| `#pathways` | All 12 AWS certifications by tier | `PathwaysGrid` |
| `#roadmap` | Career pathway guide | `CertificationRoadmap` |

---

## Component Reference

### `src/main.jsx`
React DOM entry point. Mounts `<App />` inside `<StrictMode>` into `#root`.

---

### `src/App.jsx`
Root component. Assembles the page layout by composing all top-level components in order. Holds the `studentName` value passed into `DashboardHeader`.

**Props passed down:**
- `studentName` → `DashboardHeader` (currently hardcoded as `"Alex Mercer"`)

---

### `src/components/Navbar.jsx`
Sticky navigation bar with frosted glass effect.

- **Brand:** Logo + "AWS Student Builder Group REC" text
- **Nav links:** Dashboard (`#`), Pathways (`#pathways`), Roadmap (`#roadmap`)
- Responsive: links hidden on mobile (no hamburger menu implemented)

---

### `src/components/DashboardHeader.jsx`
Full-width hero banner with gradient background and animated decorative blobs.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `studentName` | `string` | Displayed in the welcome heading |

**Displays 4 stat cards:**
- Certifications Available: **12**
- Career Pathways: **7**
- Learning Hours: **200+**
- Community Members: **500+**

---

### `src/components/PathwaysGrid.jsx`
Certification library section (`#pathways`). Displays all 12 AWS certifications grouped into 4 tiers.

**State:**
- `selectedCert` — stores the cert code string of the clicked card; drives `CertificationModal`

**Certification Tiers & Items:**

| Tier | Cert Code | Certification Name |
|---|---|---|
| **Foundational** | CCP | AWS Certified Cloud Practitioner |
| **Foundational** | AIP | AWS Certified AI Practitioner |
| **Associate** | SAA | Solutions Architect – Associate |
| **Associate** | DVA | Developer – Associate |
| **Associate** | DEA | Data Engineer – Associate |
| **Associate** | MLA | Machine Learning Engineer – Associate |
| **Associate** | SOA | CloudOps Engineer – Associate |
| **Professional** | SAP | Solutions Architect – Professional |
| **Professional** | DOP | DevOps Engineer – Professional |
| **Specialty** | SEC | Security – Specialty |
| **Specialty** | ANS | Advanced Networking – Specialty |

**Tier color coding:**
- Foundational → Teal (`#005E63`)
- Associate → Light Teal (`#6FB6B3`)
- Professional → Purple (`#7D6A8F`)
- Specialty → Gold (`#E4BC63`)

Clicking a card opens `<CertificationModal>` with the cert's details.

---

### `src/components/CertificationModal.jsx`
Overlay modal that shows detailed info for a selected certification.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `isOpen` | `boolean` | Controls visibility |
| `onClose` | `function` | Callback to dismiss the modal |
| `certCode` | `string` | Key to look up cert details (e.g. `"SAA"`) |

**Supported cert codes:** `CCP`, `SAA`, `SAP`, `SEC`, `ANS`, `DEA`, `DVA`, `DOP`, `SOA`, `MLA`, `MLS`, `DBS`, `AIP`

Each entry surfaces:
- Why the certification is important
- What you will gain
- Exam duration (in minutes)

Dismissable via the ✕ button, clicking the backdrop, or pressing `Escape`.

---

### `src/components/CertificationRoadmap.jsx`
Career pathway guide section (`#roadmap`). Displays 9 role-based certification paths as horizontal step sequences.

**Roadmap Paths:**

| Role | Cert Steps |
|---|---|
| Cloud Engineer | CCP → SAA |
| Cloud Developer | CCP → DVA |
| Junior DevOps | CCP → SOA |
| Cloud Architect | CCP → SAA → SAP |
| DevOps Engineer / SRE | CCP → SOA → DOP |
| Cloud Security Engineer | CCP → SAA → SEC |
| Migration/Hybrid Engineer | CCP → SAA → ANS |
| MLOps / Data Scientist | CCP → SAA → MLS |
| Data Engineer | CCP → DEA → DBS |

Each path card shows: a role icon, role title, certification badge images, cert name, and level badge. Steps are connected with arrow connectors.

---

### `src/components/CertificateDisplay.jsx`
Renders a formal certificate of attendance card for a student and event. Includes Download PDF and Share to LinkedIn action buttons (currently mock/alert implementations).

**Props:**
| Prop | Type | Description |
|---|---|---|
| `studentName` | `string` | Name displayed on the certificate |
| `event` | `{ name, date }` | Event details |
| `onClose` | `function` | Callback to close/hide the certificate |

> **Note:** This component exists in the codebase but is not currently wired into `App.jsx`. It can be integrated to display attendance certificates.

---

### `src/components/HeroSection.jsx`
Student ID verification form (dark-themed hero). Includes a text input and Verify button. Calls `onVerify(studentId)` on submit.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `onVerify` | `function` | Called with the entered student ID string |

> **Note:** This component is also not currently wired into `App.jsx`. The current version of the app goes straight to the dashboard. It can be used as a gated entry screen.

---

### `src/components/Footer.jsx`
Three-column footer with brand info, resource links, and social icons.

**Columns:**
1. **Brand** — Logo, tagline
2. **Resources** — Links to AWS Training, Skill Builder, AWS Educate, Club Constitution (all `href="#"` placeholders)
3. **Connect** — Discord, LinkedIn, GitHub icon links (all `href="#"` placeholders)

---

## Theming

Custom Tailwind tokens defined in `tailwind.config.js`:

| Token | Value | Usage |
|---|---|---|
| `teal.primary` | `#005E63` | Primary brand color, headings, borders |
| `teal.dark` | `#004F54` | Darker teal for hover states |
| `teal.light` | `#6FB6B3` | Secondary accents |
| `teal.soft` | `#BFE3DE` | Backgrounds, badges |
| `beige` | `#E4D4C4` | Section backgrounds |
| `card` | `#F7F7F5` | Card backgrounds |
| `ink` | `#2F3437` | Body text |
| `gold` | `#E4BC63` | Specialty tier, highlights |
| `purple` | `#7D6A8F` | Professional tier accents |
| Font | `Plus Jakarta Sans` | All text (loaded via Google Fonts) |

**Custom animations:** `fade-in-up`, `fade-in`, `slide-in`, `pulse-slow`, `float`

**Custom shadows:** `glow-teal`, `glow-gold`, `glow-indigo`, `glow-violet`, `card`

---

## Scripts

```bash
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

---

## Deployment

The project includes a `.vercel/project.json` configuration, indicating it is deployed via **Vercel**.

---

## Notes

- `HeroSection.jsx` and `CertificateDisplay.jsx` are built but currently unused in the main `App.jsx` render tree — they are available for future integration.
- All social and resource links in the footer are placeholder `#` hrefs and need to be updated with real URLs.
- The `studentName` in `App.jsx` is hardcoded as `"Alex Mercer"` and should be replaced with dynamic data or auth-based lookup.
