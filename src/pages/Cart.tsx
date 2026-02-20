import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, MessageCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price).replace('PKR', '₨');
  };

  const whatsappMessage = items
    .map(item => `• ${item.name} (x${item.quantity}) - ${formatPrice(item.price * item.quantity)}`)
    .join('\n');

  const whatsappUrl = `https://wa.me/+923345371671?text=${encodeURIComponent(
    `Hi! I would like to order:\n\n${whatsappMessage}\n\nTotal: ${formatPrice(totalPrice)}\n\nPlease confirm availability and delivery details.`
  )}`;

  if (items.length === 0) {
    return (
      <main className="pt-20 min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16 text-center">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground mb-6" />
          <h1 className="font-heading text-2xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Looks like you haven't added any jewellery yet.</p>
          <Link
            to="/gold-jewellery"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300"
          >
            <ArrowLeft size={18} />
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">
          Shopping Cart ({totalItems} items)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-card rounded-xl border border-border"
              >
                <Link to={`/product/${item.id}`} className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg"
                  />
                </Link>
                <div className="flex-1">
                  <Link
                    to={`/product/${item.id}`}
                    className="font-heading font-semibold text-foreground hover:text-gold transition-colors"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">{item.details}</p>
                  <p className="text-gold font-bold text-lg mt-2">{formatPrice(item.price)}</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-4 font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-muted transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-muted-foreground hover:text-red-500 text-sm transition-colors"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-6">Order Summary</h2>
              
              <div className="space-y-3 border-b border-border pb-6 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-gold">Free</span>
                </div>
              </div>

              <div className="flex justify-between mb-8">
                <span className="text-foreground font-semibold">Total</span>
                <span className="text-2xl font-bold text-gold">{formatPrice(totalPrice)}</span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#20BD5A] transition-all duration-300 flex items-center justify-center gap-2 mb-4"
              >
                <MessageCircle size={20} />
                Order via WhatsApp
              </a>

              <p className="text-center text-muted-foreground text-sm">
                Our team will confirm availability and provide delivery details.
              </p>

              <div className="mt-6 p-4 bg-cream rounded-lg">
                <p className="text-sm text-foreground">
                  <strong>Note:</strong> Final prices may vary based on current gold rates. 
                  Making charges apply as per design complexity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
