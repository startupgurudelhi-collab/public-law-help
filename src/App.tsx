/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { PracticeAreasView } from './views/PracticeAreasView';
import { SectorsView } from './views/SectorsView';
import { InsightsView } from './views/InsightsView';
import { ContactView } from './views/ContactView';
import { PageRoute } from './data/legalData';

function parseHashToRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };

  const [segment, param] = cleaned.split('/');
  switch (segment) {
    case 'about':
      return { page: 'about' };
    case 'practice-areas':
      return { page: 'practice-areas', slug: param || undefined };
    case 'sectors':
      return { page: 'sectors', slug: param || undefined };
    case 'insights':
      return { page: 'insights', slug: param || undefined };
    case 'contact':
      return { page: 'contact' };
    default:
      return { page: 'home' };
  }
}

function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'about':
      return '#/about';
    case 'practice-areas':
      return route.slug ? `#/practice-areas/${route.slug}` : '#/practice-areas';
    case 'sectors':
      return route.slug ? `#/sectors/${route.slug}` : '#/sectors';
    case 'insights':
      return route.slug ? `#/insights/${route.slug}` : '#/insights';
    case 'contact':
      return '#/contact';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { page: 'home' }
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#263238]">
      <SiteHeader route={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomeView onNavigate={handleNavigate} />}
        {route.page === 'about' && <AboutView onNavigate={handleNavigate} />}
        {route.page === 'practice-areas' && (
          <PracticeAreasView slug={route.slug} onNavigate={handleNavigate} />
        )}
        {route.page === 'sectors' && (
          <SectorsView slug={route.slug} onNavigate={handleNavigate} />
        )}
        {route.page === 'insights' && (
          <InsightsView
            slug={route.slug}
            initialCategory={route.category}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'contact' && <ContactView onNavigate={handleNavigate} />}
      </main>

      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
