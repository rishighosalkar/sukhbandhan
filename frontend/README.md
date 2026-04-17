# Korkan Matrimony - Frontend

A modern, production-ready React + TypeScript matrimony platform built with Tailwind CSS.

## 🎯 Project Overview

This is a landing page and matrimony platform for connecting families in the Korkan community. The application is fully responsive and follows modern React best practices.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx       # Button component with variants
│   │   ├── Card.tsx         # Card component
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── ProfileCard.tsx  # Profile display card
│   │   ├── VerificationBadges.tsx  # Verification badges
│   │   ├── FeaturedProfiles.tsx    # Featured profiles section
│   │   ├── HowItWorks.tsx   # How it works section
│   │   ├── SuccessStories.tsx  # Success stories section
│   │   ├── Footer.tsx       # Footer
│   │   └── index.ts         # Barrel export
│   ├── pages/
│   │   └── LandingPage.tsx  # Main landing page
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces/types
│   ├── constants/
│   │   └── index.ts         # Mock data and constants
│   ├── App.tsx              # Root app component
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # Vite type definitions
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
├── tailwind.config.ts       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
└── .gitignore               # Git ignore file
```

## 🎨 Components Overview

### Core Components

- **Button**: Versatile button component with 3 variants (primary, outline, ghost) and 3 sizes
- **Card**: Reusable card container with shadow and hover effects
- **Navbar**: Sticky navigation with logo and auth buttons
- **ProfileCard**: Displays matrimony profiles with verification badge, actions, and image
- **VerificationBadges**: Shows platform verification features
- **FeaturedProfiles**: Grid of featured profile cards
- **HowItWorks**: Steps for using the platform
- **SuccessStories**: Testimonials from successful matches
- **Footer**: Comprehensive footer with links and contact info

## 🎨 Design System

### Color Palette
- **Primary**: `#FF5722` (Orange-Red)
- **Secondary**: `#F57C00` (Orange)
- **Background**: `#FFF8F5` (Light cream)
- **Text Primary**: `#212121` (Dark gray)
- **Text Secondary**: `#757575` (Medium gray)

### Typography
- Font Family: Segoe UI, Roboto, sans-serif
- Responsive text sizes for mobile, tablet, and desktop

### Spacing
- Uses Tailwind's default spacing scale
- Consistent padding and margins throughout

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn/pnpm

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start dev server
npm run dev

# The application will be available at http://localhost:5173
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Type Checking

```bash
# Check for TypeScript errors
npm run type-check
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components use Tailwind's responsive classes (`sm:`, `md:`, `lg:`, `xl:`)

## 🔧 Configuration Files

### tsconfig.json
- Strict mode enabled for type safety
- Path alias `@` pointing to `src/`
- Target: ES2020

### tailwind.config.ts
- Custom color palette matching design
- Extended spacing utilities
- Optimized for production build

### vite.config.ts
- React plugin for JSX support
- Path alias configuration for clean imports
- Optimized build settings

## 📦 Dependencies

### Main Dependencies
- `react@^18.2.0` - React library
- `react-dom@^18.2.0` - DOM rendering
- `react-icons@^4.12.0` - Icon library

### Dev Dependencies
- `typescript@^5.3` - Type checking
- `vite@^5.0.0` - Build tool
- `tailwindcss@^3.3.6` - Styling
- `@vitejs/plugin-react@^4.2.0` - Vite React plugin

## 🎯 Key Features

✅ **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
✅ **Type Safe**: Full TypeScript support with strict mode
✅ **Modular Components**: Reusable components with clear separation of concerns
✅ **Tailwind CSS**: Utility-first styling with custom configuration
✅ **Mock Data**: Ready-to-customize data structure for backend integration
✅ **Accessibility**: Semantic HTML, alt text, and ARIA attributes
✅ **Smooth Animations**: CSS transitions and hover effects
✅ **SEO Friendly**: Proper meta tags and semantic structure

## 🔄 Mock Data

All data is stored in `src/constants/index.ts`:
- Featured profiles
- How it works steps
- Success stories
- Navigation links

Easy to replace with API calls when backend is ready.

## 📝 Notes for Development

### Adding New Components

1. Create component in `src/components/`
2. Export from `src/components/index.ts`
3. Import and use in pages

Example:
```tsx
import { Button, Card } from '@/components';

export const MyComponent = () => {
  return (
    <Card>
      <Button onClick={() => console.log('Clicked')}>
        Click me
      </Button>
    </Card>
  );
};
```

### Updating Mock Data

Edit `src/constants/index.ts` to modify:
- Profile data
- Steps/features
- Success stories
- Navigation links

### Styling

All styling uses Tailwind CSS. Custom theme values are in `tailwind.config.ts`:
- Colors: Korkan matrimony theme colors
- Spacing: Standard scales
- Typography: System fonts

Avoid writing CSS; use Tailwind classes instead.

## 🌐 Future Enhancements

- [ ] Authentication system
- [ ] Backend API integration
- [ ] Advanced profile filtering/search
- [ ] Match recommendations engine
- [ ] User notifications
- [ ] Chat/messaging system
- [ ] Image optimization and CDN
- [ ] Performance monitoring
- [ ] Analytics integration
- [ ] Dark mode support

## 📄 License

This project is proprietary and confidential.

## 👥 Support

For questions or issues, contact the development team.
