# Design System Master — The School of Excellence (TSE)

> **Theme Lock Directive:** Built strictly around TSE's existing Ivy-inspired Heritage Navy (`#0B1F3A`), Brass Gold (`#C9A84C`), Warm Cream (`#F5F0E8`), Off-White Paper (`#FAFAF7`), and Academic Teal (`#2A7B7B`) identity. High-contrast accessibility adjustments refine muted ink shades within the same neutral-navy ramp without changing the brand palette or light/dark section rhythm.

---

## 1. Architecture & Route Inventory

| Route | Page Component | Purpose |
|---|---|---|
| `/` | `src/pages/Home.tsx` | Primary editorial landing page, philosophy, hallmarks, stages, campus glimpse, voices, stats, admissions CTA |
| `/about` | `src/pages/About.tsx` | Welcome, Our Story, 110-word Institutional Mission, Wolf Mascot, Principal's Message, Core Values, Educational Philosophy |
| `/academics` | `src/pages/Academics.tsx` | Interactive Stage & Grade-by-Grade Roadmap (PG–12), Our Learning Framework, Beyond the Core enrichment |
| `/admissions` | `src/pages/Admissions.tsx` | Why TSE, 5-step Enrolment Pathway, Enquiry Form (validated), Required Documents, Admissions FAQs |
| `/infrastructure` & `/facilities` | `src/pages/Facilities.tsx` | Tabbed interactive showcase (Spaces, Labs, Studios, Sports), Safety & Hygiene standards |
| `/campus-life` | `src/pages/CampusLife.tsx` | 9 Student Clubs, Annual Events Calendar, Student Leadership & House System |
| `/news` | `src/pages/News.tsx` | Featured story + filterable/clean editorial campus chronicles & media desk |
| `/careers` | `src/pages/Careers.tsx` | Faculty benefits, 2027–28 open roles, interactive Faculty Application Form (validated) |
| `/parents` | `src/pages/Parents.tsx` | Partnership philosophy, 6 Support Systems, Academic Year Term Calendar, Voices, Parent FAQs |
| `/contact` | `src/pages/Contact.tsx` | Vasai West campus address, contacts, WhatsApp desk, Contact Form (validated), Google Maps block, Quick Links |
| `*` | `src/pages/NotFound.tsx` | Accessible 404 fallback keeping users inside the layout |

**Shared Layout & Global Components:**
- `src/components/Layout.tsx` — App shell, route scroll restoration, skip-to-content link, reduced-motion aware route transitions
- `src/components/Navbar.tsx` — Sticky navy topbar (`72px`/`80px`), full route visibility from `lg` (`1024px`) up, accessible mobile drawer
- `src/components/Footer.tsx` — Brand crest, quick links, validated newsletter subscription, Vasai West campus contact strip
- `src/components/RightActionTabs.tsx` — Persistent right-edge vertical tabs (`Book a Campus Tour` & `Enquire Now`)
- `src/components/AdmissionModal.tsx` — 20s delayed / event-triggered enquiry modal (`role="dialog"`, Escape & backdrop dismiss, neutral dark scrim)

**Shared UI Primitives (`src/components/ui/`):**
- `PageHeader.tsx` — Standardized breadcrumb + navy editorial hero banner for all inner routes
- `SectionHeading.tsx` — Standardized section eyebrow, serif headline (`font-serif`), optional italic accent, and lead subtitle
- `CTABand.tsx` — Standardized gold-band closing call-to-action
- `Button.tsx` — Unified button & Link button tokens (`navy`, `gold`, `outline-navy`, `outline-light`)
- `FormControls.tsx` — Accessible `FormField`, `FormSelect`, `FormTextarea` with `aria-invalid`, `aria-describedby`, `role="alert"` errors, and `tabular-nums` character counter
- `Accordion.tsx` — WAI-ARIA compliant FAQ disclosure list

---

## 2. Semantic Color Tokens (`src/index.css` + `tailwind.config.js`)

### Surface & Background Ramp
| Token | Hex | Role |
|---|---|---|
| `--color-bg-light` / `offwhite` | `#FAFAF7` | Primary light page & section surface |
| `--color-bg-subtle` / `cream` | `#F5F0E8` | Alternating section surface & inset card wells |
| `--color-bg-subtle-hover` / `cream-light` | `#FAF7F2` | Subtle raised well / map block |
| `--color-surface` | `#FFFFFF` | Raised cards, interactive forms, controls |
| `--color-border` / `bordercream` | `#E2DDD5` | Quiet structural hairlines (light surfaces) |
| `--color-navy` | `#0B1F3A` | Primary brand dark canvas (Navbar, Heroes, Footer, Dark Feature Bands) |
| `--color-navy-dark` | `#071426` | Primary dark hover / deepest canvas |
| `--color-navy-light` | `#142848` | Raised dark surface (footer inputs, mobile drawer) |

### Brand Accents & Accessible Ink Pairs (WCAG AA >= 4.5:1)
| Token | Hex | Role & Contrast Verification |
|---|---|---|
| `--color-gold` | `#C9A84C` | Heritage brass accent (borders, primary hero CTA fill w/ `#0B1F3A` text = 7.9:1, dark surface highlights) |
| `--color-gold-light` | `#E8C96A` | Gold accent ink on `#0B1F3A` navy (>= 9.5:1) & CTA band highlight |
| `--color-gold-dark` | `#9A7826` | Pressed/hover gold accent |
| `--color-gold-ink` | `#7E5F16` | Accessible gold eyebrow / label ink on `#FAFAF7` (5.5:1) and `#F5F0E8` (5.0:1) |
| `--color-teal` | `#246D6D` | Deep academic teal accent (`>= 5.1:1` on `#FAFAF7` and `>= 4.7:1` on `#F5F0E8`) |
| `--color-teal-light` | `#D4ECEC` | Soft teal badge/highlight tint (use `teal-dark` ink on top) |
| `--color-teal-dark` | `#194F4F` | Hover teal & high-contrast ink on `teal-light` (`> 7.5:1`) |

### Text Hierarchy
| Token | Hex | Contrast & Usage |
|---|---|---|
| `--color-ink` / `charcoal` | `#161B2E` | Primary body & headings on light (`> 14:1`) |
| `--color-muted` | `#52586A` | Secondary/caption ink on `#FAFAF7` (`6.7:1`) and `#F5F0E8` (`6.1:1`) |
| Dark Canvas Body | `rgba(255,255,255,0.82)` | Body copy on `#0B1F3A` (`> 10:1`) |
| Dark Canvas Muted | `rgba(255,255,255,0.68)` | Meta & labels on `#0B1F3A` (`> 6.5:1`) |
| Semantic Error / Success | `#BE123C` / `#047857` | Form validation feedback paired with icons & text (`role="alert"`) |

---

## 3. Typography & Scale

- **Display / Editorial Headings:** `'Cormorant Garamond', Georgia, serif` (`font-serif` / `font-serif-display`)
- **UI, Navigation & Body:** `'Inter', system-ui, sans-serif` (`font-sans`)
- **Monospace / Figures:** `tabular-nums` applied on stat counters, numbered index badges (`01`..`08`), dates, and character counts.

### Standardized Type Scale (Fixing missing Tailwind classes!)
| Token / Class | Size / Line-Height | Weight | Usage |
|---|---|---|---|
| Hero Display | `clamp(2.5rem, 5vw, 4.25rem)` / `1.08` | `600`–`700` | Home & Page Headers (`tracking-tight`) |
| Section Display (`text-display-lg` / `text-3xl md:text-[2.5rem]`) | `30px` → `40px` / `1.15` | `600`–`700` | Major section headings |
| Sub-Heading (`text-display-md` / `text-2xl md:text-3xl`) | `24px` → `30px` / `1.2` | `600`–`700` | Card feature / form panel titles |
| Card Title (`text-lg` / `text-xl`) | `18px`–`20px` / `1.3` | `600`–`700` | Card headings |
| Body Lead | `15px`–`16px` / `1.65` | `400` | Section intro copy (`max-w-2xl`) |
| Body Standard | `14px` (`text-sm`) / `1.6` | `400` | Card copy, prose, form inputs |
| Meta / Eyebrow / Field Label | `12px` (`text-xs`) / `1.4` | `500`–`600` | Never `< 12px` for readable prose or error messages |

---

## 4. Spacing Rhythm, Radii, Elevation & Motion

- **4px / 8px Spatial Scale:** All paddings, margins, and gaps strictly use Tailwind standard 4px steps (`p-4`, `p-6`, `p-8`, `gap-4`, `gap-6`, `gap-8`, `py-16 md:py-24`). No arbitrary odd pixel nudges.
- **Border Radii:**
  - Controls, buttons, inputs, tags: `rounded` (`4px`) / `rounded-md` (`6px` inside modals)
  - Cards & panels: `rounded-md` (`6px`)
  - Modals: `rounded-xl` (`12px`)
- **Borders & Elevation:**
  - Light surfaces: `1px solid var(--color-border)` + crisp neutral shadow (`0 1px 3px rgba(11, 31, 58, 0.05)`)
  - Dark surfaces: surface step `bg-white/[0.04]` + `border-white/12`, no neon glows or blurry blobs
- **Motion System:**
  - Global `<MotionConfig reducedMotion="user">` in `App.tsx` + `@media (prefers-reduced-motion: reduce)` in `index.css`
  - Single unified curve: `cubic-bezier(0.22, 1, 0.36, 1)` (`duration-200` for interactive controls, `0.45s` for section reveals with small `12px` rise — never `transition-all` or `hover:scale` jitter)
  - Zero looping decorative animations (`animate-bounce`, `animate-pulse` removed)
- **Focus Visibility:**
  - Consistent accessible focus ring: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2`
