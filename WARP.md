# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common Development Commands

### Development Server
```bash
yarn dev                    # Start development server on port 3000
yarn dev:prod              # Start development server in production mode
```

### Building
```bash
yarn build                 # Type check and build for production
yarn build:dev             # Build for development environment
yarn build:prod            # Build for production environment
```

### Code Quality
```bash
yarn lint                  # Run ESLint with error reporting
yarn lint:fix              # Auto-fix ESLint issues
yarn format                # Format code with Prettier
```

### Testing & Development Tools
```bash
yarn storybook             # Start Storybook on port 6006
yarn build-storybook       # Build Storybook for production
```

### Utilities
```bash
yarn clean                 # Remove node_modules and lock files
yarn preview               # Preview production build locally
```

## Architecture Overview

### Technology Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 6 with custom plugins (ESLint, SVG-as-React, Console removal)
- **Routing**: Wouter (lightweight React router)
- **State Management**: Redux Toolkit with Redux Persist
- **UI Framework**: Ant Design 5 with custom Tailwind CSS integration
- **Styling**: Tailwind CSS with custom design system

### Project Structure

#### Core Application Flow
1. **Entry Point**: `src/main.tsx` - Sets up providers, Redux store, and global styles
2. **App Component**: `src/App.tsx` - Wraps routes with Container and ErrorBoundary
3. **Routing**: `src/routes/routes.tsx` - Configures application routes with lazy loading

#### State Management Architecture
- **Store**: `src/redux/store.ts` - Redux Toolkit store with persistence
- **Slices**: Located in `src/redux/slices/` (counter and container stores)
- **Typed Hooks**: `src/hooks/redux-hooks.ts` - Type-safe Redux hooks
- **Actions**: `src/redux/actions/` - Redux actions (including auth)

#### API & Services Layer
- **API Service**: `src/services/api-services.ts` - Centralized Axios instance with interceptors
- **Auth Handling**: Automatic token injection and 401 error handling
- **Error Management**: Integrated with Alertify for user notifications
- **Cancel Tokens**: Built-in request cancellation support

#### Component Architecture
- **Screens**: `src/screens/` - Page-level components
- **Components**: `src/components/` - Reusable UI components
- **Layout**: `src/layout/` - Layout components (header, sidebar)
- **Providers**: `src/providers/` - Context providers (Theme, Antd, WebSocket)

#### Styling & Design System
- **Tailwind Config**: Custom breakpoints, colors, and utilities
- **Font System**: Poppins and custom fonts with rem-based sizing
- **Color Palette**: Custom primary/secondary colors with semantic variants
- **Dark Mode**: Class-based dark mode support

### Development Patterns

#### Path Aliases
- Use `~/*` for all imports from `src/` directory
- Example: `import Component from '~/components/Component'`

#### Environment Configuration
- Development: `.env.development` - API endpoints and keys
- Production: `.env.production` - Production configuration
- Access via `import.meta.env.VITE_*` variables

#### Code Quality Setup
- **ESLint**: Strict TypeScript rules with import resolution
- **Prettier**: 4-space tabs, single quotes, Tailwind plugin integration
- **Husky + Lint-staged**: Pre-commit hooks for linting and formatting
- **Type Checking**: Strict TypeScript configuration with path mapping

#### Component Development
- **Storybook**: Component documentation and testing
- **Lazy Loading**: Route-based code splitting
- **Error Boundaries**: Wrapped around main application
- **Hot Reloading**: Vite HMR with React Fast Refresh

### Key Integration Points

#### Redux Integration
- Persistent store with localStorage
- Type-safe dispatch and selector hooks
- Middleware configured for async operations
- Development tools enabled in dev mode

#### Styling Integration
- Ant Design reset with custom overrides in `src/styles/antd-style.css`
- Global styles in `src/styles/globals.css`
- Tailwind + Ant Design coexistence pattern
- Custom CSS variables for shadcn/ui compatibility

#### API Integration
- Centralized error handling with user notifications
- Automatic authentication token management
- Request/response interceptors for common logic
- Support for request cancellation tokens

### Development Workflow Notes

#### File Organization
- Group related files by feature/domain when possible
- Use index.ts files for clean imports
- Separate types, constants, and utilities into dedicated folders

#### TypeScript Configuration
- Strict mode enabled with unused variable checking
- Path aliases configured for clean imports
- Bundler module resolution for Vite compatibility

#### Performance Considerations
- Console statements automatically removed in production builds
- SVG imports as React components for better bundling
- Route-based code splitting with React.lazy
- Tailwind purging configured for optimal bundle size