
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  content?: string[]; // Added array of strings for paragraphs
}

export enum RoutePath {
  HOME = '/',
  PRODUCT_F4A = '/products/flight-controller/f4a/',
  PRODUCT_OVIS = '/products/ovis/ovis-camera-module/',
  SOLUTION_AI_CAMERA = '/solutions/ai-camera/',
  SOLUTION_CAMERA_CUSTOMIZATION = '/solutions/camera-customization/',
  TECHNOLOGY_AI_TRACKING = '/technology/ai-tracking/',
  TECHNOLOGY_DSHOT = '/technology/control-protocol/',
  BLOG = '/blog/',
  CAREERS = '/careers/',
  CONTACT = '/contact/',
  ABOUT = '/about/',
  PRODUCT_SM9 = '/products/computing-module/sm9/',
  PRODUCT_AC001_OS04A10 = '/products/camera-module/ac-001-os04a10/',
  PRIVACY = '/legal/privacy-policy/',
  TERMS = '/legal/terms-of-service/',
  COOKIES = '/legal/cookie-preferences/',
}
