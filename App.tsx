import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useParams, useLocation } from 'react-router-dom';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const ProductDetail_F4A = lazy(() => import('./pages/ProductDetail_F4A'));
const ProductDetail_OVIS = lazy(() => import('./pages/ProductDetail_OVIS'));
const ProductDetail_SOPHGO = lazy(() => import('./pages/ProductDetail_SOPHGO'));
const ProductDetail_Espressif = lazy(() => import('./pages/ProductDetail_Espressif'));
const ProductDetail_STM = lazy(() => import('./pages/ProductDetail_STM'));
const ProductDetail_SM9 = lazy(() => import('./pages/ProductDetail_SM9'));
const ProductDetail_AC001_OS04A10 = lazy(() => import('./pages/ProductDetail_AC001_OS04A10'));
const SolutionDetail_AICamera = lazy(() => import('./pages/SolutionDetail_AICamera'));
const SolutionDetail_CameraCustomization = lazy(() => import('./pages/SolutionDetail_CameraCustomization'));
const Technology_AITracking = lazy(() => import('./pages/Technology_AITracking'));
const Technology_DShot = lazy(() => import('./pages/Technology_DShot'));
const Blog = lazy(() => import('./pages/Blog'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
import { RoutePath } from './types';
import i18n from './i18n';
import { getStoredLang, normalizeLang, saveLang } from './i18n-routing';

const LanguageRoutes: React.FC = () => {
  const { lang } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const normalized = normalizeLang(lang);
    if (lang !== normalized) {
      navigate(`/${normalized}`, { replace: true });
      return;
    }
    if (i18n.language !== normalized) {
      i18n.changeLanguage(normalized);
    }
    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === 'ar' ? 'rtl' : 'ltr';
    saveLang(normalized);
  }, [lang, navigate]);

  return (
    <Layout>
      <Suspense
        fallback={(
          <div className="min-h-[50vh] flex items-center justify-center text-gray-700 text-sm uppercase tracking-[0.2em]">
            Loading
          </div>
        )}
      >
        <Routes>
          <Route path="" element={<Home />} />
          <Route path="products/flight-controller/f4a" element={<ProductDetail_F4A />} />
          <Route path="products/ovis/ovis-camera-module" element={<ProductDetail_OVIS />} />
          <Route path="products/camera-module/ovis" element={<Navigate to={`/${normalizeLang(lang)}${RoutePath.PRODUCT_OVIS}${location.search}${location.hash}`} replace />} />
          <Route path="products/afc-v1" element={<Navigate to={`/${normalizeLang(lang)}/#ovis`} replace />} />
          <Route path="products/sophgo/:modelId" element={<ProductDetail_SOPHGO />} />
          <Route path="products/espressif/:modelId" element={<ProductDetail_Espressif />} />
          <Route path="products/stm/:modelId" element={<ProductDetail_STM />} />
          <Route path="products/computing-module/sm9" element={<ProductDetail_SM9 />} />
          <Route path="products/camera-module/ac-001-os04a10" element={<ProductDetail_AC001_OS04A10 />} />
          <Route path="solutions/ai-camera" element={<SolutionDetail_AICamera />} />
          <Route path="solutions/camera-customization" element={<SolutionDetail_CameraCustomization />} />
          <Route path="technology/ai-tracking" element={<Technology_AITracking />} />
          <Route path="technology/control-protocol" element={<Technology_DShot />} />
          <Route path="blog" element={<Blog />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="legal/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="legal/terms-of-service" element={<TermsOfService />} />
          <Route path="legal/cookie-preferences" element={<CookiePolicy />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};

const App: React.FC = () => {
  const defaultLang = getStoredLang();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={`/${defaultLang}`} replace />} />
        <Route path="/:lang/*" element={<LanguageRoutes />} />
        <Route path="*" element={<Navigate to={`/${defaultLang}`} replace />} />
      </Routes>
    </Router>
  );
};

export default App;
