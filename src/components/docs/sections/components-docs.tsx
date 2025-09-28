import React from 'react';
import { Link } from 'wouter';
import { Palette, Component, BookOpen, Code2 } from 'lucide-react';
import CodeBlock from '../code-block';

const ComponentsDocs: React.FC = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    🎨 Component Library
                </h1>
                <p className="text-xl text-gray-600">
                    Custom design system built with Ant Design, Tailwind CSS, and Class Variance Authority
                </p>
            </div>

            {/* Live Component Demos */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">🚀 Live Component Demos</h2>

                <div className="grid md:grid-cols-3 gap-6">
                    <Link href="/button">
                        <a className="block p-6 bg-blue-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-colors">
                            <Component className="text-blue-600 mb-4" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Button Components</h3>
                            <p className="text-sm text-gray-600">
                                Variants, sizes, states, and interactive examples
                            </p>
                        </a>
                    </Link>

                    <Link href="/tabs">
                        <a className="block p-6 bg-green-50 rounded-xl border border-green-200 hover:border-green-300 transition-colors">
                            <Palette className="text-green-600 mb-4" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Tab Navigation</h3>
                            <p className="text-sm text-gray-600">
                                Dynamic tabs with content switching and styling
                            </p>
                        </a>
                    </Link>

                    <Link href="/full-loader">
                        <a className="block p-6 bg-purple-50 rounded-xl border border-purple-200 hover:border-purple-300 transition-colors">
                            <Code2 className="text-purple-600 mb-4" size={32} />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading States</h3>
                            <p className="text-sm text-gray-600">
                                Full screen loaders and loading indicators
                            </p>
                        </a>
                    </Link>
                </div>
            </section>

            {/* Component Architecture */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">🏗️ Component Architecture</h2>

                <CodeBlock
                    title="Component Structure Pattern"
                    code={`components/library/Button/
├── button.tsx           # Main component
├── button.module.css    # CSS Modules styles
├── button.stories.tsx   # Storybook stories
└── index.tsx           # Re-export

// CVA Pattern for variants
import { cva } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-md px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);`}
                />
            </section>

            {/* Design System */}
            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <BookOpen className="mr-3 text-indigo-600" />
                    Design System Principles
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">🎯 Consistency</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• Unified color palette across all components</li>
                            <li>• Standardized spacing and typography scales</li>
                            <li>• Consistent interaction patterns</li>
                            <li>• Predictable component APIs</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">⚡ Performance</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>• CSS Modules for scoped styling</li>
                            <li>• Tailwind utility classes for optimization</li>
                            <li>• Tree-shakeable component exports</li>
                            <li>• Optimized bundle sizes</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Storybook Integration */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">📚 Storybook Integration</h2>
                <p className="text-gray-600 mb-6">
                    All components include comprehensive Storybook stories for development and documentation.
                </p>

                <CodeBlock
                    title="Example Button Story"
                    code={`import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'default',
    children: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Button',
  },
};

// Run Storybook
// yarn storybook`}
                />

                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-blue-800 text-sm">
                        <strong>📖 Interactive Documentation:</strong> Run <code className="bg-blue-100 px-2 py-1 rounded">yarn storybook</code> to explore all components with live controls and documentation.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default ComponentsDocs;