import { BookOpen, Moon, Sun, User, LogOut, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[#FFFFFF] dark:bg-[#111827] dark:border-[rgba(255,255,255,0.1)]">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <BookOpen className="h-8 w-8 text-[#1E3A8A] dark:text-[#F59E0B]" />
          <span className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB]" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            BookNest
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`transition-colors hover:text-[#F59E0B] ${
              isActive('/') ? 'text-[#1E3A8A] dark:text-[#F59E0B]' : 'text-[#6B7280] dark:text-[#9CA3AF]'
            }`}
          >
            Browse Books
          </Link>
          {user && (
            <>
              <Link
                to="/add-book"
                className={`transition-colors hover:text-[#F59E0B] ${
                  isActive('/add-book') ? 'text-[#1E3A8A] dark:text-[#F59E0B]' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                }`}
              >
                Add Book
              </Link>
              <Link
                to="/profile"
                className={`transition-colors hover:text-[#F59E0B] ${
                  isActive('/profile') ? 'text-[#1E3A8A] dark:text-[#F59E0B]' : 'text-[#6B7280] dark:text-[#9CA3AF]'
                }`}
              >
                Profile
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-[#F3F4F6] dark:hover:bg-[#374151]"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5 text-[#6B7280]" />
            ) : (
              <Sun className="h-5 w-5 text-[#F59E0B]" />
            )}
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-[#1E3A8A] text-[#FFFFFF]">
                      {user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="font-medium text-[#111827] dark:text-[#F9FAFB]">{user.name}</p>
                  <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/add-book" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Book
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="flex items-center gap-2 text-[#DC2626]">
                  <LogOut className="h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-2">
              <Button asChild variant="ghost" className="text-[#6B7280] hover:text-[#1E3A8A]">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild className="bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]">
                <Link to="/signup">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
