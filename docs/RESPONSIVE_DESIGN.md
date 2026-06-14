# EduGen AI - Responsive Design Guide

## Overview
EduGen AI is built with a mobile-first, responsive design approach using Tailwind CSS. The application adapts seamlessly across all device sizes from mobile phones to large desktop screens.

## Breakpoints

### Tailwind CSS Breakpoints
```css
sm:  640px   /* Small devices (landscape phones) */
md:  768px   /* Medium devices (tablets) */
lg:  1024px  /* Large devices (desktops) */
xl:  1280px  /* Extra large devices */
2xl: 1536px  /* 2X large devices */
```

## Responsive Layout Strategy

### Mobile First Approach
All base styles are designed for mobile devices, with progressive enhancement for larger screens using Tailwind's responsive prefixes.

```jsx
// Example: Mobile first, then tablet, then desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

## Component Responsiveness

### 1. Header Component
**Mobile (< 768px)**
- Hamburger menu icon
- Stacked navigation in dropdown
- Compact logo and branding

**Tablet & Desktop (≥ 768px)**
- Horizontal navigation bar
- Full logo with tagline
- Inline navigation items

```jsx
// Mobile menu toggle
<button className="md:hidden">
  {/* Hamburger icon */}
</button>

// Desktop navigation
<nav className="hidden md:flex space-x-2">
  {/* Navigation items */}
</nav>
```

### 2. Home Page
**Mobile (< 768px)**
- Single column layout
- Stacked generator cards
- Reduced font sizes
- Compact spacing

**Tablet (768px - 1024px)**
- Two-column grid for cards
- Medium font sizes
- Balanced spacing

**Desktop (≥ 1024px)**
- Three-column grid for cards
- Large hero text
- Generous spacing

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <GeneratorCard />
  <GeneratorCard />
  <GeneratorCard />
</div>
```

### 3. Generator Pages
**Mobile (< 1024px)**
- Single column layout
- Form above content
- Full-width components
- Reduced padding

**Desktop (≥ 1024px)**
- Two-column layout (1:2 ratio)
- Sticky sidebar form
- Side-by-side display
- Generous padding

```jsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
  <div className="lg:col-span-1">
    {/* Form - sticky on desktop */}
  </div>
  <div className="lg:col-span-2">
    {/* Generated content */}
  </div>
</div>
```

### 4. Input Form
**All Devices**
- Full-width inputs
- Stacked form fields
- Touch-friendly buttons (min 44px height)
- Clear labels and spacing

```jsx
<input className="w-full px-4 py-2 border rounded-lg" />
<button className="w-full py-3 px-6 rounded-lg">
  Generate
</button>
```

### 5. Footer
**Mobile (< 768px)**
- Single column layout
- Stacked sections
- Compact text

**Tablet & Desktop (≥ 768px)**
- Three-column grid
- Horizontal layout
- Full information display

```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  <div>{/* About */}</div>
  <div>{/* Links */}</div>
  <div>{/* Tech */}</div>
</div>
```

## Typography Scaling

### Font Sizes
```jsx
// Mobile → Desktop progression
text-4xl md:text-5xl lg:text-6xl  // Hero titles
text-xl md:text-2xl               // Subtitles
text-base md:text-lg              // Body text
text-sm                           // Small text
```

### Heading Sizes
```css
/* Mobile */
h1: 2rem (32px)
h2: 1.5rem (24px)
h3: 1.25rem (20px)

/* Desktop */
h1: 3.5rem (56px)
h2: 2rem (32px)
h3: 1.5rem (24px)
```

## Spacing System

### Padding & Margins
```jsx
// Mobile: Compact spacing
p-4 py-8

// Tablet: Medium spacing
md:p-6 md:py-12

// Desktop: Generous spacing
lg:p-8 lg:py-16
```

### Container Widths
```jsx
<div className="container mx-auto px-4">
  {/* Content */}
</div>

// Breakpoint-specific max-widths:
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px
```

## Interactive Elements

### Buttons
```jsx
// Touch-friendly sizing
<button className="px-4 py-2 md:px-6 md:py-3">
  {/* Minimum 44x44px touch target */}
</button>
```

### Cards
```jsx
// Responsive hover effects
<div className="transform hover:-translate-y-2 transition-all">
  {/* Card content */}
</div>
```

## Grid Layouts

### Generator Cards
```jsx
// 1 column mobile, 2 tablet, 3 desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
```

### Feature Sections
```jsx
// 1 column mobile, 3 desktop
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
```

### Form Layout
```jsx
// 1 column mobile, 3 columns desktop (1:2 ratio)
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
```

## Print Styles

### Print Optimization
```css
@media print {
  /* Hide navigation and buttons */
  header, footer, button {
    display: none !important;
  }

  /* Optimize content for printing */
  .markdown-content {
    font-size: 12pt;
    line-height: 1.5;
  }

  /* Page breaks */
  h1, h2, h3 {
    page-break-after: avoid;
  }
}
```

## Accessibility Features

### Focus States
```jsx
// Visible focus indicators
<button className="focus:ring-2 focus:ring-blue-500 focus:outline-none">
```

### Screen Reader Support
```jsx
// Hidden labels for screen readers
<span className="sr-only">Navigation menu</span>
```

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Tab order follows logical flow
- Enter/Space activate buttons

## Dark Mode Support

### System Preference Detection
```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #16171d;
    --text: #9ca3af;
    /* Dark mode colors */
  }
}
```

## Performance Optimizations

### Responsive Images
```jsx
// Use appropriate image sizes
<img 
  src="/image.jpg"
  srcSet="/image-sm.jpg 640w, /image-md.jpg 1024w"
  sizes="(max-width: 640px) 100vw, 50vw"
/>
```

### Lazy Loading
```jsx
// Lazy load off-screen content
<img loading="lazy" src="/image.jpg" />
```

## Testing Checklist

### Device Testing
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13 (390px)
- [ ] iPhone 14 Pro Max (430px)
- [ ] iPad Mini (768px)
- [ ] iPad Pro (1024px)
- [ ] Desktop (1280px)
- [ ] Large Desktop (1920px)

### Browser Testing
- [ ] Chrome (mobile & desktop)
- [ ] Safari (iOS & macOS)
- [ ] Firefox
- [ ] Edge

### Orientation Testing
- [ ] Portrait mode
- [ ] Landscape mode

### Feature Testing
- [ ] Navigation menu (mobile & desktop)
- [ ] Form inputs (touch & mouse)
- [ ] Generator cards (hover states)
- [ ] Content display (scrolling)
- [ ] Print functionality
- [ ] PDF export

## Common Responsive Patterns

### 1. Stack to Row
```jsx
// Stack on mobile, row on desktop
<div className="flex flex-col md:flex-row gap-4">
```

### 2. Hide/Show Elements
```jsx
// Show only on mobile
<div className="block md:hidden">Mobile only</div>

// Show only on desktop
<div className="hidden md:block">Desktop only</div>
```

### 3. Responsive Text Alignment
```jsx
// Center on mobile, left on desktop
<div className="text-center md:text-left">
```

### 4. Responsive Spacing
```jsx
// Smaller spacing on mobile, larger on desktop
<div className="space-y-4 md:space-y-8">
```

### 5. Conditional Sticky
```jsx
// Sticky only on desktop
<div className="lg:sticky lg:top-24">
```

## Best Practices

### 1. Mobile First
Always start with mobile styles, then add larger breakpoints:
```jsx
// ✅ Good
<div className="p-4 md:p-6 lg:p-8">

// ❌ Bad
<div className="lg:p-8 md:p-6 p-4">
```

### 2. Touch Targets
Ensure minimum 44x44px touch targets:
```jsx
<button className="min-h-[44px] min-w-[44px]">
```

### 3. Readable Line Length
Limit text width for readability:
```jsx
<p className="max-w-prose">Long text content</p>
```

### 4. Flexible Images
Make images responsive by default:
```jsx
<img className="w-full h-auto" />
```

### 5. Test on Real Devices
- Use browser DevTools for initial testing
- Test on actual devices for final validation
- Check touch interactions and gestures

## Responsive Utilities Reference

### Display
```jsx
hidden          // display: none
block           // display: block
inline-block    // display: inline-block
flex            // display: flex
grid            // display: grid
```

### Flexbox
```jsx
flex-row        // flex-direction: row
flex-col        // flex-direction: column
justify-start   // justify-content: flex-start
items-center    // align-items: center
```

### Grid
```jsx
grid-cols-1     // 1 column
grid-cols-2     // 2 columns
grid-cols-3     // 3 columns
gap-4           // gap: 1rem
```

### Spacing
```jsx
p-4             // padding: 1rem
px-4            // padding-left/right: 1rem
py-4            // padding-top/bottom: 1rem
m-4             // margin: 1rem
space-x-4       // horizontal spacing between children
space-y-4       // vertical spacing between children
```

### Sizing
```jsx
w-full          // width: 100%
h-screen        // height: 100vh
max-w-7xl       // max-width: 80rem
min-h-screen    // min-height: 100vh
```

## Conclusion

EduGen AI's responsive design ensures a consistent, high-quality user experience across all devices. The mobile-first approach with Tailwind CSS provides flexibility and maintainability while keeping the codebase clean and efficient.

For questions or improvements, refer to the [Tailwind CSS documentation](https://tailwindcss.com/docs/responsive-design).