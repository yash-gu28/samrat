import { useState } from 'react';
import { Leaf, Flame } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

type MenuItem = {
  name: string;
  description: string;
  price?: string;
  mustTry?: boolean;
  usp?: string;
};

type Category = {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
};

const categories: Category[] = [
  {
    id: 'kachoris',
    label: 'Kachoris',
    emoji: '🥙',
    items: [
      {
        name: 'Dal Kachori',
        description: 'The Signature Dish — crispy pastry stuffed with spiced lentils, served piping hot with fresh green chutney.',
        price: '₹30',
        mustTry: true,
      },
      {
        name: 'Pyaz Ki Kachori',
        description: 'Flaky kachori filled with savory onion masala, served with tangy tamarind chutney. Our top-selling item.',
        price: '₹30',
        mustTry: true,
      },
      {
        name: 'Khasta Urad Dal Kachori',
        description: 'Ultra-crispy version made with urad dal — a beloved Rajasthani classic with a satisfying crunch.',
        price: '₹30',
      },
      {
        name: 'Aloo Kachori',
        description: 'Unique to Samrat. Soft kachori stuffed with spiced potato filling — not available anywhere else in Jaipur.',
        price: '₹30',
        usp: 'Exclusive to Samrat',
      },
    ],
  },
  {
    id: 'samosas',
    label: 'Samosas',
    emoji: '🔺',
    items: [
      {
        name: 'Samosa with Aloo Ki Sabji',
        description: 'Classic Rajasthani-style crispy samosa served with a hearty potato curry — the perfect breakfast combo.',
        price: '₹25',
        mustTry: true,
      },
      {
        name: 'Oil-Free Samosa',
        description: 'Our health-conscious innovation — same authentic flavour, zero compromise, baked to perfection.',
        usp: 'Oil-Free',
        mustTry: false,
      },
    ],
  },
  {
    id: 'breakfast',
    label: 'Breakfast',
    emoji: '🍳',
    items: [
      {
        name: 'Poha',
        description: 'Light, fluffy flattened rice tempered with mustard seeds, turmeric, and fresh coriander.',
      },
      {
        name: 'Chole Bhature',
        description: 'Fluffy deep-fried bread with rich, slow-cooked spiced chickpeas — a North Indian classic done right.',
      },
      {
        name: 'Dal Pakwan',
        description: 'Crispy Sindhi flatbread served with spiced dal — a rare traditional dish priced at around ₹40.',
        price: '~₹40',
      },
      {
        name: 'Khamman Dhokla',
        description: 'Soft, spongy Gujarati-style dhokla with a tempering of mustard seeds and green chillies.',
      },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks',
    emoji: '🍟',
    items: [
      {
        name: 'Bread Pakora',
        description: 'Thick slices of bread dipped in spiced chickpea batter and fried golden — a Jaipur street food staple.',
      },
      {
        name: 'Mirchi Vada',
        description: 'Rajasthani specialty — large green chillies stuffed with spiced potato, batter-fried to crispy perfection.',
      },
      {
        name: 'Paneer Dal Pakoda',
        description: 'Crispy fritters made with fresh cottage cheese and lentils — protein-rich and deeply flavorful.',
      },
      {
        name: 'Dabeli',
        description: 'Mumbai-style spiced potato filling in a soft bun, garnished with pomegranate and sev.',
      },
      {
        name: 'Sabudana Vada',
        description: 'Pan-fried sago and potato patties — light, crisp outside, pillowy inside. Perfect with green chutney.',
      },
    ],
  },
  {
    id: 'sweets',
    label: 'Sweets & Drinks',
    emoji: '🍯',
    items: [
      {
        name: 'Desi Ghee Jalebi',
        description: 'Made fresh every morning in pure desi ghee — crispy, syrupy, and impossibly addictive.',
        mustTry: true,
      },
      {
        name: 'Indian Masala Chai',
        description: 'Robust, spice-infused tea brewed with ginger, cardamom, and Rajasthani magic. A crowd favourite.',
        mustTry: true,
      },
      {
        name: 'Kadhi',
        description: 'Tangy yoghurt-based curry with fried pakodas — traditionally served alongside kachori or puri.',
      },
    ],
  },
];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="bg-white rounded-xl border border-cream-200 p-4 hover:shadow-md hover:border-saffron-200 transition-all duration-300 group relative overflow-hidden">
      {item.mustTry && (
        <div className="absolute top-3 right-3 bg-maroon-700 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
          <Flame className="w-3 h-3" /> Must Try
        </div>
      )}
      {item.usp && (
        <div className="absolute top-3 right-3 bg-green-700 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
          {item.usp}
        </div>
      )}
      <div className="flex items-start gap-2 mb-2 pr-16">
        <Leaf className="w-3.5 h-3.5 text-green-600 mt-1 flex-shrink-0" />
        <h4 className="font-serif font-semibold text-brown-950 text-base leading-snug">
          {item.name}
        </h4>
      </div>
      <p className="text-brown-600 text-sm leading-relaxed mb-3 pl-5">{item.description}</p>
      {item.price && (
        <div className="pl-5">
          <span className="text-saffron-600 font-bold text-sm">{item.price}</span>
        </div>
      )}
    </div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('kachoris');
  const { ref, isVisible } = useScrollAnimation();

  const activeCat = categories.find((c) => c.id === activeCategory)!;

  return (
    <section
      id="menu"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 md:py-28 bg-brown-950 relative overflow-hidden"
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F97316' fill-opacity='1'%3E%3Cpath d='M40 40 L80 0 L80 80 Z' opacity='0.3'/%3E%3Cpath d='M0 0 L40 40 L0 80 Z' opacity='0.3'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-saffron-400 text-sm font-semibold tracking-widest uppercase">
            Pure Vegetarian
          </span>
          <h2 className="font-serif font-bold text-cream-50 text-4xl md:text-5xl mt-3 mb-4">
            Our Signature Menu
          </h2>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-saffron-500" />
            <div className="w-2 h-2 rounded-full bg-saffron-500" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-saffron-500" />
          </div>
          <p className="text-cream-300 text-base max-w-xl mx-auto">
            Freshly made to order, every single day. No artificial flavours, no shortcuts —
            just generations of Rajasthani recipes.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-green-900/40 border border-green-700/50 text-green-300 text-xs font-semibold px-4 py-1.5 rounded-full">
            <Leaf className="w-3.5 h-3.5" />
            Pure Veg | Oil-Free Options | Fresh & Made to Order | Price for Two ~₹250
          </div>
        </div>

        {/* Category tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-saffron-500 text-white shadow-lg shadow-saffron-500/30'
                  : 'bg-maroon-900/60 text-cream-200 hover:bg-maroon-800 border border-maroon-700/50'
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {activeCat.items.map((item, i) => (
            <div
              key={item.name}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
