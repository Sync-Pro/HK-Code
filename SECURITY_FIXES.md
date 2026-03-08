# X3Code Landing — Security Fix Checklist

> Generated from security audit of `Sync-Pro/x3code-landing`.  
> Feed this file to Claude Code and ask it to apply all fixes in order.

---

## FIX 1 — 🔴 HIGH: Add Content Security Policy header

**File:** `vercel.json`  
**Problem:** No CSP, `X-Frame-Options`, `X-Content-Type-Options`, or other security headers are set.  
**Fix:** Replace the contents of `vercel.json` with:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "installCommand": "npm install",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; frame-ancestors 'none';"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=()"
        }
      ]
    }
  ]
}
```

---

## FIX 2 — 🔴 HIGH: Add checksum display next to download link

**File:** `src/components/Landing.tsx`  
**Problem:** The `.exe` download is a raw GitHub binary with no integrity verification. Users have no way to verify the file hasn't been tampered with.  
**Fix:**
1. Compute the SHA256 of `X3Code Setup 1.0.0.exe` and add it visibly below both download buttons:

```tsx
// Add this below each download <a> button:
<p className="text-xs text-gray-400 mt-2 font-mono">
  SHA256: <span className="select-all">PASTE_ACTUAL_HASH_HERE</span>
</p>
```

2. Ideally, migrate the release asset to a proper **GitHub Release** (under Releases tab) instead of raw master branch, so GitHub provides its own download integrity.

---

## FIX 3 — 🟠 MEDIUM: Add missing `rel="noopener noreferrer"` to download link

**File:** `src/components/Landing.tsx`  
**Problem:** The `#download` section CTA has `target="_blank"` without `rel="noopener noreferrer"`, enabling tab-nabbing.

**Locate this line (~line 97):**
```tsx
<a href="https://github.com/Sync-Pro/x3code-releases/raw/master/X3Code%20Setup%201.0.0.exe" target="_blank" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700">
```

**Change to:**
```tsx
<a href="https://github.com/Sync-Pro/x3code-releases/raw/master/X3Code%20Setup%201.0.0.exe" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700">
```

---

## FIX 4 — 🟠 MEDIUM: Fix hardcoded staging URL in meta tags

**File:** `index.html`  
**Problem:** All canonical, OG, and Twitter meta URLs point to `https://landing-page-seven-chi-48.vercel.app/` — a temp deployment URL. This breaks SEO and social share previews.

**Replace all 5 occurrences** of `https://landing-page-seven-chi-48.vercel.app/` with the real production domain (e.g. `https://x3code.dev/` or whatever the live domain is).

Affected lines:
```html
<link rel="canonical" href="https://landing-page-seven-chi-48.vercel.app/" />
<meta property="og:url" content="https://landing-page-seven-chi-48.vercel.app/" />
<meta property="og:image" content="https://landing-page-seven-chi-48.vercel.app/og-image.svg" />
<meta property="twitter:url" content="https://landing-page-seven-chi-48.vercel.app/" />
<meta property="twitter:image" content="https://landing-page-seven-chi-48.vercel.app/og-image.svg" />
```

---

## FIX 5 — 🟡 LOW: Add `aria-label` to icon-only nav link

**File:** `src/components/Landing.tsx`  
**Problem:** The GitHub icon link in the nav has no text or `aria-label`, making it inaccessible to screen readers.

**Locate:**
```tsx
<a href="https://github.com/Sync-Pro/x3code-landing" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
  <VscGithub className="text-xl" />
</a>
```

**Change to:**
```tsx
<a href="https://github.com/Sync-Pro/x3code-landing" target="_blank" rel="noopener noreferrer" aria-label="View X3Code on GitHub" className="text-gray-600 hover:text-blue-600">
  <VscGithub className="text-xl" />
</a>
```

---

## FIX 6 — 🟡 LOW: Remove unused state variable

**File:** `src/components/Landing.tsx`  
**Problem:** `hoveredFeature` state is declared but never read or set anywhere, indicating dead/incomplete code.

**Remove this line:**
```tsx
const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
```

Also remove the `useState` import if it becomes unused after this deletion.

---

## FIX 7 — 🟡 LOW: Update outdated dependencies

**File:** `package.json`  
**Run:**
```bash
npm install vite@latest react@latest react-dom@latest @vitejs/plugin-react@latest
npm audit fix
```

Then commit the updated `package.json` and `package-lock.json`.

---

## Verification Checklist

After applying all fixes, verify:

- [ ] `vercel.json` has a `headers` array with CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy
- [ ] Both download `<a>` tags have `rel="noopener noreferrer"`
- [ ] All 5 staging URLs in `index.html` replaced with real production domain
- [ ] GitHub icon link has `aria-label`
- [ ] `hoveredFeature` state and its import removed
- [ ] `npm audit` returns 0 high/critical vulnerabilities
- [ ] SHA256 hash displayed next to download button
