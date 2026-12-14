import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function RatingStars({
  rating,
  count,
  size = 12,
  showValue = true,
  className,
}: RatingStarsProps) {
  const clampedRating = Math.max(0, Math.min(5, rating));

  return (
    <div
      className={cn('inline-flex items-center gap-1.5', className)}
      aria-label={`${clampedRating.toFixed(1)} out of 5 stars${
        typeof count === 'number' ? ` from ${count} reviews` : ''
      }`}
    >
      <div className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => {
          const fillPercent = Math.max(0, Math.min(100, (clampedRating - index) * 100));
          return (
            <span
              key={index}
              className="relative inline-flex shrink-0"
              style={{ width: size, height: size }}
            >
              <Star size={size} strokeWidth={1.25} className="text-hairline" />
              {fillPercent > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <Star
                    size={size}
                    strokeWidth={1.25}
                    className="fill-burgundy text-burgundy"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>

      {showValue && (
        <span className="font-sans text-[12px] font-medium tabular-nums text-espresso">
          {clampedRating.toFixed(1)}
        </span>
      )}

      {typeof count === 'number' && (
        <span className="font-sans text-[12px] font-normal tabular-nums text-stone">
          ({count})
        </span>
      )}
    </div>
  );
}
