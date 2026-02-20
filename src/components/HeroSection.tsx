import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

interface HeroSectionProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
}

const HeroSection = ({ 
  backgroundImage, 
  title, 
  subtitle, 
  ctaText = 'Shop Now',
  ctaLink = '/gold-jewellery'
}: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="Luxury Jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/70" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-gold/20 rounded-full opacity-50" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-gold/20 rounded-full opacity-30" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full mb-8">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-gold text-sm font-medium">New Collection 2026</span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-cream mb-6 leading-tight">
            {title.split(' ').map((word, index) => (
              <span key={index} className={word.toLowerCase() === 'gold' || word.toLowerCase() === 'diamond' ? 'gold-text-gradient' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-4">
            {subtitle}
          </p>

          {/* Delivery Info */}
          <div className="flex items-center justify-center gap-2 text-gold mb-10">
            <Phone size={18} />
            <span className="text-sm font-medium">WhatsApp: +92 334 5371671 | Delivery Over All Pakistan</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={ctaLink}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-luxury-black font-semibold rounded-lg hover:bg-gold-light transition-all duration-300 luxury-shadow"
            >
              {ctaText}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/+923345371671"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-gold text-gold font-semibold rounded-lg hover:bg-gold hover:text-luxury-black transition-all duration-300"
            >
              Contact Expert
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/50">
        {/* <span className="text-xs uppercase tracking-widest">Scroll</span> */}
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
