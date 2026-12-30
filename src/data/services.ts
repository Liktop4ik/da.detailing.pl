export type ServiceId = 'kompleksowy-detailing-wnetrza' | 'odswiezenie-wnetrza-na-sucho';

export type ServiceItem = {
  id: ServiceId;
  index: '01' | '02';
  price: number;
  hasPrefix: boolean;
  image: string;
  imageFallback: string;
  i18nKey: 'deep' | 'dry';
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'kompleksowy-detailing-wnetrza',
    index: '01',
    price: 250,
    hasPrefix: true,
    image: '/media/service-deep.webp',
    imageFallback: '/media/service-deep.jpg',
    i18nKey: 'deep',
  },
  {
    id: 'odswiezenie-wnetrza-na-sucho',
    index: '02',
    price: 150,
    hasPrefix: false,
    image: '/media/service-dry.webp',
    imageFallback: '/media/service-dry.jpg',
    i18nKey: 'dry',
  },
];

export type GalleryPhoto = {
  id: string;
  src: string;
  srcSet: string;
  altKey: string;
  captionKey: string;
  layout: 'tall' | 'featured' | 'standard';
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: '/gallery/opt/IMG_3288_4-960.webp',
    srcSet: '/gallery/opt/IMG_3288_4-640.webp 640w, /gallery/opt/IMG_3288_4-960.webp 960w, /gallery/opt/IMG_3288_4-1400.webp 1400w',
    altKey: 'gallery.items.leather.alt',
    captionKey: 'gallery.items.leather.caption',
    layout: 'featured',
  },
  {
    id: 'g2',
    src: '/gallery/opt/IMG_3303_4-960.webp',
    srcSet: '/gallery/opt/IMG_3303_4-640.webp 640w, /gallery/opt/IMG_3303_4-960.webp 960w, /gallery/opt/IMG_3303_4-1400.webp 1400w',
    altKey: 'gallery.items.carpet.alt',
    captionKey: 'gallery.items.carpet.caption',
    layout: 'tall',
  },
  {
    id: 'g3',
    src: '/gallery/opt/IMG_3525_5-960.webp',
    srcSet: '/gallery/opt/IMG_3525_5-640.webp 640w, /gallery/opt/IMG_3525_5-960.webp 960w, /gallery/opt/IMG_3525_5-1400.webp 1400w',
    altKey: 'gallery.items.cockpit.alt',
    captionKey: 'gallery.items.cockpit.caption',
    layout: 'standard',
  },
  {
    id: 'g4',
    src: '/gallery/opt/IMG_3514_5-960.webp',
    srcSet: '/gallery/opt/IMG_3514_5-640.webp 640w, /gallery/opt/IMG_3514_5-960.webp 960w, /gallery/opt/IMG_3514_5-1400.webp 1400w',
    altKey: 'gallery.items.console.alt',
    captionKey: 'gallery.items.console.caption',
    layout: 'standard',
  },
  {
    id: 'g5',
    src: '/gallery/opt/IMG_3558_5-960.webp',
    srcSet: '/gallery/opt/IMG_3558_5-640.webp 640w, /gallery/opt/IMG_3558_5-960.webp 960w, /gallery/opt/IMG_3558_5-1400.webp 1400w',
    altKey: 'gallery.items.mat.alt',
    captionKey: 'gallery.items.mat.caption',
    layout: 'standard',
  },
];
