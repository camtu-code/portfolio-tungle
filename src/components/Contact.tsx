'use client';

import React, { useState, useRef } from 'react';
import { Mail, MapPin, Send, MessageSquare, Phone } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { submitContactMessage } from '@/app/actions';
import { submitTestimonial } from '@/app/actions/testimonial';

export default function Contact() {
  const [tab, setTab] = useState<'guestbook' | 'contact'>('contact');
  const [contactStatus, setContactStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [guestStatus, setGuestStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [guestError, setGuestError] = useState<string>('');
  const [contactError, setContactError] = useState('');
  
  const contactFormRef = useRef<HTMLFormElement>(null);
  const guestFormRef = useRef<HTMLFormElement>(null);

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setContactStatus('loading');
    setContactError('');
    try {
      const formData = new FormData(e.currentTarget);
      const res = await submitContactMessage(formData);
      if (res.success) {
        setContactStatus('success');
        contactFormRef.current?.reset();
        setTimeout(() => setContactStatus('idle'), 5000);
      } else {
        setContactError(res.error || 'Unable to send your message. Please try again or email me directly.');
        setContactStatus('error');
        setTimeout(() => setContactStatus('idle'), 5000);
      }
    } catch (error) {
      console.error(error);
      setContactStatus('error');
      setTimeout(() => setContactStatus('idle'), 5000);
    }
  }

  async function handleGuestSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setGuestStatus('loading');
    setGuestError('');
    try {
      const formData = new FormData(e.currentTarget);
      formData.set('rating', '5');
      const res = await submitTestimonial(formData);
      if (res.success) {
        setGuestStatus('success');
        guestFormRef.current?.reset();
        setTimeout(() => setGuestStatus('idle'), 5000);
      } else {
        setGuestError(res.error || 'Error submitting.');
        setGuestStatus('error');
        setTimeout(() => setGuestStatus('idle'), 6000);
      }
    } catch (error) {
      console.error(error);
      setGuestError('Error submitting.');
      setGuestStatus('error');
      setTimeout(() => setGuestStatus('idle'), 5000);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-layout">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2>Let’s build<br />something meaningful.</h2>
          <p className="contact-intro">Open to junior AI application and backend roles, including internships. Feel free to reach out if you want to build something together, have a question, or just want to connect.</p>
          <div className="contact-links">
            <a href={`mailto:${PROFILE.email}`}><Mail size={19} aria-hidden="true" />{PROFILE.email}</a>
            <a href="https://zalo.me/0329509223" target="_blank" rel="noopener noreferrer"><Phone size={19} aria-hidden="true" />0329 509 223 · Phone / Zalo</a>
            <span><MapPin size={19} aria-hidden="true" />Hanoi, Vietnam · Open to Onsite / Hybrid</span>
          </div>
          <div className="contact-socials"><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-link">GitHub · griin-03</a><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a></div>
          <p className="small-note mt-8">If we have collaborated or you have used my products, feel free to leave a short review.</p>
        </div>
        <div>
          <div className="contact-tabs" role="tablist" aria-label="Contact options">
            <button type="button" id="contact-tab" role="tab" aria-selected={tab === 'contact'} aria-controls="contact-panel" tabIndex={tab === 'contact' ? 0 : -1} onClick={() => setTab('contact')} onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setTab('guestbook'); document.getElementById('guestbook-tab')?.focus(); } }}><Send size={15} aria-hidden="true" />Send a message</button>
            <button type="button" id="guestbook-tab" role="tab" aria-selected={tab === 'guestbook'} aria-controls="guestbook-panel" tabIndex={tab === 'guestbook' ? 0 : -1} onClick={() => setTab('guestbook')} onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setTab('contact'); document.getElementById('contact-tab')?.focus(); } }}><MessageSquare size={15} aria-hidden="true" />Leave a testimonial</button>
          </div>
          {tab === 'contact' ? (
            <div id="contact-panel" role="tabpanel" aria-labelledby="contact-tab">
              <form ref={contactFormRef} className="contact-form" onSubmit={handleContactSubmit} aria-busy={contactStatus === 'loading'}>
                <div className="form-row">
                  <div className="form-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Alex Morgan" maxLength={100} required /></div>
                  <div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" name="email" autoComplete="email" placeholder="alex@company.com" required /></div>
                </div>
                <div className="form-field"><label htmlFor="contact-message">What do you have in mind?</label><textarea id="contact-message" name="message" placeholder="Tell me about your team, opportunity, or idea…" rows={5} maxLength={5000} required /></div>
                <div className="form-actions"><button type="submit" className="button button-primary" disabled={contactStatus === 'loading'}>{contactStatus === 'loading' ? 'Sending…' : 'Send message'}</button><span role="status" className="form-status" data-error={contactStatus === 'error'}>{contactStatus === 'success' ? 'Message sent. Thank you for reaching out!' : contactStatus === 'error' ? contactError || 'Unable to send. Please try again or email me directly.' : ''}</span></div>
              </form>
            </div>
          ) : (
            <div id="guestbook-panel" role="tabpanel" aria-labelledby="guestbook-tab">
              <form ref={guestFormRef} className="contact-form" onSubmit={handleGuestSubmit} aria-busy={guestStatus === 'loading'}>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <details className="testimonial-guide"><summary>A few prompts for an honest review</summary>
                  <p>You’re welcome to write in English or Vietnamese. Please share your actual experience.</p>
                  <p><strong>Students and product users</strong></p>
                  <ul><li>Which product have you used (S2G, Life of Study, CogniAssess, Prelynx), and for how long?</li><li>What was most useful or reliable — timer recovery after disconnects, smooth study rooms, or timely KPI reminders?</li><li>How responsive was Tung when something broke? What could be improved?</li></ul>
                  <p><strong>Teammates and mentors</strong></p><ul><li>When working together (for example, Carevia P-033), what were Tung’s strengths and areas for improvement?</li><li>What stood out about delivery, troubleshooting, and teamwork?</li></ul>
                </details>
                <div className="form-row"><div className="form-field"><label htmlFor="guest-name">Your name</label><input id="guest-name" name="name" autoComplete="name" placeholder="Your name" required /></div><div className="form-field"><label htmlFor="guest-role">Role <span className="small-note">(optional)</span></label><input id="guest-role" name="role" placeholder="Student, teammate, mentor…" /></div></div>
                <div className="form-field"><label htmlFor="guest-product">Product or collaboration</label><select id="guest-product" name="product" defaultValue="" required><option value="" disabled>Select your context</option><option value="S2G Study Together (s2gstudy.com)">S2G Study Together (s2gstudy.com)</option><option value="Life of Study (focus.sunstudy.app)">Life of Study (focus.sunstudy.app)</option><option value="CogniAssess (cna.io.vn)">CogniAssess (cna.io.vn)</option><option value="Carevia AI (VinUni P-033)">Carevia AI (VinUni P-033)</option><option value="Prelynx (pre.sunstudy.app)">Prelynx (pre.sunstudy.app)</option><option value="Teammate / Mentor">Teammate / Technical mentor</option></select></div>
                <div className="form-field"><label htmlFor="guest-company">School, team, or usage context <span className="small-note">(optional)</span></label><input id="guest-company" name="company" placeholder="e.g. 65 hours on S2G, Carevia Team P-033" /></div>
                <div className="form-field"><label htmlFor="guest-message">Your experience</label><textarea id="guest-message" name="message" placeholder="What worked well? What could be better?" rows={4} minLength={20} aria-describedby="guest-message-hint" required /><p id="guest-message-hint" className="small-note">At least 20 characters. Testimonials are reviewed before publication.</p></div>
                <div className="form-actions"><button type="submit" className="button button-primary" disabled={guestStatus === 'loading'}>{guestStatus === 'loading' ? 'Submitting…' : 'Submit testimonial'}</button><span role="status" className="form-status" data-error={guestStatus === 'error'}>{guestStatus === 'success' ? 'Thank you! Your testimonial is awaiting review.' : guestStatus === 'error' ? guestError || 'Unable to submit. Please try again.' : ''}</span></div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
