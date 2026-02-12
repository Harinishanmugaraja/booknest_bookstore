import { useState, useMemo, useEffect } from 'react';
import { Search, Grid, List } from 'lucide-react';
import { BookCard } from '../components/BookCard';
import { Button } from '../components/ui/button';

import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Book } from '../lib/types';
import { booksAPI } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { LandingHero } from '../components/LandingHero';
import { toast } from 'sonner@2.0.3';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../components/ui/pagination';
  // Home.tsx
import { mockBooks } from '../lib/mockData';


const BOOKS_PER_PAGE = 12;

export function Home() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('title');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [books, setBooks] = useState<Book[]>([]);
  const [totalBooks, setTotalBooks] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const genres = [
    'all',
    'Fiction',
    'Non-Fiction',
    'Mystery',
    'Thriller',
    'Romance',
    'Science Fiction',
    'Fantasy',
    'Biography',
    'History',
    'Self-Help',
    'Business',
    'Philosophy',
    'Poetry',
    'Drama',
    'Horror',
    'Adventure',
    'Historical Fiction',
    'Finance',
    'Other'
  ];



  // Fetch books from API
  useEffect(() => {
  const fetchBooks = async () => {
    setIsLoading(true);
    try {
      const params: any = {
        page: currentPage,
        limit: BOOKS_PER_PAGE,
        sortBy: sortBy,
      };
      
      if (selectedGenre !== 'all') {
        params.genre = selectedGenre;
      }

      // Fetch backend books
      const response = searchQuery
        ? await booksAPI.searchBooks(searchQuery, params)
        : await booksAPI.getBooks(params);

      if (response.success) {
        const transformedBooks = response.books.map((book: any) => ({
          id: book._id,
          title: book.title,
          author: book.author,
          description: book.description,
          genre: book.genre,
          year: book.year,
          coverUrl: book.coverUrl,
          rating: book.averageRating || 0,
          reviews: book.totalReviews || 0,
          addedBy: book.addedBy?._id || book.addedBy,
        }));

        // ✅ Merge mockBooks with backend books
        const combinedBooks = [...mockBooks, ...transformedBooks];

        setBooks(combinedBooks);
        setTotalBooks(combinedBooks.length);
        setTotalPages(Math.ceil(combinedBooks.length / BOOKS_PER_PAGE));
      }
    } catch (error: any) {
      console.error('Error fetching books:', error);
      toast.error('Failed to load books', {
        description: 'Please check if the backend server is running.',
      });
      setBooks(mockBooks); // fallback to only mockBooks
      setTotalBooks(mockBooks.length);
      setTotalPages(Math.ceil(mockBooks.length / BOOKS_PER_PAGE));
    } finally {
      setIsLoading(false);
    }
  };

  if (user) fetchBooks();
}, [currentPage, selectedGenre, sortBy, searchQuery, user]);


  // Book browsing interface for logged-in users
  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827]">
      {/* Hero Section */}
      <div className="relative bg-[#1E3A8A] dark:bg-[#111827] text-[#FFFFFF] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1572499234610-4b7fd450e8bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwcmVhZGluZyUyMGxpYnJhcnl8ZW58MXx8fHwxNzU5NTQzMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <h1 className="font-['Playfair_Display'] text-[#FFFFFF] mb-4" style={{ fontSize: '3rem', fontWeight: 700 }}>
            Discover Your Next Great Read
          </h1>
          <p className="text-[#F3F4F6] text-lg max-w-2xl mb-8">
            Explore thousands of books, share your reviews, and connect with fellow book lovers in your cozy corner of the reading world.
          </p>
          <Button className="bg-[#F59E0B] hover:bg-[#f59e0bdb] text-[#111827]" size="lg">
            Explore Books
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-[#FFFFFF] dark:bg-[#1F2937] border-b border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 max-w-md">
              <label className="block text-sm mb-2 text-[#111827] dark:text-[#F9FAFB]">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
                <Input
                  type="text"
                  placeholder="Search by title or author..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            <div className="w-full md:w-48">
              <label className="block text-sm mb-2 text-[#111827] dark:text-[#F9FAFB]">Genre</label>
              <Select value={selectedGenre} onValueChange={(value) => {
                setSelectedGenre(value);
                setCurrentPage(1);
              }}>
                <SelectTrigger className="border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre === 'all' ? 'All Genres' : genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-full md:w-48">
              <label className="block text-sm mb-2 text-[#111827] dark:text-[#F9FAFB]">Sort By</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="author">Author</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-[#1E3A8A] text-[#FFFFFF]' : 'border-[rgba(0,0,0,0.1)] text-[#6B7280]'}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-[#1E3A8A] text-[#FFFFFF]' : 'border-[rgba(0,0,0,0.1)] text-[#6B7280]'}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Book List */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <p className="text-[#6B7280] dark:text-[#9CA3AF]">
            Showing {books.length} of {totalBooks} books
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#1E3A8A] border-r-transparent"></div>
            <p className="mt-4 text-[#6B7280] dark:text-[#9CA3AF]">Loading books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg">No books found matching your criteria.</p>
          </div>
        ) : (
          <>
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6' : 'space-y-4'}>
              {books.map((book) => (
                <BookCard key={book.id} book={book} variant={viewMode} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                      />
                    </PaginationItem>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          onClick={() => setCurrentPage(page)}
                          isActive={currentPage === page}
                          className={currentPage === page ? 'bg-[#1E3A8A] text-[#FFFFFF]' : 'cursor-pointer'}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
