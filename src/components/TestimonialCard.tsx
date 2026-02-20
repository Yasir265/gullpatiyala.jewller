import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  location: string;
  quote: string;
  rating: number;
  productImage?: string;
}

const TestimonialCard = ({ name, location, quote, rating, productImage }: TestimonialCardProps) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 md:p-8 card-hover">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < rating ? 'text-gold fill-gold' : 'text-muted-foreground'}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground/80 text-sm md:text-base leading-relaxed mb-6">
        "{quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        {productImage && (
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold">
            <img src={productImage} alt="Product" className="w-full h-full object-cover" />
          </div>
        )}
        <div>
          <p className="font-heading font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{location}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
