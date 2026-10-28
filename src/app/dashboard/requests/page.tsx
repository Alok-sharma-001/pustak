'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RequestsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard/barter');
  }, [router]);

  return (
    <div className="p-12 text-center text-xs text-charcoal-400">
      Redirecting to Barter & Requests hub...
    </div>
  );
}
