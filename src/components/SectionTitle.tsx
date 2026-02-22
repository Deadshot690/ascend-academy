interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

const SectionTitle = ({ subtitle, title, description, align = "center" }: SectionTitleProps) => {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClass} mb-16`}>
      {subtitle && (
        <span className="text-xs font-sans font-medium tracking-[0.25em] uppercase text-primary mb-4">
          {subtitle}
        </span>
      )}
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-4 text-balance">
        {title}
      </h2>
      <div className={align === "center" ? "gold-divider mt-2" : "gold-divider-left mt-2"} />
      {description && (
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
