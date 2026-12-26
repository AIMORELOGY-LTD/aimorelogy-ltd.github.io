import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Github,
  MessagesSquare,
  SlidersHorizontal,
} from 'lucide-react';
import { siArm, siLinux, siRaspberrypi, siRiscv } from 'simple-icons';
import { hardware, developer } from '../data/catalog';
import { OVIS_ASSETS } from '../data/ovisData';
import { useLang, withLang } from '../i18n-routing';
import { RoutePath } from '../types';
import Seo from '../components/Seo';
import { HardwareStage } from '../components/HardwareStage';

const links = [developer.docs, developer.sdk, developer.manager, developer.forum];
const films = ['street', 'people', 'ai-isp'];

function Demos() {
  const [film, select] = useState(0);
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <section className="cm-demos" id="demos">
      <div className="cm-bound">
        <div className="cm-section-heading">
          <h2>{t('brand.look')}</h2>
          <Link to={withLang(lang, RoutePath.PRODUCT_OVIS) + '#demos'} className="cm-link">
            {t('ovis.explore')}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="cm-lab">
          <div className="cm-feed">
            <video
              key={film}
              controls
              preload="none"
              playsInline
              poster={OVIS_ASSETS + films[film] + '.webp'}
              aria-label={t('brand.films.' + film)}
              src={OVIS_ASSETS + films[film] + '.mp4'}
            />
            <div role="group" aria-label={t('brand.case')}>
              {films.map((f, i) => (
                <button type="button" key={f} onClick={() => select(i)} aria-pressed={film === i}>
                  {t('brand.films.' + i)}
                </button>
              ))}
            </div>
          </div>
          <Link className="cm-kit" to={withLang(lang, RoutePath.PRODUCT_OVIS) + '#interfaces'}>
            <h3>{t('ovis.sections.modular.title')}</h3>
            <p>{t('brand.hdk')}</p>
            <img loading="lazy" src={OVIS_ASSETS + 'kit-triple.webp'} alt={t('brand.expanded')} />
            <span className="cm-link">
              {t('brand.hardware')}
              <ArrowRight size={17} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useTranslation();
  return (
    <div className="cm-home" id="hardware">
      <Seo title={t('brand.title')} description={t('brand.intro')} image={hardware[0].views[0].src} />
      {hardware.map(({ id }, i) => (
        <HardwareStage key={id} product={id} home next={hardware[i + 1]?.id ?? 'demos'} />
      ))}
      <Demos />
      <section className="cm-bound cm-dev" id="developers">
        <h2>{t('brand.start')}</h2>
        <div>
          {[BookOpen, Github, SlidersHorizontal, MessagesSquare].map((Icon, i) => (
            <a key={links[i]} href={links[i]} rel="noopener noreferrer" target="_blank">
              <Icon size={24} strokeWidth={1.65} />
              <h3>{[t('brand.docs'), 'GitHub', 'Web Manager', t('header.menu.forum')][i]}</h3>
              <p>{t('brand.links.' + i)}</p>
              <ArrowUpRight size={20} />
            </a>
          ))}
        </div>
      </section>
      <div className="cm-bound cm-platform">
        <p>{t('brand.ecosystem')}</p>
        {[siArm, siRiscv, siLinux, siRaspberrypi].map((icon) => (
          <div key={icon.title} dir="ltr">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d={icon.path} />
            </svg>
            {icon === siArm ? <span className="sr-only">Arm</span> : icon.title}
          </div>
        ))}
      </div>
    </div>
  );
}
