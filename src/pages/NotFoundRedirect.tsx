import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LandingHero } from '../components/LandingHero';

export function NotFoundRedirect() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If user is logged in, redirect to home
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  // Show hero landing page for non-logged-in users
  return <LandingHero />;
}
