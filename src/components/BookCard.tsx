import { Link } from 'react-router-dom';
import { Book } from '../lib/types';
import { Rating } from './Rating';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockReviews } from '../lib/mockData';

interface BookCardProps {
  book: Book;
  variant?: 'grid' | 'list';
}

export function BookCard({ book, variant = 'grid' }: BookCardProps) {
  const bookReviews = mockReviews.filter((r) => r.bookId === book.id);
  const avgRating = bookReviews.length > 0
    ? bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length
    : 0;

  if (variant === 'list') {
    return (
      <Link
        to={`/book/${book.id}`}
        className="flex gap-4 p-4 bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
      >
        <ImageWithFallback
          src={book.coverUrl}
          alt={book.title}
          className="w-24 h-36 object-cover rounded-lg flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-1 truncate" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
            {book.title}
          </h3>
          <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-2">{book.author}</p>
          <div className="flex items-center gap-2 mb-2">
            <Rating rating={avgRating} size="sm" showNumber />
            <span className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              ({bookReviews.length} {bookReviews.length === 1 ? 'review' : 'reviews'})
            </span>
          </div>
          <p className="text-[#6B7280] dark:text-[#9CA3AF] text-sm line-clamp-2">
            {book.description}
          </p>
          <div className="flex gap-2 mt-2">
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-[#F3F4F6] dark:bg-[#374151] text-[#1E3A8A] dark:text-[#60A5FA] text-xs">
              {book.genre}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-[#F3F4F6] dark:bg-[#374151] text-[#6B7280] dark:text-[#9CA3AF] text-xs">
              {book.year}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/book/${book.id}`}
      className="group block bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl overflow-hidden border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] hover:shadow-lg hover:-translate-y-2 transition-all duration-200"
    >
      <div className="aspect-[2/3] overflow-hidden bg-[#F3F4F6] dark:bg-[#374151]">
        <ImageWithFallback
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-1 line-clamp-1" style={{ fontSize: '1.125rem', fontWeight: 600 }}>
          {book.title}
        </h3>
        <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-2">{book.author}</p>
        <div className="flex items-center gap-2 mb-3">
          <Rating rating={avgRating} size="sm" showNumber />
          <span className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
            ({bookReviews.length})
          </span>
        </div>
        <p className="text-[#6B7280] dark:text-[#9CA3AF] text-sm line-clamp-2 mb-3">
          {book.description}
        </p>
        <div className="flex gap-2">
          <span className="inline-flex items-center px-2 py-1 rounded-md bg-[#F3F4F6] dark:bg-[#374151] text-[#1E3A8A] dark:text-[#60A5FA] text-xs">
            {book.genre}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded-md bg-[#F3F4F6] dark:bg-[#374151] text-[#6B7280] dark:text-[#9CA3AF] text-xs">
            {book.year}
          </span>
        </div>
      </div>
    </Link>
  );
}
