import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cpu,
  Drone,
  Globe2,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supportedLangs, useLang, withLang } from '../i18n-routing';
import { RoutePath } from '../types';
import { chips, developer, hardware, hardwareGroups, solutions } from '../data/catalog';
import { Wordmark } from './Brand';
import './Navigation.css';

const languageNames = { en: 'English', zh: '简体中文', ru: 'Русский', ar: 'العربية' };
type MenuName = 'products' | 'solutions' | 'dev' | 'language' | 'mobile';
type Entry = [name: string, path: string, description?: string, keywords?: string];

const applicationIcons = { flight: Drone, imaging: Aperture, compute: Cpu };
const chipMakers = { sophgo: 'SOPHGO', espressif: 'Espressif', stm: 'STMicroelectronics' };

type FlyoutProps = {
  active: boolean;
  label: string;
  onChange: (open: boolean) => void;
  button?: ReactNode;
  children: ReactNode;
};

function Flyout({ active, label, onChange, button, children }: FlyoutProps) {
  const timer = useRef<number>(undefined);
  const openedByHover = useRef(false);
  const cancel = () => window.clearTimeout(timer.current);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div
      className="cm-choice"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        cancel();
        if (!active) {
          timer.current = window.setTimeout(() => {
            openedByHover.current = true;
            onChange(true);
          }, 80);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        cancel();
        if (active && !e.currentTarget.querySelector(':focus-visible')) {
          timer.current = window.setTimeout(() => onChange(false), 180);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          cancel();
          onChange(false);
        }
      }}
    >
      <button
        type="button"
        aria-label={button ? label : undefined}
        aria-expanded={active}
        onClick={(e) => {
          cancel();
          onChange(!active || (openedByHover.current && e.detail > 0));
          openedByHover.current = false;
        }}
      >
        {button ?? label}
      </button>
      {active && children}
    </div>
  );
}

function Header() {
  const { t } = useTranslation();
  const lang = useLang();
  const loc = useLocation();
  const [menu, setMenu] = useState<MenuName | null>(null);
  const [query, setQuery] = useState('');
  const header = useRef<HTMLElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const home = withLang(lang, '/');
  const select = (name: MenuName) => (open: boolean) => {
    setMenu((current) => (open ? name : current === name ? null : current));
  };
  const close = () => {
    setMenu(null);
    search.current?.close();
  };
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 980px)');
    const reset = () => setMenu(null);
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    };
    const shortcut = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !search.current?.open) {
        header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setMenu(null);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        trigger.current?.click();
      }
    };
    mobile.addEventListener('change', reset);
    document.addEventListener('keydown', shortcut);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      mobile.removeEventListener('change', reset);
      document.removeEventListener('keydown', shortcut);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
  const productLinks: Entry[] = hardware.map((p) => [
    p.id === 'ovis' ? t('ovis.series') : p.name,
    p.path,
    t('brand.navigation.categories.' + p.category) + ' · ' + p.spec,
    [
      p.connections,
      t('brand.' + p.id),
      t('brand.navigation.applications.' + p.application),
      t('brand.navigation.summaries.' + p.id),
    ].join(' '),
  ]);
  const solutionGroups = Object.entries(solutions).map(([group, items]) => ({
    label: t('brand.navigation.' + group),
    entries: items.map(
      ([key, path, desc]): Entry => [t('header.menu.' + key), path, t('header.menu.' + desc)]
    ),
  }));
  const chipGroups = Object.entries(chips).map(([maker, ids]) => ({
    label: chipMakers[maker as keyof typeof chipMakers],
    entries: ids.map(
      (id): Entry => [
        id === 'esp32s3' ? 'ESP32-S3' : id.toUpperCase(),
        '/products/' + maker + '/' + id + '/',
      ]
    ),
  }));
  const resourceGroups: { label: string; entries: Entry[] }[] = [
    {
      label: t('brand.navigation.docs'),
      entries: [
        [t('brand.docs'), developer.docs, t('brand.links.0')],
        ['SM9 · PDF', developer.brief, t('brand.download')],
      ],
    },
    {
      label: t('brand.navigation.tools'),
      entries: [
        ['OVIS SDK · GitHub', developer.sdk, t('brand.links.1')],
        ['Web Manager', developer.manager, t('brand.links.2')],
      ],
    },
    {
      label: t('brand.navigation.community'),
      entries: [[t('header.menu.forum'), developer.forum, t('brand.links.3')]],
    },
  ];
  const company: Entry[] = [
    [t('brand.about'), RoutePath.ABOUT],
    [t('brand.contact'), RoutePath.CONTACT],
  ];
  const directories = [
    { name: 'solutions' as const, label: t('header.menu.solutions'), groups: solutionGroups },
    { name: 'dev' as const, label: t('brand.developers'), groups: resourceGroups },
  ];
  const searchTerm = query.trim().toLowerCase();
  const results = [
    ...productLinks,
    ...[...resourceGroups, ...solutionGroups, ...chipGroups].flatMap(({ entries }) => entries),
    ...company,
  ].filter((item) => item.join(' ').toLowerCase().includes(searchTerm));
  function entry([name, path, desc]: Entry) {
    const content = (
      <>
        <span>
          <span className="cm-nav-name">{name}</span>
          {desc && <small>{desc}</small>}
        </span>
        <ArrowUpRight size={16} />
      </>
    );
    return path.startsWith('https:') || path.endsWith('.pdf') ? (
      <a key={path} href={path} target="_blank" rel="noopener noreferrer" onClick={close}>
        {content}
      </a>
    ) : (
      <Link key={path} to={withLang(lang, path)} onClick={close}>
        {content}
      </Link>
    );
  }
  const productList = (
    <div className="cm-bound cm-nav-grid">
      {hardwareGroups.map(({ application, products }) => {
        const Icon = applicationIcons[application];
        return (
          <section key={application} className="cm-nav-category">
            <h2>
              <Icon aria-hidden="true" size={21} strokeWidth={1.65} />
              {t('brand.navigation.applications.' + application)}
            </h2>
            <div className="cm-nav-products">
              {products.map(({ id, name, path, thumbnail, category }) => (
                <Link key={id} to={withLang(lang, path)} onClick={close}>
                  <span className="cm-nav-photo">
                    <img src={thumbnail} data-product={id} alt="" />
                  </span>
                  <span className="cm-nav-caption">
                    <span>{t('brand.navigation.categories.' + category)}</span>
                    <strong className="cm-nav-model">
                      <bdi>{name}</bdi>
                      <ArrowRight className="cm-nav-arrow" size={16} aria-hidden="true" />
                    </strong>
                  </span>
                  <small>{t('brand.navigation.summaries.' + id)}</small>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
  const chipList = (
    <div className="cm-nav-chips">
      {chipGroups.map(({ label, entries }) => (
        <div key={label}>
          <h3>{label}</h3>
          <div>
            {entries.map(([name, path]) => (
              <Link key={path} to={withLang(lang, path)} onClick={close}>
                {name}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
  const catalog = (
    <div className="cm-nav-catalog">
      {productList}
      <div className="cm-nav-more">
        <div className="cm-bound cm-nav-options">
          <Link to={home + '#hardware'} onClick={close}>
            {t('brand.all')} <ArrowRight size={15} />
          </Link>
          <details>
            <summary>
              {t('brand.tec')} <ChevronDown size={15} />
            </summary>
            {chipList}
          </details>
        </div>
      </div>
    </div>
  );
  const directory = ({ groups }: (typeof directories)[number]) => (
    <div className="cm-bound cm-nav-directory">
      {groups.map(({ label, entries }) => (
        <section key={label}>
          <h2>{label}</h2>
          {entries.map(entry)}
        </section>
      ))}
    </div>
  );
  const langPicker = (
    <Flyout
      active={menu === 'language'}
      label={t('header.language')}
      onChange={select('language')}
      button={
        <>
          <Globe2 size={16} />
          {lang.toUpperCase()}
          <ChevronDown size={13} />
        </>
      }
    >
      <div className="cm-drop cm-languages">
        {supportedLangs.map((l) => (
          <Link
            key={l}
            lang={l}
            to={'/' + l + loc.pathname.slice(3) + loc.search + loc.hash}
            onClick={close}
          >
            {languageNames[l]}
            {l === lang && <Check size={15} />}
          </Link>
        ))}
      </div>
    </Flyout>
  );
  return (
    <>
      <header ref={header} className="cm-header">
        <div className="cm-bound cm-header-row">
          <Wordmark />
          <nav className="cm-desktop" aria-label={t('brand.menu')}>
            <Flyout
              active={menu === 'products'}
              label={t('header.menu.productsTitle')}
              onChange={select('products')}
            >
              <div className="cm-mega">{catalog}</div>
            </Flyout>
            {directories.map((item) => (
              <Flyout
                key={item.name}
                active={menu === item.name}
                label={item.label}
                onChange={select(item.name)}
              >
                <div className="cm-mega">{directory(item)}</div>
              </Flyout>
            ))}
            <Link to={withLang(lang, RoutePath.ABOUT)}>{t('brand.about')}</Link>
          </nav>
          <div className="cm-tools">
            <button
              type="button"
              className="cm-icon"
              aria-label={t('brand.search')}
              ref={trigger}
              onClick={() => {
                setMenu(null);
                setQuery('');
                search.current?.showModal();
                search.current?.querySelector('input')?.focus();
              }}
            >
              <Search size={20} strokeWidth={1.8} />
            </button>
            {langPicker}
            <Link className="cm-contact-link" to={withLang(lang, RoutePath.CONTACT)}>
              {t('brand.contact')}
            </Link>
            <button
              type="button"
              className="cm-icon cm-hamburger"
              aria-expanded={menu === 'mobile'}
              aria-label={t('brand.menu')}
              onClick={() => setMenu(menu === 'mobile' ? null : 'mobile')}
            >
              {menu === 'mobile' ? <X /> : <Menu />}
            </button>
          </div>
          {menu === 'mobile' && (
            <div className="cm-drop cm-mobile-nav">
              {catalog}
              {directories.map((item) => (
                <details key={item.name}>
                  <summary>{item.label}</summary>
                  {directory(item)}
                </details>
              ))}
              {company.map(entry)}
            </div>
          )}
        </div>
        <dialog
          className="cm-dialog cm-search"
          ref={search}
          aria-label={t('brand.search')}
          onClick={(e) => {
            if (e.target === search.current) close();
          }}
        >
          <div className="cm-search-box">
            <Search size={20} />
            <input
              placeholder={t('brand.find')}
              aria-label={t('brand.search')}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing)
                  search.current?.querySelector<HTMLAnchorElement>('.cm-results a')?.click();
              }}
            />
            <button className="cm-icon" type="button" aria-label={t('brand.close')} onClick={close}>
              <X size={20} />
            </button>
          </div>
          <div className="cm-results">
            {results.length ? results.map(entry) : <p>{t('brand.none')}</p>}
          </div>
        </dialog>
      </header>
    </>
  );
}
export default Header;
