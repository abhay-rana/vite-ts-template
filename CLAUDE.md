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

## CLI Scaffold Project Structure

This repository serves as the foundation for creating a CLI tool that scaffolds Vite React TypeScript projects. The CLI tool will prompt users with multiple configuration questions and generate customized project templates based on their selections.

```
create-my-vite-app/
├── bin/
│   └── index.js        # Main CLI entry point with argument parsing and command routing
├── lib/
│   ├── prompts.js      # Interactive user prompts for template selection and configuration
│   ├── install.js      # Dependency installation logic and package manager detection
│   └── setup.js        # Post-setup tasks (git init, final messages, cleanup)
├── templates/
│   ├── base/           # Vite + React + TS (minimal setup)
│   ├── components/     # Reusable template components and configurations
│   └── configs/        # Configuration files for different library combinations
├── package.json        # CLI package configuration with bin entry and dependencies
└── README.md           # CLI usage documentation and examples
```

### Interactive CLI Prompts

The CLI will ask users a series of questions to customize their project:

#### Core Project Configuration
1. **Project Name**: "What is the name of your project?"
   - Validates project name format
   - Checks if directory already exists
   - Creates project directory

2. **Package Manager**: "Which package manager would you like to use?"
   - Options: npm, yarn, pnpm
   - Auto-detects available package managers

#### UI Library & Styling
3. **UI Component Library**: "Do you want to include a UI component library?"
   - ✅ Ant Design v5 (with theme customization)
   - ✅ Material-UI (MUI)
   - ✅ Chakra UI
   - ❌ None (custom components only)

4. **CSS Framework**: "Which CSS framework would you like to use?"
   - ✅ Tailwind CSS (with custom config)
   - ✅ CSS Modules
   - ✅ Styled Components
   - ❌ Plain CSS only

#### State Management & Data Fetching
5. **State Management**: "Do you need state management?"
   - ✅ Redux Toolkit (with Redux Persist)
   - ✅ Zustand
   - ✅ Jotai
   - ❌ React state only

6. **Data Fetching**: "Do you want to include data fetching libraries?"
   - ✅ React Query (TanStack Query)
   - ✅ SWR
   - ✅ Apollo Client (for GraphQL)
   - ❌ Fetch API only

#### Routing & Development Tools
7. **Routing**: "Do you need client-side routing?"
   - ✅ React Router v6
   - ✅ Wouter (lightweight)
   - ❌ No routing

8. **Development Tools**: "Which development tools would you like?"
   - ✅ Storybook (component development)
   - ✅ ESLint + Prettier (code quality)
   - ✅ Husky + lint-staged (git hooks)
   - ✅ Jest + Testing Library (testing)

9. **Icons & Assets**: "Do you want icon libraries?"
   - ✅ Lucide React
   - ✅ React Icons
   - ✅ Heroicons
   - ❌ No icon library

#### Additional Features
10. **Progressive Web App**: "Make it a PWA?"
    - ✅ Yes (with service worker and manifest)
    - ❌ No

11. **Git Repository**: "Initialize Git repository?"
    - ✅ Yes (with initial commit)
    - ❌ No

### Dynamic Template Generation

Based on user selections, the CLI will:

1. **Copy Base Template**: Start with Vite + React + TypeScript foundation
2. **Apply Configurations**: Add selected libraries and their configurations
3. **Modify Files**: Update package.json, vite.config.ts, and other config files
4. **Add Components**: Include component examples for selected UI libraries
5. **Setup Development Environment**: Configure ESLint, Prettier, and other tools
6. **Install Dependencies**: Run package manager installation
7. **Initialize Git**: Create initial commit if requested

### Template Combinations

The CLI supports these common combinations:

- **Minimal**: Vite + React + TS + Tailwind
- **Enterprise**: Vite + React + TS + Ant Design + Redux Toolkit + React Query + React Router
- **Modern Stack**: Vite + React + TS + Tailwind + Zustand + React Query + Wouter
- **Full Featured**: All libraries with Storybook, testing, and PWA support

### CLI Features
- Interactive template selection with multiple configuration options
- Project name validation and directory creation
- Dynamic dependency installation based on selections
- Automatic configuration file generation
- Git repository initialization with initial commit
- Post-setup instructions with next steps and useful commands
- Support for multiple package managers (npm, yarn, pnpm)