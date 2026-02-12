import { BookOpen, Github, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#F3F4F6] dark:bg-[#1F2937] border-t border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-[#1E3A8A] dark:text-[#F59E0B]" />
              <span className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB]" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                BookNest
              </span>
            </div>
            <p className="text-[#6B7280] dark:text-[#9CA3AF] max-w-md">
              Your cozy corner for discovering, reviewing, and sharing your favorite books with a community of passionate readers.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-[#6B7280] hover:text-[#F59E0B] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-[#6B7280] hover:text-[#F59E0B] transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-[#6B7280] hover:text-[#F59E0B] transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-4" style={{ fontSize: '1rem', fontWeight: 600 }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link to="/add-book" className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">
                  Add Book
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-4" style={{ fontSize: '1rem', fontWeight: 600 }}>
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] mt-8 pt-8 text-center text-[#6B7280] dark:text-[#9CA3AF]">
          <p>&copy; {new Date().getFullYear()} BookNest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
