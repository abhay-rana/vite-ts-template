import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { cn } from '~/utils/className';

interface CodeBlockProps {
    code: string;
    language?: string;
    title?: string;
    showCopy?: boolean;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
    code,
    language = 'typescript',
    title,
    showCopy = true
}) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy code:', err);
        }
    };

    return (
        <div className="bg-gray-900 rounded-lg overflow-hidden">
            {title && (
                <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
                    <span className="text-sm font-medium text-gray-300">{title}</span>
                    {showCopy && (
                        <button
                            onClick={handleCopy}
                            className="flex items-center gap-2 px-2 py-1 text-xs text-gray-400 hover:text-white rounded transition-colors"
                        >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                    )}
                </div>
            )}
            <div className="relative">
                <pre className="p-4 overflow-x-auto">
                    <code className="text-sm text-gray-300 font-mono">
                        {code}
                    </code>
                </pre>
                {!title && showCopy && (
                    <button
                        onClick={handleCopy}
                        className="absolute top-2 right-2 p-2 text-gray-400 hover:text-white rounded transition-colors"
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                )}
            </div>
        </div>
    );
};

export default CodeBlock;