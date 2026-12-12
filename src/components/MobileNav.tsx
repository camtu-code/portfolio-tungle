"use client";

import { useEffect, useRef, useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Expertise', href: '#ai-strengths' },
  { label: 'Insights', href: '#case-studies' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#story' },
  { label: 'Contact', href: '#contact' },
];

export default function MobileNav() {
  const pathname = usePathname();
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');
  const links = isBlog ? [
    { label: 'Portfolio', href: '/' },
    { label: 'Ghi chú kỹ thuật', href: '/blog' },
    { label: 'Liên hệ', href: '/#contact' },
  ] : LINKS;
  const [active, setActive] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) {
        const id = visible[0].target.id;
        setActive(id === 'skills' ? '#ai-strengths' : id === 'philosophy' ? '#story' : `#${id}`);
      }
    }, { rootMargin: '-15% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => { if (media.matches) dialog.current?.close(); };
    media.addEventListener('change', closeOnDesktop);
    return () => media.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(link => <a key={link.href} href={link.href} aria-current={(isBlog ? link.href === '/blog' : active === link.href) ? 'location' : undefined} className={link.href === '#contact' ? 'nav-contact' : undefined}>{link.label}</a>)}
      </nav>
      <button type="button" className="icon-button menu-trigger" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Menu size={21} /></button>
      <dialog ref={dialog} className="mobile-menu" aria-labelledby="menu-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-heading"><p className="eyebrow" id="menu-title">{isBlog ? 'Khám phá ghi chú' : 'Explore the portfolio'}</p><button type="button" className="icon-button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X size={22} /></button></div>
          <nav aria-label="Mobile navigation">
            {links.map(link => <a key={link.href} href={link.href} aria-current={(isBlog ? link.href === '/blog' : active === link.href) ? 'location' : undefined} onClick={() => dialog.current?.close()}>{link.label}</a>)}
            {isBlog ? <><Link href="/blog#cong-nghe" onClick={() => dialog.current?.close()}>Công nghệ thực chiến</Link><Link href="/blog#doi-song" onClick={() => dialog.current?.close()}>Đời sống dev</Link></> : <><a href="#skills" onClick={() => dialog.current?.close()}>Technical skills</a><a href="#philosophy" onClick={() => dialog.current?.close()}>Philosophy</a></>}
          </nav>
          <a href={PROFILE.resume} download className="button button-primary"><FileText size={17} />Download CV (DOCX)</a>
          <p className="small-note">Applied AI &amp; Full-Stack · Hanoi, Vietnam</p>
        </div>
      </dialog>
    </>
  );
}
