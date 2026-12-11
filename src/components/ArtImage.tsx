import { useState } from "react";
import { Sparkles } from "lucide-react";

interface ArtImageProps {
  src: string;
  alt: string;
  className?: string;
  emoji?: string;
  color?: string; // Tailwind gradient classes
}

export default function ArtImage({ src, alt, className = "", emoji = "🎨", color = "from-orange-400 to-yellow-400" }: ArtImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className={`w-full h-full bg-linear-to-br ${color} flex flex-col items-center justify-center p-6 text-white text-center rounded-[32px] min-h-[160px] animate-pulse`}>
        <span className="text-6xl mb-3 animate-bounce">{emoji}</span>
        <span className="font-black text-lg tracking-tight uppercase leading-tight">{alt}</span>
        <span className="text-xs opacity-90 mt-1 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-yellow-300" /> Ilustração Mágica
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} transition-opacity duration-300`}
      referrerPolicy="no-referrer"
      onError={() => {
        console.warn(`Failed to load image: ${src}. Falling back to visual card.`);
        setHasError(true);
      }}
    />
  );
}
