import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import SplashScreen from '@/screens/SplashScreen';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/phone-auth');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return <SplashScreen />;
}