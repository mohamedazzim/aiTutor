# EduTutor AI - Design Guidelines

## Design Approach: Educational Utility System

Selected Approach: **Design System** (inspired by Linear + Notion + educational platforms)
- Rationale: Utility-focused learning tool requiring clarity, efficiency, and consistent patterns
- Primary influences: Linear's typography and spacing, Notion's content hierarchy, Khan Academy's approachability
- Core principles: Readability first, contextual emphasis, progressive disclosure

---

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background Primary: 0 0% 100%
- Background Secondary: 240 5% 96%
- Text Primary: 222 47% 11%
- Text Secondary: 215 14% 34%
- Brand Primary (Trust/Education): 217 91% 60% (Confident blue)
- Success/Completion: 142 71% 45%
- Warning/Processing: 38 92% 50%
- Error: 0 84% 60%

**Dark Mode:**
- Background Primary: 222 47% 11%
- Background Secondary: 217 33% 17%
- Text Primary: 210 40% 98%
- Text Secondary: 215 20% 65%
- Brand Primary: 217 91% 70%
- Success: 142 71% 55%
- Warning: 38 92% 60%
- Error: 0 84% 70%

**Accent Colors (Contextual):**
- Optional Action: 215 14% 34% (Subtle gray)
- Recommended Action: 217 91% 60% (Brand blue)
- Essential Action: 142 71% 45% (Green with pulse animation)

### B. Typography

**Font Families:**
- Primary: 'Inter', system-ui, sans-serif (body, UI)
- Monospace: 'JetBrains Mono', 'Fira Code', monospace (code blocks, technical content)

**Scale:**
- Headings: text-3xl (30px), text-2xl (24px), text-xl (20px)
- Body: text-base (16px)
- Small: text-sm (14px)
- Code: text-sm in monospace
- Weights: Regular (400), Medium (500), Semibold (600)

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4 (16px)
- Section spacing: p-8, gap-8 (32px)
- Large spacing: p-12, p-16 (48px, 64px)

**Container Widths:**
- Main content: max-w-4xl (896px) - optimal reading width
- Dashboard/History: max-w-6xl (1152px)
- Full-width panels: max-w-7xl (1280px)

**Grid System:**
- Single column for Q&A flow (mobile-first)
- Two-column for dashboard (md:grid-cols-2)
- Three-column for history cards (lg:grid-cols-3)

### D. Component Library

**Primary Components:**

1. **Question Input Card**
   - Large textarea with rounded-xl borders
   - Floating label animation
   - Character count (text-sm, text-secondary)
   - Submit button: Brand primary, rounded-lg, px-6 py-3

2. **Answer Display Card**
   - White/dark background with subtle shadow
   - Rounded-xl container with p-6
   - Text answer with proper line-height (1.7)
   - Code blocks: dark background, syntax highlighting, copy button
   - Metadata bar: word count, complexity badge (subtle pill)

3. **Video Button (Contextual States)**
   - Optional: border-2 border-gray-300, text-gray-700, "Need a video explanation?"
   - Recommended: bg-brand-primary, text-white, "Best learned via video!"
   - Essential: bg-success with pulse animation, "⭐ Watch full walk-through"
   - All states: rounded-lg, px-4 py-2, flex items-center gap-2
   - Icon: Play circle (Heroicons)

4. **Progress Indicator**
   - Stepped progress bar for video generation
   - Steps: Analyzing → Generating Script → Creating Audio → Rendering Video
   - Current step: brand primary color
   - Completed steps: success green with checkmark
   - Pending steps: gray outline
   - Percentage bar underneath (animated width transition)

5. **Video Player Card**
   - Rounded-xl container with aspect-video
   - Native HTML5 player with custom controls
   - Action bar: Download, Share, Regenerate buttons
   - Timestamp and duration display

6. **Navigation**
   - Top bar: Logo (left), New Question (center), Profile/History (right)
   - Sticky positioning
   - Backdrop blur effect (backdrop-blur-sm)
   - Border-b separator

7. **History/Dashboard Cards**
   - Grid layout (responsive columns)
   - Card: rounded-lg, p-4, hover shadow transition
   - Truncated question preview (2 lines)
   - Metadata: date, answer type (text/video), status badges
   - Click to expand/view full answer

8. **Status Badges**
   - Completed: success green, "✓ Video Ready"
   - Processing: warning amber with spinner, "Generating..."
   - Failed: error red, "Generation Failed"
   - Text-only: gray, "Text Answer"
   - Pill shape: rounded-full, px-3 py-1, text-xs

9. **Empty States**
   - Centered illustration placeholder area (200x200)
   - Heading: "Ask your first question"
   - Description: Helpful hint text
   - Primary CTA button

### E. Interactions & Animations

**Minimal & Purposeful:**
- Button hover: subtle scale (scale-105) or brightness increase
- Card hover: shadow elevation (shadow-md to shadow-lg)
- Video button pulse: Only for "essential" priority (animate-pulse on icon)
- Progress bar: smooth width transition (transition-all duration-500)
- Loading states: Spinner icon rotation
- Page transitions: None (instant navigation)

---

## Layout Specifications

### Main Q&A Interface
- Single-column centered layout (max-w-4xl)
- Question input: Fixed at top or floating card
- Answer cards: Stacked vertically with gap-6
- Video button: Positioned at bottom of answer card, right-aligned on desktop

### Dashboard View
- Two-panel layout on desktop (sidebar + main)
- Sidebar: Question history (scrollable, max-h-screen)
- Main: Selected answer detail view
- Mobile: Single column with tab navigation

### Progress/Queue View
- Centered modal or full-screen overlay
- Large progress indicator (w-full max-w-2xl)
- Step details below progress bar
- Cancel button (subtle, bottom-left)

---

## Special Considerations

**Code Display:**
- Syntax highlighting with appropriate language detection
- Dark theme for code blocks regardless of site theme
- Copy button (top-right of code block)
- Line numbers for multi-line code

**Accessibility:**
- All interactive elements: min-h-[44px] (WCAG touch target)
- Color contrast: AAA for body text, AA for UI elements
- Focus rings: ring-2 ring-brand-primary ring-offset-2
- Screen reader labels for icon-only buttons
- Keyboard navigation for video controls

**Responsive Breakpoints:**
- Mobile: Base styles (< 768px)
- Tablet: md: prefix (≥ 768px)
- Desktop: lg: prefix (≥ 1024px)
- Wide: xl: prefix (≥ 1280px)

---

## Images & Visual Assets

**Icons:** Heroicons (via CDN) for all UI elements
- Play, pause, download, share, copy, check, error, info icons
- Consistent 20px size (h-5 w-5) for inline icons
- 24px size (h-6 w-6) for prominent actions

**No Hero Images:** Utility app - focus on functional interface, not marketing imagery

**Illustrations:** Optional placeholder areas for empty states (can use simple SVG patterns or solid color blocks with icons)