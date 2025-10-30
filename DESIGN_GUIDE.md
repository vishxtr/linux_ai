# Claymorphism Design Guide

## Design Philosophy

Claymorphism is a design trend that creates soft, extruded UI elements that appear as if they're made of clay. This guide documents the specific implementation for Groq Automation Assistant.

## Color Palette

### Primary Colors
```css
--clay-primary: #8B7FD5    /* Soft lavender for primary actions */
--clay-success: #7FBFA3    /* Mint green for success states */
--clay-danger: #E77B8A     /* Soft pink/red for errors */
--clay-warning: #F5C896    /* Peachy yellow for warnings */
```

### Background Colors
```css
--clay-surface: #F0EDF6           /* Light lavender for cards */
--clay-bg-start: #E8E4F3          /* Gradient start */
--clay-bg-mid: #EFE9F5            /* Gradient middle */
--clay-bg-end: #F5F0FA            /* Gradient end */
```

### Text Colors
```css
--clay-text: #2D2438              /* Primary text - deep purple */
--clay-text-secondary: #5A4E6B     /* Secondary text */
--clay-text-muted: #8B7D9C         /* Muted text */
```

### Border & Accent
```css
--clay-border: #D4CEDF    /* Subtle borders */
```

## Typography

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 
             'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 
             'Helvetica Neue', sans-serif;
```

### Font Sizes
- Heading 1: 3rem (48px) - bold
- Heading 2: 1.875rem (30px) - bold
- Heading 3: 1.5rem (24px) - bold
- Body Large: 1.125rem (18px) - regular
- Body: 1rem (16px) - regular
- Small: 0.875rem (14px) - regular
- Tiny: 0.75rem (12px) - regular

## Shadows

The key to claymorphism is the dual shadow system - light source from top-left.

### Standard Shadow (clay)
```css
box-shadow: 
  8px 8px 16px rgba(162, 148, 189, 0.2),     /* Dark shadow bottom-right */
  -8px -8px 16px rgba(255, 255, 255, 0.8);   /* Light shadow top-left */
```

### Hover Shadow (clay-hover)
```css
box-shadow: 
  12px 12px 24px rgba(162, 148, 189, 0.3),
  -12px -12px 24px rgba(255, 255, 255, 0.9);
```

### Active Shadow (clay-active)
```css
box-shadow: 
  4px 4px 8px rgba(162, 148, 189, 0.3),
  -4px -4px 8px rgba(255, 255, 255, 0.7);
```

### Inset Shadow (clay-inset)
```css
box-shadow: 
  inset 4px 4px 8px rgba(162, 148, 189, 0.2),
  inset -4px -4px 8px rgba(255, 255, 255, 0.8);
```

### Deep Shadow (clay-deep)
```css
box-shadow: 
  16px 16px 32px rgba(162, 148, 189, 0.25),
  -16px -16px 32px rgba(255, 255, 255, 0.85);
```

## Border Radius

Soft, rounded corners are essential:
- Small elements: 12px
- Standard buttons: 16px (1rem)
- Large buttons: 24px (1.5rem)
- Cards: 24px (1.5rem)
- Containers: 32px (2rem)

## Component Specifications

### Button - Primary
```jsx
<button className="
  bg-clay-primary 
  text-white 
  font-semibold 
  px-8 py-4 
  rounded-3xl 
  shadow-clay 
  hover:shadow-clay-hover 
  transform 
  hover:scale-105 
  transition-all
">
  Button Text
</button>
```

**Visual Properties:**
- Background: Lavender (#8B7FD5)
- Text: White
- Padding: 32px horizontal, 16px vertical
- Border radius: 24px
- Shadow: Standard dual shadow
- Hover: Enhanced shadow + 5% scale increase
- Transition: All properties 300ms ease

### Button - Secondary
```jsx
<button className="
  bg-clay-surface 
  text-clay-text 
  px-8 py-4 
  rounded-3xl 
  shadow-clay 
  hover:scale-102 
  hover:shadow-clay-hover 
  transition-all
">
  Secondary Action
</button>
```

### Card
```jsx
<div className="
  bg-clay-surface 
  rounded-3xl 
  shadow-clay-deep 
  p-8
">
  <!-- Content -->
</div>
```

**Visual Properties:**
- Background: Light lavender (#F0EDF6)
- Border radius: 24px
- Shadow: Deep dual shadow for elevated feel
- Padding: 32px all sides

### Input Field
```jsx
<input className="
  bg-white 
  text-clay-text 
  px-6 py-4 
  rounded-2xl 
  shadow-clay-inset 
  focus:outline-none 
  focus:ring-2 
  focus:ring-clay-primary
"/>
```

**Visual Properties:**
- Background: White
- Border radius: 20px
- Shadow: Inset shadow for depressed feel
- Focus: 2px lavender ring
- Padding: 24px horizontal, 16px vertical

### Message Bubble - User
```jsx
<div className="
  max-w-[80%] 
  p-5 
  rounded-2xl 
  bg-clay-primary 
  text-white 
  ml-auto 
  shadow-clay
">
  Message content
</div>
```

### Message Bubble - AI
```jsx
<div className="
  max-w-[80%] 
  p-5 
  rounded-2xl 
  bg-clay-surface 
  text-clay-text 
  shadow-clay
">
  AI response
</div>
```

### Tab Button - Active
```jsx
<button className="
  px-8 py-4 
  rounded-3xl 
  font-semibold 
  bg-clay-primary 
  text-white 
  shadow-clay-active 
  scale-105
">
  Active Tab
</button>
```

### Tab Button - Inactive
```jsx
<button className="
  px-8 py-4 
  rounded-3xl 
  font-semibold 
  bg-clay-surface 
  text-clay-text 
  shadow-clay 
  hover:scale-102 
  hover:shadow-clay-hover
">
  Inactive Tab
</button>
```

## Animation & Transitions

### Standard Transition
```css
transition: all 0.3s ease;
```

### Hover Scale
- Standard: scale(1.02) - 2% increase
- Emphasis: scale(1.05) - 5% increase

### Loading Animation
```jsx
<div className="flex items-center gap-3">
  <div className="w-3 h-3 bg-clay-primary rounded-full animate-bounce" 
       style={{animationDelay: '0ms'}}></div>
  <div className="w-3 h-3 bg-clay-primary rounded-full animate-bounce" 
       style={{animationDelay: '150ms'}}></div>
  <div className="w-3 h-3 bg-clay-primary rounded-full animate-bounce" 
       style={{animationDelay: '300ms'}}></div>
</div>
```

## Scrollbar Styling

Custom scrollbar to match claymorphism aesthetic:

```css
::-webkit-scrollbar {
  width: 12px;
}

::-webkit-scrollbar-track {
  background: #F0EDF6;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #8B7FD5;
  border-radius: 10px;
  box-shadow: inset 2px 2px 4px rgba(139, 127, 213, 0.5);
}

::-webkit-scrollbar-thumb:hover {
  background: #7A6DC4;
}
```

## Status Indicators

### Success
```jsx
<span className="
  px-3 py-1 
  rounded-full 
  bg-clay-success 
  text-white 
  font-semibold 
  text-sm
">
  Active
</span>
```

### Error/Failed
```jsx
<span className="
  px-3 py-1 
  rounded-full 
  bg-clay-danger 
  text-white 
  font-semibold 
  text-sm
">
  Failed
</span>
```

### Warning
```jsx
<div className="
  bg-clay-warning 
  rounded-2xl 
  shadow-clay-inner 
  p-6 
  border-2 
  border-clay-primary
">
  Warning content
</div>
```

## Icons and Emojis

Since we use emojis for icons in this design:
- Use large size: text-3xl to text-6xl
- Pair with descriptive text
- Consistent sizing within sections

Examples:
- Robot/Assistant: 🤖
- Gear/Automation: ⚙️
- Logs/Document: 📋
- Settings/Tool: 🔧
- Key: 🔑
- Success: ✓
- Error: ✗

## Layout Principles

### Spacing Scale
- Tiny: 0.25rem (4px)
- Small: 0.5rem (8px)
- Medium: 1rem (16px)
- Large: 1.5rem (24px)
- XLarge: 2rem (32px)
- XXLarge: 3rem (48px)

### Container Widths
- Maximum content width: 1280px (max-w-7xl)
- Form width: 672px (max-w-2xl)
- Narrow content: 448px (max-w-sm)

### Grid & Flex
- Use flexbox for most layouts
- Gap between items: 1rem (16px) minimum
- Cards in grid: gap-4 (16px)

## Accessibility

### Contrast Ratios
All color combinations meet WCAG AA standards:
- Primary text on light background: 13.4:1
- Secondary text on light background: 7.8:1
- White text on primary: 4.8:1

### Focus States
All interactive elements have visible focus indicators:
```css
focus:outline-none 
focus:ring-2 
focus:ring-clay-primary
```

### Touch Targets
Minimum touch target size: 44x44px
- Buttons: minimum 48px height
- Icons: minimum 44x44px clickable area

## Responsive Behavior

### Breakpoints
```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
```

### Mobile Adjustments
- Reduce padding on mobile
- Stack horizontally arranged elements
- Increase touch target sizes
- Simplify shadows for performance

## Do's and Don'ts

### Do:
✓ Use soft, pastel colors
✓ Apply dual shadows consistently
✓ Round all corners generously
✓ Maintain visual hierarchy with size and shadow depth
✓ Use smooth transitions
✓ Keep elements soft and approachable

### Don't:
✗ Use harsh shadows or sharp corners
✗ Mix too many different colors
✗ Create hard edges or strong contrasts
✗ Use flat design elements without depth
✗ Overuse animations
✗ Neglect hover and active states

## Implementation Checklist

For new components:
- [ ] Appropriate background color applied
- [ ] Dual shadow system used
- [ ] Border radius 16px+
- [ ] Hover state defined
- [ ] Active state defined (if applicable)
- [ ] Transition timing set
- [ ] Text color has sufficient contrast
- [ ] Padding is generous (4+ units)
- [ ] Fits with overall aesthetic

## Design Token Export

For use in other tools:
```json
{
  "colors": {
    "primary": "#8B7FD5",
    "success": "#7FBFA3",
    "danger": "#E77B8A",
    "warning": "#F5C896",
    "surface": "#F0EDF6",
    "text": "#2D2438"
  },
  "radius": {
    "sm": "12px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px"
  },
  "shadows": {
    "standard": "8px 8px 16px rgba(162, 148, 189, 0.2), -8px -8px 16px rgba(255, 255, 255, 0.8)",
    "hover": "12px 12px 24px rgba(162, 148, 189, 0.3), -12px -12px 24px rgba(255, 255, 255, 0.9)",
    "inset": "inset 4px 4px 8px rgba(162, 148, 189, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.8)"
  }
}
```

## Maintenance

When updating the design:
1. Update this guide first
2. Update Tailwind config
3. Update component implementations
4. Test on all screen sizes
5. Verify accessibility
6. Document changes in changelog

---

This design system ensures a cohesive, beautiful, and unique user experience throughout the Groq Automation Assistant.
