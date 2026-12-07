'use client';

import { FileText } from 'lucide-react';
import { PROFILE } from '@/data/profile';

export default function DownloadResumeBtn() {
  return (
    <a 
      href={PROFILE.resume}
      download
      className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
    >
      <FileText size={16} />
      <span>CV (DOCX)</span>
    </a>
  );
}
