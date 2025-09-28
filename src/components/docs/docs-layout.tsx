import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '~/utils/className';

export interface DocsSection {
    id: string;
    title: string;
    icon: string;
    component: React.ComponentType;
}

interface DocsLayoutProps {
    sections: DocsSection[];
}

const DocsLayout: React.FC<DocsLayoutProps> = ({ sections }) => {
    const [location] = useLocation();
    const [activeSection, setActiveSection] = useState('overview');

    const currentSection = sections.find(s => s.id === activeSection) || sections[0];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-lg border-r border-gray-200">
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-xl font-bold text-gray-900">
                        Vite TS Template
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">
                        Documentation & Examples
                    </p>
                </div>

                <nav className="p-4">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className={cn(
                                'w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors',
                                activeSection === section.id
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                            )}
                        >
                            <span className="mr-3 text-lg">{section.icon}</span>
                            <span className="font-medium">{section.title}</span>
                        </button>
                    ))}
                </nav>

                <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-white">
                        <h3 className="font-semibold text-sm">Open Source</h3>
                        <p className="text-xs opacity-90 mt-1">
                            Star us on GitHub & contribute!
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto p-8">
                    <currentSection.component />
                </div>
            </div>
        </div>
    );
};

export default DocsLayout;