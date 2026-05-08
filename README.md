# 🖼️ Imágenes a PDF — Convertidor Online Gratis JPG PNG WebP

**Free Images to PDF converter.** Convert JPG, PNG, WebP, GIF and BMP images to a single PDF document with drag & drop reordering. Choose page size (A4/Letter/image), orientation, fit mode and margins. Compress large image sets automatically. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/images-to-pdf](https://miguelacm.es/tools/images-to-pdf)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- 🖼️ **Múltiples formatos / Multi-format:** JPG, PNG, WebP, GIF, BMP — mix any formats in one PDF
- 🔀 **Drag & drop reorder / Reordenación:** Drag image cards or use arrows to set the page order
- 📄 **Tamaños de página / Page sizes:** A4, Letter, or match each image's dimensions
- ↕️ **Orientación / Orientation:** Portrait or landscape
- 📐 **Modos de ajuste / Fit modes:** Fit (keep proportions), Fill (cover page), Original (real size in mm)
- ⬜ **Márgenes / Margins:** None, small (10mm), or normal (20mm)
- 🗜️ **Auto-compresión / Auto-compression:** Activates for 30+ images — JPEG 85%, max 2000px, ~10x smaller
- 📋 **Pegar con Ctrl+V / Paste support:** Paste images from clipboard directly
- 👁️ **Vista previa / Preview:** Inline PDF preview before downloading
- 🔒 **Sin servidor / Zero server:** All processing in browser with jsPDF — images never leave your device
- 📦 **Embebible / Embeddable:** Use as iframe on any website

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/ImagesToPDF.git
cd ImagesToPDF
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://miguelacm.es/tools/images-to-pdf
```

---

## 📦 Embed on your website

### Iframe (plug & play)

```html
<iframe
  src="https://miguelacm.es/embed/images-to-pdf"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="Images to PDF — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/images-to-pdf" target="_blank" rel="noopener">
  Convertidor de imágenes a PDF gratis por MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project. Recommended if your platform supports custom HTML.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework + SSG |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [jsPDF](https://github.com/parallax/jsPDF) | 4 | PDF generation from images |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)
