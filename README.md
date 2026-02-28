# Funnelark Website — GitHub Pages

Performance advertising agency website for US & EU D2C ecommerce brands.

## File Structure

```
/
├── index.html          ← Homepage
├── services.html       ← Services (Launch Sprint + Growth Retainer)
├── portfolio.html      ← Portfolio (3 demo case studies)
├── about.html          ← About page
├── contact.html        ← Contact + Free Audit booking form
├── style.css           ← All global styles
├── assets/
│   └── nav.js          ← Shared nav + footer injection
└── README.md
```

## Deploy to GitHub Pages (15 minutes)

1. Create a new GitHub repo (e.g. `funnelark-website`)
2. Upload all files keeping the folder structure above
3. Go to **Settings → Pages**
4. Set Source: `Deploy from a branch`, Branch: `main`, Folder: `/ (root)`
5. Click Save — your site goes live at `https://yourusername.github.io/funnelark-website`

## Custom Domain (optional)

1. Buy domain (e.g. funnelark.com) from Namecheap or Google Domains
2. In GitHub Pages settings, add your custom domain
3. Add a `CNAME` file to repo root with just: `funnelark.com`
4. Update DNS: add CNAME record pointing to `yourusername.github.io`

## Form Integration

The contact form (`contact.html`) currently shows a success message on submit. To collect real leads, replace the `submitForm()` console.log with one of:

**Option A — Tally (free, no code):**
- Create form at tally.so
- Embed via iframe or replace form with Tally popup link

**Option B — Formspree (free up to 50 submissions/mo):**
```js
fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, adspend, problem })
});
```

**Option C — EmailJS (free up to 200 emails/mo):**
- Add EmailJS SDK and use emailjs.send()

## Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--accent` | `#e8ff4a` | Electric lime — CTAs, highlights |
| `--accent2` | `#ff5c3a` | Hot coral — secondary CTAs |
| `--accent3` | `#4af0c8` | Mint — portfolio tags |
| `--black` | `#0a0a0a` | Page background |
| `--panel` | `#16161a` | Cards, panels |

## Fonts

- **Syne** (700, 800) — Display / headings
- **DM Sans** (300, 400, 500) — Body text

Both loaded from Google Fonts, no npm required.
