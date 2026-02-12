import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { mockBooks, mockReviews } from '../lib/mockData';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { BookCard } from '../components/BookCard';
import { ReviewItem } from '../components/ReviewItem';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { BookOpen, Star } from 'lucide-react';

export function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const userBooks = useMemo(() => {
    if (!user) return [];
    return mockBooks.filter((book) => book.addedBy === user.id);
  }, [user]);

  const userReviews = useMemo(() => {
    if (!user) return [];
    return mockReviews.filter((review) => review.userId === user.id);
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-4" style={{ fontSize: '2rem', fontWeight: 700 }}>
            Please Login
          </h1>
          <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-6">
            You need to be logged in to view your profile.
          </p>
          <Button
            onClick={() => navigate('/login')}
            className="bg-[#1E3A8A] text-[#FFFFFF]"
          >
            Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] py-8">
      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-[#1E3A8A] text-[#FFFFFF]" style={{ fontSize: '2rem' }}>
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h1 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
                {user.name}
              </h1>
              <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-4">{user.email}</p>

              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#F59E0B]" />
                  <span className="text-[#111827] dark:text-[#F9FAFB]">
                    {userBooks.length} {userBooks.length === 1 ? 'Book' : 'Books'} Added
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-[#F59E0B]" />
                  <span className="text-[#111827] dark:text-[#F9FAFB]">
                    {userReviews.length} {userReviews.length === 1 ? 'Review' : 'Reviews'}
                  </span>
                </div>
              </div>
            </div>

            <Button
              onClick={() => navigate('/add-book')}
              className="bg-[#F59E0B] hover:bg-[#f59e0bdb] text-[#111827]"
            >
              Add New Book
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="books" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8 bg-[#FFFFFF] dark:bg-[#1F2937] border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
            <TabsTrigger
              value="books"
              className="data-[state=active]:bg-[#1E3A8A] data-[state=active]:text-[#FFFFFF]"
            >
              My Books ({userBooks.length})
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="data-[state=active]:bg-[#1E3A8A] data-[state=active]:text-[#FFFFFF]"
            >
              My Reviews ({userReviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="books">
            {userBooks.length === 0 ? (
              <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-12 text-center">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-[#6B7280] dark:text-[#9CA3AF]" />
                <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-2" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                  No Books Yet
                </h3>
                <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-6">
                  Start building your library by adding your first book!
                </p>
                <Button
                  onClick={() => navigate('/add-book')}
                  className="bg-[#1E3A8A] text-[#FFFFFF]"
                >
                  Add Your First Book
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {userBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="reviews">
            {userReviews.length === 0 ? (
              <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-12 text-center">
                <Star className="h-16 w-16 mx-auto mb-4 text-[#6B7280] dark:text-[#9CA3AF]" />
                <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-2" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                  No Reviews Yet
                </h3>
                <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-6">
                  Share your thoughts by reviewing a book!
                </p>
                <Button
                  onClick={() => navigate('/')}
                  className="bg-[#1E3A8A] text-[#FFFFFF]"
                >
                  Browse Books
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {userReviews.map((review) => {
                  const book = mockBooks.find((b) => b.id === review.bookId);
                  return (
                    <div key={review.id}>
                      {book && (
                        <div className="mb-2">
                          <button
                            onClick={() => navigate(`/book/${book.id}`)}
                            className="text-[#1E3A8A] dark:text-[#F59E0B] hover:underline"
                          >
                            Review for: {book.title}
                          </button>
                        </div>
                      )}
                      <ReviewItem review={review} />
                    </div>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
