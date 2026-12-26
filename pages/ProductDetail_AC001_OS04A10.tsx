import React from 'react';
import Seo from '../components/Seo';
import { useTranslation } from 'react-i18next';
import { HardwareStage } from '../components/HardwareStage';

interface InfoItem {
  title: string;
  desc: string;
}

interface SpecRow {
  label: string;
  value: string;
}

const ProductDetail_AC001_OS04A10: React.FC = () => {
  const { t } = useTranslation();

  const highlights = t('products.ac001.highlights.items', { returnObjects: true }) as InfoItem[];
  const capabilities = t('products.ac001.capabilities.items', { returnObjects: true }) as InfoItem[];
  const interfaceItems = t('products.ac001.interface.items', { returnObjects: true }) as InfoItem[];
  const applications = t('products.ac001.applications.items', { returnObjects: true }) as string[];
  const sensorRows = t('products.ac001.specs.sensorRows', { returnObjects: true }) as SpecRow[];
  const opticalRows = t('products.ac001.specs.opticalRows', { returnObjects: true }) as SpecRow[];
  const notes = t('products.ac001.integrationNotes.items', { returnObjects: true }) as string[];

  function features(section: string, items: InfoItem[]) {
    return (
      <section>
        <h2>{t('products.ac001.' + section + '.title')}</h2>
        <div className="cm-facts">
          {items.map((item, index) => (
            <article key={item.title}>
              <small>0{index + 1}</small>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function specs(key: string, rows: SpecRow[]) {
    return (
      <div className="cm-table">
        <table>
          <caption>{t('products.ac001.specs.' + key + '.title')}</caption>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="cm-details">
      <Seo
        title={t('products.ac001.metaTitle')}
        description={t('products.ac001.metaDescription')}
        keywords={t('products.ac001.seoKeywords')}
        type="product"
        image="/Cam/AC-001-OS04A10/AC-001-OS04A10-01.webp"
      />
      <HardwareStage product="ac001" />
      <div className="cm-bound">
        {features('highlights', highlights)}
        <section className="cm-spread">
          <img loading="lazy" src="/Cam/AC-001-OS04A10/AC-001-OS04A10-01.webp" alt="AC-001-OS04A10" />
          <div className="cm-tint">
            <h2>{t('products.ac001.capabilities.title')}</h2>
            <p>{t('products.ac001.hero.description')}</p>
            {capabilities.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="specs">
          <h2>{t('products.ac001.specs.title')}</h2>
          <div className="cm-spread">
            {specs('sensor', sensorRows)}
            {specs('optical', opticalRows)}
          </div>
        </section>
        {features('interface', interfaceItems)}
        <section className="cm-spread">
          <div className="cm-tint">
            <h2>{t('products.ac001.applications.title')}</h2>
            <ul>
              {applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t('products.ac001.integrationNotes.title')}</h2>
            <ul>
              {notes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail_AC001_OS04A10;
