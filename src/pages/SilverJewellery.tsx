import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory } from '@/data/products';

const SilverJewellery = () => {
  const [sortBy, setSortBy] = useState('featured');
  const products = getProductsByCategory('silver');

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <section className="relative py-20 md:py-32 bg-luxury-dark overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1920"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <p className="text-gold text-sm uppercase tracking-widest mb-4">Regal Radiance</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mb-6">
            Silver Jewellery Collection
          </h1>
          <p className="text-cream/70 text-lg max-w-2xl mx-auto">
            Explore our stunning collection of 925 Sterling Silver jewellery, 
            featuring traditional and contemporary designs for every occasion.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <p className="text-muted-foreground">
              Showing <span className="text-foreground font-medium">{products.length}</span> products
            </p>
            <div className="flex items-center gap-3">
              <label className="text-sm text-muted-foreground">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:border-gold"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                details={product.details}
                badge={product.badge}
                category={product.category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">925 Sterling Silver</h3>
              <p className="text-muted-foreground text-sm">Premium quality certified silver</p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Oxidized Finish</h3>
              <p className="text-muted-foreground text-sm">Traditional antique look pieces</p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Affordable Luxury</h3>
              <p className="text-muted-foreground text-sm">Premium designs at great prices</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SilverJewellery;
