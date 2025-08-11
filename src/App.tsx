import React, { useState } from 'react';
import ESIMProviderWebsite from './components/ui/component';
import AboutPage from './components/ui/about-page';
import PlansPage from './components/ui/plans-page';
import TermsOfServicePage from './components/ui/terms-of-service-page';
import PrivacyPolicyPage from './components/ui/privacy-policy-page';
import SupportPage from './components/ui/support-page';
import CoveragePage from './components/ui/coverage-page';
import CheckoutPage from './components/ui/checkout-page';
import BusinessSolutionsPage from './components/ui/business-solutions-page';
import SetupGuidePage from './components/ui/setup-guide-page';
import DeviceCompatibilityPage from './components/ui/device-compatibility-page';
import CookiePolicyPage from './components/ui/cookie-policy-page';
import ContactModal from './components/ui/contact-modal';
import MobileNav from './components/ui/mobile-nav';

const App = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'plans' | 'terms' | 'privacy' | 'support' | 'coverage' | 'checkout' | 'business-solutions' | 'setup-guide' | 'device-compatibility' | 'cookie-policy'>('home');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Simple navigation handler
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      
      switch (hash) {
        case 'about':
          setCurrentPage('about');
          break;
        case 'plans':
          setCurrentPage('plans');
          break;
        case 'terms-of-service':
          setCurrentPage('terms');
          break;
        case 'privacy-policy':
          setCurrentPage('privacy');
          break;
        case 'support':
          setCurrentPage('support');
          break;
        case 'coverage':
          setCurrentPage('coverage');
          break;
        case 'checkout':
          setCurrentPage('checkout');
          break;
        case 'business-solutions':
          setCurrentPage('business-solutions');
          break;
        case 'setup-guide':
          setCurrentPage('setup-guide');
          break;
        case 'device-compatibility':
          setCurrentPage('device-compatibility');
          break;
        case 'cookie-policy':
          setCurrentPage('cookie-policy');
          break;
        default:
          setCurrentPage('home');
      }
      
      // Scroll to top when navigating
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Check initial hash
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  switch (currentPage) {
    case 'about':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <AboutPage />
          </div>
          <MobileNav 
            currentPage="about" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'plans':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <PlansPage />
          </div>
          <MobileNav 
            currentPage="plans" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'terms':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <TermsOfServicePage />
          </div>
          <MobileNav 
            currentPage="terms" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'privacy':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <PrivacyPolicyPage />
          </div>
          <MobileNav 
            currentPage="privacy" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'support':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <SupportPage />
          </div>
          <MobileNav 
            currentPage="support" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'coverage':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <CoveragePage />
          </div>
          <MobileNav 
            currentPage="coverage" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'checkout':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <CheckoutPage />
          </div>
          <MobileNav 
            currentPage="checkout" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'business-solutions':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <BusinessSolutionsPage />
          </div>
          <MobileNav 
            currentPage="business-solutions" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'setup-guide':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <SetupGuidePage />
          </div>
          <MobileNav 
            currentPage="setup-guide" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'device-compatibility':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <DeviceCompatibilityPage />
          </div>
          <MobileNav 
            currentPage="device-compatibility" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    case 'cookie-policy':
      return (
        <div className="relative">
          <div 
            id="main-content-wrapper"
            className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
          >
            <CookiePolicyPage />
          </div>
          <MobileNav 
            currentPage="cookie-policy" 
            onMenuToggle={setIsMenuOpen}
          />
        </div>
      );
    default:
      return (
        <>
          <div className="relative">
            {/* Main Content Wrapper - This gets blurred */}
            <div 
              id="main-content-wrapper"
              className={`transition-all duration-300 ${isMenuOpen ? 'blur-[12px] pointer-events-none' : ''}`}
            >
              <ESIMProviderWebsite
                onNavigate={setCurrentPage}
                onOpenContactModal={() => setIsContactModalOpen(true)}
              />
              <ContactModal 
                isOpen={isContactModalOpen} 
                onClose={() => setIsContactModalOpen(false)} 
              />
            </div>
            
            {/* Mobile Navigation - Stays outside blur wrapper */}
            <MobileNav 
              currentPage="home" 
              onMenuToggle={setIsMenuOpen}
            />
          </div>
        </>
      );
  }
};

export default App;