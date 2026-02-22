import { Link } from "react-router-dom";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  featured?: boolean;
}

const BlogCard = ({ title, excerpt, date, featured = false }: BlogCardProps) => {
  if (featured) {
    return (
      <div className="luxury-card group lg:col-span-2">
        <span className="text-xs text-primary tracking-[0.2em] uppercase mb-4 block">Featured Article</span>
        <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4 leading-tight">{title}</h3>
        <div className="gold-divider-left mb-4" />
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">{excerpt}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{date}</span>
          <Link
            to="/blog"
            className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-foreground hover:text-primary transition-colors duration-300"
          >
            Read More →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="luxury-card group flex flex-col h-full">
      <h3 className="font-serif text-lg text-foreground mb-3 leading-snug">{title}</h3>
      <div className="gold-divider-left mb-3" />
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{excerpt}</p>
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
        <span className="text-xs text-muted-foreground">{date}</span>
        <Link
          to="/blog"
          className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-foreground hover:text-primary transition-colors duration-300"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
