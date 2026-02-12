import { Link } from 'react-router-dom';
import { BookOpen, Star, Users, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

export function LandingHero() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827]">
      {/* Hero Section */}
      <div className="relative bg-[#1E3A8A] dark:bg-[#1F2937] text-[#FFFFFF] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1572499234610-4b7fd450e8bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwbGlicmFyeSUyMHJlYWRpbmd8ZW58MXx8fHwxNzU5NTUzNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative container mx-auto px-4 py-20 md:py-32 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-[#F59E0B] rounded-full p-4">
              <BookOpen className="h-12 w-12 text-[#FFFFFF]" />
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-[#FFFFFF] mb-6" style={{ fontSize: '3.5rem', fontWeight: 700 }}>
            Welcome to BookNest
          </h1>
          <p className="text-[#F3F4F6] text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
            Your cozy corner of the internet for discovering, reviewing, and sharing your love of books.
            Join a community of passionate readers and find your next great read.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-[#F59E0B] hover:bg-[#f59e0bdb] text-[#111827]" size="lg">
              <Link to="/signup">Get Started</Link>
            </Button>
            <Button asChild variant="outline" className="border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#1E3A8A]" size="lg">
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] text-center mb-12" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
          Why BookNest?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl p-8 border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] text-center hover:shadow-lg transition-shadow">
            <div className="bg-[#1E3A8A] dark:bg-[#60A5FA] rounded-full p-4 inline-flex mb-4">
              <BookOpen className="h-8 w-8 text-[#FFFFFF]" />
            </div>
            <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-3" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Discover Books
            </h3>
            <p className="text-[#6B7280] dark:text-[#9CA3AF]">
              Browse through thousands of books across all genres. Find hidden gems and bestsellers alike.
            </p>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl p-8 border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] text-center hover:shadow-lg transition-shadow">
            <div className="bg-[#F59E0B] rounded-full p-4 inline-flex mb-4">
              <Star className="h-8 w-8 text-[#FFFFFF]" />
            </div>
            <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-3" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Share Reviews
            </h3>
            <p className="text-[#6B7280] dark:text-[#9CA3AF]">
              Rate and review books you've read. Help others discover their next favorite read.
            </p>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl p-8 border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] text-center hover:shadow-lg transition-shadow">
            <div className="bg-[#1E3A8A] dark:bg-[#60A5FA] rounded-full p-4 inline-flex mb-4">
              <Users className="h-8 w-8 text-[#FFFFFF]" />
            </div>
            <h3 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-3" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
              Connect with Readers
            </h3>
            <p className="text-[#6B7280] dark:text-[#9CA3AF]">
              Join a vibrant community of book lovers. Share your passion and discover new perspectives.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#1E3A8A] dark:bg-[#1F2937] text-[#FFFFFF] py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <div className="flex justify-center items-center mb-2">
                <TrendingUp className="h-8 w-8 text-[#F59E0B] mr-2" />
                <p className="font-['Playfair_Display']" style={{ fontSize: '3rem', fontWeight: 700 }}>1000+</p>
              </div>
              <p className="text-[#F3F4F6]">Books Available</p>
            </div>
            <div>
              <div className="flex justify-center items-center mb-2">
                <Star className="h-8 w-8 text-[#F59E0B] mr-2" />
                <p className="font-['Playfair_Display']" style={{ fontSize: '3rem', fontWeight: 700 }}>5000+</p>
              </div>
              <p className="text-[#F3F4F6]">Reviews Shared</p>
            </div>
            <div>
              <div className="flex justify-center items-center mb-2">
                <Users className="h-8 w-8 text-[#F59E0B] mr-2" />
                <p className="font-['Playfair_Display']" style={{ fontSize: '3rem', fontWeight: 700 }}>500+</p>
              </div>
              <p className="text-[#F3F4F6]">Active Readers</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16 md:py-24 text-center">
        <h2 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-6" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
          Ready to Start Your Reading Journey?
        </h2>
        <p className="text-[#6B7280] dark:text-[#9CA3AF] text-lg max-w-2xl mx-auto mb-8">
          Join BookNest today and become part of a community that celebrates the joy of reading.
        </p>
        <Button asChild className="bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]" size="lg">
          <Link to="/signup">Create Your Account</Link>
        </Button>
      </div>
    </div>
  );
}
