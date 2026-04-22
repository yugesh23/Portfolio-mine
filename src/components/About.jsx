import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Globe, Cpu, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Languages',
    icon: <Terminal size={28} />,
    skills: ['C', 'Python', 'JavaScript', 'HTML/CSS'],
    color: 'var(--neon-cyan)',
  },
  {
    title: 'Frameworks & Libraries',
    icon: <Code2 size={28} />,
    skills: ['React.js', 'Node.js', 'Bootstrap'],
    color: 'var(--neon-purple)',
  },
  {
    title: 'Cloud & Databases',
    icon: <Database size={28} />,
    skills: ['MySQL', 'MongoDB', 'AWS', 'Docker'],
    color: 'var(--neon-cyan)',
  },
  {
    title: 'Dev & Design Tools',
    icon: <Cpu size={28} />,
    skills: ['Git', 'VS Code', 'Linux', 'Figma'],
    color: 'var(--neon-purple)',
  },
  {
    title: 'Interests',
    icon: <Globe size={28} />,
    skills: ['DevOps', 'Software Testing', 'System Design'],
    color: 'var(--neon-green)',
  },
];

export default function About() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-header > *', {
        y: 50,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-header',
          start: 'top 85%',
        },
      });

      gsap.fromTo('.skill-card', {
        y: 60,
        opacity: 0,
        scale: 0.9,
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.1,
        duration: 0.7,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-container" id="about" ref={containerRef}>
      <div className="about-header" style={{ marginBottom: '3rem' }}>
        <p className="section-label">Skills & Expertise</p>
        <h2 className="section-title">
          My <span className="text-gradient">Tech Arsenal</span>
        </h2>
        <p className="section-subtitle">
          From full-stack development to DevOps — here's everything in my toolkit.
        </p>
      </div>

      <div className="skills-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        pointerEvents: 'auto',
      }}>
        {skillCategories.map((cat, i) => (
          <div
            key={i}
            className="glass-panel skill-card"
            style={{ padding: '1.8rem' }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              marginBottom: '1.2rem',
              color: cat.color,
            }}>
              {cat.icon}
              <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>{cat.title}</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {cat.skills.map((skill) => (
                <span key={skill} className="pill">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Soft Skills */}
      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
          Soft Skills
        </h3>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          {['Problem Solving', 'Analytical Thinking', 'Team Collaboration', 'Adaptability'].map(s => (
            <span key={s} className="pill" style={{ background: 'rgba(189, 0, 255, 0.08)', borderColor: 'rgba(189, 0, 255, 0.2)', color: 'var(--neon-purple)' }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
