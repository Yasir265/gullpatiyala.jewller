interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeader = ({ subtitle, title, description, centered = true, light = false }: SectionHeaderProps) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <p className="text-gold text-sm uppercase tracking-widest mb-3">{subtitle}</p>
      )}
      <h2 className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
        light ? 'text-cream' : 'text-foreground'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base md:text-lg ${
          centered ? 'mx-auto' : ''
        } ${light ? 'text-cream/70' : 'text-muted-foreground'}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
