import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Cursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  // 1. Track the raw mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // 2. PHYSICS CONFIGURATION
  // stiffness: 150 (Lower = more delay/lag. Default was 200)
  // damping: 20 (Controls the slide. Lower = more slide)
  const springConfig = { damping: 20, stiffness: 150 };
  
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* 1. The Large Fluid Circle (Lags behind) */}
      <motion.div
        // Changed w-8/h-8 to w-16/h-16 (64px) for a bigger presence
        className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[9999]"
        style={{
          translateX: cursorX, 
          translateY: cursorY, 
          x: "-50%",
          y: "-50%",
          backgroundColor: isHovered ? "white" : "transparent", // Transparent normally so it doesn't block text
          border: "1px solid rgba(0,0,0, 0.5)", // Subtle border to see the size
          backdropFilter: "blur(2px)", // Optional: blurs what's behind it slightly
          mixBlendMode: "difference" 
        }}
        animate={{
          scale: isHovered ? 1.5 : 1, // Adjusted scale since base size is bigger
          backgroundColor: isHovered ? "white" : "black", // Turns solid on hover
          opacity: 0.8
        }}
      />
      
      {/* 2. The Small Center Dot (Stays sharp/instant for precision) */}
      <motion.div 
         className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
         style={{
            translateX: mouseX, 
            translateY: mouseY, 
            x: "-50%",
            y: "-50%"
         }}
      />
    </>
  );
};

export default Cursor;