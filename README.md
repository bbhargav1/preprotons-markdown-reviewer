# Markdown Previewer Prototype (Assessment FE-058)

**Author:** B Bhargav  
**Live Prototype:** [View Live App](https://preprotons-markdown-reviewer.vercel.app)
## 1. Project Overview
A standalone, reusable, real-time GitHub Flavored Markdown (GFM) editor and previewer built with **React**, **TypeScript**, and **Vite**. Designed for production readiness with strict XSS sanitization, full UI state handling, accessibility support, and a responsive split-screen layout.

## 2. Tech Stack & Libraries
- **React 19 + TypeScript + Vite:** Component architecture, strict prop/state typing (`MarkdownPreviewerProps`), and fast bundling.
- **`marked`:** Parses GitHub Flavored Markdown (headings, tables, code blocks, task lists, blockquotes, links).
- **`DOMPurify`:** Sanitizes generated HTML before DOM injection to prevent Cross-Site Scripting (XSS) attacks.
- **CSS3 Custom Properties & Grid:** Powers Light/Dark theming, responsive breakpoints, and smooth UI animations.

## 3. Architecture & File Structure
- `src/components/MarkdownPreviewer.tsx` — Standalone reusable component supporting both **Controlled** (`value` + `onChange`) and **Uncontrolled** (`initialValue`) modes.
- `src/sampleData.ts` — Synthetic datasets (Project README, Sprint Notes, and XSS Security Test payload).
- `src/App.tsx` — Demo host rendering two independent instances of `MarkdownPreviewer`, theme toggle, and quick state-testing buttons.
- `src/index.css` — Theme variables (`[data-theme="dark"]` / `[data-theme="light"]`), responsive Grid (`768px` breakpoint), and `prefers-reduced-motion` support.

## 4. Security, Edge Cases & Accessibility
- **XSS Protection:** Raw HTML output from `marked` is passed through `DOMPurify.sanitize()` before rendering via `dangerouslySetInnerHTML`, stripping `<script>` tags and inline handlers (e.g., `onerror`).
- **UI States:** Handles **Error** (`role="alert"`), **Loading** (`role="status"`), and **Empty** states cleanly in priority order.
- **Reusability Proof:** The page renders two separate `MarkdownPreviewer` instances simultaneously with isolated state and zero conflicts.
- **Accessibility (a11y):** Linked `<label>` tags, `aria-label`, `aria-live="polite"`, `:focus-visible` keyboard outlines, and reduced-motion media queries.

## 5. Run Locally
```bash
npm install
npm run dev
