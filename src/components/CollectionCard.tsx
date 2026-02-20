import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CollectionCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
}

const CollectionCard = ({ title, subtitle, description, image, link }: CollectionCardProps) => {
  return (
    <Link
      to={link}
      className="group relative block overflow-hidden rounded-2xl aspect-[4/5] card-hover"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover image-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <p className="text-gold text-sm uppercase tracking-widest mb-2">{subtitle}</p>
        <h3 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
          {title}
        </h3>
        <p className="text-cream/70 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center gap-2 text-gold font-medium group-hover:gap-4 transition-all duration-300">
          <span>Explore Collection</span>
          <ArrowRight size={18} />
        </div>
      </div>

      {/* Hover Border */}
      <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
    </Link>
  );
};

export default CollectionCard;
