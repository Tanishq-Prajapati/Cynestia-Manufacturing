/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { SiteHeader, type PageRoute } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { ContactFab } from './components/ContactFab';
import { HomePage } from './pages/HomePage';
import { ApproachPage } from './pages/ApproachPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { AboutPage } from './pages/AboutPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'approach',
  'capabilities',
  'assessment',
  'insights',
  'about',
  'contact',
];

function parseRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [focusedCapabilityId, setFocusedCapabilityId] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, capabilityId?: string) => {
      setFocusedCapabilityId(capabilityId);
      setRoute(nextRoute);
      const nextHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F0EDE4] text-[#292C29]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#243D35] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F0EDE4]"
        >
          Skip to main content
        </a>

        <SiteHeader currentRoute={route} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {route === 'home' && <HomePage onNavigate={navigate} />}
              {route === 'approach' && <ApproachPage onNavigate={navigate} />}
              {route === 'capabilities' && (
                <CapabilitiesPage
                  initialCapabilityId={focusedCapabilityId}
                  onNavigate={navigate}
                />
              )}
              {route === 'assessment' && (
                <AssessmentPage onNavigate={navigate} />
              )}
              {route === 'insights' && <InsightsPage onNavigate={navigate} />}
              {route === 'about' && <AboutPage onNavigate={navigate} />}
              {route === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <SiteFooter onNavigate={navigate} />

        <ContactFab />
      </div>
    </MotionConfig>
  );
}
