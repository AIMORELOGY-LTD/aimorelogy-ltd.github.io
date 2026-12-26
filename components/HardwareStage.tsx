import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Expand, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { hardware } from '../data/catalog';
import { useLang, withLang } from '../i18n-routing';
import { RoutePath } from '../types';
import './showroom.css';

type Hardware = (typeof hardware)[number];
type Product = Hardware['id'];

function ProductGallery({ item, priority }: { item: Hardware; priority: boolean }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const view = item.views[index];
  const portrait = 'portrait' in view && (
    <source media="(max-aspect-ratio: 4/5)" srcSet={view.portrait} />
  );
  const alt = item.name + ' · ' + t('brand.' + item.id) + ' · ' + t('brand.views.' + view.label);

  return (
    <>
      <button
        type="button"
        className={'cm-view cm-view-' + view.label}
        aria-label={t('brand.zoom') + ' · ' + alt}
        onClick={() => dialog.current?.showModal()}
      >
        <picture key={view.label}>
          {portrait}
          <img
            src={view.src}
            alt={alt}
            fetchPriority={priority ? 'high' : 'auto'}
            loading={priority ? 'eager' : 'lazy'}
          />
        </picture>
        <Expand size={19} aria-hidden="true" />
      </button>
      <div className="cm-modes" role="group" aria-label={t('brand.gallery', { model: item.name })}>
        {item.views.map((v, i) => (
          <button type="button" key={v.label} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {t('brand.views.' + v.label)}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={'cm-dialog cm-zoom cm-zoom-' + view.label}
        aria-label={alt}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          type="button"
          className="cm-icon"
          aria-label={t('brand.close')}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <picture>
          {portrait}
          <img src={view.src} alt={alt} loading="lazy" />
        </picture>
      </dialog>
    </>
  );
}

interface StageProps {
  product: Product;
  home?: boolean;
  next?: Product | 'demos';
}

export function HardwareStage({ product, home = false, next }: StageProps) {
  const { t, i18n } = useTranslation();
  const lang = useLang();
  const p = hardware.find((h) => h.id === product)!;
  const { hash } = useLocation();
  const first = !home || product === hardware[0].id;
  const Heading = first ? 'h1' : 'h2';
  const path = withLang(lang, p.path);

  useEffect(() => {
    if (!first || !hash || lang !== i18n.language) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, first, lang, i18n.language]);

  return (
    <section
      id={product}
      className={'cm-scene cm-scene-' + product + (home ? '' : ' cm-detail-scene')}
      aria-labelledby={product + '-title'}
    >
      <div className="cm-headline">
        <Heading id={product + '-title'} dir="ltr">
          {!home && product === 'ac001' ? 'AC-001-OS04A10' : p.name}
        </Heading>
        <p>{t('brand.' + product)}</p>
      </div>
      <ProductGallery key={product} item={p} priority={first} />
      <div className="cm-scene-bottom">
        {home ? (
          <dl className="cm-spec-line">
            {p.stats.map((value, i) => (
              <div key={value}>
                <dt>{t('brand.specLabels.' + product + '.' + i)}</dt>
                <dd dir="ltr">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="cm-summary">{t(p.description)}</p>
        )}
        <div className="cm-scene-actions">
          {home ? (
            <>
              <Link className="cm-primary" to={path}>
                {t('brand.discover', { model: p.name })}
              </Link>
              <Link to={path + '#specs'}>{t('brand.guideLink')}</Link>
            </>
          ) : (
            <>
              <a className="cm-primary" href="#specs">
                {t('brand.guideLink')}
              </a>
              <Link to={withLang(lang, RoutePath.CONTACT)}>{t('brand.contact')}</Link>
            </>
          )}
        </div>
      </div>
      {next && (
        <a
          className="cm-down"
          href={'#' + next}
          aria-label={t(next === 'demos' ? 'brand.look' : 'brand.' + next)}
        >
          <ChevronDown strokeWidth={1.6} />
        </a>
      )}
    </section>
  );
}
