import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { HardwareStage } from '../components/HardwareStage';
import { developer } from '../data/catalog';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo';
import { useLang, withLang } from '../i18n-routing';

interface FeatureItem {
  title: string;
  description: string;
}

interface StatItem {
  value: string;
  label: string;
}

interface SpecItem {
  label: string;
  val28: string;
  valA8: string;
}

const FALLBACK_FEATURES: FeatureItem[] = [
  {
    title: 'High Energy Efficiency',
    description:
      '8-core ARM CA53 architecture with INT4/INT8/FP16/BF16/FP32 support for diverse edge AI workloads.',
  },
  {
    title: 'Multichannel Multimedia',
    description:
      'Hardware acceleration for 16-channel decode and 10-channel encode, supporting 8K/4K/1080p processing.',
  },
  {
    title: 'Integrated CV Engine',
    description:
      'Built-in DPU, stitching, and fisheye dewarp acceleration for real-time computer vision pipelines.',
  },
  {
    title: 'Rich Storage and Memory',
    description:
      'Configurations up to 16 GB LPDDR4 and 64 GB eMMC 5.1 for high-throughput, persistent edge inference.',
  },
  {
    title: 'High-Speed I/O Expansion',
    description:
      'Dual PCIe Gen3 lanes, dual USB 3.0, dual Gigabit Ethernet, SATA 3.0, and CAN for platform integration.',
  },
  {
    title: 'Industrial Reliability',
    description:
      'Compact 260-pin SO-DIMM form factor with optional industrial temperature support down to -40 C.',
  },
];

const FALLBACK_STATS: StatItem[] = [
  { value: '16T', label: 'AI Throughput' },
  { value: '8-Core', label: 'ARM CA53 CPU' },
  { value: '8K/4K', label: 'Video Codec' },
  { value: 'Jetson', label: 'Pin-Compatible' },
];

const FALLBACK_SPECS: SpecItem[] = [
  { label: 'Processor', val28: '8-core ARM CA53', valA8: '8-core ARM CA53' },
  {
    label: 'Performance',
    val28: '16-channel HD video intelligent analysis',
    valA8: '16-channel HD video intelligent analysis',
  },
  { label: 'Memory', val28: '16GB LPDDR4 64-bit 4266Mbps', valA8: '8GB LPDDR4 64-bit 4266Mbps' },
  { label: 'Storage', val28: '64GB eMMC 5.1', valA8: '32GB eMMC 5.1' },
  {
    label: 'Video Decoding',
    val28: 'H.264/H.265: 16x 1080p@30fps, up to 8192x8192',
    valA8: 'H.264/H.265: 16x 1080p@30fps, up to 8192x8192',
  },
  {
    label: 'Video Encoding',
    val28: 'H.264/H.265: 10x 1080p@30fps, up to 8K',
    valA8: 'H.264/H.265: 10x 1080p@30fps, up to 8K',
  },
  {
    label: 'Image Codec',
    val28: 'JPEG: 1080p@480fps, up to 32768x32768',
    valA8: 'JPEG: 1080p@480fps, up to 32768x32768',
  },
  {
    label: 'Audio/Video Input',
    val28: '6x VI, 2x I2S, stereo input/output (optional)',
    valA8: '6x VI, 2x I2S, stereo input/output (optional)',
  },
  {
    label: 'ISP',
    val28: '2x 8MP@30, 2f-HDR, 3DNR, LDC, 3A, Dehaze',
    valA8: '2x 8MP@30, 2f-HDR, 3DNR, LDC, 3A, Dehaze',
  },
  {
    label: 'CV Acceleration',
    val28: 'IVE/VPSS + DPU + Stitch + Dewarp',
    valA8: 'IVE/VPSS + DPU + Stitch + Dewarp',
  },
  { label: 'PCIe', val28: 'PCIe Gen3: 1x2 + 1x2, RC & EP', valA8: 'PCIe Gen3: 1x2 + 1x2, RC & EP' },
  { label: 'USB', val28: '2x USB 3.0, 2x USB 2.0', valA8: '2x USB 3.0, 2x USB 2.0' },
  { label: 'Network', val28: '2x Gigabit Ethernet', valA8: '2x Gigabit Ethernet' },
  { label: 'Display', val28: '1x HDMI 2.0', valA8: '1x HDMI 2.0' },
  {
    label: 'Other Interfaces',
    val28: '2x SATA 3.0, 1x CAN, 1x SD/SDIO, 4x UART, 4x I2C, 6x PWM, 2x SPI, ADC, GPIO',
    valA8: '2x SATA 3.0, 1x CAN, 1x SD/SDIO, 4x UART, 4x I2C, 6x PWM, 2x SPI, ADC, GPIO',
  },
  { label: 'Power Supply', val28: 'DC 5V', valA8: 'DC 5V' },
  {
    label: 'Operating Temperature',
    val28: '-20 C to +70 C',
    valA8: 'Standard: -20 C to +70 C; Industrial: -40 C to +85 C',
  },
  { label: 'Dimensions', val28: '69.6mm x 45mm x 5mm', valA8: '69.6mm x 45mm x 5mm' },
  { label: 'Connector', val28: '260-pin SO-DIMM', valA8: '260-pin SO-DIMM' },
];

const SITE_ORIGIN = 'https://aimorelogy.com';

const SM9_SEO_KEYWORDS: Record<string, string[]> = {
  en: [
    'SM9',
    'SM9 computing module',
    'SM9 16-ENC-28',
    'SM9 16-ENC-A8',
    'Coremorelogy SM9',
    '16-channel HD video analytics',
    'Jetson pin-compatible module',
    'edge AI computing module',
    'BM1688',
    'BM1688 SM9 architecture',
  ],
  zh: [
    'SM9',
    'SM9 计算模组',
    'SM9 16-ENC-28',
    'SM9 16-ENC-A8',
    'Coremorelogy SM9',
    '16路高清视频智能分析',
    'Jetson 引脚兼容模组',
    '边缘AI计算模组',
    'BM1688',
    'BM1688 与 SM9 协同架构',
  ],
  ru: [
    'SM9',
    'вычислительный модуль SM9',
    'SM9 16-ENC-28',
    'SM9 16-ENC-A8',
    'Coremorelogy SM9',
    '16-канальный HD видеоанализ',
    'pin-compatible с Jetson',
    'edge AI модуль',
    'BM1688',
    'архитектура BM1688 и SM9',
  ],
};

const ProductDetail_SM9: React.FC = () => {
  const lang = useLang();
  const { t } = useTranslation();

  const getArray = React.useCallback(
    <T,>(key: string, fallback: T[]) =>
      t(`products.sm9.${key}`, { returnObjects: true, defaultValue: fallback }) as T[],
    [t]
  );

  const content = React.useMemo(() => {
    return {
      metaTitle: t('products.sm9.metaTitle', {
        defaultValue:
          'SM9 Computing Module | 16-CH HD AI Analysis | NVIDIA Jetson Pin-Compatible | Coremorelogy',
      }),
      metaDescription: t('products.sm9.metaDescription', {
        defaultValue:
          'SM9 computing module with 8-core ARM CA53 architecture, 16-channel HD intelligent video analysis, and pin compatibility with NVIDIA Jetson.',
      }),
      overviewTitle: t('products.sm9.overviewTitle', {
        defaultValue: 'Enterprise Computing Performance',
      }),
      longDescription: getArray<string>('longDescription', [
        'SM9 is a high-efficiency 8-core ARM CA53 computing module tailored for 16-channel HD intelligent video analytics at the edge.',
        'The module supports mixed-precision inference, advanced ISP processing, and hardware acceleration for stitching, depth estimation, and dewarp pipelines.',
        'With Jetson pin compatibility and industrial interface density, SM9 enables rapid migration and cost-optimized deployment for AI cameras, robotics, and NVR platforms.',
      ]),
      featuresTitle: t('products.sm9.featuresTitle', { defaultValue: 'Architectural Superiority' }),
      detailedFeatures: getArray<FeatureItem>('detailedFeatures', FALLBACK_FEATURES),
      stats: getArray<StatItem>('stats', FALLBACK_STATS),
      specsTitle: t('products.sm9.specsTitle', { defaultValue: 'Technical Specifications' }),
      specsSubtitle: t('products.sm9.specsSubtitle', {
        defaultValue: 'Comprehensive parameter comparison for SM9 series modules.',
      }),
      specsTableItem: t('products.sm9.specsTableItem', { defaultValue: 'Specification' }),
      specsTableModel28: t('products.sm9.specsTableModel28', { defaultValue: 'SM9 16-ENC-28' }),
      specsTableModelA8: t('products.sm9.specsTableModelA8', { defaultValue: 'SM9 16-ENC-A8' }),
      fullSpecs: getArray<SpecItem>('fullSpecs', FALLBACK_SPECS),
      mobileScrollHint: t('products.sm9.mobileScrollHint', { defaultValue: 'Scroll to view more' }),
      bm1688BridgeBadge: t('products.sm9.bm1688BridgeBadge', {
        defaultValue: 'SM9 + BM1688 Architecture',
      }),
      bm1688BridgeTitle: t('products.sm9.bm1688BridgeTitle', {
        defaultValue: 'Scale from Endpoint Modules to BM1688 Edge Nodes',
      }),
      bm1688BridgeDescription: t('products.sm9.bm1688BridgeDescription', {
        defaultValue:
          'Use SM9 for high-density multi-channel vision inference at the endpoint, then pair with BM1688 for higher-compute aggregation, model consolidation, and cross-device orchestration. This topology keeps deployment paths consistent from camera-side modules to edge servers.',
      }),
      bm1688BridgeButton: t('products.sm9.bm1688BridgeButton', { defaultValue: 'Explore BM1688' }),
    };
  }, [getArray, t]);

  const bm1688Path = React.useMemo(() => withLang(lang, '/products/sophgo/bm1688/'), [lang]);

  const seo = React.useMemo(() => {
    const keywords = (SM9_SEO_KEYWORDS[lang] || SM9_SEO_KEYWORDS.en).join(', ');
    const sm9Url = `${SITE_ORIGIN}${withLang(lang, '/products/computing-module/sm9/')}`;
    const bm1688Url = `${SITE_ORIGIN}${bm1688Path}`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'SM9',
      brand: { '@type': 'Brand', name: 'Coremorelogy' },
      manufacturer: { '@type': 'Organization', name: 'Coremorelogy' },
      description: content.metaDescription,
      sku: 'SM9',
      model: 'SM9 16-ENC-28 / SM9 16-ENC-A8',
      category:
        lang === 'zh'
          ? '边缘AI计算模组'
          : lang === 'ru'
            ? 'Вычислительный edge AI модуль'
            : 'Edge AI computing module',
      url: sm9Url,
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'AI Throughput', value: '16T' },
        { '@type': 'PropertyValue', name: 'CPU', value: '8-core ARM CA53' },
        {
          '@type': 'PropertyValue',
          name: 'Video Analytics',
          value: '16-channel HD intelligent analysis',
        },
        { '@type': 'PropertyValue', name: 'Form Factor', value: '260-pin SO-DIMM' },
      ],
      isRelatedTo: {
        '@type': 'Product',
        name: 'SOPHGO BM1688',
        url: bm1688Url,
      },
    };
    return { keywords, jsonLd };
  }, [bm1688Path, content.metaDescription, lang]);

  return (
    <div className="cm-details">
      <Seo
        title={content.metaTitle}
        description={content.metaDescription}
        image="/products/SM9/SM9-product.jpg"
        keywords={seo.keywords}
        type="product"
        jsonLd={seo.jsonLd}
      />

      <HardwareStage product="sm9" />
      <div className="cm-bound">
        <dl className="cm-numbers">
          {content.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <section className="cm-spread">
          <div>
            <h2>{content.overviewTitle}</h2>
            {content.longDescription.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="cm-tint">
            <small>{content.bm1688BridgeBadge}</small>
            <h2>{content.bm1688BridgeTitle}</h2>
            <p>{content.bm1688BridgeDescription}</p>
            <Link className="cm-pill" to={bm1688Path}>
              {content.bm1688BridgeButton}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
        <section>
          <h2>{content.featuresTitle}</h2>
          <div className="cm-facts">
            {content.detailedFeatures.map((item, index) => (
              <article key={item.title}>
                <small>0{index + 1}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="specs">
          <div className="cm-section-heading">
            <h2>{content.specsTitle}</h2>
            <a className="cm-pill" href={developer.brief} target="_blank" rel="noopener noreferrer">
              {t('brand.download')}
              <Download size={18} />
            </a>
          </div>
          <p>{content.specsSubtitle}</p>
          <p className="md:hidden">{content.mobileScrollHint}</p>
          <div className="cm-table" tabIndex={0} role="region" aria-label={content.specsTitle}>
            <table>
              <thead>
                <tr>
                  <th scope="col">{content.specsTableItem}</th>
                  <th scope="col">{content.specsTableModel28}</th>
                  <th scope="col">{content.specsTableModelA8}</th>
                </tr>
              </thead>
              <tbody>
                {content.fullSpecs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.val28}</td>
                    <td>{row.valA8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail_SM9;
