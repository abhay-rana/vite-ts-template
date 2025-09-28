import React, { useState } from 'react';
import { Link } from 'wouter';
import { ExternalLink, Zap, Package, Shield, ArrowRight } from 'lucide-react';
import CodeBlock from '../code-block';
import { useAppLocation } from '~/components/library/routing';
import { getQueryParams } from '~/utils/getQueryParams';

const RoutingDocs: React.FC = () => {
    const [location, setLocation] = useAppLocation();
    const [queryParams, setQueryParams] = useState(getQueryParams());

    const handleQueryDemo = () => {
        const newParams = new URLSearchParams(window.location.search);
        newParams.set('demo', 'routing');
        newParams.set('timestamp', Date.now().toString());
        window.history.pushState({}, '', `${window.location.pathname}?${newParams}`);
        setQueryParams(getQueryParams());
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    🛣️ Routing with Wouter
                </h1>
                <p className="text-xl text-gray-600">
                    Lightweight, powerful routing for modern React applications
                </p>
            </div>

            {/* Why Wouter Section */}
            <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Zap className="mr-3 text-blue-600" />
                    Why Wouter Over React Router?
                </h2>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <Package className="mr-3 mt-1 text-green-600" size={20} />
                            <div>
                                <h3 className="font-semibold text-gray-900">Lightweight</h3>
                                <p className="text-gray-600 text-sm">Only 2KB vs React Router's 45KB+ bundle size</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <Zap className="mr-3 mt-1 text-blue-600" size={20} />
                            <div>
                                <h3 className="font-semibold text-gray-900">Fast</h3>
                                <p className="text-gray-600 text-sm">Minimal overhead, maximum performance</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <Shield className="mr-3 mt-1 text-purple-600" size={20} />
                            <div>
                                <h3 className="font-semibold text-gray-900">Simple</h3>
                                <p className="text-gray-600 text-sm">Covers 90% of routing needs with clean API</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <h4 className="font-semibold text-gray-900 mb-3">Bundle Size Comparison</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Wouter</span>
                                <span className="text-sm font-mono text-green-600">2.1 KB</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">React Router v6</span>
                                <span className="text-sm font-mono text-red-600">45.2 KB</span>
                            </div>
                            <div className="text-xs text-gray-500 mt-2">
                                <strong>95% smaller!</strong> Perfect for performance-conscious apps
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-amber-800 text-sm">
                        <strong>Perfect for:</strong> SPAs, component libraries, performance-critical apps,
                        mobile web, and projects where every KB matters!
                    </p>
                </div>
            </section>

            {/* 1. Basic Navigation */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Basic Navigation</h2>
                <p className="text-gray-600 mb-6">
                    Navigate between routes using declarative Links or programmatic navigation.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold mb-3">Declarative with Link</h3>
                        <CodeBlock
                            title="components/Navigation.tsx"
                            code={`import { Link } from 'wouter';

const Navigation = () => (
  <nav className="space-x-4">
    <Link href="/">
      <a className="text-blue-600 hover:underline">
        Home
      </a>
    </Link>
    <Link href="/about">
      <a className="text-blue-600 hover:underline">
        About
      </a>
    </Link>
  </nav>
);`}
                        />
                    </div>

                    <div>
                        <h3 className="font-semibold mb-3">Programmatic Navigation</h3>
                        <CodeBlock
                            title="hooks/useNavigation.ts"
                            code={`import { useLocation } from 'wouter';

const Component = () => {
  const [location, setLocation] = useLocation();

  const handleNavigate = () => {
    setLocation('/dashboard');
  };

  return (
    <button onClick={handleNavigate}>
      Go to Dashboard
    </button>
  );
};`}
                        />
                    </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Try it Live:</h4>
                    <div className="flex gap-3">
                        <Link href="/button">
                            <a className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                Button Demo
                            </a>
                        </Link>
                        <Link href="/tabs">
                            <a className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                                Tabs Demo
                            </a>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. Replace Navigation */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Replace Navigation</h2>
                <p className="text-gray-600 mb-6">
                    Replace current history entry instead of adding new one - perfect for login redirects.
                </p>

                <CodeBlock
                    title="Custom useAppLocation Hook"
                    code={`import { useLocation } from 'wouter';

function useAppLocation() {
  const [location, setLocation] = useLocation();

  function setWouterLocation(path: string, replace = false) {
    if (replace) {
      window.history.replaceState({}, '', path);
      setLocation(path);
    } else {
      setLocation(path);
    }
  }

  return [location, setWouterLocation];
}

// Usage
const [location, navigate] = useAppLocation();
navigate('/dashboard', true); // Replace history`}
                />

                <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="text-yellow-800 text-sm">
                        <strong>Use Case:</strong> Login flows, form submissions, preventing back-button issues
                    </p>
                </div>
            </section>

            {/* 3. Query Parameters */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Query Parameters</h2>
                <p className="text-gray-600 mb-6">
                    Handle URL search parameters for filters, pagination, and state sharing.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold mb-3">Query Utility Function</h3>
                        <CodeBlock
                            title="utils/getQueryParams.ts"
                            code={`export function getQueryParams() {
  let query_params = {};

  if (!!window.location.search) {
    const urlSearchParams = new URLSearchParams(
      window.location.search
    );
    query_params = Object.fromEntries(
      urlSearchParams.entries()
    );
  }

  return query_params;
}`}
                        />
                    </div>

                    <div>
                        <h3 className="font-semibold mb-3">Using Query Params</h3>
                        <CodeBlock
                            title="components/SearchPage.tsx"
                            code={`import { getQueryParams } from '~/utils/getQueryParams';

const SearchPage = () => {
  const params = getQueryParams();
  const { q, page, filter } = params;

  const updateQuery = (newParams) => {
    const url = new URLSearchParams();
    Object.entries(newParams).forEach(([key, value]) => {
      url.set(key, value);
    });

    window.history.pushState({}, '',
      \`\${window.location.pathname}?\${url}\`
    );
  };

  return (
    <div>
      <p>Query: {q}</p>
      <p>Page: {page}</p>
    </div>
  );
};`}
                        />
                    </div>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2">Interactive Demo:</h4>
                    <p className="text-sm text-green-700 mb-3">Current URL params: {JSON.stringify(queryParams)}</p>
                    <button
                        onClick={handleQueryDemo}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Add Query Parameters
                    </button>
                </div>
            </section>

            {/* 4. Lazy Loading & Suspense */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Lazy Loading & Suspense</h2>
                <p className="text-gray-600 mb-6">
                    Code-split your routes for optimal bundle sizes and faster initial loads.
                </p>

                <CodeBlock
                    title="routes/routes.tsx"
                    code={`import React from 'react';
import { Route, Router, Switch } from 'wouter';
import HomeScreen from '~/screens/home-screen';

// Lazy load heavy components
const Dashboard = React.lazy(() => import('~/screens/dashboard'));
const Profile = React.lazy(() => import('~/screens/profile'));
const RouteNotFound = React.lazy(() => import('~/screens/404'));

const Routes: React.FC = () => {
  return (
    <Router>
      <React.Suspense fallback={
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      }>
        <Switch>
          <Route path="/" component={HomeScreen} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/profile" component={Profile} />
          <Route component={RouteNotFound} />
        </Switch>
      </React.Suspense>
    </Router>
  );
};`}
                />

                <div className="mt-4 grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-900 mb-2">Benefits</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Smaller initial bundle size</li>
                            <li>• Faster first paint</li>
                            <li>• Better user experience</li>
                            <li>• Automatic code splitting</li>
                        </ul>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h4 className="font-semibold text-purple-900 mb-2">Best Practices</h4>
                        <ul className="text-sm text-purple-800 space-y-1">
                            <li>• Use meaningful loading states</li>
                            <li>• Preload critical routes</li>
                            <li>• Handle loading errors</li>
                            <li>• Consider skeleton screens</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* 5. Private Routes */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Private Routes & Authentication</h2>
                <p className="text-gray-600 mb-6">
                    Protect routes based on authentication state with our custom PrivateRoute component.
                </p>

                <CodeBlock
                    title="components/PrivateRoute.tsx"
                    code={`import React, { useEffect } from 'react';
import { Redirect, Route, RouteComponentProps } from 'wouter';
import { useAppSelector, useAppDispatch } from '~/hooks/redux-hooks';
import { AddRouteToPrivateRoute } from '~/redux/slices/container-slice';

interface IPrivateRoute {
  component: React.ComponentType<RouteComponentProps>;
  path: string;
}

const PrivateRoute: React.FC<IPrivateRoute> = ({
  component: Component,
  path
}) => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    dispatch(AddRouteToPrivateRoute({ path }));
  }, [path, dispatch]);

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return <Route path={path} component={Component} />;
};

// Usage in routes
<PrivateRoute path="/dashboard" component={Dashboard} />
<PrivateRoute path="/profile" component={Profile} />`}
                />

                <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold text-orange-900 mb-2">Try Private Route:</h4>
                    <Link href="/secure1">
                        <a className="inline-flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                            Access Secure Route
                            <ArrowRight className="ml-2" size={16} />
                        </a>
                    </Link>
                    <p className="text-sm text-orange-700 mt-2">
                        This will redirect to login since you're not authenticated
                    </p>
                </div>
            </section>

            {/* Best Practices */}
            <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">🏆 Best Practices</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                            <h3 className="font-semibold text-green-900 mb-2">✅ Do</h3>
                            <ul className="text-sm text-green-800 space-y-1">
                                <li>• Use lazy loading for heavy components</li>
                                <li>• Implement proper loading states</li>
                                <li>• Handle 404 routes gracefully</li>
                                <li>• Use TypeScript for route params</li>
                                <li>• Centralize routing configuration</li>
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                            <h3 className="font-semibold text-red-900 mb-2">❌ Don't</h3>
                            <ul className="text-sm text-red-800 space-y-1">
                                <li>• Import all routes eagerly</li>
                                <li>• Forget error boundaries</li>
                                <li>• Hardcode routes in components</li>
                                <li>• Ignore accessibility in navigation</li>
                                <li>• Skip loading states</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Resources */}
            <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">📚 Additional Resources</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <a
                        href="https://github.com/molefrog/wouter"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                        <ExternalLink className="mr-3 text-blue-600" size={20} />
                        <div>
                            <div className="font-semibold text-gray-900">Wouter Documentation</div>
                            <div className="text-sm text-gray-600">Official docs and API reference</div>
                        </div>
                    </a>
                    <a
                        href="/components"
                        className="flex items-center p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                        <ArrowRight className="mr-3 text-green-600" size={20} />
                        <div>
                            <div className="font-semibold text-gray-900">Component Library</div>
                            <div className="text-sm text-gray-600">Explore our custom components</div>
                        </div>
                    </a>
                </div>
            </section>
        </div>
    );
};

export default RoutingDocs;