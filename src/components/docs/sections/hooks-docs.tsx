import React, { useState } from 'react';
import { Clock, Loader, X, Palette } from 'lucide-react';
import CodeBlock from '../code-block';
// import { useDebounce } from '~/hooks';
import { useLoader } from '~/hooks/useLoader';

const HooksDocs: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    // Simulated debounced value for demo
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isLoading, showLoader, hideLoader] = useLoader(false);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleLoaderDemo = () => {
        showLoader();
        setTimeout(() => hideLoader(), 2000);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl mb-4 font-bold text-gray-900">
                    🔧 Custom Hooks
                </h1>
                <p className="text-xl text-gray-600">
                    Reusable React hooks for common patterns and enhanced
                    developer experience
                </p>
            </div>

            {/* useDebounce Hook */}
            <section>
                <h2 className="text-2xl mb-4 flex items-center font-bold text-gray-900">
                    <Clock className="mr-3 text-blue-600" />
                    useDebounce
                </h2>
                <p className="mb-6 text-gray-600">
                    Debounce user input to prevent excessive API calls and
                    improve performance.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <h3 className="mb-3 font-semibold">
                            Hook Implementation
                        </h3>
                        <CodeBlock
                            title="hooks/useDebounce.ts"
                            code={`import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;`}
                        />
                    </div>

                    <div>
                        <h3 className="mb-3 font-semibold">Usage Example</h3>
                        <CodeBlock
                            title="components/SearchInput.tsx"
                            code={`import { useState } from 'react';
import { useDebounce } from '~/hooks';

const SearchComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // Make API call here
      searchAPI(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
    />
  );
};`}
                        />
                    </div>
                </div>

                <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
                    <h4 className="mb-2 font-semibold text-blue-900">
                        Live Demo:
                    </h4>
                    <div className="flex items-center gap-4">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Type to see debouncing..."
                            className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
                        />
                        <div className="text-sm text-blue-700">
                            Debounced: "{debouncedSearchTerm}"
                        </div>
                    </div>
                </div>
            </section>

            {/* useLoader Hook */}
            <section>
                <h2 className="text-2xl mb-4 flex items-center font-bold text-gray-900">
                    <Loader className="mr-3 text-green-600" />
                    useLoader
                </h2>
                <p className="mb-6 text-gray-600">
                    Manage loading states with Redux integration for global
                    loading indicators.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <h3 className="mb-3 font-semibold">
                            Hook Implementation
                        </h3>
                        <CodeBlock
                            title="hooks/useLoader.ts"
                            code={`import { useState } from 'react';

export const useLoader = (
  initial_state: boolean
): [boolean, () => void, () => void] => {
  const [loader, setLoader] = useState(initial_state);

  const startLoader = () => setLoader(true);
  const endLoader = () => setLoader(false);

  return [loader, startLoader, endLoader];
};`}
                        />
                    </div>

                    <div>
                        <h3 className="mb-3 font-semibold">
                            Usage in Components
                        </h3>
                        <CodeBlock
                            title="components/DataFetcher.tsx"
                            code={`import { useLoader } from '~/hooks';

const DataFetcher = () => {
  const [isLoading, showLoader, hideLoader] = useLoader(false);

  const fetchData = async () => {
    showLoader();
    try {
      const response = await api.getData();
      // Process response
    } catch (error) {
      console.error('Error:', error);
    } finally {
      hideLoader();
    }
  };

  return (
    <div>
      <button onClick={fetchData} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Fetch Data'}
      </button>
    </div>
  );
};`}
                        />
                    </div>
                </div>

                <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
                    <h4 className="mb-2 font-semibold text-green-900">
                        Interactive Demo:
                    </h4>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleLoaderDemo}
                            disabled={isLoading}
                            className="rounded-lg bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700 disabled:opacity-50"
                        >
                            {isLoading ? 'Loading...' : 'Test Loader (2s)'}
                        </button>
                        <div className="text-sm text-green-700">
                            Status: {isLoading ? 'Loading' : 'Idle'}
                        </div>
                    </div>
                </div>
            </section>

            {/* useCancelToken Hook */}
            <section>
                <h2 className="text-2xl mb-4 flex items-center font-bold text-gray-900">
                    <X className="mr-3 text-red-600" />
                    useCancelToken
                </h2>
                <p className="mb-6 text-gray-600">
                    Manage request cancellation to prevent memory leaks and race
                    conditions.
                </p>

                <CodeBlock
                    title="hooks/useCancelToken.ts"
                    code={`import { useEffect, useRef } from 'react';
import axios, { CancelTokenSource } from 'axios';

const useCancelToken = () => {
  const cancelTokenRef = useRef<CancelTokenSource | null>(null);

  const getCancelToken = () => {
    // Cancel previous request if exists
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel('Operation canceled due to new request');
    }

    // Create new cancel token
    cancelTokenRef.current = axios.CancelToken.source();
    return cancelTokenRef.current.token;
  };

  const cancelRequests = () => {
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel('Operation canceled by user');
      cancelTokenRef.current = null;
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelRequests();
    };
  }, []);

  return {
    getCancelToken,
    cancelRequests,
  };
};

export default useCancelToken;`}
                />

                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4">
                    <h4 className="mb-2 font-semibold text-red-900">
                        Usage Benefits:
                    </h4>
                    <ul className="text-sm space-y-1 text-red-800">
                        <li>
                            • Prevents memory leaks from unmounted components
                        </li>
                        <li>• Avoids race conditions in rapid API calls</li>
                        <li>
                            • Improves user experience with instant cancellation
                        </li>
                        <li>• Reduces server load from unnecessary requests</li>
                    </ul>
                </div>
            </section>

            {/* useTheme Hook */}
            <section>
                <h2 className="text-2xl mb-4 flex items-center font-bold text-gray-900">
                    <Palette className="mr-3 text-purple-600" />
                    useTheme
                </h2>
                <p className="mb-6 text-gray-600">
                    Manage light/dark theme switching with persistent state.
                </p>

                <CodeBlock
                    title="hooks/useTheme.ts"
                    code={`import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './redux-hooks';
import { toggleTheme, setTheme } from '~/redux/slices/theme-slice';

type Theme = 'light' | 'dark' | 'system';

const useTheme = () => {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector((state) => state.theme.mode);

  const setThemeMode = (theme: Theme) => {
    dispatch(setTheme(theme));

    // Apply theme to document
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  };

  const toggle = () => {
    dispatch(toggleTheme());
  };

  // Apply theme on mount
  useEffect(() => {
    setThemeMode(currentTheme);
  }, [currentTheme]);

  return {
    theme: currentTheme,
    setTheme: setThemeMode,
    toggleTheme: toggle,
  };
};

export default useTheme;`}
                />
            </section>

            {/* Hook Benefits */}
            <section className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="text-2xl mb-4 font-bold text-gray-900">
                    🎯 Why Custom Hooks?
                </h2>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <h3 className="mb-3 font-semibold text-gray-900">
                            🔄 Reusability
                        </h3>
                        <p className="text-sm mb-3 text-gray-600">
                            Encapsulate complex logic once, use everywhere. No
                            more duplicated code across components.
                        </p>
                        <ul className="text-sm space-y-1 text-gray-600">
                            <li>• Consistent behavior across app</li>
                            <li>• Easier testing and maintenance</li>
                            <li>• Cleaner component code</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-3 font-semibold text-gray-900">
                            ⚡ Performance
                        </h3>
                        <p className="text-sm mb-3 text-gray-600">
                            Optimized patterns that prevent common React
                            performance pitfalls.
                        </p>
                        <ul className="text-sm space-y-1 text-gray-600">
                            <li>• Debounced inputs reduce API calls</li>
                            <li>• Request cancellation prevents leaks</li>
                            <li>• Global state prevents prop drilling</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HooksDocs;
