import React, { useRef, useLayoutEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Sparkles, Environment, Sphere, Box, Torus } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function SceneElements() {
  const sphereRef = useRef(null);
  const boxRef = useRef(null);
  const torusRef = useRef(null);
  const groupRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          // Animate the entire group upwards and rotate as we scroll
          if (groupRef.current) {
            groupRef.current.position.y = progress * 12; // Move up
            groupRef.current.rotation.y = progress * Math.PI * 2;
          }
          if (boxRef.current) {
             boxRef.current.rotation.x = progress * Math.PI * 4;
             boxRef.current.rotation.y = progress * Math.PI * 4;
          }
          if (torusRef.current) {
             torusRef.current.rotation.z = progress * Math.PI * 4;
          }
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 10, 5]} intensity={2} color="#00f3ff" />
      <directionalLight position={[-5, -10, -5]} intensity={2} color="#bd00ff" />
      
      {/* Studio lighting environment for beautiful glass rendering */}
      <Environment preset="city" />

      {/* Subtle particle system: Neon Stars/Nodes */}
      <Sparkles count={1000} scale={20} size={1.5} speed={0.4} opacity={0.3} color="#00f3ff" />

      <group ref={groupRef}>
        {/* Glassmorphism Sphere (Hero Section) */}
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere ref={sphereRef} args={[1.5, 64, 64]} position={[3, 1, -2]}>
            <meshPhysicalMaterial 
              roughness={0.1} 
              transmission={1} 
              thickness={2} 
              envMapIntensity={3} 
              clearcoat={1} 
              color="#00f3ff" 
            />
          </Sphere>
        </Float>

        {/* Tech Rotating Cube (About Section) */}
        <Float speed={3} rotationIntensity={2} floatIntensity={1}>
          <Box ref={boxRef} args={[1.5, 1.5, 1.5]} position={[-5, -6, -6]}>
            <meshStandardMaterial 
              color="#050505" 
              roughness={0.2} 
              metalness={0.9} 
              emissive="#bd00ff"
              emissiveIntensity={0.5}
              wireframe={true}
            />
          </Box>
        </Float>

        {/* Network Torus/Ring (Projects Section) */}
        <Float speed={1.5} rotationIntensity={2} floatIntensity={2}>
          <Torus ref={torusRef} args={[2.5, 0.2, 16, 100]} position={[2, -13, -5]}>
            <meshStandardMaterial 
              color="#050505" 
              roughness={0.3} 
              metalness={0.8} 
              emissive="#00f3ff"
              emissiveIntensity={0.4}
              wireframe={true}
            />
          </Torus>
        </Float>
      </group>
    </>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
      <SceneElements />
    </Canvas>
  );
}
