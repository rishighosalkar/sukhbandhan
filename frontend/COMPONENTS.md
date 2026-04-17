# Component Reference Guide

## 📦 All Components

### Core Components

#### 1. **Button.tsx**
```typescript
<Button variant="primary" size="lg" fullWidth onClick={handleClick}>
  Register Free
</Button>
```
- **Variants**: `primary`, `secondary`, `outline`
- **Sizes**: `sm`, `md`, `lg`
- **Props**: `fullWidth`, `onClick`, `className`

---

#### 2. **Navbar.tsx**
Sticky navigation with scroll detection
- Logo with emoji (💍)
- Language toggle button (मराठी)
- Login button
- Automatic shadow on scroll
- Responsive (logo text hidden on mobile)

**Features**:
- Smooth sticky positioning
- Gradient background on top
- White background when scrolled
- Border bottom on scroll

---

#### 3. **HeroSection.tsx**
Full-screen landing hero
- Decorative gradient background blobs
- Main heading with accent color
- Subheading & description
- Two CTA buttons
- Verification badges below CTAs

**Key Elements**:
- `min-h-screen` for full viewport
- Responsive text sizing (4xl → 6xl)
- Centered content with max-width

---

#### 4. **VerificationBadges.tsx**
Badge showcase component
- Phone, ID, Family verification
- Check mark icon (✓)
- White background with shadow
- Flex horizontal layout
- Maps over VERIFICATION_BADGES constant

---

#### 5. **ProfileCard.tsx**
Individual profile display card
```typescript
interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  profession: string;
  image: string;
  verified: boolean;
}
```

**Features**:
- Favorite toggle with emoji (❤️/🤍)
- Verified badge top-right
- Image with gradient background
- Name & age on one line
- Location with 📍 icon
- Profession with 💼 icon
- "View Profile" button (full-width)
- Hover lift effect (transform: -translate-y-2)

---

#### 6. **FeaturedProfiles.tsx**
Grid of profile cards
- Section title with accent: "Featured **Profiles**"
- 3-column grid (responsive)
- Descriptive subtitle
- "View All Profiles" button at bottom
- Maps over FEATURED_PROFILES constant

**Responsive**:
- 1 column on mobile
- 2 columns on tablet (md)
- 3 columns on desktop (lg)

---

#### 7. **HowItWorks.tsx**
3-step process guide
```typescript
interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}
```

**Features**:
- Gradient background cards (primary-light → white)
- Circular step number badges
- Connector lines on desktop
- No connectors on mobile
- Step-by-step journey visualization

---

#### 8. **SuccessStories.tsx**
Customer testimonials
```typescript
interface TestimonialCardData {
  coupleNames: string;
  location: string;
  message: string;
}
```

**Features**:
- 5-star rating display (⭐⭐⭐⭐⭐)
- Couple names and location
- Italic testimonial message
- White cards with shadow-to-shadow-xl hover
- 2-column responsive grid
- Divider between message and names

---

#### 9. **CTASection.tsx**
Final call-to-action section
- Gradient background (primary → secondary)
- Large bold heading with accent word
- Subtext promise
- "Get Started Now" button (inverted colors)
- Trust signals at bottom
- Decorative blur blobs

**Copy**:
- "Ready to Find Your **Partner?**"
- Trust indicators: Safe, Secure, Privacy, 24/7 Support

---

#### 10. **Footer.tsx**
Comprehensive footer
- 4-column grid
- Brand section with description
- Quick Links (Browse, How It Works, Success Stories, About)
- Support (Contact, Privacy, Terms, FAQ)
- Contact info (email, phone, social)
- Copyright notice

**Features**:
- Dark gray background (text-primary color)
- White text with hover effects
- Responsive grid (1 → 4 columns)
- Social media icons (f, in, ig)

---

#### 11. **Card.tsx** (Basic)
Reusable card wrapper
```typescript
<Card className="p-8">
  {/* Content */}
</Card>
```
- White background
- Rounded corners (8px)
- Shadow with hover enhancement
- Accepts children & className

---

### Page Components

#### **LandingPage.tsx**
Main landing page composition
- Imports all sections
- Renders in order:
  1. HeroSection
  2. FeaturedProfiles
  3. HowItWorks
  4. SuccessStories
  5. CTASection

```typescript
<main className="flex-1">
  <HeroSection />
  <FeaturedProfiles />
  <HowItWorks />
  <SuccessStories />
  <CTASection />
</main>
```

---

#### **App.tsx**
Root application component
```typescript
<div className="flex flex-col min-h-screen bg-white">
  <Navbar />
  <LandingPage />
  <Footer />
</div>
```

---

## 🔌 Constants & Data

### `constants/index.ts`

**FEATURED_PROFILES** (3 profiles)
- Priya, 26, Chiplun, Software Engineer
- Anjali, 24, Khed, Design Professional
- Sneha, 25, Ratnagiri, Marketing Manager

**HOW_IT_WORKS_STEPS** (3 steps)
- Step 1: Create Your Profile
- Step 2: Browse & Connect
- Step 3: Find Your Match

**SUCCESS_STORIES** (2 stories)
- Rajesh & Pooja (Chiplun)
- Vikram & Deepa (Khed)

**VERIFICATION_BADGES** (3 badges)
- Phone Verified
- ID Verified
- Family Verified

---

## 📐 Types

### `types/index.ts`

```typescript
// Profile for featured profiles section
interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  profession: string;
  image: string;
  verified: boolean;
}

// Testimonial/success story
interface TestimonialCardData {
  id: string;
  coupleNames: string;
  location: string;
  message: string;
}

// Process step
interface HowItWorksStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

// Button component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
}

// Card wrapper
interface CardProps {
  children: React.ReactNode;
  className?: string;
}
```

---

## 🎨 Tailwind Classes Used

### Layout
- `flex` `flex-col` `flex-wrap` `grid` `gap-4` `gap-8`
- `max-w-*` `mx-auto` `absolute` `relative` `sticky`

### Sizing
- `w-full` `h-full` `min-h-screen` `p-4` `px-4` `py-3`

### Typography
- `text-xs` `text-sm` `text-base` `text-lg` `text-xl` `text-2xl` ... `text-6xl`
- `font-bold` `font-semibold` `leading-*`

### Colors
- `text-primary` `text-secondary` `text-text-primary` `text-text-secondary`
- `bg-primary` `bg-secondary` `bg-white` `bg-neutral`

### Effects
- `shadow-md` `shadow-lg` `shadow-xl` `shadow-2xl`
- `hover:shadow-*` `transition-*` `duration-300` `ease-in-out`
- `rounded-lg` `rounded-full` `rounded-2xl`

### Responsive
- `hidden` `sm:block` `md:flex` `lg:grid` etc.
- `sm:px-6` `lg:px-8` (responsive padding)
- `sm:text-5xl` `lg:text-6xl` (responsive text)

### Effects
- `scale-95` `hover:scale-105` `-translate-y-2` `hover:-translate-y-2`
- `blur-3xl` `opacity-5` `opacity-10`

---

## 🚀 Quick Reference: Making Changes

### Adding a New Profile
Edit `src/constants/index.ts` → `FEATURED_PROFILES`
```typescript
{
  id: '4',
  name: 'New Name',
  age: 26,
  location: 'City, State',
  profession: 'Job Title',
  image: 'https://...',
  verified: true,
}
```

### Changing Colors
Edit `tailwind.config.ts` under `theme.extend.colors`
```typescript
colors: {
  primary: "#YOUR_COLOR",
  // ...
}
```

### Adding a New Section
1. Create new component in `src/components/`
2. Export from `src/components/index.ts`
3. Import in `src/pages/LandingPage.tsx`
4. Add to JSX in order

### Modifying Button Styles
Edit `src/components/Button.tsx`
```typescript
const variantStyles = {
  primary: 'bg-primary ... ', // Modify here
  // ...
}
```

---

## ✅ Component Checklist

- [x] Button (with 3 variants)
- [x] Navbar (sticky, responsive)
- [x] HeroSection (full-screen)
- [x] VerificationBadges (inline)
- [x] ProfileCard (interactive)
- [x] FeaturedProfiles (grid)
- [x] HowItWorks (3-step process)
- [x] SuccessStories (testimonials)
- [x] CTASection (final push)
- [x] Footer (comprehensive)
- [x] Card (wrapper)
- [x] LandingPage (composition)
- [x] App (root)

---

## 📊 File Statistics

- **Total Components**: 11
- **Total Pages**: 1
- **Total Types**: 5 interfaces
- **Mock Data Tables**: 4
- **Production Build**: 156KB (gzipped)
- **CSS delivered**: 16.99KB (gzipped: 3.94KB)
- **JavaScript delivered**: 156.24KB (gzipped: 49.37KB)

---

## 🔗 Import Examples

```typescript
// Components
import { 
  Button, 
  Navbar, 
  HeroSection,
  FeaturedProfiles 
} from '@/components';

// Types
import { Profile, ButtonProps } from '@/types';

// Constants
import { FEATURED_PROFILES, SUCCESS_STORIES } from '@/constants';

// Pages
import LandingPage from '@/pages/LandingPage';
```

---

**Last Updated**: April 13, 2026
**Status**: Complete & Production-Ready ✅
