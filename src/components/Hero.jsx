import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo('.hero-greeting', { y: 30, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 1 })
        .fromTo('.hero-name-line', { y: 100, opacity: 0, skewY: 5, rotateX: -20 }, { y: 0, opacity: 1, skewY: 0, rotateX: 0, duration: 1.2, stagger: 0.2 }, '-=0.6')
        .fromTo('.hero-title', { y: 30, opacity: 0, x: -30 }, { y: 0, opacity: 1, x: 0, duration: 1 }, '-=0.8')
        .fromTo('.hero-desc', { y: 20, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1 }, '-=0.6')
        .fromTo('.hero-buttons > *', { scale: 0.8, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'back.out(1.7)' }, '-=0.5')
        .fromTo('.hero-prize', { opacity: 0, y: 50, scale: 0.5, rotation: -10 }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 1, stagger: 0.15, ease: 'elastic.out(1, 0.7)' }, '-=0.4');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={containerRef}>
      <div className="hero-content">
        <p className="hero-greeting">👋 HELLO WORLD, I AM</p>
        <h1 className="hero-name">
          <div className="hero-name-line">Hari Sai</div>
          <div className="hero-name-line"><span className="text-gradient">Yugesh</span></div>
        </h1>
        <h2 className="hero-title">Full Stack Developer & Devops Engineer</h2>
        <p className="hero-desc">
          B.Tech in Information Technology at NRI Institute of Technology. I build immersive, high-performance web experiences.
        </p>
        <div className="hero-buttons">
          <a href="#projects"><button className="btn-neon">View Projects</button></a>
          <a href="#contact"><button className="btn-neon-outline">Get In Touch</button></a>
          <a href="/resume.pdf" download style={{ textDecoration: 'none' }}>
            <button className="btn-neon-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Download Resume
            </button>
          </a>
        </div>
        <div className="hero-prizes" style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div className="hero-prize" style={{ width: '100px', height: '100px', borderRadius: '15px', overflow: 'hidden', border: '2px solid var(--neon-cyan)', boxShadow: '0 0 15px var(--neon-cyan)' }}>
            <img src="/images/prize_1.png" alt="Prize 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="hero-prize" style={{ width: '100px', height: '100px', borderRadius: '15px', overflow: 'hidden', border: '2px solid var(--neon-purple)', boxShadow: '0 0 15px var(--neon-purple)' }}>
            <img src="/images/prize_2.png" alt="Prize 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="hero-prize" style={{ width: '100px', height: '100px', borderRadius: '15px', overflow: 'hidden', border: '2px solid var(--neon-pink)', boxShadow: '0 0 15px var(--neon-pink)' }}>
            <img src="/images/prize_3.png" alt="Prize 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
