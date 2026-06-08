"use client";

import { useEffect, useRef } from "react";

interface Pulse {
  element: HTMLDivElement;
  startTime: number;
  duration: number;
  path: { startX: number; startY: number; endX: number; endY: number };
}

export default function PidVisualization() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pulsesRef = useRef<Pulse[]>([]);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const pathOptions = [
      { startX: 15, startY: 50, endX: 75, endY: 50 },
      { startX: 35, startY: 20, endX: 35, endY: 80 },
      { startX: 75, startY: 20, endX: 75, endY: 80 },
    ];

    const colors = ['#FF3B30', '#0066FF', '#20C997'];

    const createPulse = () => {
      const path = pathOptions[Math.floor(Math.random() * pathOptions.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const duration = 2000 + Math.random() * 2000;

      const pulse = document.createElement("div");
      pulse.style.position = "absolute";
      pulse.style.width = "12px";
      pulse.style.height = "12px";
      pulse.style.borderRadius = "50%";
      pulse.style.backgroundColor = color;
      pulse.style.boxShadow = `0 0 15px ${color}80`;
      pulse.style.zIndex = "3";
      pulse.style.left = `${path.startX}%`;
      pulse.style.top = `${path.startY}%`;

      container.appendChild(pulse);

      const pulseData: Pulse = {
        element: pulse,
        startTime: Date.now(),
        duration,
        path,
      };

      pulsesRef.current.push(pulseData);
    };

    // Create initial pulses
    for (let i = 0; i < 5; i++) {
      setTimeout(createPulse, i * 200);
    }

    const interval = setInterval(createPulse, 500);

    const animate = () => {
      const now = Date.now();
      
      pulsesRef.current = pulsesRef.current.filter((pulse) => {
        const elapsed = now - pulse.startTime;
        const progress = elapsed / pulse.duration;

        if (progress >= 1) {
          if (pulse.element.parentNode) {
            pulse.element.parentNode.removeChild(pulse.element);
          }
          return false;
        }

        const currentX = pulse.path.startX + (pulse.path.endX - pulse.path.startX) * progress;
        const currentY = pulse.path.startY + (pulse.path.endY - pulse.path.startY) * progress;
        
        pulse.element.style.left = `${currentX}%`;
        pulse.element.style.top = `${currentY}%`;
        pulse.element.style.opacity = `${1 - progress}`;

        return true;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animationFrameRef.current);
      pulsesRef.current.forEach((pulse) => {
        if (pulse.element.parentNode) {
          pulse.element.parentNode.removeChild(pulse.element);
        }
      });
      pulsesRef.current = [];
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-72 max-w-4xl mx-auto mt-16">
      {/* Static Nodes */}
      <div className="absolute w-6 h-6 rounded-full z-10" 
           style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)', top: '50%', left: '15%', animation: 'pulse 2s infinite' }} />
      <div className="absolute w-6 h-6 rounded-full z-10" 
           style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)', top: '20%', left: '35%', animation: 'pulse 2s infinite 0.3s' }} />
      <div className="absolute w-6 h-6 rounded-full z-10" 
           style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)', top: '80%', left: '35%', animation: 'pulse 2s infinite 0.6s' }} />
      <div className="absolute w-6 h-6 rounded-full z-10" 
           style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)', top: '50%', left: '55%', animation: 'pulse 2s infinite 0.9s' }} />
      <div className="absolute w-6 h-6 rounded-full z-10" 
           style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)', top: '20%', left: '75%', animation: 'pulse 2s infinite 1.2s' }} />
      <div className="absolute w-6 h-6 rounded-full z-10" 
           style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 0 20px rgba(255, 59, 48, 0.7)', top: '80%', left: '75%', animation: 'pulse 2s infinite 1.5s' }} />

      {/* Connection Lines */}
      <div className="absolute h-0.5 opacity-70" style={{ width: '20%', top: '50%', left: '15%', background: 'linear-gradient(90deg, #FF3B30, #FF6258)' }} />
      <div className="absolute w-0.5 opacity-70" style={{ height: '60%', top: '20%', left: '35%', background: 'linear-gradient(180deg, #FF3B30, #FF6258)' }} />
      <div className="absolute w-0.5 opacity-70" style={{ height: '60%', top: '50%', left: '35%', background: 'linear-gradient(180deg, #FF6258, #FF3B30)' }} />
      <div className="absolute h-0.5 opacity-70" style={{ width: '20%', top: '50%', left: '55%', background: 'linear-gradient(90deg, #FF3B30, #FF6258)' }} />
      <div className="absolute w-0.5 opacity-70" style={{ height: '60%', top: '20%', left: '75%', background: 'linear-gradient(180deg, #FF3B30, #FF6258)' }} />
      <div className="absolute w-0.5 opacity-70" style={{ height: '60%', top: '50%', left: '75%', background: 'linear-gradient(180deg, #FF6258, #FF3B30)' }} />
    </div>
  );
}