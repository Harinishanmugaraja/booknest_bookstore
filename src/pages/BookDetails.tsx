import { useState, useMemo, Suspense, lazy, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Book, Review as ReviewType } from '../lib/types';
import { booksAPI, reviewsAPI } from '../lib/api';
import { Rating } from '../components/Rating';
import { ReviewItem } from '../components/ReviewItem';
import { ReviewForm } from '../components/ReviewForm';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// Lazy load the chart to avoid initial bundle bloat
const RatingChart = lazy(() => import('../components/RatingChart').then(m => ({ default: m.RatingChart })));
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';

export function BookDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<ReviewType[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch book details and reviews
  useEffect(() => {
    const fetchBookAndReviews = async () => {
      if (!id) return;
      
      setIsLoading(true);
      try {
        // Fetch book
        const bookResponse = await booksAPI.getBook(id);
        if (bookResponse.success && bookResponse.book) {
          const bookData = bookResponse.book;
          setBook({
            id: bookData._id,
            title: bookData.title,
            author: bookData.author,
            description: bookData.description,
            genre: bookData.genre,
            year: bookData.year,
            coverUrl: bookData.coverUrl,
            rating: bookData.averageRating || 0,
            reviews: bookData.totalReviews || 0,
            addedBy: bookData.addedBy?._id || bookData.addedBy,
          });

          // Fetch reviews for this book
          const reviewsResponse = await reviewsAPI.getReviews({ bookId: id });
          if (reviewsResponse.success && reviewsResponse.reviews) {
            const transformedReviews = reviewsResponse.reviews.map((review: any) => ({
              id: review._id,
              bookId: review.book._id || review.book,
              userId: review.user._id || review.user.id,
              userName: review.user.name,
              userAvatar: review.user.avatar,
              rating: review.rating,
              comment: review.comment,
              createdAt: review.createdAt,
              likes: review.likesCount || 0,
            }));
            setReviews(transformedReviews);
          }
        }
      } catch (error: any) {
        console.error('Error fetching book details:', error);
        toast.error('Failed to load book details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookAndReviews();
  }, [id]);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  }, [reviews]);

  const ratingDistribution = useMemo(() => {
    const dist = [
      { rating: '5 Stars', count: 0 },
      { rating: '4 Stars', count: 0 },
      { rating: '3 Stars', count: 0 },
      { rating: '2 Stars', count: 0 },
      { rating: '1 Star', count: 0 },
    ];

    reviews.forEach((review) => {
      dist[5 - review.rating].count++;
    });

    return dist;
  }, [reviews]);

  const handleAddReview = async (rating: number, comment: string) => {
    if (!user) {
      toast.error('Please login to add a review');
      navigate('/login');
      return;
    }

    if (!id) return;

    try {
      const response = await reviewsAPI.createReview({
        bookId: id,
        rating,
        comment,
      });

      if (response.success && response.review) {
        const newReview: ReviewType = {
          id: response.review._id,
          bookId: response.review.book._id || response.review.book,
          userId: response.review.user._id || response.review.user.id,
          userName: response.review.user.name,
          userAvatar: response.review.user.avatar,
          rating: response.review.rating,
          comment: response.review.comment,
          createdAt: response.review.createdAt,
          likes: 0,
        };

        setReviews([newReview, ...reviews]);
        
        // Update book's review count and rating
        if (book) {
          const newAvg = ((avgRating * reviews.length) + rating) / (reviews.length + 1);
          setBook({
            ...book,
            rating: newAvg,
            reviews: reviews.length + 1,
          });
        }
        
        toast.success('Review added!', {
          description: 'Thank you for sharing your thoughts.',
        });
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Failed to add review';
      toast.error('Error adding review', {
        description: errorMsg,
      });
    }
  };

  const handleDeleteBook = async () => {
    if (!bookToDelete) return;

    try {
      const response = await booksAPI.deleteBook(bookToDelete);
      if (response.success) {
        toast.success('Book deleted successfully');
        navigate('/');
      }
    } catch (error: any) {
      toast.error('Failed to delete book', {
        description: error.response?.data?.message || 'An error occurred',
      });
    } finally {
      setDeleteDialogOpen(false);
      setBookToDelete(null);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      const response = await reviewsAPI.deleteReview(reviewId);
      if (response.success) {
        setReviews(reviews.filter((r) => r.id !== reviewId));
        
        // Update book's review count
        if (book) {
          setBook({
            ...book,
            reviews: Math.max(0, book.reviews - 1),
          });
        }
        
        toast.success('Review deleted successfully');
      }
    } catch (error: any) {
      toast.error('Failed to delete review', {
        description: error.response?.data?.message || 'An error occurred',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#1E3A8A] border-r-transparent"></div>
          <p className="mt-4 text-[#6B7280] dark:text-[#9CA3AF]">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-[#111827] dark:text-[#F9FAFB] mb-4">Book not found</h2>
          <Link to="/">
            <Button className="bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const canEditOrDelete = user && user.id === book.addedBy;

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827]">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/">
          <Button
            variant="ghost"
            className="mb-6 text-[#1E3A8A] dark:text-[#F59E0B] hover:bg-[rgba(30,58,138,0.1)] dark:hover:bg-[rgba(245,158,11,0.1)]"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Books
          </Button>
        </Link>

        {/* Book Details Card */}
        <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] overflow-hidden shadow-lg mb-8">
          <div className="grid md:grid-cols-3 gap-8 p-8">
            {/* Book Cover */}
            <div className="md:col-span-1">
              <ImageWithFallback
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-auto rounded-lg shadow-md object-cover"
                style={{ aspectRatio: '2/3' }}
              />
            </div>

            {/* Book Info */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h1 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-2" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                  {book.title}
                </h1>
                <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg">by {book.author}</p>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center">
                  <Rating value={avgRating} readonly />
                  <span className="ml-2 text-[#6B7280] dark:text-[#9CA3AF]">
                    ({avgRating.toFixed(1)} • {reviews.length} reviews)
                  </span>
                </div>
                <span className="px-3 py-1 bg-[#1E3A8A] dark:bg-[#F59E0B] text-[#FFFFFF] dark:text-[#111827] rounded-full text-sm">
                  {book.genre}
                </span>
                <span className="text-[#6B7280] dark:text-[#9CA3AF]">
                  Published: {book.year}
                </span>
              </div>

              <div>
                <h3 className="text-[#111827] dark:text-[#F9FAFB] mb-2">Description</h3>
                <p className="text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">
                  {book.description}
                </p>
              </div>

              {canEditOrDelete && (
                <div className="flex gap-3">
                  <Link to={`/edit-book/${book.id}`}>
                    <Button className="bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Book
                    </Button>
                  </Link>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      setBookToDelete(book.id);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Book
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Rating Distribution */}
          <div className="md:col-span-1">
            <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-6">
              <h3 className="text-[#111827] dark:text-[#F9FAFB] mb-4">Rating Distribution</h3>
              <Suspense fallback={<div className="h-48 flex items-center justify-center text-[#6B7280] dark:text-[#9CA3AF]">Loading chart...</div>}>
                <RatingChart data={ratingDistribution} />
              </Suspense>
            </div>
          </div>

          {/* Reviews List */}
          <div className="md:col-span-2 space-y-6">
            {user && (
              <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-6">
                <h3 className="text-[#111827] dark:text-[#F9FAFB] mb-4">Write a Review</h3>
                <ReviewForm onSubmit={handleAddReview} />
              </div>
            )}

            <div>
              <h3 className="text-[#111827] dark:text-[#F9FAFB] mb-4">
                All Reviews ({reviews.length})
              </h3>
              {reviews.length === 0 ? (
                <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-8 text-center">
                  <p className="text-[#6B7280] dark:text-[#9CA3AF]">
                    No reviews yet. Be the first to review this book!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <ReviewItem
                      key={review.id}
                      review={review}
                      onDelete={user?.id === review.userId ? handleDeleteReview : undefined}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-[#FFFFFF] dark:bg-[#1F2937]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#111827] dark:text-[#F9FAFB]">
              Delete Book
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[#6B7280] dark:text-[#9CA3AF]">
              Are you sure you want to delete this book? This action cannot be undone and will also delete all associated reviews.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteBook}
              className="bg-[#DC2626] hover:bg-[#dc2626db] text-[#FFFFFF]"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
