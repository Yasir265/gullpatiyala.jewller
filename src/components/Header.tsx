import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Gold Jewellery', path: '/gold-jewellery' },
  { name: 'Silver Jewellery', path: '/silver-jewellery' },
  { name: 'Diamond Jewellery', path: '/diamond-jewellery' },
  { name: 'Gold Rates', path: '/gold-rates' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/95 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl md:text-3xl font-heading font-bold gold-text-gradient">
              Gull Patiyala 
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-300 hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : 'text-cream/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            {/* Search */}
            {/* <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-cream/80 hover:text-gold transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button> */}

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-cream/80 hover:text-gold transition-colors">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-maroon text-cream text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-cream/80 hover:text-gold transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="py-4 border-t border-gold/20 fade-in">
            <input
              type="text"
              placeholder="Search for jewellery..."
              className="w-full px-4 py-3 bg-luxury-dark border border-gold/30 rounded-lg text-cream placeholder:text-cream/50 focus:outline-none focus:border-gold transition-colors"
            />
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-luxury-black border-t border-gold/20 fade-in">
          <nav className="container mx-auto px-4 py-6 space-y-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 text-lg font-medium transition-colors duration-300 hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : 'text-cream/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
