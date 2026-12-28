import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link, useMatch } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLang, withLang } from '../i18n-routing';
import { developer, hardware } from '../data/catalog';
import { RoutePath } from '../types';
import { Wordmark } from './Brand';

export default function Footer() {
  const { t } = useTranslation();
  const lang = useLang();
  const onContactPage = useMatch(withLang(lang, RoutePath.CONTACT));
  return (
    <footer id="footer" className="cm-footer">
      <div className="cm-bound">
        {!onContactPage && (
          <div className="cm-outro">
            <h2>{t('brand.help')}</h2>
            <Link className="cm-pill" to={withLang(lang, RoutePath.CONTACT)}>
              {t('brand.contact')}
              <ArrowUpRight size={19} />
            </Link>
          </div>
        )}
        <div className="cm-links">
          <Wordmark />
          <div>
            <h3>{t('header.menu.productsTitle')}</h3>
            {hardware.map((p) => (
              <Link key={p.id} to={withLang(lang, p.path)}>
                {p.name}
              </Link>
            ))}
            <Link to={withLang(lang, RoutePath.SOLUTION_CAMERA_CUSTOMIZATION)}>{t('brand.custom')}</Link>
          </div>
          <div>
            <h3>{t('brand.developers')}</h3>
            <a href={developer.docs}>{t('brand.docs')}</a>
            <a href={developer.sdk}>GitHub</a>
            <a href={developer.manager}>Web Manager</a>
            <a href={developer.forum}>{t('header.menu.forum')}</a>
          </div>
          <div>
            <h3>{t('brand.team')}</h3>
            <Link to={withLang(lang, RoutePath.ABOUT)}>{t('brand.about')}</Link>
            <Link to={withLang(lang, RoutePath.CONTACT)}>{t('brand.contact')}</Link>
            <Link to={withLang(lang, RoutePath.CAREERS)}>{t('footer.links.careers')}</Link>
            <Link to={withLang(lang, RoutePath.BLOG)}>{t('brand.blog')}</Link>
          </div>
        </div>
        <div className="cm-copyright">
          <span>
            © {new Date().getFullYear()} {t('contact.locations.shenzhen.company')}
          </span>
          <Link to={withLang(lang, RoutePath.PRIVACY)}>{t('footer.legal.privacy')}</Link>
          <Link to={withLang(lang, RoutePath.TERMS)}>{t('footer.legal.terms')}</Link>
          <Link to={withLang(lang, RoutePath.COOKIES)}>{t('footer.legal.cookies')}</Link>
          <button
            type="button"
            className="cm-icon"
            aria-label={t('brand.up')}
            onClick={() => window.scrollTo(0, 0)}
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
