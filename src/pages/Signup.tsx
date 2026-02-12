import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { BookOpen } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLoading) return; // Prevent double submission
    
    if (validate()) {
      setIsLoading(true);
      try {
        const result = await signup(name, email, password);
        if (result.success) {
          toast.success('Account created!', {
            description: 'Welcome to BookNest!',
          });
          navigate('/');
        } else {
          toast.error('Signup failed', {
            description: result.message || 'Could not create account. Please try again.',
          });
        }
      } finally {
        setIsLoading(false);
      }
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
            Join BookNest
          </h1>
          <p className="text-[#6B7280] dark:text-[#9CA3AF]">
            Create your account and start your reading journey
          </p>
        </div>

        <div className="bg-[#FFFFFF] dark:bg-[#1F2937] rounded-xl border border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-[#111827] dark:text-[#F9FAFB]">
                Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
              />
              {errors.name && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.name}</p>
              )}
            </div>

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
              />
              {errors.email && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.email}</p>
              )}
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
              />
              {errors.password && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="text-[#111827] dark:text-[#F9FAFB]">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-2 border-[rgba(0,0,0,0.1)] dark:border-[rgba(255,255,255,0.1)] focus:ring-[#1E3A8A] dark:focus:ring-[#F59E0B]"
              />
              {errors.confirmPassword && (
                <p className="text-[#DC2626] text-sm mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-[#1E3A8A] hover:bg-[#1e3a8adb] text-[#FFFFFF]"
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6B7280] dark:text-[#9CA3AF]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#1E3A8A] dark:text-[#F59E0B] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
