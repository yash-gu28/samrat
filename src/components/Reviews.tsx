import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

type Review = {
  text: string;
  author: string;
  source: string;
  stars: number;
};

const reviews: Review[] = [
  {
    text: 'Dal Kachori here tastes like heaven — piping hot with green chutney! You have to visit at least once when in Jaipur.',
    author: 'Priya M.',
    source: 'TripAdvisor',
    stars: 5,
  },
  {
    text: 'Best breakfast spot in Jaipur, a must-visit in the walled city! The morning rush just adds to the authentic experience.',
    author: 'Rohan K.',
    source: 'TripAdvisor',
    stars: 5,
  },
  {
    text: 'Authentic Rajasthani taste, consistent for decades. They have never compromised on quality. Truly a heritage institution.',
    author: 'Anita S.',
    source: 'Google Review',
    stars: 4,
  },
  {
    text: "The pyaz ki kachori with tamarind chutney is unmatched anywhere in the city. I've been coming here for 15 years!",
    author: 'Vikram J.',
    source: 'Wanderlog',
    stars: 5,
  },
  {
    text: 'Visited as a tourist and this place completely changed my idea of Indian street food. The kachoris are legendary!',
    author: 'Sarah T.',
    source: 'Google Review',
    stars: 5,
  },
  {
    text: "The masala chai here is unlike anything I've had. Perfect complement to the kachori. Such a warm, welcoming place.",
    author: 'Deepika R.',
    source: 'TripAdvisor',
    stars: 4,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i <= count ? 'fill-saffron-400 text-saffron-400' : 'text-cream-300/30'}`}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const { ref, isVisible } = useScrollAnimation();
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (autoplay) {
      timerRef.current = setInterval(() => {
        setCurrent((c) => (c + 1) % reviews.length);
      }, 4500);
    }
  };

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [autoplay, current]);

  const go = (dir: 1 | -1) => {
    setAutoplay(false);
    setCurrent((c) => (c + dir + reviews.length) % reviews.length);
  };

  const visibleCount = 3;
  const visible = Array.from({ length: visibleCount }, (_, i) =>
    reviews[(current + i) % reviews.length]
  );

  return (
    <section
      id="reviews"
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
            What People Say
          </span>
          <h2 className="font-serif font-bold text-brown-950 text-4xl md:text-5xl mt-3 mb-4">
            Loved Across Jaipur
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-saffron-500" />
            <div className="w-2 h-2 rounded-full bg-saffron-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-saffron-500" />
          </div>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-7 py-4 shadow-sm border border-cream-200 mt-4">
            <div>
              <div className="font-serif font-bold text-5xl text-brown-950">4.1</div>
              <div className="text-brown-500 text-xs mt-0.5">out of 5</div>
            </div>
            <div className="border-l border-cream-200 pl-4">
              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-saffron-400 text-saffron-400" />
                ))}
                <Star className="w-5 h-5 fill-saffron-400/30 text-saffron-400" />
              </div>
              <div className="text-brown-600 text-xs">5,888+ ratings</div>
              <div className="text-brown-400 text-xs mt-0.5">Google Maps · TripAdvisor</div>
            </div>
          </div>
        </div>

        {/* Reviews carousel */}
        <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Desktop: 3 cards, Mobile: 1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {visible.map((review, i) => (
              <div
                key={`${current}-${i}`}
                className={`bg-white rounded-2xl p-6 shadow-sm border border-cream-200 hover:shadow-md hover:border-saffron-200 transition-all duration-300 ${
                  i === 0 ? 'md:opacity-100' : i === 2 ? 'hidden md:block md:opacity-80' : ''
                }`}
              >
                <Quote className="w-8 h-8 text-saffron-200 mb-4" />
                <p className="text-brown-700 text-base leading-relaxed mb-5 font-serif italic">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-brown-900 text-sm">{review.author}</div>
                    <div className="text-brown-400 text-xs mt-0.5">{review.source}</div>
                  </div>
                  <StarRating count={review.stars} />
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full border border-brown-200 hover:border-saffron-400 hover:bg-saffron-50 flex items-center justify-center text-brown-600 hover:text-saffron-600 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAutoplay(false); setCurrent(i); }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-6 h-2.5 bg-saffron-500'
                      : 'w-2.5 h-2.5 bg-cream-300 hover:bg-saffron-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full border border-brown-200 hover:border-saffron-400 hover:bg-saffron-50 flex items-center justify-center text-brown-600 hover:text-saffron-600 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
