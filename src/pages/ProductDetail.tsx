import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, MessageCircle, Heart, Share2, Minus, Plus, Check } from 'lucide-react';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!product) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Link to="/" className="text-gold hover:underline">Go back to Home</Link>
        </div>
      </main>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price).replace('PKR', '₨');
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        details: product.details,
      });
    }
    toast.success(`Added ${quantity} item(s) to cart!`);
  };

  const whatsappUrl = `https://wa.me/+923166099999?text=${encodeURIComponent(
    `Hi! I'm interested in: ${product.name} - ${formatPrice(product.price)}\n\nProduct Link: ${window.location.href}`
  )}`;

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-muted py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-gold transition-colors">Home</Link>
            <span className="text-muted-foreground">/</span>
            <Link
              to={`/${product.category}-jewellery`}
              className="text-muted-foreground hover:text-gold transition-colors capitalize"
            >
              {product.category} Jewellery
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative">
              <div
                className={`relative aspect-square rounded-2xl overflow-hidden bg-muted cursor-zoom-in ${
                  isZoomed ? 'scale-150 z-50' : ''
                } transition-transform duration-500`}
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <div className={`absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold uppercase ${
                    product.badge === 'new' ? 'bg-gold text-luxury-black' :
                    product.badge === 'bestseller' ? 'bg-maroon text-cream' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {product.badge === 'sold-out' ? 'Sold Out' : product.badge}
                  </div>
                )}
              </div>
              <p className="text-center text-muted-foreground text-sm mt-4">Click image to zoom</p>
            </div>

            {/* Details */}
            <div>
              <Link
                to={`/${product.category}-jewellery`}
                className="inline-flex items-center gap-2 text-gold text-sm mb-4 hover:underline"
              >
                <ArrowLeft size={16} />
                Back to {product.category} collection
              </Link>

              <p className="text-gold text-sm uppercase tracking-widest mb-2 capitalize">{product.category}</p>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              
              <p className="text-3xl md:text-4xl font-bold text-gold mb-6">
                {formatPrice(product.price)}
              </p>

              {/* Specifications */}
              <div className="border-t border-b border-border py-6 mb-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Purity</span>
                  <span className="text-foreground font-medium">{product.purity}</span>
                </div>
                {product.weight && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Weight</span>
                    <span className="text-foreground font-medium">{product.weight}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span className="text-foreground font-medium capitalize">{product.category} Jewellery</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-8">
                {product.description || product.details}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-foreground font-medium">Quantity:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-muted transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="px-4 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-muted transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={product.badge === 'sold-out'}
                  className="flex-1 py-4 px-6 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <ShoppingBag size={20} />
                  Add to Cart
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 px-6 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#20BD5A] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  WhatsApp Expert
                </a>
              </div>

              {/* Secondary Actions */}
              <div className="flex gap-4">
                <button className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors">
                  <Heart size={18} />
                  Add to Wishlist
                </button>
                <button className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors">
                  <Share2 size={18} />
                  Share
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 p-6 bg-cream rounded-xl">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Certified Authentic',
                    'Secure Packaging',
                    'Lifetime Exchange',
                    'COD Available',
                  ].map((badge, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check size={16} className="text-gold" />
                      <span className="text-sm text-foreground">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  price={p.price}
                  image={p.image}
                  details={p.details}
                  badge={p.badge}
                  category={p.category}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;
