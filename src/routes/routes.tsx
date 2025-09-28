import React from 'react';
import { Route, Router, Switch } from 'wouter';
import HomeScreen from '~/screens/home-screen';

const RouteNotFound = React.lazy(() => import('~/screens/404'));

const routeConfig = [
    {
        path: '/',
        component: HomeScreen,
    },
];

const Routes: React.FC = () => {
    return (
        <>
            <Router>
                <React.Suspense fallback={<h1>Loading Routes...</h1>}>
                    <Switch>
                        {routeConfig.map((item, index) => (
                            <Route
                                key={index}
                                path={item.path}
                                component={item.component}
                            />
                        ))}
                        <Route component={RouteNotFound} />
                    </Switch>
                </React.Suspense>
            </Router>
        </>
    );
};

export default Routes;
