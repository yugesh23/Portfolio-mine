import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    title: '1st Prize — Paper Presentation',
    venue: 'MVR College of Engineering',
    year: '2025',
    icon: <Award size={48} color="var(--neon-cyan)" />,
  },
  {
    title: '1st Prize — Logo Design Competition',
    venue: 'Chalapathi Institute of Engg & Tech',
    year: '2025',
    icon: <Award size={48} color="var(--neon-purple)" />,
  },
  {
    title: '2nd Prize — Paper Presentation',
    venue: 'PB Siddhartha College of Arts & Science',
    year: '2025',
    icon: <Award size={48} color="var(--neon-pink)" />,
  },
  {
    title: 'Research Paper Publication',
    venue: 'Taylor & Francis (International Journal)',
    desc: 'Co-Author. Topic: "A Comprehensive Review on Machine Learning Approaches for Intrusion Detection."',
    link: 'https://doi.org/10.1080/example',
    year: '2025',
    icon: <BookOpen size={48} color="var(--neon-green)" />,
  },
  {
    title: 'Smart India Hackathon (SIH)',
    venue: 'Finalist - Internal Round',
    year: '2024',
    icon: <Award size={48} color="var(--neon-cyan)" />,
  },
];

export default function Achievements() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.achv-header > *', {
        y: 40,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.achv-header',
          start: 'top 85%',
        },
      });

      gsap.fromTo('.achievement-card', {
        scale: 0.7,
        opacity: 0,
        y: 40,
      }, {
        scale: 1,
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'elastic.out(1, 0.6)',
        scrollTrigger: {
          trigger: '.achievements-grid',
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-container" id="achievements" ref={sectionRef}>
      <div className="achv-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p className="section-label" style={{ paddingLeft: 0 }}>Recognition</p>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          Awards & <span className="text-gradient-warm">Achievements</span>
        </h2>
        <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
          Milestones and wins that fuel my passion.
        </p>
      </div>

      <div className="achievements-grid" style={{ pointerEvents: 'auto' }}>
        {achievements.map((achv, i) => (
          <div key={i} className="glass-panel achievement-card">
            <div className="icon-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {achv.icon}
            </div>
            <h3>{achv.title}</h3>
            <p style={{ margin: '0.5rem 0' }}>{achv.venue}</p>
            {achv.desc && <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', lineHeight: '1.4' }}>{achv.desc}</p>}
            {achv.link && (
              <a href={achv.link} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--neon-green)', fontSize: '0.85rem', textDecoration: 'none', justifyContent: 'center', marginTop: '0.5rem' }}>
                View DOI <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
            )}
            <span className="year-badge">{achv.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
