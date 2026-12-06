'use client';

import React, { ReactNode } from 'react';

// Use crisp native browser scrolling to prevent Lenis + CSS scroll-smooth jitter and mobile touch wobble.
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
