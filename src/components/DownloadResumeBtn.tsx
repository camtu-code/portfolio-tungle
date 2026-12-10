'use client';

import { FileText } from 'lucide-react';
import { PROFILE } from '@/data/profile';

export default function DownloadResumeBtn() {
  return (
    <a 
      href={PROFILE.resume}
      download
      className="button button-secondary"
    >
      <FileText size={16} />
      <span>Download CV <span className="button-format">DOCX</span></span>
    </a>
  );
}
