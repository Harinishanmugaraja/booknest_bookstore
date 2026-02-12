import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { BookOpen } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLoading) return; // Prevent double submission
    
    setIsLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        toast.success('Welcome back!', {
          description: 'You have successfully logged in.',
        });
        navigate('/');
      } else {
        toast.error('Login failed', {
          description: result.message || 'Invalid email or password. Please check your credentials.',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-[#111827] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <BookOpen className="h-12 w-12 text-[#1E3A8A] dark:text-[#F59E0B]" />
          </div>
          <h1 className="font-['Playfair_Display'] text-[#1E3A8A] dark:text-[#F9FAFB] mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
            Welcome Back
          </h1>
          <p className="text-[#6B7280] dark:text-[#9CA3AF]">
            Sign in to your BookNest account
          </p>
        </div>

        <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-[#111827] dark:text-[#F9FAFB]">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
                required
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-[#111827] dark:text-[#F9FAFB]">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-[#6B7280] dark:text-[#9CA3AF] cursor-pointer"
                >
                  Remember me
                </label>
              </div>
              <Link
                to="/forgot-password"
                className="text-sm text-[#1E3A8A] dark:text-[#F59E0B] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6B7280] dark:text-[#9CA3AF]">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#1E3A8A] dark:text-[#F59E0B] hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
