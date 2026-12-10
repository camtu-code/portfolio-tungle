"use client";

import { useId, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

export interface ProjectMediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  label: string;
  caption: string;
}

export default function ProjectMediaShowcase({ items, projectName }: { items?: ProjectMediaItem[]; projectName: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageExpanded, setImageExpanded] = useState(false);
  const imageId = useId();
  if (!items?.length) return null;
  const active = items[activeIndex];
  const imageAction = imageExpanded ? 'Collapse image' : 'Expand image';

  return (
    <div className="media-gallery">
      <div className="media-header"><span className="eyebrow">Product preview &amp; demo</span><span>{activeIndex + 1} / {items.length} · {active.label}</span></div>
      <div className="media-stage" data-expanded={imageExpanded && active.type === 'image'}>
        {active.type === 'video' ? (
          <video key={active.src} src={active.src} poster={active.poster} controls playsInline preload="none" aria-label={`${projectName} — ${active.label}`} />
        ) : (
          <>
            <div className="media-image-toolbar">
              <span className="small-note">{imageExpanded ? 'Full-size view · scroll to explore' : 'Click the image to explore in place'}</span>
              <button
                type="button"
                className="media-size-toggle"
                aria-expanded={imageExpanded}
                aria-controls={imageId}
                onClick={() => setImageExpanded(expanded => !expanded)}
              >
                {imageExpanded ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
                {imageAction}
              </button>
            </div>
            <button
              type="button"
              className="media-image-button"
              aria-label={`${imageAction}: ${active.label}`}
              aria-expanded={imageExpanded}
              aria-controls={imageId}
              onClick={() => setImageExpanded(expanded => !expanded)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img id={imageId} src={active.src} alt={`${projectName} — ${active.label}`} loading="lazy" />
            </button>
          </>
        )}
        <p className="media-caption"><strong>{active.label}: </strong>{active.caption}</p>
      </div>
      {items.length > 1 && (
        <div className="media-selectors" aria-label="Product media">
          {items.map((item, index) => (
            <button
              type="button"
              key={item.src}
              aria-pressed={index === activeIndex}
              onClick={() => { setActiveIndex(index); setImageExpanded(false); }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
