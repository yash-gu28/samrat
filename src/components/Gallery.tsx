import { useScrollAnimation } from '../hooks/useScrollAnimation';

type GalleryImage = {
  src: string;
  alt: string;
  category: 'food' | 'ambience' | 'morning';
  span?: 'tall' | 'wide' | 'normal';
};

const images: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Kachori with chutney',
    category: 'food',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Indian street food spread',
    category: 'food',
  },
  {
    src: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Masala chai in clay cups',
    category: 'food',
  },
  {
    src: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Morning crowd at the shop',
    category: 'morning',
    span: 'wide',
  },
  {
    src: 'https://images.pexels.com/photos/2611917/pexels-photo-2611917.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Freshly fried samosas',
    category: 'food',
  },
  {
    src: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Colorful Indian food',
    category: 'food',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Street food stall ambience',
    category: 'ambience',
  },
  {
    src: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Jalebi being prepared',
    category: 'food',
  },
  {
    src: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Rajasthani breakfast',
    category: 'food',
  },
];

const categoryLabels: Record<string, string> = {
  all: 'All',
  food: 'Food',
  ambience: 'Ambience',
  morning: 'Morning Rush',
};

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 md:py-28 bg-brown-950 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F97316' fill-opacity='1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-saffron-400 text-sm font-semibold tracking-widest uppercase">
            Visual Stories
          </span>
          <h2 className="font-serif font-bold text-cream-50 text-4xl md:text-5xl mt-3 mb-4">
            A Glimpse of Samrat
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-saffron-500" />
            <div className="w-2 h-2 rounded-full bg-saffron-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-saffron-500" />
          </div>
          <p className="text-cream-300 text-base max-w-lg mx-auto">
            From the sizzle of kachoris in hot oil to the golden glow of fresh jalebis —
            every frame tells a story.
          </p>
        </div>

        {/* Category labels row */}
        <div className={`flex flex-wrap justify-center gap-3 mb-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {Object.entries(categoryLabels).map(([key, label]) => (
            <div
              key={key}
              className="text-cream-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 bg-maroon-900/50 border border-maroon-700/50 rounded-full"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Masonry grid */}
        <div className={`columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {images.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid rounded-xl overflow-hidden group cursor-pointer"
              style={{
                animationDelay: `${i * 60}ms`,
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  style={{ minHeight: i % 3 === 0 ? '200px' : '150px' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <span className="bg-saffron-500/90 text-white text-xs font-semibold px-2 py-1 rounded-md backdrop-blur-sm">
                    {categoryLabels[img.category]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className={`text-center mt-10 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="https://www.instagram.com/samratrestaurant_jaipur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-saffron-400 text-saffron-400 hover:bg-saffron-400 hover:text-white font-semibold px-7 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 text-sm"
          >
            Follow @samratrestaurant_jaipur on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
