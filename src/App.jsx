import React, { useEffect, useRef } from 'react';
import Scene from './components/Scene';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhotoReveal from './components/PhotoReveal';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const progressRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    // Scroll progress bar
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });

    // Custom cursor glow follow - Optimized using quickTo
    const xTo = gsap.quickTo(cursorRef.current, "x", {duration: 0.8, ease: "power2.out"});
    const yTo = gsap.quickTo(cursorRef.current, "y", {duration: 0.8, ease: "power2.out"});
    
    const handleMouse = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener('mousemove', handleMouse);

    // Global Floating Image Animation
    const globalImg = document.querySelector('.global-img');
    const target = document.getElementById('photo-target');

    if (globalImg && target) {
      // Add will-change to hint the browser for performance optimization
      globalImg.style.willChange = 'transform, width, height';

      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: target,
          start: 'top bottom', // target enters screen
          end: 'center center', // target in exact center
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      tl.to(globalImg, {
        x: () => target.getBoundingClientRect().left - 20,
        y: () => (window.innerHeight / 2) - (target.getBoundingClientRect().height / 2) - 20,
        scaleX: () => target.getBoundingClientRect().width / 60,
        scaleY: () => target.getBoundingClientRect().height / 60,
        transformOrigin: 'top left',
        borderRadius: '5px', // 5px * ~5 scale = ~25px visual border radius
        ease: 'power2.inOut'
      })
      .to(globalImg, { opacity: 0, duration: 0.1 })
      .to('.target-img', { opacity: 1, duration: 0.1 }, '<');
    }

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
      {/* Scroll progress bar */}
      <div className="scroll-progress" ref={progressRef}></div>

      {/* Custom cursor glow */}
      <div className="cursor-glow" ref={cursorRef}></div>

      {/* Global Floating Profile Image */}
      <img
        className="global-img"
        src="/images/profile.png"
        alt="Profile Avatar"
        style={{
          position: 'fixed',
          top: '20px',
          left: '20px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          objectFit: 'cover',
          zIndex: 1100,
          boxShadow: '0 0 20px rgba(0, 243, 255, 0.4)',
          border: '2px solid rgba(0, 243, 255, 0.8)',
          pointerEvents: 'none'
        }}
      />

      {/* Fixed 3D canvas */}
      <div className="canvas-container">
        <Scene />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Scrollable UI */}
      <div className="ui-layer">
        <Hero />
        <About />
        <Experience />
        <PhotoReveal />
        <Projects />
        <Achievements />
        <Contact />

        <footer className="footer">
          <p>© 2025 Hari Sai Yugesh. Crafted with passion & code.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
