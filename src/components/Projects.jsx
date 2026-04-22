import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Pure Source',
    year: '2025',
    desc: 'A web platform connecting donors with individuals in need of food, education support, and essential amenities. Features structured donation categories, responsive frontend, and public deployment.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    img: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yugesh23/pure-source',
    live: 'https://pure-source.vercel.app',
  },
  {
    title: 'Aura-Link: Remote Classroom',
    year: '2025',
    desc: 'A remote learning system concept to bridge the digital education gap in rural communities. Designed with low-cost infrastructure, accessibility focus, and scalable digital classroom connectivity.',
    tech: ['System Design', 'Architecture', 'Deployment'],
    img: 'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=600&q=80',
    github: 'https://github.com/yugesh23/aura-link',
    live: 'https://aura-link.vercel.app',
  },
];

export default function Projects() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.proj-header > *', {
        y: 40,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.proj-header',
          start: 'top 85%',
        },
      });

      gsap.fromTo('.project-card', {
        y: 80,
        opacity: 0,
        rotateX: 8,
      }, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 75%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-container" id="projects" ref={containerRef}>
      <div className="proj-header">
        <p className="section-label">Portfolio</p>
        <h2 className="section-title">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="section-subtitle">
          Real-world applications I've designed, built, and deployed.
        </p>
      </div>

      <div className="projects-grid" style={{ pointerEvents: 'auto' }}>
        {projects.map((proj, i) => (
          <div key={i} className="glass-panel project-card" style={{ perspective: '800px' }}>
            <div className="img-wrapper">
              <img src={proj.img} alt={proj.title} loading="lazy" />
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(8px)',
                padding: '0.3rem 0.8rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                color: 'var(--neon-cyan)',
                fontWeight: 600,
              }}>
                {proj.year}
              </div>
            </div>
            <div className="project-info">
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <div className="project-tech-tags" style={{ marginBottom: '1.2rem' }}>
                {proj.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                {proj.github && (
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--neon-cyan)', fontSize: '0.9rem', textDecoration: 'none', fontWeight: 600 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.5 6.5-7.16 0-1.46-.5-2.66-1.3-3.61.13-.32.56-1.7-.13-3.55 0 0-1.05-.33-3.4 1.2a11.9 11.9 0 0 0-6 0C7.29 2.22 6.24 2.55 6.24 2.55c-.69 1.85-.26 3.23-.13 3.55-.8.95-1.3 2.15-1.3 3.61 0 5.65 3.3 6.8 6.5 7.16A4.8 4.8 0 0 0 8 18v4"></path></svg>
                    Code
                  </a>
                )}
                {proj.live && (
                  <a href={proj.live} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--neon-purple)', fontSize: '0.9rem', textDecoration: 'none', fontWeight: 600 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
