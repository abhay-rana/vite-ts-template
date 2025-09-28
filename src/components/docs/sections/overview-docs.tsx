import React from 'react';
import { Link } from 'wouter';
import { Zap, Package, Shield, Code, GitBranch, Sparkles } from 'lucide-react';
import CodeBlock from '../code-block';

const OverviewDocs: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center py-12 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-xl text-white">
                <h1 className="text-5xl font-bold mb-4">
                    Vite TypeScript React Template
                </h1>
                <p className="text-xl opacity-90 mb-6 max-w-2xl mx-auto">
                    A production-ready, lightweight React template with modern tooling,
                    best practices, and enterprise-grade architecture
                </p>
                <div className="flex justify-center gap-4">
                    <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                        <span className="text-sm font-medium">React 18</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                        <span className="text-sm font-medium">TypeScript</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                        <span className="text-sm font-medium">Vite ⚡</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-2">
                        <span className="text-sm font-medium">Wouter 🛣️</span>
                    </div>
                </div>
            </div>

            {/* Key Features */}
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🚀 Why This Template?</h2>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                        <Zap className="text-blue-600 mb-4" size={32} />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h3>
                        <p className="text-gray-600 text-sm">
                            Vite + SWC for instant dev server and optimized builds.
                            Wouter keeps routing lightweight at just 2KB.
                        </p>
                    </div>

                    <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                        <Shield className="text-green-600 mb-4" size={32} />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Type Safe</h3>
                        <p className="text-gray-600 text-sm">
                            Strict TypeScript configuration with comprehensive type definitions.
                            Catch errors at compile time, not runtime.
                        </p>
                    </div>

                    <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
                        <Sparkles className="text-purple-600 mb-4" size={32} />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Production Ready</h3>
                        <p className="text-gray-600 text-sm">
                            Enterprise patterns, error boundaries, state persistence,
                            and optimized builds ready for deployment.
                        </p>
                    </div>
                </div>
            </section>

            {/* Quick Start */}
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">⚡ Quick Start</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Clone & Install</h3>
                        <CodeBlock
                            title="Terminal"
                            code={`# Clone the repository
git clone https://github.com/your-username/vite-ts-template.git
cd vite-ts-template

# Install dependencies
yarn install

# Start development server
yarn dev`}
                        />
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4">Available Scripts</h3>
                        <CodeBlock
                            title="package.json scripts"
                            code={`# Development
yarn dev          # Start dev server
yarn dev:prod     # Dev server in prod mode

# Building
yarn build        # Production build
yarn build:dev    # Development build

# Code Quality
yarn lint         # Run ESLint
yarn format       # Format with Prettier

# Documentation
yarn storybook    # Component docs`}
                        />
                    </div>
                </div>
            </section>

            {/* Architecture Overview */}
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🏗️ Architecture</h2>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <CodeBlock
                        title="Project Structure"
                        code={`src/
├── components/
│   ├── library/          # Design system components
│   │   ├── Button/       # Button with variants & stories
│   │   ├── Input/        # Form inputs
│   │   ├── Tabs/         # Tab navigation
│   │   └── ...
│   └── container.js/     # App container & error boundary
├── screens/              # Page-level components
├── routes/               # Routing configuration
├── redux/                # State management
│   ├── slices/           # Redux Toolkit slices
│   ├── actions/          # Async actions
│   └── store.ts          # Store configuration
├── providers/            # Context providers
├── hooks/                # Custom React hooks
├── services/             # API services & utilities
├── utils/                # Helper functions
└── styles/               # Global styles & themes`}
                    />
                </div>
            </section>

            {/* Tech Stack */}
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🛠️ Complete Tech Stack</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 flex items-center">
                            <Code className="mr-2 text-blue-600" size={20} />
                            Core
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• React 18</li>
                            <li>• TypeScript</li>
                            <li>• Vite + SWC</li>
                            <li>• ESM Support</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 flex items-center">
                            <Package className="mr-2 text-green-600" size={20} />
                            Routing & State
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• Wouter (2KB)</li>
                            <li>• Redux Toolkit</li>
                            <li>• Redux Persist</li>
                            <li>• Custom Hooks</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 flex items-center">
                            <Sparkles className="mr-2 text-purple-600" size={20} />
                            UI & Styling
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• Ant Design v5</li>
                            <li>• Tailwind CSS</li>
                            <li>• CSS Modules</li>
                            <li>• Lucide Icons</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-gray-900 flex items-center">
                            <GitBranch className="mr-2 text-orange-600" size={20} />
                            DX & Quality
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• ESLint + Prettier</li>
                            <li>• Husky + lint-staged</li>
                            <li>• Storybook</li>
                            <li>• Path Aliases</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Key Benefits */}
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">🎯 Key Benefits</h2>

                <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                        <h3 className="font-semibold text-gray-900 mb-2">🚀 Performance First</h3>
                        <p className="text-gray-600 text-sm">
                            Wouter saves 43KB+ vs React Router. Vite + SWC for instant dev experience.
                            Lazy loading and code splitting built-in.
                        </p>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                        <h3 className="font-semibold text-gray-900 mb-2">🛡️ Enterprise Patterns</h3>
                        <p className="text-gray-600 text-sm">
                            Error boundaries, private routes, centralized state, API interceptors,
                            and comprehensive TypeScript coverage.
                        </p>
                    </div>

                    <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                        <h3 className="font-semibold text-gray-900 mb-2">👨‍💻 Developer Experience</h3>
                        <p className="text-gray-600 text-sm">
                            Hot reload, path aliases, auto-formatting, pre-commit hooks,
                            and comprehensive documentation with live examples.
                        </p>
                    </div>
                </div>
            </section>

            {/* Next Steps */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">🎉 Ready to Explore?</h2>
                <p className="mb-6 opacity-90">
                    Dive into the interactive documentation and see all features in action!
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link href="/routing">
                        <a className="px-6 py-3 bg-white/20 backdrop-blur rounded-lg font-medium hover:bg-white/30 transition-colors">
                            🛣️ Explore Routing
                        </a>
                    </Link>
                    <Link href="/components">
                        <a className="px-6 py-3 bg-white/20 backdrop-blur rounded-lg font-medium hover:bg-white/30 transition-colors">
                            🎨 Component Library
                        </a>
                    </Link>
                    <Link href="/hooks">
                        <a className="px-6 py-3 bg-white/20 backdrop-blur rounded-lg font-medium hover:bg-white/30 transition-colors">
                            🔧 Custom Hooks
                        </a>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default OverviewDocs;