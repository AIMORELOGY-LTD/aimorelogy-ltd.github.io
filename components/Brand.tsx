import { Link } from 'react-router-dom';
import { useLang, withLang } from '../i18n-routing';

export const Wordmark = () => (
  <Link className="cm-logo" to={withLang(useLang(), '/')}>
    <img src="/coremorelogy/logo.png" alt="Coremorelogy 芯谋科技" width="3544" height="3544" />
  </Link>
);

export const Mark = () => <span className="cm-mark" aria-hidden="true" />;
