'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Home from '../views/Home';

export default function HomeClient() {
  const router = useRouter();
  return (
    <Home
      onNavigate={(path) => {
        router.push(path);
        window.scrollTo(0, 0);
      }}
    />
  );
}
