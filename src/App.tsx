import React from 'react';
import { MotionConfig } from 'motion/react';
import { CookieConsent } from './components/CookieConsent';
import { FirstVisitContactDialog } from './components/FirstVisitContactDialog';
import { Layout } from './components/Layout';
import { SiteProvider } from './context/SiteContext';
import { RouterProvider, useRouter } from './lib/router';
import { BookingPage } from './pages/BookingPage';
import {
  AboutUsPage,
  ContactPage,
  FaqPage,
  HowItWorksPage,
  NotFoundPage,
  ReviewsPage,
  WhyChooseUsPage,
} from './pages/CorePages';
import { HomePage } from './pages/HomePage';
import { LocationDetailPage, LocationsIndexPage } from './pages/LocationsPages';
import { PricingPage } from './pages/PricingPage';
import {
  BlogArticlePage,
  BlogIndexPage,
  ChecklistDetailPage,
  ChecklistsIndexPage,
  GuideDetailPage,
  GuidesIndexPage,
  LegalPage,
} from './pages/ResourcesPages';
import { ServiceDetailPage, ServicesIndexPage } from './pages/ServicesPages';

const RouteView: React.FC = () => {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/pricing') return <PricingPage />;
  if (pathname === '/book') return <BookingPage />;
  if (pathname === '/about') return <AboutUsPage />;
  if (pathname === '/why-choose-us') return <WhyChooseUsPage />;
  if (pathname === '/how-it-works') return <HowItWorksPage />;
  if (pathname === '/reviews') return <ReviewsPage />;
  if (pathname === '/faq') return <FaqPage />;
  if (pathname === '/contact') return <ContactPage />;

  if (pathname === '/services') return <ServicesIndexPage />;
  if (pathname.startsWith('/services/')) {
    return <ServiceDetailPage slug={pathname.slice('/services/'.length)} />;
  }

  if (pathname === '/locations') return <LocationsIndexPage />;
  if (pathname.startsWith('/locations/')) {
    return <LocationDetailPage slug={pathname.slice('/locations/'.length)} />;
  }

  if (pathname === '/checklists') return <ChecklistsIndexPage />;
  if (pathname.startsWith('/checklists/')) {
    return <ChecklistDetailPage slug={pathname.slice('/checklists/'.length)} />;
  }

  if (pathname === '/guides') return <GuidesIndexPage />;
  if (pathname.startsWith('/guides/')) {
    return <GuideDetailPage slug={pathname.slice('/guides/'.length)} />;
  }

  if (pathname === '/blog') return <BlogIndexPage />;
  if (pathname.startsWith('/blog/')) {
    return <BlogArticlePage slug={pathname.slice('/blog/'.length)} />;
  }

  if (pathname === '/privacy-policy') return <LegalPage slug="privacy-policy" />;
  if (pathname === '/terms-and-conditions') return <LegalPage slug="terms-and-conditions" />;
  if (pathname === '/cancellation-policy') return <LegalPage slug="cancellation-policy" />;
  if (pathname === '/satisfaction-guarantee') return <LegalPage slug="satisfaction-guarantee" />;

  return <NotFoundPage />;
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <SiteProvider>
          <Layout>
            <RouteView />
          </Layout>
          <CookieConsent />
          <FirstVisitContactDialog />
        </SiteProvider>
      </RouterProvider>
    </MotionConfig>
  );
}
