import { NextResponse } from 'next/server';
import { PROFILE } from '@/data/profile';

// Preserve existing CV links while serving the current, manually maintained document.
export function GET(request: Request) {
  return NextResponse.redirect(new URL(PROFILE.resume, request.url), 307);
}
