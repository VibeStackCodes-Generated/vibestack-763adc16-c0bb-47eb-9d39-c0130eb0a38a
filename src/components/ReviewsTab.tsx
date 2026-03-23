import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { reviews } from '@/lib/product-data';
import { StarRating } from './StarRating';
import { BadgeCheck } from 'lucide-react';

export function ReviewsTab() {
  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div className="space-y-6">
      {/* Summary bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50"
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-gold">{averageRating.toFixed(1)}</span>
          <div>
            <StarRating rating={averageRating} size={16} />
            <p className="text-xs text-muted-foreground mt-0.5">
              Based on {reviews.length} reviews
            </p>
          </div>
        </div>
      </motion.div>

      {/* Review cards */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
          >
            <Card className="bg-secondary/30 border-border/40 hover:border-border/60 transition-colors">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-sm font-semibold text-gold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold text-foreground">
                          {review.name}
                        </span>
                        {review.verified && (
                          <BadgeCheck size={14} className="text-gold" />
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {review.date}
                      </span>
                    </div>
                  </div>
                  <StarRating rating={review.rating} size={14} />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {review.text}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
