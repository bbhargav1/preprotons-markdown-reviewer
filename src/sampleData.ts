export const SAMPLE_DOCUMENTS = {
    readme: `# Project Atlas — Quick Start Guide

Welcome to the **Markdown Previewer** prototype. Edit any text on the left to see the sanitized preview update live.

## Key Features
- **Live Rendering:** Instant HTML output as you type
- **XSS Protection:** Unsafe \`<script>\` tags are automatically stripped
- **Reusable Component:** Works independently with multiple datasets

### Example Code
\`\`\`js
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

> Tip: Try clicking **Test Security (XSS)** above to verify that malicious scripts cannot run.

| Feature | Status |
| :--- | :--- |
| Live Preview | Ready |
| Sanitization | Active |
| Accessibility | Enabled |
`,

    meetingNotes: `# Sprint 4 — Frontend Sync Notes

**Date:** December 11, 2026  
**Team:** UI Engineering

## Decisions Made
1. Keep the previewer as a standalone reusable component.
2. Handle *loading*, *empty*, and *error* states gracefully.
3. Verify keyboard navigation and mobile responsiveness.

## Action Items
- [x] Define TypeScript props interface
- [x] Connect mock datasets
- [ ] Run final browser checks before submission
`,

    xssDemo: `# Security & Sanitization Check

This sample contains unsafe HTML tags to test **DOMPurify**:

<script>alert('XSS Attack!');</script>
<img src="invalid-image" onerror="alert('Hacked!')" alt="Sanitized test image" />

If no browser popup appeared and the console has **zero errors**, sanitization is working properly.
`,
};