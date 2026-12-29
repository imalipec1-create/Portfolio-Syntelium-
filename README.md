# Syntelium Technologies — International Exhibition Portfolio

Built with **React 19**, **Vite**, **Tailwind CSS**, **Framer Motion**, **React Router DOM**, **Lucide React**, **EmailJS**, and **QRCode.react** for the Dubai International Technology Exhibition.

---

## 1. Local Assets (Logo, Screenshots & Profile PDF)

All local assets are served from `public/assets/` and pre-cached by the offline exhibition Service Worker (`public/sw.js`).

1. **Official Company Logo** — `public/assets/brand/syntelium-logo.png` (the original wordmark from synteliumtechnologies.com) and `public/favicon.png`.
2. **Project Media**
   - 01 Genzo Arena — `public/assets/projects/genzo-arena-dashboard.png`
   - 02 FreshFind — `public/assets/projects/freshfind.webp`
   - 03 Horizon Leisure Group — `public/assets/projects/horizon-leisure-group.jpg`
   - 04 Job Portal System (TalentBridge) — `public/assets/projects/talentbridge-job-portal.jpg`
   - 05 ShopCo — `public/assets/projects/shopco.jpg`
   - 06 Thrift Fashion Store — `public/assets/projects/thrift-fashion-store.jpg`
3. **Company Profile PDF** — add the original file at `public/assets/docs/Syntelium-Technologies-Company-Profile.pdf` and rebuild. The **Download Company Profile** button is hidden until this file exists.

---

## 2. Brand & Editable Configuration Files

Branding matches the official website: solid `#030c27` navy background, `#5ce6ff` cyan and `#4b8eff` blue accents, `#f9fafc` / `#94a3b8` text, **DM Sans** and **JetBrains Mono** (self-hosted in `src/assets/fonts/`). The portfolio is English-only.

- `src/data/company.js` — Company info, target markets, WhatsApp fallback, verified social URLs.
- `src/data/projects.js` — Project descriptions, statuses, features, media, and demo URLs where available.
- `src/data/technologies.js` — Verified engineering stack (37 technologies; icons in `src/components/TechLogo.jsx`).
- `src/data/services.js` — Nine core service offerings (including AI Automation).
- `src/data/process.js` — Seven-stage development lifecycle.
- `src/data/translations.js` — English copy for the whole portfolio and presentation mode.

---

## 3. Environment Variables (EmailJS & Contact)

The project's `.env` holds the EmailJS service, template and public key for the portfolio contact form, plus the official WhatsApp number:

```env
VITE_EMAILJS_SERVICE_ID=service_syntelium
VITE_EMAILJS_TEMPLATE_ID=template_sjv6c6p
VITE_EMAILJS_PUBLIC_KEY=EKPZhzb_w5RR4Wukr
VITE_WHATSAPP_NUMBER=923282039549
```

The contact form sends the same template variables as the official website (`from_name`, `from_email`, `reply_to`, `phone`, `company`, `service`, `message`, `page_url`, `submitted_at`) plus `country`, `estimated_budget`, `to_email` (`info@synteliumtechnologies.com`) and `subject` (`New Portfolio Inquiry - Syntelium Technologies`). `{{message}}` contains every form field, so the email is complete even if the template only renders the message. For the portfolio subject line to appear, the template's **Subject** field must use `{{subject}}`.

> The success message is shown only after EmailJS confirms delivery (HTTP 200). Failures show a clear error and the visitor can use the Direct Email or WhatsApp buttons instead.

---

## 4. Local Development & Production Build

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production bundle locally (including offline Service Worker behavior):

```bash
npm run preview
```

---

## 5. Hostinger Deployment (`portfolio.synteliumtechnologies.com`)

For GitHub deployment, create a Hostinger FTP account rooted at the portfolio
subdomain's document root. In the owner's GitHub repository, set the Actions
variable `HOSTINGER_FTP_HOST` to the FTP hostname and add the Actions secrets
`HOSTINGER_FTP_USER` and `HOSTINGER_FTP_PASSWORD`. Set the `VITE_*` values from
section 3 as Actions variables to configure the contact form.

The **Deploy portfolio to Hostinger** workflow builds and publishes on pushes to
`main`. Run it manually from the Actions tab for the first deployment after
configuration. If Hostinger Git deployment currently publishes the source
checkout to this same directory, disable that deployment before enabling this workflow.

For manual deployment:

1. In Hostinger **hPanel → Domains → Subdomains**, create `portfolio.synteliumtechnologies.com` pointing to its document root (e.g., `public_html/portfolio`).
2. Ensure SSL (HTTPS) is enabled on `portfolio.synteliumtechnologies.com` (required for Service Worker offline caching and Fullscreen API).
3. Run `npm run build` locally.
4. Upload the entire contents of `dist/` into the subdomain's root directory on Hostinger (including `dist/.htaccess`, which handles React Router SPA routes such as `/presentation` and `/projects/genzo-arena`).
5. Open `https://portfolio.synteliumtechnologies.com` once while online before the exhibition so the Service Worker (`sw.js`) caches the app shell, bundled fonts (`DM Sans`, `JetBrains Mono`), and local screenshots for uninterrupted offline exhibition presentation.
