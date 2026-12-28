import { RoutePath } from '../types';

export const hardware = [
  {
    id: 'f4a',
    application: 'flight',
    category: 'flightControl',
    thumbnail: '/products/nav/f4a.webp',
    name: 'F4A',
    description: 'f4a.intro',
    connections: 'MIPI CSI / USB Type-C / Wi-Fi / RTSP / CVBS / Betaflight / PX4',
    path: RoutePath.PRODUCT_F4A,
    spec: '2 TOPS  ·  60 FPS  ·  20 g',
    stats: ['2 TOPS', '60 FPS', '20 g'],
    views: [
      { src: '/products/f4a/speed-3d.webp', portrait: '/products/f4a/flight-3d.webp', label: 'board' },
      { src: '/products/f4a/front.webp', label: 'front' },
      { src: '/products/f4a/back.webp', label: 'back' },
      { src: '/products/f4a/split.webp', label: 'layers' },
    ],
  },
  {
    id: 'ovis',
    application: 'imaging',
    category: 'edgeVision',
    thumbnail: '/products/ovis/product-small.webp',
    name: 'OVIS',
    description: 'ovis.intro',
    connections: 'USB 2.0 / Ethernet / UART',
    path: RoutePath.PRODUCT_OVIS,
    spec: '1.5 TOPS  ·  1080p60',
    stats: ['1.5 TOPS', '1080p60', 'HDK'],
    views: [
      { src: '/products/ovis/product.webp', label: 'module' },
      { src: '/coremorelogy/ovis-core.webp', label: 'core' },
      { src: '/products/ovis/kit-dual.webp', label: 'assembly' },
    ],
  },
  {
    id: 'sm9',
    application: 'compute',
    category: 'computing',
    thumbnail: '/products/nav/sm9.webp',
    name: 'SM9',
    description: 'products.sm9.tagline',
    connections: 'PCIe 3.0 / USB 3.0 / SATA / GbE',
    path: RoutePath.PRODUCT_SM9,
    spec: '16 TOPS  ·  8 × Cortex-A53',
    views: [
      { src: '/products/SM9/module.webp', label: 'module' },
      { src: '/products/SM9/module.webp', label: 'connector' },
    ],
    stats: ['16 TOPS', '8 × A53', '16 GB'],
  },
  {
    id: 'ac001',
    application: 'imaging',
    category: 'mipiCameras',
    thumbnail: '/products/nav/ac001.webp',
    name: 'AC-001',
    description: 'products.ac001.hero.subtitle',
    connections: 'MIPI / SCCB',
    path: RoutePath.PRODUCT_AC001_OS04A10,
    spec: '4 MP  ·  OS04A10  ·  F1.0',
    views: [
      { src: '/Cam/Cam_02.webp', label: 'camera' },
      { src: '/Cam/Cam_01.webp', label: 'lens' },
    ],
    stats: ['4 MP', 'F1.0', 'OS04A10'],
  },
] as const;

// Use catalog order for both the application columns and the products within them.
export const hardwareGroups = Array.from(
  new Set(hardware.map((product) => product.application)),
  (application) => ({
    application,
    products: hardware.filter((product) => product.application === application),
  })
);

export const developer = {
  docs: 'https://docs.aimorelogy.com/',
  sdk: 'https://github.com/aimorelogy-ovis/aimorelogy-ovis-sdk',
  manager: 'https://ovis.aimorelogy.com/',
  forum: 'https://forum.aimorelogy.com/',
  brief: '/docs/sm9/AM_SM9_Brief.pdf',
};

export const chips = {
  sophgo: ['bm1688', 'cv186x', 'cv184x', 'cv181x', 'cv180x'],
  espressif: ['esp32s3'],
  stm: ['stm32f405', 'stm32f722', 'stm32f767'],
};

export const solutions = {
  imaging: [
    ['solutionsCameraModuleItem', RoutePath.SOLUTION_CAMERA_CUSTOMIZATION, 'solutionsCameraModuleDesc'],
    ['cloudAiCamera', RoutePath.SOLUTION_AI_CAMERA, 'solutionsCloudAiCameraDesc'],
  ],
  control: [
    ['solutionsAiTracking', RoutePath.TECHNOLOGY_AI_TRACKING, 'solutionsAiTrackingDesc'],
    ['solutionsDshot', RoutePath.TECHNOLOGY_DSHOT, 'solutionsDshotDesc'],
  ],
} as const;
