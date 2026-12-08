import { useEffect, useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';

type GalleryImage = {
  src: string | null;
  alt: string;
};

const galleryImages: GalleryImage[] = [
  {
    src: '/gallery/IMG_3288_4.jpeg',
    alt: 'Czyste wnętrze samochodu z jasną tapicerką',
  },
  {
    src: '/gallery/IMG_3303_4.jpeg',
    alt: 'Wyczyszczona wykładzina samochodowa',
  },
  {
    src: '/gallery/IMG_3514_5.jpeg',
    alt: 'Odświeżona konsola środkowa samochodu',
  },
  {
    src: '/gallery/IMG_3525_5.jpeg',
    alt: 'Czyste wnętrze samochodu z widokiem na kierownicę',
  },
  {
    src: '/gallery/IMG_3558_5.jpeg',
    alt: 'Wyczyszczona przestrzeń na nogi i dywanik',
  },
  { src: null, alt: 'Miejsce na kolejne zdjęcie realizacji' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  return (
    <section id="realizacje" className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">NASZE REALIZACJE</p>
          <h2 className="section-title mt-3">Zobacz efekty naszej pracy</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <button
              key={`${image.src ?? 'placeholder'}-${index}`}
              type="button"
              disabled={!image.src}
              onClick={() => image.src && setSelectedImage(image)}
              className="reveal group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-ink-900 text-left transition-all duration-500 hover:border-brand-400/40 disabled:cursor-default"
              style={{ transitionDelay: `${index * 60}ms` }}
              aria-label={image.src ? `Powiększ zdjęcie: ${image.alt}` : image.alt}
            >
              {image.src ? (
                <>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[0.16em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    Zobacz zdjęcie
                  </span>
                </>
              ) : (
                <span className="flex h-full flex-col items-center justify-center gap-3 border border-dashed border-white/15 text-center text-slate-400">
                  <ImageIcon className="h-8 w-8 text-brand-300" />
                  <span className="text-sm font-medium">Miejsce na Twoje zdjęcie</span>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {selectedImage?.src && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink-950/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Zamknij podgląd zdjęcia"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-card"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
