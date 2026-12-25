import { Star, ExternalLink, Quote } from 'lucide-react';
import { REVIEWS, BUSINESS } from '../data/siteData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';

export function ReviewsSection() {
  return (
    <section id="reviews" className="section section-paper reviews-section">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow eyebrow-magenta">Reviews</span>
              <h2 className="section-title">What our customers say</h2>
            </div>

            <div className="rating-summary-card">
              <div className="rating-score">{BUSINESS.justdial.rating}</div>
              <div className="rating-meta">
                <div className="rating-stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={15} fill="#f5b921" color="#f5b921" />
                  ))}
                </div>
                <span>{BUSINESS.justdial.label}</span>
              </div>
              <a
                href={BUSINESS.justdial.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light btn-sm"
              >
                <span>See us on Justdial</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </Reveal>

        <StaggerGrid className="reviews-grid" stagger={0.07}>
          {REVIEWS.map((review) => (
            <StaggerItem key={review.author} className="review-card">
              <Quote size={24} className="review-quote-icon" aria-hidden="true" />
              <div className="review-stars" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={13} fill="#d49600" color="#d49600" />
                ))}
              </div>
              <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
              <footer>
                <strong>{review.author}</strong>
                <span>{review.role}</span>
              </footer>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
