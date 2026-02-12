import { Review } from '../lib/types';
import { Rating } from './Rating';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ReviewItemProps {
  review: Review;
  onEdit?: (review: Review) => void;
  onDelete?: (reviewId: string) => void;
}

export function ReviewItem({ review, onEdit, onDelete }: ReviewItemProps) {
  const { user } = useAuth();
  const isOwner = user?.id === review.userId;
  const reviewDate = new Date(review.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="flex gap-4 p-4 bg-[#FFFFFF] dark:bg-[#1F2937] rounded-lg border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
      <Avatar className="h-10 w-10">
        <AvatarImage src={review.userAvatar} alt={review.userName} />
        <AvatarFallback className="bg-[#1E3A8A] text-[#FFFFFF]">
          {review.userName.charAt(0)}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="font-medium text-[#111827] dark:text-[#F9FAFB]">{review.userName}</p>
            <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">{reviewDate}</p>
          </div>
          {isOwner && (
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEdit?.(review)}
                className="h-8 px-2 text-[#6B7280] hover:text-[#1E3A8A] dark:hover:text-[#F59E0B]"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDelete?.(review.id)}
                className="h-8 px-2 text-[#6B7280] hover:text-[#DC2626]"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        <Rating rating={review.rating} size="sm" />

        <p className="mt-2 text-[#111827] dark:text-[#F9FAFB]">{review.comment}</p>
      </div>
    </div>
  );
}
