import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MouseFollowGlow = () => {
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(-150);
  const mouseY = useMotionValue(-150);
  
  // Motion values to animate opacity & scale directly in CSS/transform layers
  const glowOpacity = useMotionValue(0.02);
  const glowScale = useMotionValue(1);

  // Smooth springs for cursor coordinates with soft lag
  const springConfig = { stiffness: 65, damping: 26, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Smooth springs for dynamic brightness and scale transitions
  const smoothOpacity = useSpring(glowOpacity, { stiffness: 90, damping: 22 });
  const smoothScale = useSpring(glowScale, { stiffness: 85, damping: 20 });

  const moveTimeoutRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Offset by half dimensions (150px) to center the 300px glow circle on cursor
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);

      // Detect if hover is over interactive nodes (buttons, links, inputs, cards, or media)
      const isOverInteractive = e.target.closest(
        'a, button, select, input, textarea, [role="button"], .glass-card-hover, img, video, .cursor-pointer'
      );

      if (isOverInteractive) {
        setHovered(true);
        glowScale.set(1.4);
        glowOpacity.set(0.24); // Boost brightness over interactive content
      } else {
        setHovered(false);
        glowScale.set(1);
        glowOpacity.set(0.14); // Standard active opacity
      }

      // Reset cursor inactivity timer. Fades down after 1s of zero movement.
      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
      moveTimeoutRef.current = setTimeout(() => {
        glowOpacity.set(0.02); // Soft ambient sleep state
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (moveTimeoutRef.current) clearTimeout(moveTimeoutRef.current);
    };
  }, [mouseX, mouseY, hovered]);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-30 hidden md:block"
      style={{
        left: smoothX,
        top: smoothY,
        width: 300,
        height: 300,
        scale: smoothScale,
        opacity: smoothOpacity,
      }}
    >
      {/* Soft luxurious golden amber-to-purple radial glow spotlight */}
      <div 
        className="w-full h-full rounded-full blur-[80px]"
        style={{
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.95) 0%, rgba(249, 115, 22, 0.5) 30%, rgba(139, 92, 246, 0.15) 65%, rgba(0, 0, 0, 0) 100%)',
        }}
      />
    </motion.div>
  );
};

export default MouseFollowGlow;
