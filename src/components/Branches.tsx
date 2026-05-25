import { MapPin, Clock, ExternalLink, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

type Branch = {
  name: string;
  address: string;
  landmark?: string;
  timings?: string;
  badge: 'heritage' | 'new';
  description?: string;
  mapsQuery: string;
};

const branches: Branch[] = [
  {
    name: 'Samrat, Chaura Rasta',
    address: 'Shop No. 273, Chaura Rasta, Pink City, Jaipur – 302003',
    landmark: 'Opposite State Bank of Bikaner & Jaipur (SBI)',
    timings: '6:30 AM – 8:30 PM',
    badge: 'heritage',
    description:
      'The legendary original outlet inside the Walled City of Jaipur. For over 70 years, this is where every Samrat story begins — the source of the recipe, the flavour, and the legacy.',
    mapsQuery: 'Samrat+Restaurant+Chaura+Rasta+Jaipur',
  },
  {
    name: 'Samrat, Kings Road',
    address: 'Kings Road, Jaipur',
    badge: 'new',
    mapsQuery: 'Samrat+Restaurant+Kings+Road+Jaipur',
  },
  {
    name: 'Samrat, Masala Chowk',
    address: 'Masala Chowk, Jaipur',
    badge: 'new',
    mapsQuery: 'Samrat+Restaurant+Masala+Chowk+Jaipur',
  },
  {
    name: 'Samrat, Jaipur Chaupati',
    address: 'Pratap Nagar, South Jaipur',
    badge: 'new',
    mapsQuery: 'Samrat+Restaurant+Pratap+Nagar+Jaipur',
  },
];

function HeritageBranchCard({ branch }: { branch: Branch }) {
  return (
    <div className="lg:col-span-2 relative bg-gradient-to-br from-maroon-900 via-maroon-800 to-brown-900 rounded-2xl overflow-hidden shadow-2xl border border-maroon-700/50">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Original outlet"
          className="w-full h-full object-cover opacity-15"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/95 via-maroon-900/80 to-transparent" />
      </div>

      <div className="relative p-7 md:p-10">
        {/* Heritage badge */}
        <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/50 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full mb-5">
          <Award className="w-3.5 h-3.5" />
          Heritage Outlet — 70+ Years
        </div>

        <h3 className="font-serif font-bold text-cream-50 text-3xl md:text-4xl mb-3">
          {branch.name}
        </h3>
        <p className="text-cream-200/80 text-base leading-relaxed mb-6 max-w-lg">
          {branch.description}
        </p>

        <div className="space-y-3 mb-7">
          <div className="flex items-start gap-3 text-cream-200">
            <MapPin className="w-4 h-4 text-saffron-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm font-medium">{branch.address}</div>
              {branch.landmark && (
                <div className="text-cream-400 text-xs mt-0.5">{branch.landmark}</div>
              )}
            </div>
          </div>
          {branch.timings && (
            <div className="flex items-center gap-3 text-cream-200">
              <Clock className="w-4 h-4 text-saffron-400 flex-shrink-0" />
              <span className="text-sm font-semibold">{branch.timings}</span>
            </div>
          )}
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${branch.mapsQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-saffron-500/30 hover:scale-105 active:scale-95"
        >
          <ExternalLink className="w-4 h-4" />
          Get Directions
        </a>
      </div>
    </div>
  );
}

function NewBranchCard({ branch, delay }: { branch: Branch; delay: number }) {
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-cream-200 hover:shadow-lg hover:border-saffron-200 transition-all duration-300 group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="h-32 bg-gradient-to-br from-saffron-100 to-cream-200 flex items-center justify-center relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400"
          alt={branch.name}
          className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-saffron-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            New Branch
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
      </div>

      <div className="p-5">
        <h3 className="font-serif font-bold text-brown-950 text-lg mb-3 leading-snug">
          {branch.name}
        </h3>

        <div className="space-y-2 mb-5">
          <div className="flex items-start gap-2 text-brown-600">
            <MapPin className="w-3.5 h-3.5 text-saffron-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm">{branch.address}</span>
          </div>
          {branch.timings && (
            <div className="flex items-center gap-2 text-brown-600">
              <Clock className="w-3.5 h-3.5 text-saffron-500 flex-shrink-0" />
              <span className="text-sm">{branch.timings}</span>
            </div>
          )}
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${branch.mapsQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-saffron-600 hover:text-saffron-700 font-semibold text-sm transition-colors group/link"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Get Directions
        </a>
      </div>
    </div>
  );
}

export default function Branches() {
  const { ref, isVisible } = useScrollAnimation();
  const [heritage, ...newBranches] = branches;

  return (
    <section
      id="branches"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 md:py-28 bg-cream-50 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-saffron-500 text-sm font-semibold tracking-widest uppercase">
            Across the Pink City
          </span>
          <h2 className="font-serif font-bold text-brown-950 text-4xl md:text-5xl mt-3 mb-4">
            Find Us in Jaipur
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-saffron-500" />
            <div className="w-2 h-2 rounded-full bg-saffron-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-saffron-500" />
          </div>
          <p className="text-brown-600 text-base max-w-lg mx-auto">
            From the Walled City to South Jaipur — Samrat is always close by.
          </p>
        </div>

        {/* Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <HeritageBranchCard branch={heritage} />
          {newBranches.map((branch, i) => (
            <NewBranchCard key={branch.name} branch={branch} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
