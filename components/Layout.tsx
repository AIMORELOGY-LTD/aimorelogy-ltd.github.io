import type { FC, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../i18n-routing';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

const Layout: FC<{ children: ReactNode }> = ({ children }) => {
  const lang = useLang();
  const { pathname } = useLocation();
  return (
    <div className="core-site" lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <ScrollToTop />
      <Header key={pathname} />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
