import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo';
import { contactEmails } from '../data/contact';
import { useLang } from '../i18n-routing';
import { sendContactEmail } from '../utils/emailjs';
import './Contact.css';

const team = [
  { name: 'Yiran Ke', phone: '+86 176 0665 4980' },
  { name: 'Jeff Xie', phone: '+86 189 3306 3380' },
];

function ContactDetails() {
  const { t } = useTranslation();
  return (
    <div className="cm-directory">
      <section>
        <h2>
          <Mail aria-hidden="true" />
          {t('contact.corporateEmail')}
        </h2>
        <dl>
          {Object.entries(contactEmails).map(([key, email]) => (
            <div key={key}>
              <dt>{t('contact.mailboxes.' + key)}</dt>
              <dd>
                <a href={'mailto:' + email} dir="ltr">
                  {email}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>
          <Phone aria-hidden="true" />
          {t('contact.salesSupport')}
        </h2>
        <dl>
          {team.map(({ name, phone }) => {
            const number = phone.replace(/\D/g, '');
            return (
              <div key={phone}>
                <dt>
                  <bdi>{name}</bdi>
                </dt>
                <dd>
                  <a href={'tel:+' + number} dir="ltr">
                    {phone}
                  </a>
                  <a
                    className="cm-chat"
                    href={'https://wa.me/' + number}
                    dir="ltr"
                    aria-label={'WhatsApp · ' + name}
                  >
                    WhatsApp
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            );
          })}
        </dl>
        <p>{t('contact.channels')}</p>
      </section>

      <section>
        <h2>
          <MapPin aria-hidden="true" />
          {t('contact.locations.shenzhen.title')}
        </h2>
        <address>
          <bdi>{t('contact.locations.shenzhen.company')}</bdi>
          <p>
            <bdi>{t('contact.locations.shenzhen.address')}</bdi>
          </p>
        </address>
      </section>
    </div>
  );
}

function MessageForm() {
  const { t } = useTranslation();
  const lang = useLang();
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const nameFields = lang === 'zh' ? ['lastName', 'firstName'] : ['firstName', 'lastName'];

  function showError(key: string) {
    setStatus('error');
    setError(key);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const email = value('email');
    const message = value('message');

    if (!message || nameFields.some((key) => !value(key))) return showError('required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError('invalidEmail');

    setStatus('sending');
    const result = await sendContactEmail({
      name: nameFields.map(value).join(lang === 'zh' ? '' : ' '),
      email,
      phone: value('phone'),
      message,
      source: 'contact',
      lang,
    });
    if (!result.ok) return showError(result.error === 'missing_endpoint' ? 'missingEndpoint' : 'error');
    form.reset();
    setStatus('success');
  }

  return (
    <section className="cm-message">
      <h2 id="message-title">{t('contact.form.title')}</h2>
      <form aria-labelledby="message-title" onSubmit={submit} onInput={() => setStatus('idle')}>
        <fieldset disabled={status === 'sending'}>
          <div className="cm-contact-name">
            {nameFields.map((key) => (
              <label key={key} htmlFor={'contact-' + key}>
                {t('contact.form.' + key)}
                <input
                  id={'contact-' + key}
                  name={key}
                  type="text"
                  autoComplete={key === 'firstName' ? 'given-name' : 'family-name'}
                  required
                />
              </label>
            ))}
          </div>
          <label htmlFor="contact-email">
            {t('contact.form.email')}
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              dir="ltr"
              required
            />
          </label>
          <label htmlFor="contact-phone">
            {t('contact.form.phone')}
            <input id="contact-phone" type="tel" name="phone" autoComplete="tel" dir="ltr" />
          </label>
          <label htmlFor="contact-message">
            {t('contact.form.message')}
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder={t('contact.form.hint')}
              required
            />
          </label>
          <button type="submit" className="cm-pill">
            {status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
          </button>
        </fieldset>
        <div role="status">
          {status === 'success' && <p>{t('contact.form.success')}</p>}
          {status === 'error' && <p className="cm-send-error">{t('contact.form.' + error)}</p>}
        </div>
      </form>
    </section>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="cm-contact">
      <Seo
        title={t('contact.metaTitle')}
        description={t('contact.metaDescription')}
        keywords="Coremorelogy, 芯谋科技, contact, sales, support, email, WeChat, WhatsApp, system integration, FPV, UAV, drone"
      />
      <header className="cm-contact-banner">
        <svg
          className="cm-contact-lines"
          aria-hidden="true"
          viewBox="0 0 1600 240"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${40 + 10 * i} C210 ${320 - 6 * i} 330 ${50 + 10 * i} 590 ${245 + 7 * i}
                  M980 ${5 - 8 * i} C1250 ${190 - 9 * i} 1310 ${-75 + 8 * i} 1620 ${178 - 10 * i}`}
            />
          ))}
        </svg>
        <div className="cm-bound">
          <h1>{t('brand.contact')}</h1>
          <p>{t('contact.subtitle')}</p>
        </div>
      </header>
      <div className="cm-bound cm-contact-columns">
        <ContactDetails />
        <MessageForm />
      </div>
    </div>
  );
}
