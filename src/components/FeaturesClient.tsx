'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import FeaturesPage from '../views/FeaturesPage';

export default function FeaturesClient() {
  const router = useRouter();
  return (
    <FeaturesPage
      onNavigate={(path) => {
        router.push(path);
        window.scrollTo(0, 0);
      }}
    />
  );
}
