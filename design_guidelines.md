# Edge AI Inference Platform - Design Guidelines

## Design Approach

**System-Based Approach**: Drawing from Linear's clean technical aesthetic, Vercel Dashboard's data presentation, and Material Design principles. This dashboard prioritizes data clarity, real-time monitoring efficiency, and professional technical presentation.

**Core Principle**: Dense information architecture with clear visual hierarchy - every pixel serves a functional purpose in conveying system status and performance metrics.

---

## Typography System

**Font Stack**: 
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for metrics, latency numbers, device IDs)

**Type Scale**:
- Hero/Page Title: text-3xl font-bold
- Section Headers: text-xl font-semibold
- Card Titles: text-base font-semibold
- Body Text: text-sm font-medium
- Metrics/Numbers: text-2xl font-bold (monospace)
- Labels/Captions: text-xs font-medium uppercase tracking-wide

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for all spacing (p-4, gap-6, m-8, etc.)

**Grid Structure**:
- Dashboard Container: max-w-7xl mx-auto px-6
- Main Dashboard: 2-column layout on desktop (lg:grid-cols-3 for sidebar + main content)
- Metric Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Device Status Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Consistent gap-6 between all grid items

**Sidebar Navigation** (left, sticky):
- Width: w-64
- Contains: Logo, navigation items, model selector, deployment controls
- Fixed position with overflow-y-auto

**Main Content Area**:
- Full remaining width with px-8 py-6
- Sections stacked with mb-8 spacing

---

## Component Library

### Dashboard Header
- Breadcrumb navigation
- Real-time status indicator (pulsing dot with "System Operational" text)
- Quick stats bar: Total Inferences (today), Avg Latency, Active Devices

### Metric Cards (4-column grid)
Each card structure:
- Card container: rounded-lg border p-6
- Icon + Label (top): text-xs uppercase tracking-wide
- Large metric value: text-3xl font-bold monospace
- Trend indicator: Small graph sparkline or percentage change
- Timestamp: text-xs opacity-70

### Real-Time Latency Graph (Recharts)
- Full-width card spanning 2 columns
- Height: h-80
- Area chart showing last 50 inference requests
- X-axis: Timestamp, Y-axis: Latency (ms)
- Tooltip on hover with exact values
- Legend showing: P50, P95, P99 latencies

### Edge Device Status Panel
**Grid of Device Cards** (3 columns):
Each device card:
- Device identifier: text-sm font-semibold monospace
- Status badge: rounded-full px-3 py-1 with status text
- Metrics row with 3 columns:
  - CPU: Progress bar + percentage
  - Memory: Progress bar + percentage  
  - Power: Icon + status text
- Last sync timestamp: text-xs
- Deploy button: Small, secondary style

### Model Performance Comparison Table
2-column layout comparing Original vs Quantized:
- Table structure with clear borders
- Rows: Model Size (MB), Inference Time (ms), Accuracy (%), Memory Usage (MB)
- Bold numbers in monospace font
- Percentage improvement badges

### Image Upload & Inference Panel
Single card with 2-section layout:
- Left: Drag-and-drop zone (border-dashed border-2) with upload icon
- Right: Results panel
  - Uploaded image preview (max-h-64)
  - Prediction results: Top 5 classes with confidence bars
  - Inference metadata: Model used, latency, timestamp

### Deployment History Timeline
Vertical timeline component:
- Left: Timeline connector line
- Center: Deployment event dots
- Right: Deployment cards showing:
  - Model version, timestamp
  - Devices deployed to (chip badges)
  - Status indicator (success/failed)
  - Rollback button (if applicable)

---

## Navigation & Interaction Patterns

**Sidebar Menu Items**:
- Icon (Heroicons) + Label
- Active state: Stronger border-left-4 accent
- Hover: Subtle container fill

**Button Hierarchy**:
- Primary actions: px-6 py-2.5 rounded-md font-semibold
- Secondary actions: border variant with hover state
- Icon-only buttons: p-2 rounded-md (for refresh, settings)

**Status Indicators**:
- Use consistent dot patterns: w-2 h-2 rounded-full
- Pulsing animation for "active/running" states (animate-pulse)
- Static for idle/stopped states

---

## Icon Library

Use **Heroicons** (outline for UI chrome, solid for status indicators) via CDN:
- Dashboard: ChartBarIcon
- Devices: CpuChipIcon
- Models: CubeIcon
- Deploy: RocketLaunchIcon
- Upload: CloudArrowUpIcon
- Status: CheckCircleIcon, ExclamationTriangleIcon

---

## Data Visualization Standards

**Progress Bars**:
- Height: h-2
- Rounded: rounded-full
- Container: Subtle border with fill overlay
- Percentage label: text-xs monospace aligned right

**Badges/Chips**:
- Pill shape: rounded-full px-3 py-1
- Text: text-xs font-medium uppercase
- Use for: Status, device types, model versions

**Cards**:
- Border: border rounded-lg
- Padding: p-6
- Hover: Subtle elevation with shadow-md transition

---

## Responsive Behavior

- **Mobile (base)**: Single column, stacked sections, collapsible sidebar
- **Tablet (md)**: 2-column grids, sidebar toggleable
- **Desktop (lg+)**: Full 3-column dashboard layout, persistent sidebar

All graphs and charts use responsive containers with aspect-ratio constraints.