# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Build & Development:**
- `yarn dev` - Start development server on port 3000 with auto-open browser
- `yarn dev:prod` - Start development server in production mode
- `yarn build` - Build with TypeScript check and Vite build
- `yarn build:dev` - Build in development mode
- `yarn build:prod` - Build in production mode
- `yarn preview` - Preview production build locally

**Code Quality:**
- `yarn lint` - Run ESLint with strict rules (max 0 warnings)
- `yarn lint:fix` - Auto-fix ESLint issues
- `yarn format` - Format code with Prettier
- TypeScript: Use `tsc --noEmit` to type-check without building

**Storybook:**
- `yarn storybook` - Run Storybook on port 6006
- `yarn build-storybook` - Build Storybook for production

## Architecture Overview

### Tech Stack
- **Frontend:** React 18 + TypeScript + Vite
- **Routing:** Wouter (lightweight React router)
- **State Management:** Redux Toolkit with Redux Persist
- **UI Libraries:** Ant Design v5 + Custom component library
- **Styling:** Tailwind CSS + CSS Modules for components
- **Icons:** Lucide React
- **Build:** Vite with plugins (React, ESLint, SVGR, console removal)

### Project Structure
```
src/
├── components/         # Reusable UI components
│   ├── library/       # Design system components (Button, Input, Tabs, etc.)
│   └── container.js/  # App container and error boundary
├── screens/           # Page-level components
├── routes/            # Routing configuration
├── redux/             # State management
│   ├── slices/        # Redux Toolkit slices
│   ├── actions/       # Async actions
│   └── store.ts       # Store configuration
├── providers/         # Context providers (Theme, WebSocket, Antd)
├── hooks/             # Custom React hooks
├── services/          # API services and utilities
├── utils/             # Utility functions
├── types/             # TypeScript type definitions
└── styles/            # Global styles and Ant Design overrides
```

### Key Patterns & Conventions

**Path Aliases:**
- Use `~/*` for all imports from src (configured in Vite and TypeScript)
- Example: `import Button from '~/components/library/Button'`

**Component Library:**
- Custom components in `src/components/library/` use CSS Modules + Tailwind
- Components follow the pattern: `component.tsx`, `component.module.css`, `component.stories.tsx`
- Use Class Variance Authority (CVA) for component variants
- Components include TypeScript interfaces with proper prop types

**Redux Setup:**
- Store uses Redux Toolkit with persistence via redux-persist
- Typed hooks in `src/hooks/redux-hooks.ts` (`useAppDispatch`, `useAppSelector`)
- Slices follow standard Redux Toolkit patterns
- Development mode enables Redux DevTools

**Routing:**
- Uses Wouter for lightweight routing
- Routes defined in `src/routes/routes.tsx` with configuration array
- Supports lazy loading with React.Suspense
- Private routes handled via `PrivateRoute` component

**Styling:**
- Tailwind with custom theme (custom breakpoints, colors, fonts)
- Dark mode support via `class` strategy
- Custom font sizes using rem units (62.5% base)
- CSS Modules for component-specific styles
- Utility function `cn()` for conditional classes using clsx + tailwind-merge

**Environment & Configuration:**
- Environment variables via Vite (`VITE_` prefix)
- App mode detection in `src/env.ts`
- Vite config includes SVG-as-React-component support
- Development server on port 3000 with network access

## Development Guidelines

**Adding New Components:**
1. Create folder in `src/components/library/[component-name]/`
2. Include: `component.tsx`, `component.module.css`, `index.tsx`, optionally `component.stories.tsx`
3. Use CVA for variants, TypeScript interfaces, and follow existing Button/Input patterns
4. Export from parent index files for clean imports

**State Management:**
- Create new slices in `src/redux/slices/`
- Add to store's `combineReducers` in `store.ts`
- Use typed hooks (`useAppSelector`, `useAppDispatch`) instead of raw Redux hooks
- Persist important state; add non-persistent slices to blacklist

**API Integration:**
- Use services in `src/services/` for API calls
- Leverage custom hooks like `useCancelToken` for request management
- Follow existing patterns in `api-services.ts`

**Code Quality:**
- Git hooks run lint-staged with ESLint + Prettier on commit
- Strict TypeScript configuration with unused variable checks
- ESLint includes unused imports plugin and React-specific rules
- Use the existing utility functions (className helpers, regex patterns, etc.)

## Testing & Storybook

The project includes Storybook configuration for component development and testing. Component stories should be co-located with components following the `.stories.tsx` naming convention.

## Theme System

The project supports both custom Tailwind theming and Ant Design theme customization through dedicated providers. The theme system includes:
- Custom color palette with semantic color names
- Font system using Poppins and custom fonts
- Responsive breakpoint system with mobile-first approach
- Dark mode support with class-based toggling