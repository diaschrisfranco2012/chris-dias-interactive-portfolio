# Chris Dias Interactive Portfolio

Build an Awwwards-inspired, highly interactive, playable developer portfolio for Chris Franco Dias using React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

### Core Style & Aesthetic Direction
- Vibe: High-octane, kinetic, editorial-meets-developer aesthetic (inspired by modern motorsport/creative-dev sites like landonorris.com). Bold oversized display typography, crisp grid lines, reactive hover physics, and zero boring static sections.
- Typography: Extra-bold condensed/geometric display font (Syne or Space Grotesk) for giant headlines, Inter for clean body copy, and JetBrains Mono for telemetry HUD labels, coordinates, and terminal text.
- Live Theme Switcher (Built-in): Add a sleek pill toggle in the navbar so visitors can switch the entire site's high-contrast palette in real time:
  1. "Telemetry" (Default): Deep Matte Charcoal (#0E0E10) + Acid Lime (#D2FF00) + Crisp White
  2. "Cyber": Pitch Black (#070709) + Electric Cyan (#00F0FF)
  3. "Signal": Obsidian (#0B0B0D) + Racing Crimson (#FF2E54)
  4. "Editorial": Off-White (#F4F4F0) + Ink Black (#111112) + Acid Lime highlights

### Playable & Interactive Features (Must-Have)
1. **Live Telemetry HUD Bar (Top/Bottom Edge):** Displays live local time in Goa (IST), live scroll progress percentage (00%–100%), current active section code (e.g., `SEC // 01`), and a clickable "Open Terminal (`~`)" button.
2. **Kinetic Hero Section:**
   - Oversized, full-width display typography ("CHRIS DIAS") with a subtle mouse-reactive parallax tilt and scramble-text hover effect on the role subtitle ("FULL-STACK • AI/ML • CYBERSECURITY • 3D FABRICATION").
   - Interactive magnetic CTA buttons ("EXPLORE WORK", "PLAY SANDBOX") that gently pull toward the cursor on hover.
   - Subtle animated background grid/dot matrix that lights up around the cursor.
3. **Interactive "Skill Playground" (Playable Section):**
   - Instead of a boring static list of skills, create a bounded interactive container where skill badges (Python, React, Flutter, TypeScript, PyTorch, YOLO, AWS, Kali Linux, Figma, 3D Printing, Node.js, Firebase) can be **dragged, tossed, and rearranged** with smooth spring physics (Framer Motion drag constraints), plus a "Reset Grid" button and a "Gravity/Stack" toggle.
4. **Interactive Developer Terminal (`Ctrl+K` or HUD button):**
   - A sleek slide-up modal terminal where visitors can type commands: `help`, `whoami`, `projects`, `skills`, `contact`, `theme`, and `play` (which launches a quick, playable neon **Snake** or **Typing Speed** mini-game right inside the terminal).
5. **Modular Bento Project Showcase + Slide-Over Dossier:**
   - Asymmetric bento grid of interactive cards with 3D mouse-tilt hover effects and animated tag pills:
     - **CrowdSense** — Real-time IoT stampede & fall detection (Raspberry Pi 5, YOLO/OpenCV, TFLite, Firebase, Twilio, Flutter).
     - **HackWarz 2K26** — State-level 24-hour hackathon platform & brand experience (Co-Coordinator & Tech/Design Lead).
     - **Anify** — Cross-platform Flutter animal classification app (TensorFlow Lite + TTS).
     - **The 3D Mind** — Custom 3D printing & CAD fabrication brand.
     - **Lenovo AI Assistant** — NLP chatbot built with Botpress & Relay App.
   - Clicking any card opens a smooth slide-over "Project Dossier" drawer with full breakdown, role, tech stack, and GitHub/Live links.
6. **Kinetic Experience Marquee & Compact Timeline:**
   - Smooth infinite horizontal marquee ticker of milestones/awards, followed by an expandable accordion timeline for:
     - Networkers Home (FullStack Cyber & Cloud Security with AI)
     - HackWarz 2026 & HackVerse 2026 (Co-Coordinator & Tech Lead)
     - Lenovo LEAP: NextGen Scholar Program (AI Scholar)
     - Rankup Global (SEO & Web Dev Intern)
7. **Punchy Contact & Footer:**
   - Giant interactive "LET'S BUILD SOMETHING" headline that changes style on hover, one-click email copy with confetti/toast feedback, GitHub (`https://github.com/diaschrisfranco2012`), LinkedIn, and a clean minimal message form.

### Code & Performance Requirements
- Keep all portfolio content, projects, and timeline data in `src/data/portfolioData.ts` for easy editing after syncing to GitHub.
- Ensure 60fps smooth animations, full mobile responsiveness (gracefully disabling custom cursor/heavy tilt on touch devices), and zero console errors.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a355747a-b1bf-4d70-995f-df33f366caa8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
