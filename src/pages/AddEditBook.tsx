import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useAuth } from '../contexts/AuthContext';
import { booksAPI } from '../lib/api';
import { ArrowLeft, Upload } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const genres = [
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

export function AddEditBook() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEdit = !!id;

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    if (!user) {
      toast.error('Please login to add books');
      navigate('/login');
      return;
    }

    const fetchBook = async () => {
      if (isEdit && id) {
        try {
          const response = await booksAPI.getBook(id);
          if (response.success && response.book) {
            const book = response.book;
            
            // Check if user owns the book
            const bookOwnerId = book.addedBy?._id || book.addedBy;
            if (bookOwnerId !== user.id) {
              toast.error('You can only edit your own books');
              navigate('/');
              return;
            }
            
            setTitle(book.title);
            setAuthor(book.author);
            setDescription(book.description);
            setGenre(book.genre);
            setYear(String(book.year));
            setCoverUrl(book.coverUrl || '');
          }
        } catch (error: any) {
          toast.error('Failed to load book details');
          navigate('/');
        } finally {
          setIsFetching(false);
        }
      } else {
        setIsFetching(false);
      }
    };

    fetchBook();
  }, [id, isEdit, user, navigate]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!author.trim()) {
      newErrors.author = 'Author is required';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (!genre) {
      newErrors.genre = 'Genre is required';
    }

    if (!year) {
      newErrors.year = 'Year is required';
    } else {
      const yearNum = parseInt(year);
      if (isNaN(yearNum) || yearNum < 1000 || yearNum > new Date().getFullYear() + 1) {
        newErrors.year = 'Please enter a valid year';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (!user) {
      toast.error('Please login to continue');
      navigate('/login');
      return;
    }

    setIsLoading(true);

    try {
      const bookData = {
        title: title.trim(),
        author: author.trim(),
        description: description.trim(),
        genre,
        year: parseInt(year),
        coverUrl: coverUrl.trim() || undefined,
      };

      let response;
      if (isEdit && id) {
        response = await booksAPI.updateBook(id, bookData);
      } else {
        response = await booksAPI.createBook(bookData);
      }

      if (response.success) {
        toast.success(isEdit ? 'Book updated!' : 'Book added!', {
          description: isEdit ? 'Your book has been updated successfully.' : 'Your book has been added to the collection.',
        });
        
        const bookId = response.book._id || response.book.id;
        navigate(`/book/${bookId}`);
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || error.response?.data?.errors?.[0]?.msg || 'An error occurred';
      toast.error(isEdit ? 'Failed to update book' : 'Failed to add book', {
        description: errorMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#1E3A8A] border-r-transparent"></div>
          <p className="mt-4 text-[#6B7280] dark:text-[#9CA3AF]">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827]">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 text-[#1E3A8A] dark:text-[#F59E0B] hover:bg-[rgba(30,58,138,0.1)] dark:hover:bg-[rgba(245,158,11,0.1)]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-8 shadow-lg">
          <h1 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-6" style={{ fontSize: '2rem', fontWeight: 700 }}>
            {isEdit ? 'Edit Book' : 'Add New Book'}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="title" className="text-[#111827] dark:text-[#F9FAFB]">
                Title <span className="text-[#DC2626]">*</span>
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="Enter book title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
              />
              {errors.title && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.title}</p>
              )}
            </div>

            <div>
              <Label htmlFor="author" className="text-[#111827] dark:text-[#F9FAFB]">
                Author <span className="text-[#DC2626]">*</span>
              </Label>
              <Input
                id="author"
                type="text"
                placeholder="Enter author name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
              />
              {errors.author && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.author}</p>
              )}
            </div>

            <div>
              <Label htmlFor="description" className="text-[#111827] dark:text-[#F9FAFB]">
                Description <span className="text-[#DC2626]">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Enter book description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
              />
              {errors.description && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.description}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="genre" className="text-[#111827] dark:text-[#F9FAFB]">
                  Genre <span className="text-[#DC2626]">*</span>
                </Label>
                <Select value={genre} onValueChange={setGenre}>
                  <SelectTrigger className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]">
                    <SelectValue placeholder="Select genre" />
                  </SelectTrigger>
                  <SelectContent>
                    {genres.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.genre && (
                  <p className="text-[#DC2626] text-sm mt-1">{errors.genre}</p>
                )}
              </div>

              <div>
                <Label htmlFor="year" className="text-[#111827] dark:text-[#F9FAFB]">
                  Publication Year <span className="text-[#DC2626]">*</span>
                </Label>
                <Input
                  id="year"
                  type="number"
                  placeholder="e.g., 2023"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
                />
                {errors.year && (
                  <p className="text-[#DC2626] text-sm mt-1">{errors.year}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="coverUrl" className="text-[#111827] dark:text-[#F9FAFB]">
                Cover Image URL
              </Label>
              <Input
                id="coverUrl"
                type="url"
                placeholder="https://example.com/book-cover.jpg"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
              />
              <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                Optional. Leave blank for default cover.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                className="flex-1 bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="inline-block h-4 w-4 mr-2 animate-spin rounded-full border-2 border-solid border-white border-r-transparent"></div>
                    {isEdit ? 'Updating...' : 'Adding...'}
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    {isEdit ? 'Update Book' : 'Add Book'}
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                className="border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)]"
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
