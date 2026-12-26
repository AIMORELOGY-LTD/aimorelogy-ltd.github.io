import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Globe2, Menu, Search, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supportedLangs, useLang, withLang } from '../i18n-routing';
import { RoutePath } from '../types';
import { chips, developer, hardware, solutions } from '../data/catalog';
import { Wordmark } from './Brand';

const languageNames = { en: 'English', zh: '简体中文', ru: 'Русский', ar: 'العربية' };
type MenuName = 'products' | 'solutions' | 'dev' | 'language' | 'mobile';
type Entry = [string, string, string?];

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
  const close = () => {
    setMenu(null);
    search.current?.close();
  };
  useEffect(() => {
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
    document.addEventListener('keydown', shortcut);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', shortcut);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
  const productLinks: Entry[] = hardware.map((p) => [
    p.id === 'ovis' ? t('ovis.series') : p.name,
    p.path,
    t('brand.' + p.id) + ' · ' + p.spec,
  ]);
  const solutionLinks: Entry[] = solutions.map(([key, path]) => [t('header.menu.' + key), path]);
  const chipLinks: Entry[] = Object.entries(chips).flatMap(([maker, ids]) =>
    ids.map((id): Entry => [id.toUpperCase(), '/products/' + maker + '/' + id + '/'])
  );
  const resources: Entry[] = [
    [t('brand.docs'), developer.docs],
    ['OVIS SDK · GitHub', developer.sdk],
    ['Web Manager', developer.manager],
    [t('header.menu.forum'), developer.forum],
    ['SM9 · PDF', developer.brief],
  ];
  const company: Entry[] = [
    [t('brand.about'), RoutePath.ABOUT],
    [t('brand.contact'), RoutePath.CONTACT],
  ];
  const grouped = [
    { name: 'products' as const, label: t('header.menu.productsTitle'), entries: productLinks },
    { name: 'solutions' as const, label: t('header.menu.solutions'), entries: solutionLinks },
    { name: 'dev' as const, label: t('brand.developers'), entries: resources },
  ];
  const results = [...productLinks, ...resources, ...solutionLinks, ...company, ...chipLinks].filter(
    ([name, path, desc]) =>
      (
        name +
        ' ' +
        path +
        ' ' +
        (desc || '') +
        ' ' +
        (hardware.find((p) => p.path === path)?.connections || '')
      )
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );
  function entry([name, path, desc]: Entry) {
    const content = (
      <>
        <span>
          {name}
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
  const langPicker = (
    <div className="cm-choice">
      <button
        type="button"
        aria-label={t('header.language')}
        aria-expanded={menu === 'language'}
        onClick={() => setMenu(menu === 'language' ? null : 'language')}
      >
        <Globe2 size={16} />
        {lang.toUpperCase()}
        <ChevronDown size={13} />
      </button>
      {menu === 'language' && (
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
      )}
    </div>
  );
  return (
    <>
      <header ref={header} className="cm-header">
        <div className="cm-bound cm-header-row">
          <Wordmark />
          <nav className="cm-desktop" aria-label={t('brand.menu')}>
            {grouped.map(({ name, label, entries }) => (
              <div key={name} className="cm-choice">
                <button
                  type="button"
                  aria-expanded={menu === name}
                  onClick={() => setMenu(menu === name ? null : name)}
                >
                  {label}
                </button>
                {menu === name && (
                  <div className="cm-drop">
                    {name === 'products' && (
                      <Link to={home + '#hardware'} onClick={close}>
                        {t('brand.all')}
                        <ArrowRight size={16} />
                      </Link>
                    )}
                    {entries.map(entry)}
                    {name === 'products' && (
                      <details>
                        <summary>{t('brand.tec')}</summary>
                        <div className="cm-chips">{chipLinks.map(entry)}</div>
                      </details>
                    )}
                  </div>
                )}
              </div>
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
              <Link to={home + '#hardware'} onClick={close}>
                {t('brand.all')}
                <ArrowRight size={16} />
              </Link>
              {productLinks.map(entry)}
              {grouped.slice(1).map((group) => (
                <details key={group.name}>
                  <summary>{group.label}</summary>
                  {group.entries.map(entry)}
                </details>
              ))}
              <details>
                <summary>{t('brand.tec')}</summary>
                {chipLinks.map(entry)}
              </details>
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
