import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLang, withLang } from '../i18n-routing';
import { RoutePath } from '../types';
import { Mark } from './Brand';

interface Props {
  label: string;
  title: string;
  description: string;
  action?: string;
  image?: string;
  caption?: string;
  children?: ReactNode;
}

export function TopicHero({ label, title, description, action, image, caption, children }: Props) {
  const lang = useLang();
  const { t } = useTranslation();
  return (
    <section className="cm-bound cm-stage cm-topic">
      <div className="cm-statement">
        <div className="cm-sign">
          <Mark />
          {label}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
        <div className="cm-actions">
          <Link className="cm-pill" to={withLang(lang, RoutePath.CONTACT)}>
            {action || t('brand.contact')}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="cm-showcase">
        {image ? <img src={image} alt="" /> : <Mark />}
        {caption && <span>{caption}</span>}
      </div>
    </section>
  );
}
