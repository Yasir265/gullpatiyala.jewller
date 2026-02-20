import { useEffect, useRef } from 'react';
import HeroSection from '@/components/HeroSection';
import SectionHeader from '@/components/SectionHeader';
import CollectionCard from '@/components/CollectionCard';
import ProductCard from '@/components/ProductCard';
import TestimonialCard from '@/components/TestimonialCard';
import { getNewArrivals, getBestsellers } from '@/data/products';

const Index = () => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const newArrivals = getNewArrivals();
  const bestsellers = getBestsellers();

  const collections = [
    {
      title: 'Diamond Collection',
      subtitle: 'Femme Fatale',
      description: 'Exquisite diamonds that capture eternal brilliance and sophistication.',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
      link: '/diamond-jewellery',
    },
    {
      title: 'Gold Collection',
      subtitle: 'Goddess Glow',
      description: 'Timeless gold pieces crafted with traditional Pakistani artistry.',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
      link: '/gold-jewellery',
    },
    {
      title: 'Silver Collection',
      subtitle: 'Regal Radiance',
      description: 'Elegant sterling silver designs for the modern connoisseur.',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
      link: '/silver-jewellery',
    },
  ];

  const testimonials = [
    {
      name: 'Ayesha Khan',
      location: 'Lahore, Pakistan',
      quote: 'The craftsmanship of my bridal set was absolutely stunning. Royal Jewellers exceeded all my expectations. The attention to detail is remarkable!',
      rating: 5,
      productImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100',
    },
    {
      name: 'Fatima Ahmed',
      location: 'Karachi, Pakistan',
      quote: 'Bought a diamond ring for my anniversary. The quality and service were exceptional. They helped me find the perfect piece within my budget.',
      rating: 5,
      productImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100',
    },
    {
      name: 'Sara Malik',
      location: 'Islamabad, Pakistan',
      quote: 'I have been a loyal customer for 5 years now. Their gold collection is unmatched in quality and design. Highly recommended!',
      rating: 5,
      productImage: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100',
    },
    
  ];

  return (
    <main>
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920"
        title="New Collection of Diamond, Gold & Silver Jewellery"
        subtitle="Discover exquisite craftsmanship and timeless elegance. Each piece tells a story of luxury and tradition."
      />

      {/* Collections Section */}
      <section 
        ref={(el) => { sectionsRef.current[0] = el; }}
        className="py-20 md:py-32 bg-cream opacity-0"
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Explore"
            title="Our Collections"
            description="Discover our curated collections, each designed to celebrate life's most precious moments."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {collections.map((collection, index) => (
              <CollectionCard key={index} {...collection} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section 
        ref={(el) => { sectionsRef.current[1] = el; }}
        className="py-20 md:py-32 bg-background opacity-0"
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Just Arrived"
            title="New Arrivals"
            description="Be the first to explore our latest masterpieces, fresh from our artisan workshops."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {newArrivals.map((product) => (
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

      {/* Best Sellers Section */}
      <section 
        ref={(el) => { sectionsRef.current[2] = el; }}
        className="py-20 md:py-32 bg-luxury-dark opacity-0"
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Customer Favorites"
            title="Best Sellers"
            description="Our most loved pieces, chosen by customers who appreciate true craftsmanship."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {bestsellers.map((product) => (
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

      {/* Why Choose Us */}
      <section 
        ref={(el) => { sectionsRef.current[3] = el; }}
        className="py-20 md:py-32 bg-cream opacity-0"
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Why Us"
            title="The Royal Promise"
            description="Experience excellence in every piece we craft."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Certified Quality', desc: 'Every piece comes with authenticity certificate' },
              { title: 'Expert Craftsmanship', desc: 'Handcrafted by master artisans' },
              { title: 'Nationwide Delivery', desc: 'Safe delivery across Pakistan' },
              { title: 'Lifetime Exchange', desc: 'Exchange your jewellery anytime' },
            ].map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="text-2xl font-heading font-bold text-gold">{index + 1}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        ref={(el) => { sectionsRef.current[4] = el; }}
        className="py-20 md:py-32 bg-background opacity-0"
      >
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Happy Clients"
            title="What Our Customers Say"
            description="Join thousands of satisfied customers who trust Royal Jewellers for their precious moments."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-luxury-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-cream mb-6">
            Ready to Find Your Perfect Piece?
          </h2>
          <p className="text-cream/70 text-lg max-w-2xl mx-auto mb-8">
            Contact our experts on WhatsApp for personalized recommendations and exclusive offers.
          </p>
          <a
            href="https://wa.me/+923166099999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300 luxury-shadow"
          >
            Start Shopping Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default Index;
