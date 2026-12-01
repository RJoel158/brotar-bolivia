import { useState, type FC, type ImgHTMLAttributes, type ReactNode } from 'react';
import { BookOpen, Building2, Droplets, Heart, Sprout, Sun } from 'lucide-react';
import './SafeImage.css';

export function isUsableImageUrl(src?: string | null): src is string {
  if (!src) return false;
  const trimmed = src.trim();
  if (!trimmed) return false;

  if (
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1' &&
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(trimmed)
  ) {
    return false;
  }

  return true;
}

export interface SafeImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string | null;
  fallback: ReactNode;
}

export const SafeImage: FC<SafeImageProps> = ({ src, fallback, onError, alt = '', ...rest }) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const usable = isUsableImageUrl(src) && failedSrc !== src;

  if (!usable) {
    return <>{fallback}</>;
  }

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
    />
  );
};

export interface CampaignCoverFallbackProps {
  category?: string | null;
  label?: string;
  compact?: boolean;
  className?: string;
}

export const CampaignCoverFallback: FC<CampaignCoverFallbackProps> = ({
  category,
  label = 'Proyecto Brotar',
  compact = false,
  className = '',
}) => {
  const normalized = (category ?? '').toLowerCase();
  const iconSize = compact ? 18 : 28;

  const icon = normalized.includes('educ') ? (
    <BookOpen size={iconSize} aria-hidden="true" />
  ) : normalized.includes('cultur') || normalized.includes('infra') ? (
    <Building2 size={iconSize} aria-hidden="true" />
  ) : normalized.includes('salud') || normalized.includes('social') ? (
    <Heart size={iconSize} aria-hidden="true" />
  ) : normalized.includes('energia') || normalized.includes('energía') ? (
    <Sun size={iconSize} aria-hidden="true" />
  ) : normalized.includes('agua') ? (
    <Droplets size={iconSize} aria-hidden="true" />
  ) : (
    <Sprout size={iconSize} aria-hidden="true" />
  );

  return (
    <div
      className={`brotar-cover-fallback${compact ? ' brotar-cover-fallback--compact' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <div className="brotar-cover-fallback__badge">{icon}</div>
      {!compact && label ? <span className="brotar-cover-fallback__label">{label}</span> : null}
    </div>
  );
};

export interface AvatarFallbackProps {
  name?: string | null;
  className?: string;
}

export const AvatarFallback: FC<AvatarFallbackProps> = ({ name, className = '' }) => {
  const initials = (name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className={`brotar-avatar-fallback${className ? ` ${className}` : ''}`} aria-hidden="true">
      {initials || <Sprout size={18} />}
    </div>
  );
};
