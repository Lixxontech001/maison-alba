import { Check } from 'lucide-react';
import type { Product } from '@/types/shopify';
import { RatingStars } from '@/components/ui/RatingStars';

function formatReviewDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export interface ReviewsSectionProps {
  product: Product;
}

export function ReviewsSection({ product }: ReviewsSectionProps) {
  const { reviews, clinicalHeadline } = product.metafields;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-hairline bg-sand/55"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Summary Header */}
          <div className="lg:col-span-4">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone sm:text-[11px]">
              Verified Client Ledger
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-serif text-[28px] font-normal leading-[1.14] text-espresso sm:text-[36px]"
            >
              Customer Reviews
            </h2>

            <div className="mt-6 border-t border-hairline pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-[52px] font-normal leading-none tabular-nums text-espresso">
                  {product.ratingSummary.average.toFixed(1)}
                </span>
                <div>
                  <RatingStars
                    rating={product.ratingSummary.average}
                    showValue={false}
                    size={13}
                  />
                  <p className="mt-1 font-sans text-[12px] tabular-nums text-stone">
                    {product.ratingSummary.count} verified reviews
                  </p>
                </div>
              </div>

              <p className="mt-5 border-l-2 border-burgundy bg-alabaster px-4 py-3 font-sans text-[12px] leading-[1.6] text-espresso">
                {clinicalHeadline}
              </p>
            </div>
          </div>

          {/* Right: Hairline-Separated Reviews */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-hairline border-t border-hairline lg:border-t-0">
              {reviews.map((review) => (
                <li key={review.id} className="py-7 first:lg:pt-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <RatingStars rating={review.rating} showValue={false} size={12} />
                    <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-stone">
                      {formatReviewDate(review.date)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[21px] font-medium leading-snug text-espresso">
                    {review.title}
                  </h3>
                  <p className="mt-2 font-sans text-[14px] leading-[1.7] text-stone">
                    {review.body}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-[11px] text-stone">
                    <span className="font-medium text-espresso">{review.author}</span>
                    <span>{review.location}</span>
                    <span>Skin Type: {review.skinType}</span>
                    {review.verifiedBuyer && (
                      <span className="inline-flex items-center gap-1 uppercase tracking-[0.12em] text-sage">
                        <Check size={12} strokeWidth={1.25} aria-hidden="true" />
                        Verified Buyer
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
