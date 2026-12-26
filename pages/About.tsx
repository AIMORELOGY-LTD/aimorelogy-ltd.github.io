import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Mark } from '../components/Brand';
import Seo from '../components/Seo';
import { hardware } from '../data/catalog';
import { useLang, withLang } from '../i18n-routing';
import { RoutePath } from '../types';

export default function About() {
  const { t } = useTranslation();
  const lang = useLang();
  const company = t('contact.locations.shenzhen.company');
  return (
    <div className="cm-details cm-company">
      <Seo title={t('brand.about') + ' | Coremorelogy'} description={t('brand.profile')} />
      <section className="cm-bound cm-stage">
        <div className="cm-statement">
          <div className="cm-sign">{t('brand.about')}</div>
          <h1>Coremorelogy</h1>
          <p>{t('brand.profile')}</p>
          <div className="cm-actions">
            <Link className="cm-pill" to={withLang(lang, '/') + '#hardware'}>
              {t('brand.explore')}
              <ArrowRight size={18} />
            </Link>
            <Link to={withLang(lang, RoutePath.CONTACT)}>
              {t('brand.contact')}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="cm-showcase">
          <Mark />
        </div>
      </section>
      <div className="cm-bound">
        <section>
          <h2>{t('brand.range')}</h2>
          <div className="cm-facts">
            {hardware.map((item) => (
              <Link to={withLang(lang, item.path)} key={item.id}>
                <small>{item.name} ↗</small>
                <h3>{t('brand.' + item.id)}</h3>
                <p>{t('brand.uses.' + item.id)}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="cm-spread">
          <div>
            <h2>{t('about.partners.title')}</h2>
            <p dir="ltr">SOPHGO &nbsp; · &nbsp; RT-Thread &nbsp; · &nbsp; RISC-V</p>
          </div>
          <div className="cm-tint">
            <h2>{company}</h2>
            <p>{t('contact.locations.shenzhen.address')}</p>
            <Link className="cm-pill" to={withLang(lang, RoutePath.CONTACT)}>
              {t('brand.contact')}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
