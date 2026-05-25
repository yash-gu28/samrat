import { ChevronDown, Leaf, Star } from 'lucide-react';

const JaliPattern = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="jali" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="2" fill="#F97316" />
        <circle cx="0" cy="0" r="2" fill="#F97316" />
        <circle cx="40" cy="0" r="2" fill="#F97316" />
        <circle cx="0" cy="40" r="2" fill="#F97316" />
        <circle cx="40" cy="40" r="2" fill="#F97316" />
        <line x1="0" y1="0" x2="40" y2="40" stroke="#F97316" strokeWidth="0.5" />
        <line x1="40" y1="0" x2="0" y2="40" stroke="#F97316" strokeWidth="0.5" />
        <rect x="10" y="10" width="20" height="20" fill="none" stroke="#F97316" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#jali)" />
  </svg>
);

const BlockPrint = () => (
  <svg
    className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none"
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="100" cy="100" r="80" fill="none" stroke="#F97316" strokeWidth="1" />
    <circle cx="100" cy="100" r="60" fill="none" stroke="#F97316" strokeWidth="1" />
    <circle cx="100" cy="100" r="40" fill="none" stroke="#F97316" strokeWidth="1" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <line
        key={angle}
        x1="100"
        y1="100"
        x2={100 + 80 * Math.cos((angle * Math.PI) / 180)}
        y2={100 + 80 * Math.sin((angle * Math.PI) / 180)}
        stroke="#F97316"
        strokeWidth="0.5"
      />
    ))}
  </svg>
);

export default function Hero() {
  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToBranches = () => {
    document.querySelector('#branches')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollDown = () => {
    document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1c0a00 0%, #3d1800 30%, #7c1d28 65%, #1c0a00 100%)',
      }}
    >
      <JaliPattern />
      <BlockPrint />

      {/* Warm overlay glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brown-950/60 pointer-events-none" />

      {/* Floating food image circles */}
      <div className="absolute top-20 left-8 md:left-16 w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-saffron-500/50 shadow-2xl animate-float opacity-80">
        <img
          src="https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=200"
          alt="Kachori"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="absolute bottom-32 right-8 md:right-20 w-20 h-20 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-maroon-600/60 shadow-2xl animate-float opacity-70" style={{ animationDelay: '1.5s' }}>
        <img
          src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=200"
          alt="Indian Food"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="absolute top-1/3 right-4 md:right-12 w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-cream-300/40 shadow-xl animate-float opacity-60" style={{ animationDelay: '0.8s' }}>
        <img
          src="https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=200"
          alt="Chai"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Pure Veg badge */}
        <div className="inline-flex items-center gap-2 bg-green-800/80 text-green-200 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-green-600/50 backdrop-blur-sm animate-fade-in">
          <Leaf className="w-3.5 h-3.5" />
          Pure Vegetarian
        </div>

        {/* Main heading */}
        <h1 className="font-serif font-bold text-cream-50 mb-4 leading-tight">
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">Samrat</span>
          <span className="block text-2xl sm:text-3xl md:text-4xl text-saffron-400 font-semibold mt-1">
            Restaurant
          </span>
        </h1>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-3 my-5">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-saffron-500" />
          <div className="w-2 h-2 rounded-full bg-saffron-500" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-saffron-500" />
        </div>

        {/* Tagline */}
        <p className="font-serif italic text-cream-200 text-xl sm:text-2xl md:text-3xl mb-3">
          "Jaipur's Most Beloved Street Food"
        </p>
        <p className="text-saffron-300 text-base sm:text-lg font-medium tracking-wide mb-8">
          Since Over 70 Years — Authentic Rajasthani Flavours
        </p>

        {/* Rating pill */}
        <div className="inline-flex items-center gap-2 bg-cream-50/10 backdrop-blur-sm border border-cream-200/20 rounded-full px-5 py-2 mb-10">
          <div className="flex">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-4 h-4 fill-saffron-400 text-saffron-400" />
            ))}
            <Star className="w-4 h-4 fill-saffron-400/30 text-saffron-400" />
          </div>
          <span className="text-cream-100 text-sm font-semibold">4.1 / 5</span>
          <span className="text-cream-300 text-xs">5,888+ ratings</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToMenu}
            className="w-full sm:w-auto bg-saffron-500 hover:bg-saffron-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-saffron-500/30 hover:scale-105 active:scale-95 text-sm tracking-wide"
          >
            Explore Our Menu
          </button>
          <button
            onClick={scrollToBranches}
            className="w-full sm:w-auto border-2 border-cream-200/60 hover:border-saffron-400 text-cream-100 hover:text-saffron-400 font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 text-sm tracking-wide backdrop-blur-sm"
          >
            Find a Branch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-200/60 hover:text-saffron-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  );
}
