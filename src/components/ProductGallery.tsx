import { useState } from 'react';
import { Heart, ShoppingCart, Eye } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Premium Cotton Tee',
    price: 89,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Casual',
  },
  {
    id: 2,
    name: 'Leather Jacket',
    price: 299,
    image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Outerwear',
  },
  {
    id: 3,
    name: 'Slim Fit Jeans',
    price: 129,
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Denim',
  },
  {
    id: 4,
    name: 'Classic Blazer',
    price: 249,
    image: 'https://images.pexels.com/photos/2896430/pexels-photo-2896430.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Formal',
  },
  {
    id: 5,
    name: 'Casual Hoodie',
    price: 119,
    image: 'https://images.pexels.com/photos/8532611/pexels-photo-8532611.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Casual',
  },
  {
    id: 6,
    name: 'Designer Sneakers',
    price: 189,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Footwear',
  },
];

const ProductGallery = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="products" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              Featured Products
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Discover our latest arrivals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className="relative h-[400px] rounded-2xl overflow-hidden bg-gray-900"
                style={{
                  transform:
                    hoveredId === product.id
                      ? 'perspective(1000px) translateZ(20px) rotateX(2deg)'
                      : 'perspective(1000px) translateZ(0px) rotateX(0deg)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                    <Heart size={18} className="text-black" />
                  </button>
                  <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                    <Eye size={18} className="text-black" />
                  </button>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-xs font-semibold rounded-full">
                    {product.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                    <p className="text-2xl font-bold text-white">${product.price}</p>
                  </div>

                  <button className="w-full py-3 bg-white text-black font-semibold rounded-full flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-200">
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>

              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
                  filter: 'blur(20px)',
                  transform: 'scale(1.1)',
                }}
              ></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
