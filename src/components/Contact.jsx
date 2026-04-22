import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-header > *', {
        y: 30,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.contact-header',
          start: 'top 85%',
        },
      });

      gsap.fromTo('.social-link', {
        y: 30,
        opacity: 0,
        scale: 0.9,
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '.social-links',
          start: 'top 90%',
        },
      });

      gsap.fromTo('.contact-item', {
        y: 20,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: {
          trigger: '.contact-info-grid',
          start: 'top 90%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-container contact-section" id="contact" ref={sectionRef}>
      <div className="contact-header" style={{ marginBottom: '2rem' }}>
        <p className="section-label" style={{ paddingLeft: 0 }}>Let's Connect</p>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
          I'm always open to discuss projects, collaborations, or opportunities.
        </p>
      </div>

      <div className="social-links" style={{ pointerEvents: 'auto' }}>
        <a href="https://github.com/yugesh23" target="_blank" rel="noopener noreferrer" className="social-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.5 6.5-7.16 0-1.46-.5-2.66-1.3-3.61.13-.32.56-1.7-.13-3.55 0 0-1.05-.33-3.4 1.2a11.9 11.9 0 0 0-6 0C7.29 2.22 6.24 2.55 6.24 2.55c-.69 1.85-.26 3.23-.13 3.55-.8.95-1.3 2.15-1.3 3.61 0 5.65 3.3 6.8 6.5 7.16A4.8 4.8 0 0 0 8 18v4"></path></svg>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/hari-sai-yugesh-5299b12b9/" target="_blank" rel="noopener noreferrer" className="social-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          LinkedIn
        </a>
        <a href="mailto:saiyugesh60@gmail.com" className="social-link">
          <Mail size={20} />
          Email Me
        </a>
      </div>

      <div className="contact-form-container" style={{ pointerEvents: 'auto', maxWidth: '600px', margin: '0 auto', background: 'rgba(15, 15, 25, 0.6)', padding: '2rem', borderRadius: '15px', border: '1px solid rgba(0, 243, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="name" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Name</label>
            <input type="text" id="name" placeholder="John Doe" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(189, 0, 255, 0.2)', padding: '0.8rem', borderRadius: '8px', color: '#fff', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="email" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email</label>
            <input type="email" id="email" placeholder="john@example.com" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(189, 0, 255, 0.2)', padding: '0.8rem', borderRadius: '8px', color: '#fff', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="message" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Message</label>
            <textarea id="message" rows="4" placeholder="How can we collaborate?" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(189, 0, 255, 0.2)', padding: '0.8rem', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'vertical' }}></textarea>
          </div>
          <button type="button" className="btn-neon" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>Send Message</button>
        </form>
      </div>
    </section>
  );
}
