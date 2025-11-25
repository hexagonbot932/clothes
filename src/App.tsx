import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import Hero from './components/Hero';
import ProductGallery from './components/ProductGallery';
import Collections from './components/Collections';
import Footer from './components/Footer';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/80 backdrop-blur-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-wider">
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              LUXE
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="hover:text-gray-300 transition-colors">
              Home
            </a>
            <a href="#collections" className="hover:text-gray-300 transition-colors">
              Collections
            </a>
            <a href="#products" className="hover:text-gray-300 transition-colors">
              Products
            </a>
            <a href="#about" className="hover:text-gray-300 transition-colors">
              About
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hover:text-gray-300 transition-colors">
              <Search size={20} />
            </button>
            <button className="hover:text-gray-300 transition-colors">
              <User size={20} />
            </button>
            <button className="hover:text-gray-300 transition-colors">
              <ShoppingBag size={20} />
            </button>
            <button
              className="md:hidden hover:text-gray-300 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg border-t border-gray-800">
            <div className="flex flex-col gap-4 p-6">
              <a href="#home" className="hover:text-gray-300 transition-colors">
                Home
              </a>
              <a href="#collections" className="hover:text-gray-300 transition-colors">
                Collections
              </a>
              <a href="#products" className="hover:text-gray-300 transition-colors">
                Products
              </a>
              <a href="#about" className="hover:text-gray-300 transition-colors">
                About
              </a>
            </div>
          </div>
        )}
      </nav>

      <Hero />
      <Collections />
      <ProductGallery />
      <Footer />
    </div>
  );
}

export default App;
