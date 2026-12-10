'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Play, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ProjectMediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  label: string;
  caption: string;
}

interface ProjectMediaShowcaseProps {
  items?: ProjectMediaItem[];
  projectName: string;
}

export default function ProjectMediaShowcase({ items, projectName }: ProjectMediaShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!lightboxOpen || !items) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, items]);

  if (!items || items.length === 0) return null;

  const active = items[activeIndex];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="font-mono uppercase tracking-wider">Product Preview &amp; Demo</span>
        <span className="tabular-nums">
          {activeIndex + 1} / {items.length} · {active.label}
        </span>
      </div>

      {/* Main Preview Stage */}
      <div className="relative rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-zinc-950 overflow-hidden">
        {active.type === 'video' ? (
          <video
            key={active.src}
            src={active.src}
            poster={active.poster}
            controls
            playsInline
            preload="metadata"
            className="w-full max-h-[460px] object-contain bg-zinc-950 block"
          />
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={() => setLightboxOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
            className="relative group/img cursor-zoom-in"
            aria-label={`Expand ${active.label}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.src}
              alt={`${projectName} — ${active.label}`}
              loading="lazy"
              className="w-full max-h-[460px] object-contain block bg-white dark:bg-zinc-950"
            />
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded bg-zinc-900/75 text-white text-[11px] font-medium opacity-0 group-hover/img:opacity-100 transition-opacity">
              <Maximize2 size={12} /> Zoom
            </span>
          </div>
        )}

        <div className="px-3.5 py-2.5 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-950/90 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
          <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{active.label}: </strong>
          {active.caption}
        </div>
      </div>

      {/* Thumbnail / Tab Strip */}
      {items.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const thumbSrc = item.type === 'video' ? item.poster : item.src;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative shrink-0 w-28 sm:w-32 rounded-md overflow-hidden border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-zinc-900 dark:border-zinc-100 ring-1 ring-zinc-900/20 dark:ring-zinc-100/30'
                    : 'border-zinc-200 dark:border-zinc-800 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="relative h-16 bg-zinc-900 overflow-hidden">
                  {thumbSrc && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={thumbSrc}
                      alt={item.label}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-950/85 text-white text-[10px] font-medium">
                        <Play size={10} fill="currentColor" /> Video
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-2 py-1 bg-white dark:bg-zinc-900 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 truncate">
                  {item.label}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Image Lightbox (portalled to body to avoid backdrop-filter containing block) */}
      {mounted &&
        lightboxOpen &&
        active.type === 'image' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="fixed top-4 right-4 p-2 rounded-md bg-zinc-900/90 text-zinc-200 hover:text-white border border-zinc-700 cursor-pointer"
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <div
              className="relative max-w-6xl w-full flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full flex items-center justify-center">
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i - 1 + items.length) % items.length)}
                    className="hidden sm:flex p-2 mr-3 rounded-md bg-zinc-900/80 text-zinc-200 hover:text-white border border-zinc-700 cursor-pointer shrink-0"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.src}
                  alt={`${projectName} — ${active.label}`}
                  className="max-h-[78vh] w-auto max-w-full rounded-md border border-zinc-800 shadow-2xl bg-white"
                />
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i + 1) % items.length)}
                    className="hidden sm:flex p-2 ml-3 rounded-md bg-zinc-900/80 text-zinc-200 hover:text-white border border-zinc-700 cursor-pointer shrink-0"
                    aria-label="Next"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 text-center max-w-3xl">
                <strong>{active.label}: </strong>
                {active.caption}
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
