import { useState } from 'react';
import { Rating } from './Rating';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

interface ReviewFormProps {
  onSubmit: (rating: number, comment: string) => void;
  initialRating?: number;
  initialComment?: string;
  submitLabel?: string;
}

export function ReviewForm({
  onSubmit,
  initialRating = 0,
  initialComment = '',
  submitLabel = 'Submit Review',
}: ReviewFormProps) {
  const [rating, setRating] = useState(initialRating);
  const [comment, setComment] = useState(initialComment);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0 && comment.trim()) {
      onSubmit(rating, comment);
      setRating(0);
      setComment('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
      <div>
        <Label htmlFor="rating" className="text-[#111827] dark:text-[#F9FAFB] mb-2 block">
          Your Rating
        </Label>
        <Rating
          rating={rating}
          interactive
          onRatingChange={setRating}
          size="lg"
        />
      </div>

      <div>
        <Label htmlFor="comment" className="text-[#111827] dark:text-[#F9FAFB] mb-2 block">
          Your Review
        </Label>
        <Textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts about this book..."
          className="min-h-[120px] resize-none border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B] bg-[#FFFFFF] dark:bg-[#111827]"
          required
        />
      </div>

      <Button
        type="submit"
        disabled={rating === 0 || !comment.trim()}
        className="w-full bg-[#F59E0B] hover:bg-[#f59e0bdb] text-[#111827]"
      >
        {submitLabel}
      </Button>
    </form>
  );
}
