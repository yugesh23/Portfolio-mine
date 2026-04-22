import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PhotoReveal() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'center center',
          scrub: 1,
        },
      });

      tl.fromTo('.photo-wrapper', {
        opacity: 0,
      }, {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.out',
      })
      .fromTo('.photo-info > *', {
        x: 100,
        opacity: 0,
      }, {
        x: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.8');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="photo-section" ref={sectionRef}>
      {/* Glow blobs behind the photo */}
      <div className="photo-glow" style={{ background: 'var(--neon-cyan)', top: '20%', left: '15%' }}></div>
      <div className="photo-glow" style={{ background: 'var(--neon-purple)', bottom: '10%', right: '20%' }}></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center', margin: '0 auto', maxWidth: '1000px' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="photo-wrapper" id="photo-target" style={{ perspective: '1000px', background: 'rgba(15, 15, 25, 0.4)', border: '2px solid rgba(0, 243, 255, 0.2)', width: '100%', maxWidth: '350px', aspectRatio: '1/1', borderRadius: '24px' }}>
            <img 
              className="target-img"
              src="/images/profile.png" 
              alt="Hari Sai Yugesh" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0, borderRadius: '24px' }} 
            />
          </div>
        </div>

        <div className="photo-info" style={{ flex: 1 }}>
          <p className="section-label">Who I Am</p>
          <h2>
            <span className="text-gradient">Hari Sai Yugesh</span>
          </h2>
          <p style={{ marginTop: '1rem' }}>
            A passionate Full Stack Developer with hands-on experience in software testing, quality assurance, and building scalable web applications. I thrive at the intersection of development and design.
          </p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--neon-cyan)', fontFamily: "'Space Grotesk', sans-serif" }}>4+</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Awards Won</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--neon-purple)', fontFamily: "'Space Grotesk', sans-serif" }}>2+</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Projects Built</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--neon-pink)', fontFamily: "'Space Grotesk', sans-serif" }}>1</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Published Paper</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
