import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Clock, MapPin, Star, Users } from 'lucide-react';

const milestones = [
  {
    icon: Clock,
    year: 'Est. ~1950s',
    title: 'The Beginning',
    desc: 'A humble food stall on Chaura Rasta sets the foundation of a legend.',
  },
  {
    icon: MapPin,
    year: 'First Outlet',
    title: 'Chaura Rasta',
    desc: 'The iconic original shop inside the Walled Pink City becomes a morning institution.',
  },
  {
    icon: Star,
    year: '70+ Years',
    title: 'A Legacy Built',
    desc: 'Generations of Jaipuris, students, shopkeepers, and tourists keep coming back.',
  },
  {
    icon: Users,
    year: 'Today',
    title: '4 Locations',
    desc: 'Samrat now serves the Pink City from 4 branches while keeping the original recipe alive.',
  },
];

export default function Story() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="story"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 md:py-28 bg-cream-50 relative overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <span className="text-saffron-500 text-sm font-semibold tracking-widest uppercase">
              Our Heritage
            </span>
            <h2 className="font-serif font-bold text-brown-950 text-4xl md:text-5xl mt-3 mb-6 leading-tight">
              A Story Told in
              <span className="text-maroon-700 italic"> Every Bite</span>
            </h2>

            <div className="w-16 h-1 bg-saffron-500 mb-6 rounded-full" />

            <p className="text-brown-700 text-lg leading-relaxed mb-5">
              Nestled in the heart of Jaipur's bustling Walled City on Chaura Rasta, Samrat
              Restaurant began as a small, unassuming food stall more than seven decades ago.
              What started as one family's passion for pure, wholesome Rajasthani street food
              has grown into one of Jaipur's most cherished food institutions.
            </p>
            <p className="text-brown-700 text-lg leading-relaxed mb-5">
              For over 70 years, Samrat has been the morning ritual for thousands of Jaipuris —
              from students and shopkeepers in the bazaars to tourists who've heard the legend
              of its kachoris. The original recipe, the same piping-hot oil, the same green
              chutney — unchanged, unapologetically authentic.
            </p>
            <p className="text-brown-600 text-base leading-relaxed italic border-l-4 border-saffron-400 pl-4">
              "When you eat at Samrat, you're not just eating kachori — you're eating a piece
              of Jaipur's soul."
            </p>
          </div>

          {/* Milestones */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="grid grid-cols-2 gap-4">
              {milestones.map((m, i) => {
                const Icon = m.icon;
                return (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-cream-200 hover:shadow-md hover:border-saffron-200 transition-all duration-300 group"
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-saffron-50 flex items-center justify-center mb-3 group-hover:bg-saffron-100 transition-colors">
                      <Icon className="w-5 h-5 text-saffron-600" />
                    </div>
                    <div className="text-saffron-600 text-xs font-bold tracking-wide uppercase mb-1">
                      {m.year}
                    </div>
                    <div className="font-serif font-semibold text-brown-950 text-base mb-1.5">
                      {m.title}
                    </div>
                    <p className="text-brown-600 text-sm leading-relaxed">{m.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Stats bar */}
            <div className="mt-4 bg-gradient-to-r from-maroon-800 to-maroon-700 rounded-2xl p-5 text-white">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="font-serif font-bold text-2xl text-saffron-400">70+</div>
                  <div className="text-cream-200 text-xs mt-0.5">Years Old</div>
                </div>
                <div className="border-x border-maroon-600">
                  <div className="font-serif font-bold text-2xl text-saffron-400">4</div>
                  <div className="text-cream-200 text-xs mt-0.5">Branches</div>
                </div>
                <div>
                  <div className="font-serif font-bold text-2xl text-saffron-400">5.8K+</div>
                  <div className="text-cream-200 text-xs mt-0.5">Reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
