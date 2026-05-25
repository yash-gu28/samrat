import { MapPin, Clock, Leaf, Instagram, Facebook, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Branches', href: '#branches' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-brown-950 relative overflow-hidden">
      {/* Top divider wave */}
      <div className="h-1 bg-gradient-to-r from-maroon-800 via-saffron-500 to-maroon-800" />

      {/* Rajasthani arch pattern */}
      <svg
        className="absolute top-0 left-0 right-0 w-full h-24 opacity-5 pointer-events-none"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${160 * i} 96 Q${160 * i + 80} 0 ${160 * i + 160} 96`}
            fill="none"
            stroke="#F97316"
            strokeWidth="2"
          />
        ))}
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-saffron-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-serif font-bold text-cream-50 text-xl leading-tight">Samrat</div>
                <div className="text-saffron-400 text-xs tracking-widest uppercase">Restaurant</div>
              </div>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed mb-5">
              Jaipur's most beloved street food institution. Pure vegetarian. Authentically
              Rajasthani.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/samratrestaurant_jaipur"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-maroon-800 hover:bg-saffron-500 flex items-center justify-center text-cream-200 hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-maroon-800 hover:bg-saffron-500 flex items-center justify-center text-cream-200 hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-cream-100 text-base mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-cream-400 hover:text-saffron-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-cream-100 text-base mb-4">
              Flagship — Chaura Rasta
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 text-cream-300">
                <MapPin className="w-4 h-4 text-saffron-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm">Shop No. 273, Chaura Rasta</div>
                  <div className="text-sm">Pink City, Jaipur – 302003</div>
                  <div className="text-cream-500 text-xs mt-1">Opp. State Bank of Bikaner &amp; Jaipur</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-cream-300">
                <Clock className="w-4 h-4 text-saffron-400 flex-shrink-0" />
                <span className="text-sm">6:30 AM – 8:30 PM</span>
              </div>
              <div className="flex items-center gap-2.5 text-cream-300">
                <Phone className="w-4 h-4 text-saffron-400 flex-shrink-0" />
                <span className="text-sm">Available at outlet</span>
              </div>
            </div>
          </div>

          {/* All Branches */}
          <div>
            <h4 className="font-serif font-semibold text-cream-100 text-base mb-4">
              All Branches
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Chaura Rasta', badge: 'Heritage' },
                { name: 'Kings Road', badge: 'New' },
                { name: 'Masala Chowk', badge: 'New' },
                { name: 'Pratap Nagar', badge: 'New' },
              ].map((b) => (
                <li key={b.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-cream-300 text-sm">
                    <MapPin className="w-3 h-3 text-saffron-500" />
                    {b.name}
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      b.badge === 'Heritage'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-saffron-500/20 text-saffron-400 border border-saffron-500/30'
                    }`}
                  >
                    {b.badge}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-maroon-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-500 text-sm text-center sm:text-left">
            Serving Jaipur's Heart Since 70+ Years
          </p>
          <p className="text-cream-600 text-xs text-center">
            &copy; {new Date().getFullYear()} Samrat Restaurant, Jaipur. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
