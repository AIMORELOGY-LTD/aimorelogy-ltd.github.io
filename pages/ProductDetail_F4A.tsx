import { useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HardwareStage } from '../components/HardwareStage';
import Seo from '../components/Seo';
import { hardware } from '../data/catalog';
import '../components/f4a.css';

const f4a = hardware.find((item) => item.id === 'f4a')!;
const sections = ['architecture', 'sdk', 'guidance', 'ai-isp', 'fusion', 'specs'] as const;

const specs = [
  {
    processor: null,
    npu: '2 TOPS NPU',
    ram: '256 MB DDR',
    flash: null,
    models: 'PyTorch / ONNX',
    detect: 'YOLOv8n · 60 FPS',
    track: 'FEARTrack / NanoTrack · 60 FPS',
  },
  {
    input: '2 × MIPI CSI',
    capture: null,
    infrared: null,
    rtsp: '1080p60 RTSP · H.264 / H.265',
    cvbs: '720 × 480 @ 60 FPS · CVBS',
    overlay: null,
  },
  {
    firmware: 'Betaflight / PX4',
    gyro: '8 kHz',
    sensors: null,
    esc: null,
    receiver: null,
    peripherals: null,
    ground: 'USB Type-C / Wi-Fi · Betaflight / QGC',
    usb: '3 × USB Host',
  },
  {
    base: '37.5 × 37.5 mm',
    core: '20 × 20 mm',
    holes: '30.5 × 30.5 mm · 4 × Ø3.8 mm',
    weight: '20 g',
    supply: '4S–8S LiPo',
    power: '1–1.5 W',
  },
];

function IspComparison() {
  const { t } = useTranslation();
  const [split, setSplit] = useState(50);
  return (
    <figure>
      <div className="f4-compare" dir="ltr">
        {/* The two panels in the original video frame have different margins. */}
        <img className="f4-bnr" src="/products/f4a/isp-comparison.png" loading="lazy" alt="" />
        <div className="f4-before" style={{ clipPath: 'inset(0 ' + (100 - split) + '% 0 0)' }}>
          <img src="/products/f4a/isp-comparison.png" loading="lazy" alt="" />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
          aria-label={t('f4a.isp.slider')}
          aria-valuetext={t('f4a.isp.ratio', { before: split, after: 100 - split })}
          aria-describedby="isp-credit"
        />
        <div className="f4-divider" style={{ left: split + '%' }} aria-hidden="true">
          <ChevronsLeftRight size={40} strokeWidth={1.5} />
        </div>
      </div>
      <figcaption>
        <div className="f4-legend" dir="ltr">
          <span dir="auto">{t('f4a.isp.before')}</span>
          <span>AI-BNR</span>
        </div>
        <span id="isp-credit">{t('f4a.isp.source')}</span>
      </figcaption>
    </figure>
  );
}

function Tracking() {
  const { t } = useTranslation();
  return (
    <section className="f4-section cm-bound" id="guidance">
      <h2>{t('f4a.guidance.heading')}</h2>
      <div className="f4-scenes">
        <article>
          <img
            src="/products/f4a/ground.webp"
            width="1671"
            height="941"
            loading="lazy"
            alt={t('f4a.guidance.groundAlt')}
          />
          <h3>{t('f4a.guidance.ground')}</h3>
          <p>{t('f4a.guidance.groundText')}</p>
        </article>
        <article>
          <img
            src="/products/f4a/air.webp"
            width="1335"
            height="1178"
            loading="lazy"
            alt={t('f4a.guidance.airAlt')}
          />
          <h3>{t('f4a.guidance.air')}</h3>
          <p>{t('f4a.guidance.airText')}</p>
        </article>
      </div>
      <p className="f4-note">{t('f4a.guidance.note')}</p>
    </section>
  );
}

function Imaging() {
  const { t } = useTranslation();
  return (
    <>
      <section className="f4-section f4-night" id="ai-isp">
        <div className="cm-bound">
          <div className="f4-pair">
            <div>
              <h2>{t('f4a.isp.heading')}</h2>
              <p>{t('f4a.isp.description')}</p>
              <p className="f4-instruction">{t('f4a.isp.slider')}</p>
            </div>
            <IspComparison />
          </div>
          <div className="f4-pair">
            <div>
              <h2>{t('f4a.imaging')}</h2>
              <p>{t('f4a.night')}</p>
            </div>
            <img
              src="/products/f4a/low-light.webp"
              width="2136"
              height="1206"
              loading="lazy"
              alt={t('f4a.sample')}
            />
          </div>
        </div>
      </section>
      <section id="fusion" className="cm-bound f4-section f4-pair">
        <div>
          <h2>{t('f4a.fusion.heading')}</h2>
          <p>{t('f4a.fusion.description')}</p>
          <p>{t('f4a.fusion.examples')}</p>
          <p className="f4-note">{t('f4a.fusion.accessory')}</p>
        </div>
        <figure>
          <img
            src="/products/f4a/thermal.jpg"
            width="640"
            height="480"
            loading="lazy"
            alt={t('f4a.fusion.alt')}
          />
          <figcaption>
            {t('f4a.fusion.caption')}{' '}
            <bdi dir="ltr">
              <a href="https://commons.wikimedia.org/wiki/File:LERF_Timisoara_RO_sunset_IR_1.jpg">
                LERF Timisoara RO sunset IR 1
              </a>
              {' · '}Mihai-Cosmin Pascariu{' · '}
              <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
            </bdi>
          </figcaption>
        </figure>
      </section>
    </>
  );
}

function Architecture() {
  const { t } = useTranslation();
  return (
    <section className="f4-section f4-board" id="architecture">
      <div className="cm-bound">
        <div className="f4-pair">
          <div>
            <h2>{t('f4a.integration')}</h2>
            <p>{t('f4a.onboard')}</p>
            <h3>{t('f4a.architecture')}</h3>
            <p>{t('f4a.compute')}</p>
            <div className="f4-firmware">
              <span>{t('f4a.labels.firmware')}</span>
              <div>
                <a href="https://betaflight.com/">
                  <img src="/products/f4a/betaflight.svg" width="854" height="159" alt="Betaflight" />
                </a>
                <a href="https://px4.io/">
                  <img src="/products/f4a/px4.svg" width="670" height="319" alt="PX4 Autopilot" />
                </a>
              </div>
            </div>
          </div>
          <img
            src="/products/f4a/split.webp"
            width="1120"
            height="860"
            loading="lazy"
            alt={'F4A · ' + t('brand.views.layers')}
          />
        </div>
        <section id="sdk">
          <h2>{t('f4a.sdk')}</h2>
          <div className="f4-tools">
            {['models', 'telemetry', 'overlay'].map((key) => (
              <div key={key}>
                <h3>{t('f4a.tools.' + key + '.heading')}</h3>
                <p>{t('f4a.tools.' + key + '.text')}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default function ProductDetailF4A() {
  const { t } = useTranslation();
  const name = 'F4A ' + t('brand.f4a');
  return (
    <div className="cm-details f4-detail">
      <Seo
        title={name + ' | Coremorelogy'}
        description={t(f4a.description)}
        image={f4a.views[0].src}
        type="product"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name,
          model: f4a.name,
          brand: { '@type': 'Brand', name: 'Coremorelogy' },
          image: f4a.views.map(({ src }) => src),
          description: t(f4a.description),
        }}
      />
      <HardwareStage product="f4a" />
      <nav className="f4-index" aria-label={name}>
        <div className="cm-bound">
          <a href="#f4a" dir="ltr">
            F4A
          </a>
          <div>
            {sections.map((id) => (
              <a key={id} href={'#' + id}>
                {t('f4a.nav.' + id)}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <Architecture />
      <Tracking />
      <Imaging />
      <div className="cm-bound">
        <section id="specs">
          <h2>{t('f4a.specs')}</h2>
          <div className="cm-spread">
            {specs.map((group, i) => (
              <div key={i} className="cm-table">
                <table>
                  <caption>{t('f4a.groups.' + i)}</caption>
                  <tbody>
                    {Object.entries(group).map(([key, value]) => (
                      <tr key={key}>
                        <th scope="row">{t('f4a.labels.' + key)}</th>
                        <td>{value === null ? t('f4a.values.' + key) : <bdi dir="ltr">{value}</bdi>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <p>
            {t('f4a.note')} {t('f4a.scope')}
          </p>
          <p className="f4-credits">{t('f4a.credits')}</p>
        </section>
      </div>
    </div>
  );
}
