import { TopicHero } from '../components/TopicHero';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Cpu, Sliders, Layers, CheckCircle } from 'lucide-react';
import { RoutePath } from '../types';
import { useTranslation } from 'react-i18next';
import { useLang, withLang } from '../i18n-routing';
import Seo from '../components/Seo';

const Technology_DShot: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const seoTitle = t('dshot.metaTitle');
  const seoDescription = t('dshot.metaDescription');
  const seoKeywords = 'Coremorelogy, 芯谋科技, Adaptive DShot, DShot protocol, ESC, motor control, bidirectional, DMA-free, FPV, UAV, drone';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: seoTitle,
    description: seoDescription
  };

  return (
    <div className="cm-content bg-white text-gray-900 min-h-screen font-sans selection:bg-[#4f4398] selection:text-white">
      <Seo
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        image="/DSHOT-WAVE.webp"
        type="article"
        jsonLd={jsonLd}
      />

      <TopicHero
        label={t('common.technology')}
        title={t('header.menu.solutionsDshot')}
        description={t('dshot.hero.subtitle')}
        image="/DSHOT-WAVE.webp"
        caption="DShot 300 / 150"
      />

      {/* 2. CORE INNOVATIONS */}
      <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
              <div className="max-w-3xl mx-auto text-center mb-16">
                  <h2 className="text-3xl font-black text-gray-900 uppercase mb-4">{t('dshot.core.title')}</h2>
                  <p className="text-gray-600 text-lg">
                      {t('dshot.core.subtitle')}
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="bg-gray-50 p-8 border border-gray-100 hover:border-[#4f4398] transition-all group">
                      <Cpu size={32} className="text-[#4f4398] mb-6" />
                      <h3 className="text-lg font-bold text-gray-900 uppercase mb-3">{t('dshot.core.cards.0.title')}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                          {t('dshot.core.cards.0.desc')}
                      </p>
                  </div>

                  <div className="bg-gray-50 p-8 border border-gray-100 hover:border-[#4f4398] transition-all group">
                      <Sliders size={32} className="text-[#4f4398] mb-6" />
                      <h3 className="text-lg font-bold text-gray-900 uppercase mb-3">{t('dshot.core.cards.1.title')}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                          {t('dshot.core.cards.1.desc')}
                      </p>
                  </div>

                  <div className="bg-gray-50 p-8 border border-gray-100 hover:border-[#4f4398] transition-all group">
                      <Activity size={32} className="text-[#4f4398] mb-6" />
                      <h3 className="text-lg font-bold text-gray-900 uppercase mb-3">{t('dshot.core.cards.2.title')}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                          {t('dshot.core.cards.2.desc')}
                      </p>
                  </div>

                  <div className="bg-gray-50 p-8 border border-gray-100 hover:border-[#4f4398] transition-all group">
                      <Layers size={32} className="text-[#4f4398] mb-6" />
                      <h3 className="text-lg font-bold text-gray-900 uppercase mb-3">{t('dshot.core.cards.3.title')}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                          {t('dshot.core.cards.3.desc')}
                      </p>
                  </div>
              </div>
          </div>
      </section>

      {/* 3. COMPARISON TABLE */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-6">
              <h3 className="text-2xl font-black text-gray-900 uppercase mb-10 text-center">{t('dshot.comparison.title')}</h3>

              <div className="max-w-5xl mx-auto overflow-hidden bg-white shadow-sm border border-gray-200 rounded-sm">
                  <table className="w-full text-left border-collapse">
                      <thead>
                          <tr className="bg-[#111] text-white">
                              <th className="p-6 font-bold uppercase text-xs tracking-wider w-1/4">{t('dshot.comparison.headers.feature')}</th>
                              <th className="p-6 font-bold uppercase text-xs tracking-wider w-1/4">{t('dshot.comparison.headers.pwm')}</th>
                              <th className="p-6 font-bold uppercase text-xs tracking-wider w-1/4">{t('dshot.comparison.headers.hardware')}</th>
                              <th className="p-6 font-bold uppercase text-xs tracking-wider w-1/4 bg-[#4f4398]">{t('dshot.comparison.headers.adaptive')}</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                          <tr className="hover:bg-gray-50">
                              <td className="p-6 text-sm font-bold text-gray-900">{t('dshot.comparison.rows.0.feature')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.0.pwm')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.0.hardware')}</td>
                              <td className="p-6 text-sm font-bold text-[#4f4398]">{t('dshot.comparison.rows.0.adaptive')}</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                              <td className="p-6 text-sm font-bold text-gray-900">{t('dshot.comparison.rows.1.feature')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.1.pwm')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.1.hardware')}</td>
                              <td className="p-6 text-sm font-bold text-[#4f4398]">{t('dshot.comparison.rows.1.adaptive')}</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                              <td className="p-6 text-sm font-bold text-gray-900">{t('dshot.comparison.rows.2.feature')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.2.pwm')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.2.hardware')}</td>
                              <td className="p-6 text-sm font-bold text-[#4f4398]">{t('dshot.comparison.rows.2.adaptive')}</td>
                          </tr>
                          <tr className="hover:bg-gray-50">
                              <td className="p-6 text-sm font-bold text-gray-900">{t('dshot.comparison.rows.3.feature')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.3.pwm')}</td>
                              <td className="p-6 text-sm text-gray-600">{t('dshot.comparison.rows.3.hardware')}</td>
                              <td className="p-6 text-sm font-bold text-[#4f4398]">{t('dshot.comparison.rows.3.adaptive')}</td>
                          </tr>
                      </tbody>
                  </table>
              </div>
          </div>
      </section>

      {/* 4. TECHNICAL DEEP DIVE */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <div className="bg-gray-50 p-8 border border-gray-200 h-full flex flex-col justify-center">
                  <div className="space-y-6">
                      <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#4f4398] text-white flex items-center justify-center font-bold">1</div>
                          <div>
                              <h4 className="font-bold text-gray-900 text-sm uppercase">{t('dshot.deepDive.steps.0.title')}</h4>
                              <p className="text-xs text-gray-600">{t('dshot.deepDive.steps.0.desc')}</p>
                          </div>
                      </div>
                      <div className="w-px h-8 bg-gray-300 ml-5"></div>
                      <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#4f4398] text-white flex items-center justify-center font-bold">2</div>
                          <div>
                              <h4 className="font-bold text-gray-900 text-sm uppercase">{t('dshot.deepDive.steps.1.title')}</h4>
                              <p className="text-xs text-gray-600">{t('dshot.deepDive.steps.1.desc')}</p>
                          </div>
                      </div>
                      <div className="w-px h-8 bg-gray-300 ml-5"></div>
                      <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#4f4398] text-white flex items-center justify-center font-bold">3</div>
                          <div>
                              <h4 className="font-bold text-gray-900 text-sm uppercase">{t('dshot.deepDive.steps.2.title')}</h4>
                              <p className="text-xs text-gray-600">{t('dshot.deepDive.steps.2.desc')}</p>
                          </div>
                      </div>
                  </div>
               </div>
            </div>

            <div className="lg:w-1/2">
               <h3 className="text-3xl font-black text-gray-900 uppercase mb-6">{t('dshot.deepDive.title')}</h3>
               <p className="text-gray-600 mb-6 leading-relaxed">
                  {t('dshot.deepDive.p1')}
               </p>
               <p className="text-gray-600 mb-8 leading-relaxed">
                  {t('dshot.deepDive.p2')}
               </p>
               <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-bold text-gray-900">
                     <CheckCircle size={16} className="text-[#4f4398]" />
                     {t('dshot.deepDive.bullets.0')}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold text-gray-900">
                     <CheckCircle size={16} className="text-[#4f4398]" />
                     {t('dshot.deepDive.bullets.1')}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold text-gray-900">
                     <CheckCircle size={16} className="text-[#4f4398]" />
                     {t('dshot.deepDive.bullets.2')}
                  </li>
               </ul>
            </div>
         </div>
      </section>

      {/* 5. CTA */}
      <section className="bg-[#111] py-20 text-center">
          <div className="container mx-auto px-6">
              <h2 className="text-3xl font-black text-white uppercase mb-4">{t('dshot.cta.title')}</h2>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                  {t('dshot.cta.subtitle')}
              </p>
              <div className="flex justify-center gap-4">
                <Link to={withLang(lang, RoutePath.CONTACT)} className="inline-block bg-[#4f4398] text-white px-10 py-4 font-bold uppercase hover:bg-[#5f51b0] transition-colors">
                    {t('dshot.cta.primary')}
                </Link>
              </div>
          </div>
      </section>

    </div>
  );
};

export default Technology_DShot;
