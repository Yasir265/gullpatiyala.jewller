import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MessageCircle, Eye } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  details: string;
  badge?: 'new' | 'bestseller' | 'sold-out';
  category: string;
}

const ProductCard = ({ id, name, price, image, details, badge, category }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price).replace('PKR', '₨');
  };

  const handleAddToCart = () => {
    if (badge === 'sold-out') return;
    addToCart({ id, name, price, image, details });
    toast.success('Added to cart!', {
      description: name,
    });
  };

  const whatsappUrl = `https://wa.me/+923345371671?text=${encodeURIComponent(`Hi! I'm interested in: ${name} - ${formatPrice(price)}`)}`;

  return (
    <div
      className="group relative bg-card rounded-xl overflow-hidden card-hover border border-border"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {badge && (
        <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
          badge === 'new' ? 'bg-gold text-luxury-black' :
          badge === 'bestseller' ? 'bg-maroon text-cream' :
          'bg-muted text-muted-foreground'
        }`}>
          {badge === 'sold-out' ? 'Sold Out' : badge}
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover image-zoom"
        />
        
        {/* Overlay Actions */}
        <div className={`absolute inset-0 bg-luxury-black/60 flex items-center justify-center gap-3 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Link
            to={`/product/${id}`}
            className="w-12 h-12 rounded-full bg-cream flex items-center justify-center text-luxury-black hover:bg-gold transition-colors duration-300"
          >
            <Eye size={20} />
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={badge === 'sold-out'}
            className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-luxury-black hover:bg-gold-light transition-colors duration-300 disabled:opacity-50"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-xs text-gold uppercase tracking-wider mb-2">{category}</p>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2 line-clamp-2">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{details}</p>
        <p className="text-xl font-bold text-gold mb-4">{formatPrice(price)}</p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={badge === 'sold-out'}
            className="flex-1 py-2.5 px-4 bg-gold text-luxury-black text-sm font-semibold rounded-lg hover:bg-gold-light transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <ShoppingBag size={16} />
            Add to Cart
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#20BD5A] transition-colors duration-300 flex items-center justify-center"
          >
            <MessageCircle size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
