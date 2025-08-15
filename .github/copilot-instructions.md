# Copilot Instructions for Portfolio Site

This project is a **personal portfolio site** built with **Next.js App Router** and **TypeScript**, showcasing my web development work. Use the following instructions to generate helpful and consistent code.

---

## 🧱 Project Structure

Follow common file and folder conventions:

- `app/` — Next.js App Router structure
- `components/ui/` — Reusable UI components (e.g., Button, Card, ThemeToggle)
- `components/layout/` — Shared layout components (e.g., Header, Footer, Navbar)
- `components/sections/` — Page-specific content (e.g., AboutSection, ContactForm)
- `lib/` or `utils/` — Utility functions (e.g., theme logic, Zod schema)
- `public/` — Static assets (images, favicons, resume PDF)
- `context/` — React context provider files
- `hooks/` — Custom React hooks

---

## 📄 Pages and Routing

Create the following routes under `app/`:

- `/components` — Reusable UI components
- `/blog` — Blog overview or posts
- `/resume` — A download link or embedded PDF resume
- `/contact` — Contact form with Zod validation
- `/about` — About me section

Use a shared layout with Header/Footer in `app/layout.tsx`.

---

## 🎨 Styling and Theming

- Use **Tailwind CSS** for all styling
- Use **custom light and dark themes**
  - Manual theme toggling (no third-party libraries)
  - Respect system preferences via `prefers-color-scheme`
- Use semantic, accessible HTML tags (`<main>`, `<section>`, `<nav>`, etc.)
- Compose utility classes using `clsx` or a `cn()` helper

---

## ✨ Animation

- Only use **CSS-based animations**
- Do **not** use `framer-motion` or any JavaScript animation libraries
- Use `@keyframes`, `transition`, and Tailwind’s animation utilities

---

## 🔍 TypeScript, State, and Forms

- Use **TypeScript**
- Local state: `useState`, `useEffect`
- Global state: **React Context API**
- Form handling:
  - Controlled inputs
  - Validated using `zod`
  - Use helper functions for parsing and error mapping

---

## Path Aliases

- Use absolute imports from project root: `@/*` (e.g., `@/components/Button`).
- Configure this in `tsconfig.json` (`baseUrl: "."`, `paths: { "@/*": ["*"] }`).

---

## 🧹 Linting and Formatting

- Enforce **ESLint** and **Prettier**
- Enforce **no default exports** — always use named exports
- Follow a consistent **import order**:
  1. **Built-ins** (e.g. `react`, `next`)
  2. **Third-party packages**
  3. **Aliases/internal paths**
  4. **Relative imports (e.g. `./`, `../`)**
- Group related imports together and avoid unused imports
- Prefer:
  - `async/await` over `.then()`
  - Early returns
  - Descriptive variable and component names
  - Functional components only (use arrow functions)
  - One component per file

---

## ♿ Accessibility

- Use semantic HTML for structure and meaning
- Always include:
  - `alt` text for images
  - `aria` attributes where appropriate
  - Proper label associations (`<label htmlFor="...">`)
- Ensure sufficient color contrast
- Keyboard accessibility must be preserved in all interactive components

---

## 🧠 Copilot Prompts to Use

When prompting Copilot, use:

- "Create a contact form with Zod validation and accessible markup"
- "Build a responsive blog card with Tailwind and accessible HTML"
- "Write a context-based theme toggle with Tailwind and useContext"
- "Add a CSS keyframe animation for smooth button hover"

---

## ✅ Code Style Reminders

- No default exports — use named exports only
- Use arrow functions: `const Component = () => {}`
- Use semantic and accessible HTML elements
- Keep components small, focused, and reusable
- Use consistent naming: `PascalCase` for components, `camelCase` for functions/vars
- No unnecessary third-party libraries unless specified

---
