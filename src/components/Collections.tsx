import { useState } from 'react';
import { Sparkles } from 'lucide-react';

const collections = [
  {
    id: 1,
    title: 'Summer Essentials',
    description: 'Lightweight and breathable pieces for the season',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Urban Elite',
    description: 'Streetwear meets sophistication',
    image: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Formal Luxury',
    description: 'Timeless elegance for special occasions',
    image: 'https://images.pexels.com/photos/1445696/pexels-photo-1445696.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const Collections = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="collections" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="text-gray-400" size={20} />
            <span className="text-gray-400 uppercase tracking-widest text-sm">Collections</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              Curated For You
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our handpicked collections designed to elevate your wardrobe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredId(collection.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                transform:
                  hoveredId === collection.id
                    ? 'perspective(1000px) rotateY(5deg) scale(1.05)'
                    : 'perspective(1000px) rotateY(0deg) scale(1)',
                transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>

              <img
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-bold mb-2 transform transition-transform duration-500 group-hover:translate-y-[-8px]">
                  {collection.title}
                </h3>
                <p className="text-gray-300 mb-4 transform transition-all duration-500 opacity-80 group-hover:opacity-100 group-hover:translate-y-[-8px]">
                  {collection.description}
                </p>
                <button className="self-start px-6 py-2 bg-white text-black rounded-full font-semibold transform transition-all duration-500 opacity-0 group-hover:opacity-100 group-hover:translate-y-[-8px]">
                  Shop Now
                </button>
              </div>

              <div
                className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ mixBlendMode: 'overlay' }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
