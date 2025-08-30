# GPS Installation Manager - Modern UI

A clean, minimal interface for managing GPS device and fuel sensor installations across vehicle fleets.

## Design System

### Motion Specifications

All animations follow these principles:
- **Micro-interactions**: <200ms (150ms standard)
- **Component transitions**: 200-300ms
- **Page transitions**: <400ms (300ms standard)
- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` for spring-like feel
- **Respects**: `prefers-reduced-motion` for accessibility

### Animation Triggers

- **Page load**: Staggered fade-in for cards (50ms delay between items)
- **Hover states**: Subtle lift (-2px) with shadow enhancement
- **Button press**: Scale down to 98% on active state
- **Status changes**: Color transitions over 200ms
- **Navigation**: Slide transitions between views

### Responsive Breakpoints

- **Mobile**: 320px - 767px (stack layouts, hide non-essential elements)
- **Tablet**: 768px - 1023px (2-column grids, condensed navigation)
- **Desktop**: 1024px - 1439px (3-column grids, full sidebar)
- **XL Desktop**: 1440px+ (4-column grids, expanded content areas)

### Accessibility Features

- **Keyboard Navigation**: Full tab order, focus rings, escape key handling
- **Screen Readers**: Semantic HTML, ARIA labels, live regions for status updates
- **Color Contrast**: AA+ compliance (4.5:1 minimum ratio)
- **Motion**: Respects `prefers-reduced-motion` setting
- **Focus Management**: Proper focus trapping in modals, clear focus indicators

### Performance Optimizations

- **Code Splitting**: Components lazy-loaded by route
- **Image Optimization**: WebP format with fallbacks, proper sizing
- **Bundle Size**: Tree-shaking enabled, minimal dependencies
- **Layout Shift**: CLS optimized with proper sizing and placeholders
- **Animations**: GPU-accelerated transforms, will-change hints

### Color System

6 semantic color ramps with multiple shades:
- **Primary**: Indigo (brand, CTAs, focus states)
- **Secondary**: Slate (text, borders, backgrounds)
- **Accent**: Purple (highlights, gradients)
- **Success**: Emerald (completed states, positive actions)
- **Warning**: Amber (pending states, cautions)
- **Error**: Red (errors, destructive actions)

### Typography Scale

- **Font Family**: Inter (primary), JetBrains Mono (code)
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Line Heights**: 1.5 (body), 1.2 (headings)
- **Scale**: 12px - 60px with consistent ratios

### Spacing System

8px base unit system:
- 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px, 128px

## Component Library

### Core Components

- **Button**: 4 variants (primary, secondary, ghost, danger), 3 sizes, loading states
- **Input**: Label, error, helper text, icon support, focus management
- **Card**: Hover effects, multiple padding options, click handling
- **Badge**: 5 variants, 2 sizes, semantic color mapping
- **ProgressBar**: Multiple variants, size options, smooth animations
- **StatusIndicator**: Visual status representation with icons and colors

### Design Tokens

All components use centralized design tokens for:
- Colors (semantic mapping)
- Typography (scale, weights, families)
- Spacing (8px system)
- Border radius (consistent curves)
- Shadows (elevation system)
- Animation (durations, easing functions)

## Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Features**: CSS Grid, Flexbox, Custom Properties, Backdrop Filter
- **Fallbacks**: Graceful degradation for older browsers

## Performance Targets

- **Lighthouse Performance**: ≥90
- **Lighthouse Accessibility**: ≥95
- **Lighthouse Best Practices**: ≥95
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Cumulative Layout Shift**: <0.1

## Development

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run ESLint
```

## Architecture Notes

- **State Management**: React hooks with minimal global state
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React (tree-shakeable, consistent style)
- **Animations**: CSS transitions with JavaScript triggers
- **Accessibility**: WCAG 2.1 AA compliance