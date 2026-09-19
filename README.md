# ContextSnap — Turn Any Webpage Section into AI-Ready Context

**ContextSnap** is a Chrome extension (Manifest V3) that converts any UI section of any webpage into a compact, structured, AI-friendly text snippet — instantly copyable and ready to paste into ChatGPT, Claude, Gemini, Cursor, or any other AI tool. No screenshots, no backend, no third-party API calls, no data ever leaving your browser.

> Select a section → get clean, structured context → copy → paste into your AI chat.

---

## The Problem

Explaining a UI to an AI assistant today usually means taking a screenshot. Screenshots are convenient, but they're expensive:

- They burn through **multimodal tokens/context** far faster than plain text.
- They lose structure — an AI has to *infer* the form fields, buttons, and layout from pixels instead of just reading them.
- They can leak more of the page than you intended (backgrounds, unrelated UI, sensitive text you didn't notice).
- They're not editable — you can't trim what the AI doesn't need before sending it.

**ContextSnap solves this by skipping the image entirely.** It reads the DOM of the section you select — its text, form fields, buttons, links, images, and layout — and converts it into a compact semantic summary that captures *meaning and structure*, not pixels. The result is dramatically smaller, more accurate, and fully editable before you send it.

## Who It's For

- **Developers** debugging or describing a UI bug to an AI pair-programmer.
- **Designers & PMs** who want to hand an AI precise context about a component without a design tool export.
- **QA & support teams** documenting UI issues for AI-assisted triage.
- Anyone who pastes screenshots into ChatGPT/Claude/Gemini/Cursor today and wants a faster, cheaper, more accurate alternative.

## Keywords

Chrome extension for AI context · DOM to text converter · UI to prompt · screenshot alternative for AI chat · web page to AI context · Manifest V3 extension · ChatGPT context extension · Claude context extension · Cursor context helper · semantic DOM extraction · developer productivity tool.

---

## Features

### 🎯 Smart element selection
Click anywhere and ContextSnap doesn't just grab the exact node under your cursor — it walks up the DOM and scores ancestors to find the most meaningful container (a card, form, dialog, or component), so clicking a button's label selects the button, and clicking inside a card selects the card, not a stray `<span>` or the entire page body.

### 🖱️ Live hover highlighting
A non-intrusive overlay highlights whatever's under your cursor with a live tooltip (tag, ARIA role, dimensions) — rendered in an isolated Shadow DOM so it never touches or breaks the host page's layout or styles. Tracks scroll, fixed headers, and sticky elements in real time.

### 🧠 Structured extraction engine
A dedicated extraction pipeline reads the selected subtree and builds a typed intermediate representation — headings, body text (deduplicated), form fields (with labels, types, required/disabled state), buttons, links, images, and layout/visual metadata — before ever touching formatting. This keeps the pipeline reusable and ready for smarter (even AI-assisted) processing later.

### 🔒 Privacy-first by design
- Everything runs **100% locally** — no backend, no network calls, no telemetry.
- Password and other sensitive fields are represented as `"Password: password input"` — the actual value is never read or stored.
- No `<all_urls>` permission: the content script is injected on demand, only into the tab you actively choose to inspect.

### 📝 Four output modes
Switch instantly between:
- **AI Context** — a clean semantic summary optimized for pasting into an LLM chat.
- **UI** — an ASCII-art approximation of the visual layout.
- **HTML** — a cleaned, framework-noise-free HTML snippet (no `data-*`, no generated class soup).
- **Layout** — a compact CSS/layout summary (flex/grid, spacing, alignment).

### ✏️ Edit before you copy
The generated text opens in an inline, editable panel with a live character/token estimate — trim, tweak, or annotate before copying.

### 📋 One-click copy
Copies to your clipboard with graceful fallback if the page restricts clipboard access, plus clear "Copied" feedback.

### ⚡ Built for real-world pages
Works across static HTML, React, Next.js, Vue, and Angular apps; handles same-origin iframes; degrades gracefully on restricted pages (`chrome://`, the Web Store, PDF viewers) with a friendly message instead of a crash.

---

## How It Works

```
DOM selection
     ↓
Structured UIContext (typed, framework-agnostic)
     ↓
Local formatter (AI Context / UI / HTML / Layout)
     ↓
Editable preview → Clipboard
```

The extraction engine is deliberately decoupled from formatting via a `ContextProcessor` interface. V1 ships a `LocalContextProcessor` that formats everything on-device — but the same structured `UIContext` object is exactly what a future `AIContextProcessor` (e.g. sending it to an LLM for enrichment) would need, with zero changes to the DOM/extraction layer.

## Tech Stack

- React 19 + TypeScript
- Vite (three targeted build configs for popup / content script / background service worker)
- Tailwind CSS v4
- Chrome Extension Manifest V3 (Scripting API, Storage API, Clipboard API)
- Zero runtime dependencies beyond React — no AI SDKs, no analytics, no bundler magic

## Project Structure

```
src/
  popup/            Extension popup UI (triggers selection, shows recents)
  background/        Minimal MV3 service worker (lifecycle only)
  content/            Content script entry + the on-page React app (Shadow DOM)
  selection/          Hover/click state machine + smart parent-selection heuristic
  extraction/         DOM → structured UIContext pipeline + output formatters
  components/extension/  Overlay, tooltip, panel, editor, mode tabs, copy button
  clipboard/          Clipboard write helper with fallback
  shared/             Types, messages, constants, chrome API shim
  playground/         Dev-only sandbox for iterating on the UI without reloading the extension
```

## Getting Started

```bash
npm install
npm run dev          # dev playground — iterate on selection/extraction against sample fixtures
npm run build:extension   # produces dist/ as a loadable Chrome extension
npm run typecheck
npm run lint
```

### Load it in Chrome

1. Run `npm run build:extension`.
2. Open `chrome://extensions`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the generated `dist/` folder.
5. Pin the ContextSnap icon, open any webpage, click the icon, and hit **Select Section**.

## Known Limitations (V1)

- Cross-origin iframes can't be inspected (a browser security boundary, not a bug) — same-origin iframes work.
- Toolbar icons are flat placeholder PNGs, generated at build time; swap in real branding via `scripts/generate-icons.mjs` or your own assets.
- The "UI" ASCII mode is an approximation of layout, not a pixel-accurate rendering — that's by design (see Product Principle below).

## Roadmap Ideas (V2+)

- Optional `AIContextProcessor` to enrich extracted context via an LLM (OpenAI/Claude/Gemini), opt-in and off by default.
- Multi-select (combine several sections into one context block).
- Export presets (Markdown, JSON) for tools beyond chat.

## Product Principle

> Convert visual webpage context into the smallest useful semantic representation an AI can understand.

ContextSnap prioritizes **meaning, structure, and compactness** over pixel-perfect reproduction or raw DOM size. It's not a screenshot tool — it's a translator between "what a human sees" and "what an AI needs to know."

## License

Private project — license terms to be defined by the project owner.
