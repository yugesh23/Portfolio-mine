import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    date: '2025 · Remote',
    role: 'Cybersecurity Internship',
    company: 'Uptoskills',
    desc: 'Performed comprehensive software testing and quality assurance. Identified bugs and edge cases to ensure robust application performance in controlled environments.',
  },
  {
    date: '2024 · Remote',
    role: 'Full Stack Developer Intern',
    company: 'Intrnforte',
    desc: 'Developed responsive web interfaces using HTML, CSS, Bootstrap, and React.js. Worked with MySQL/MongoDB backends and collaborated using Git for version control and project management.',
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.exp-header > *', {
        y: 40,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.exp-header',
          start: 'top 85%',
        },
      });

      gsap.fromTo('.timeline-item', {
        x: -50,
        opacity: 0,
      }, {
        x: 0,
        opacity: 1,
        stagger: 0.25,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-container" id="experience" ref={sectionRef}>
      <div className="exp-header">
        <p className="section-label">Career</p>
        <h2 className="section-title">
          Work <span className="text-gradient">Experience</span>
        </h2>
        <p className="section-subtitle">
          Growing through real-world roles in software testing and full-stack development.
        </p>
      </div>

      <div className="timeline" style={{ maxWidth: '700px', pointerEvents: 'auto' }}>
        {experiences.map((exp, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-date">{exp.date}</div>
            <div className="timeline-role">{exp.role}</div>
            <div className="timeline-company">{exp.company}</div>
            <p className="timeline-desc">{exp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
