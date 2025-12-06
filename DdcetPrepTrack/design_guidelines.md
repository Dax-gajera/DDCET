# DDCET Exam Preparation Tracker - Design Guidelines

## Design Approach
**System-Based Approach**: Drawing from productivity tools like Linear, Notion, and GitHub's contribution calendar. This is a utility-focused application where clarity, efficiency, and motivational feedback drive user success.

## Core Design Principles
1. **Clarity First**: Information hierarchy prioritizes progress visibility and task completion
2. **Motivational Design**: Visual feedback reinforces achievement and momentum
3. **Scan-ability**: Quick visual parsing of task status and progress at a glance
4. **Focused Workflow**: Minimize cognitive load during study sessions

---

## Layout System

### Spacing Units
Use Tailwind spacing: **2, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: mb-8 to mb-12
- Card gaps: gap-4 to gap-6

### Page Structure
Single-page dashboard with clear vertical sections:
1. **Header** (fixed): App branding + quick stats
2. **Progress Overview** (hero area): Dual progress bars prominently displayed
3. **Daily Tasks Section**: Today's assigned tasks with completion checkboxes
4. **Activity Calendar**: GitHub-style heat map showing completion history
5. **All Tasks Management**: Full task list with add/edit/filter capabilities

---

## Typography Hierarchy

**Font Stack**: 
- Primary: Inter or DM Sans (Google Fonts) - clean, modern sans-serif
- Monospace: JetBrains Mono for numbers/metrics

**Scale**:
- App Title: text-2xl font-bold
- Section Headers: text-xl font-semibold
- Progress Labels: text-base font-medium
- Task Titles: text-base font-normal
- Metadata/Dates: text-sm
- Calendar Labels: text-xs font-medium

---

## Component Library

### 1. Dual Progress Bars (Hero Section)
**Overall Exam Progress**:
- Large progress bar (h-6 to h-8, w-full, max-w-4xl)
- Percentage display (text-3xl font-bold) above or beside bar
- Label: "Overall Exam Preparation"
- Smooth fill animation with rounded-full edges

**Daily Tasks Progress**:
- Medium progress bar (h-4 to h-6, w-full, max-w-4xl)
- Percentage display (text-2xl font-semibold)
- Label: "Today's Progress"
- Secondary visual treatment to differentiate from overall

**Layout**: Stack vertically with mb-8 spacing, centered container (max-w-4xl mx-auto)

### 2. Task Cards
**Structure**:
- Border-l-4 accent stripe for visual distinction
- Rounded corners (rounded-lg)
- Padding: p-4 to p-6
- Checkbox aligned left
- Task title (font-medium)
- Description (text-sm, truncated if long)
- Due date badge (text-xs, rounded-full, px-3 py-1)

**States**:
- Default: Elevated with subtle shadow
- Completed: Reduced opacity, strike-through title
- Overdue: Visual indicator on date badge

### 3. GitHub-Style Activity Calendar
**Grid Layout**:
- 7 rows (days of week) × ~52 columns (weeks)
- Each cell: 12px × 12px squares with 2px gap
- Rounded corners (rounded-sm) on cells
- Tooltip on hover showing date and tasks completed

**Heat Map Levels**:
- 0 tasks: Base state (very subtle fill)
- 1-2 tasks: Light intensity
- 3-4 tasks: Medium intensity
- 5+ tasks: High intensity

**Month Labels**: Above calendar, text-xs
**Day Labels**: Left side (M, W, F), text-xs

### 4. Task Creation Form
**Modal or Slide-in Panel**:
- Input fields with clear labels
- Task Name: Single-line text input
- Description: Textarea (h-24)
- Target Date: Date picker input
- Submit button: Full width (w-full), prominent size
- Cancel button: Secondary treatment

### 5. Daily Task Assignment
**Interface**:
- Multi-select checkbox list of all pending tasks
- "Assign to Today" button to add selected tasks
- Visual feedback when tasks assigned
- Clear counter showing "X tasks selected"

### 6. Filter Controls
**Horizontal Pill Tabs**:
- All Tasks | Today's Tasks | Completed | Pending
- Active state: Filled treatment
- Inactive state: Ghost treatment
- Smooth transition on change

---

## Navigation & Header

**Top Navigation Bar**:
- App logo/name on left
- Quick stats badges: Total Tasks, Completed, Remaining (inline display)
- "Add Task" button on right (prominent)
- Height: h-16, fixed position with shadow

---

## Responsive Behavior

**Desktop (lg:)**:
- Two-column layout for task sections (grid-cols-2)
- Calendar full width below
- Progress bars: max-w-4xl centered

**Tablet (md:)**:
- Single column for tasks
- Calendar maintains grid (smaller cells)
- Progress bars: w-full with padding

**Mobile (base)**:
- Stack all elements vertically
- Calendar: Scrollable horizontal container
- Simplified grid (show fewer weeks at once)
- Full-width progress bars

---

## Animations

**Minimal & Purposeful**:
- Progress bar fill: Smooth transition (transition-all duration-500)
- Task completion: Subtle fade and strike-through
- Calendar cell hover: Scale slightly (scale-105)
- Modal entry: Slide-up animation (transform translate-y)

**No continuous animations** - preserve focus during study sessions

---

## Interactive States

**Buttons**:
- Hover: Slight scale (scale-105) or brightness increase
- Active: Scale down (scale-95)
- Disabled: Reduced opacity

**Cards**:
- Hover: Subtle shadow increase
- Selected: Border accent

**Inputs**:
- Focus: Ring treatment (ring-2)
- Error: Explicit error message below field

---

## Data Visualization

**Empty States**:
- Calendar: Illustrated message "Start tracking to build your streak!"
- Tasks: "Add your first task to begin" with large icon
- Helpful, encouraging copy throughout

**Achievement Indicators**:
- Streak counter near calendar
- Completion badges (e.g., "5 Day Streak!")
- Milestone celebrations (50%, 75%, 100% completion)

---

## Accessibility

- All interactive elements keyboard navigable
- Focus indicators on all controls
- ARIA labels for progress bars (aria-valuenow, aria-valuemax)
- High contrast between text and backgrounds
- Screen reader announcements for task completion

---

## Images

**No hero image required** - This is a utility dashboard where data visualization takes precedence. 

**Optional Illustrations**:
- Empty state graphics (simple, minimal line art)
- Achievement celebration icons
- All sourced from Heroicons or similar icon libraries via CDN