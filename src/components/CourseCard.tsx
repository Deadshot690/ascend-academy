import { Link } from "react-router-dom";

interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
}

const CourseCard = ({ title, description, duration }: CourseCardProps) => {
  return (
    <div className="luxury-card group flex flex-col h-full">
      <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">{title}</h3>
      <div className="gold-divider-left mb-4" />
      <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{description}</p>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
        <span className="text-xs text-primary tracking-widest uppercase">{duration}</span>
        <Link
          to="/courses"
          className="text-xs font-sans font-medium tracking-[0.15em] uppercase text-foreground hover:text-primary transition-colors duration-300"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
