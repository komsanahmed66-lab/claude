import { d } from '@/lib/style';
import { type ImageName, Photo } from './Photo';

interface ShotProps {
  name: ImageName;
  alt: string;
  sizes: string;
  className?: string;
  /** Reveal delay in ms. */
  delay?: number;
  /** Drift inside the frame while scrolling (where supported). */
  drift?: boolean;
}

/** A photo in its frame: a curtain lifts as it enters, then it drifts gently with the scroll. */
export function Shot({ name, alt, sizes, className = '', delay = 0, drift = true }: ShotProps) {
  return (
    <div data-reveal="photo" className={`ph ${drift ? 'drift' : ''} ${className}`} style={d(delay)}>
      {/* The curtain is an inner layer: a fully clipped element never counts as "in view". */}
      <div className="ph-curtain">
        <Photo name={name} alt={alt} sizes={sizes} />
      </div>
    </div>
  );
}
