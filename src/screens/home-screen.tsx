import React from 'react';
import DocsLayout, { DocsSection } from '~/components/docs/docs-layout';
import OverviewDocs from '~/components/docs/sections/overview-docs';
import RoutingDocs from '~/components/docs/sections/routing-docs';
import ComponentsDocs from '~/components/docs/sections/components-docs';
import HooksDocs from '~/components/docs/sections/hooks-docs';

const HomeScreen: React.FC = () => {
    const sections: DocsSection[] = [
        {
            id: 'overview',
            title: 'Overview',
            icon: '🏠',
            component: OverviewDocs,
        },
        {
            id: 'routing',
            title: 'Routing',
            icon: '🛣️',
            component: RoutingDocs,
        },
        {
            id: 'components',
            title: 'Components',
            icon: '🎨',
            component: ComponentsDocs,
        },
        {
            id: 'hooks',
            title: 'Hooks',
            icon: '🔧',
            component: HooksDocs,
        },
    ];

    return <DocsLayout sections={sections} />;
};

export default HomeScreen;
