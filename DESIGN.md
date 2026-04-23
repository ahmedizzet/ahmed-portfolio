# Portfolio Design Specification: Codecademy Aesthetic
**Owner:** Ahmed Abdallah  
**Role:** Full-Stack Engineer
**Version:** 1.0 (Comprehensive Build Specification)

---

## 1. Vision & Core Philosophy
The portfolio bridges the gap between Full-Stack Software Engineering and Electronics/Hardware expertise. By adopting the "Codecademy" aesthetic, the site acts as an interactive learning platform where visitors "discover" your skills through a structured, highly legible, and modern UI. It emphasizes a "Systems Thinking" approach—from hardware-level precision to cloud-native architectures.

---

## 2. Design System & Visual Identity

### A. Color Palette (The "Obsidian & Electric" Theme)
- **Background (Main):** `#0F172A` (Deep Slate/Navy) - Provides depth and reduces eye strain.
- **Background (Cards/Bento):** `#1E293B` (Lighter Slate) - Creates contrast for the bento grid elements.
- **Primary Accent (Action/Links):** `#3B82F6` (Electric Blue) - Drives attention to primary CTAs.
- **Secondary Accent (Success/Hardware):** `#10B981` (Emerald Green) - Used for "Live" status, tags, and hardware-specific elements.
- **Text (Primary):** `#F8FAFC` (Pure White/Off-White) - High contrast for readability.
- **Text (Muted):** `#94A3B8` (Soft Gray) - For subtitles, metadata, and secondary text.

### B. Typography
- **Headings (H1, H2, H3):** `Inter` or `Montserrat` (Sans-serif, Semi-bold/Bold). Clean, structural, and professional.
- **Body Text:** `Inter` (Regular, 1.6 line-height). Easy to read for longer project descriptions.
- **Code/Technical UI Elements:** `JetBrains Mono` or `Fira Code`. Used for badges, code snippets, and terminal-style accents to reinforce the developer identity.

### C. UI/UX Principles
- **Bento Box Grids:** Clean, structured grids with 12px - 16px border radii and thin `#334155` borders.
- **Hover States:** Subtle upward translation (`-translate-y-1`) with a colored glow (blue or green border accent) on hover.
- **Progressive Disclosure:** Present complex projects as "Learning Paths" or "Case Studies" that expand for more detail.

---

## 3. Information Architecture & Layout

Pages:
- Home
- Projects
- Contact

### A. Navigation Bar
- **Logo Area:** `<Ahmed/>` or a stylized terminal prompt `> AA_`
- **Links:** Catalog (Projects) | Skills | Certifications | Contact
- **CTA Button:** `Download CV` (styled as a primary filled button).

### B. Hero Section: "The Interactive Editor"
A two-column layout immediately establishing technical authority.
- **Left Column (Copy):**
  - **Headline:** "Master the Stack. From Metal to Cloud."
  - **Sub-headline:** "I build scalable web architectures, cross-platform mobile solutions, and maintain enterprise hardware infrastructure."
  - **CTA:** `[Explore My Paths]` `[View GitHub]`
- **Right Column (Visual):** A mock VS Code or Codecademy editor window displaying your profile:
  ```typescript
  const developer = {
    name: "Ahmed Abdallah",
    titles: ["Full-Stack Engineer", "Mobile App Developer"],
    location: "Cairo, Egypt",
    coreStack: ["Next.js", "MERN", "Flutter", "PostgreSQL", "MySQL"],
    infrastructure: ["AWS", "Docker"],
    currentFocus: "Advanced Architectural Refactoring & AI Integration"
  };
