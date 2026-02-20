import SectionHeader from '@/components/SectionHeader';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Clock, label: 'Years of Excellence', value: '35+' },
    { icon: Users, label: 'Happy Customers', value: '50,000+' },
    { icon: Award, label: 'Exclusive Designs', value: '10,000+' },
    { icon: Heart, label: 'Customer Satisfaction', value: '99%' },
  ];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-32 bg-luxury-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <p className="text-gold text-sm uppercase tracking-widest mb-4">Our Story</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mb-6">
            About Gull Patiyala 
          </h1>
          <p className="text-cream/70 text-lg max-w-2xl mx-auto">
            Crafting timeless elegance and preserving the art of Pakistani jewellery making since 1989.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <stat.icon size={28} className="text-gold" />
                </div>
                <p className="text-3xl md:text-4xl font-heading font-bold text-gold mb-2">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy of Excellence
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 1989 in the heart of Lahore, Gull Patiyala Jewellers began as a small family-owned 
                  workshop with a simple vision: to create jewellery that tells stories and celebrates 
                  life's most precious moments.
                </p>
                <p>
                  Over three decades, we have grown into one of Pakistan's most trusted jewellery brands, 
                  serving over 50,000 happy customers while staying true to our roots. Our master craftsmen, 
                  some with over 40 years of experience, continue to blend traditional Mughal-era techniques 
                  with contemporary designs.
                </p>
                <p>
                  Every piece that leaves our workshop carries our promise of authenticity, quality, and 
                  unmatched craftsmanship. We source only the finest materials – from ethically procured 
                  diamonds to the purest gold – ensuring that your jewellery is an investment that lasts 
                  generations.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800"
                alt="Our Craftsmen"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border-4 border-gold rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            subtitle="Our Values"
            title="What We Stand For"
            description="The principles that guide everything we do"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Authenticity',
                description: 'Every piece comes with a certificate of authenticity. We never compromise on the quality or purity of our materials.',
              },
              {
                title: 'Craftsmanship',
                description: 'Our master artisans bring decades of experience to every creation, preserving traditional techniques while embracing innovation.',
              },
              {
                title: 'Trust',
                description: 'Building lasting relationships with our customers through transparency, fair pricing, and exceptional after-sales service.',
              },
            ].map((value, index) => (
              <div key={index} className="p-8 bg-card rounded-2xl border border-border card-hover">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                  <span className="text-2xl font-heading font-bold text-gold">{index + 1}</span>
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us CTA */}
      <section className="py-16 md:py-24 bg-luxury-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-4">
            Visit Our Showroom
          </h2>
          <p className="text-cream/70 mb-8 max-w-xl mx-auto">
            Experience our collection in person at our flagship showroom in Zia Masjid, Expressay Islamabad. 
            Our experts are ready to help you find your perfect piece.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/+923345371671"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300"
            >
              Book an Appointment
            </a>
            <a
              href="https://maps.app.goo.gl/7KXQ3hKHLkh85G4ZA"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold hover:text-luxury-black transition-all duration-300"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
