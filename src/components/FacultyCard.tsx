import { useState } from "react";

interface FacultyCardProps {
  name: string;
  subject: string;
  experience: string;
  bio: string;
  qualification?: string;
  imageUrl?: string;
}

const FacultyCard = ({ name, subject, experience, bio, qualification, imageUrl }: FacultyCardProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="luxury-card group relative overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Portrait */}
      <div className="w-full aspect-[3/4] bg-muted mb-6 overflow-hidden relative">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-charcoal-light to-background flex items-center justify-center">
            <span className="font-serif text-4xl text-primary/30">{name.charAt(0)}</span>
          </div>
        )}
        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-background/90 flex items-center justify-center p-6 transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-sm text-muted-foreground leading-relaxed text-center">{bio}</p>
        </div>
      </div>

      <h3 className="font-serif text-lg text-foreground mb-1">{name}</h3>
      {qualification && (
        <p className="text-xs text-primary tracking-wider uppercase mb-1">{qualification}</p>
      )}
      <p className="text-sm text-muted-foreground">{subject}</p>
      <p className="text-xs text-muted-foreground mt-1">{experience}</p>
    </div>
  );
};

export default FacultyCard;
