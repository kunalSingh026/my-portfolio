import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div 
      name="home" 
      // Changed: Added 'hero-aurora' class here
      className="w-full h-screen hero-aurora flex items-center justify-center" 
    >
      {/* --- BACKGROUND BLOBS --- */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      {/* --- CONTENT --- */}
      
      {/* 1. Top Left Text */}
      <motion.div 
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-20 left-10 md:left-24 z-10"
      >
        <h2 className="text-4xl md:text-6xl font-main font-bold text-gray-800 leading-tight">
          Creative <br /> Developer
        </h2>
        <p className="mt-4 text-xl text-gray-600 font-main font-light">
          Turning ideas into code.
        </p>
      </motion.div>

      {/* 2. Bottom Left Signature */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-20 left-10 md:left-24 z-10"
      >
        <p className="text-sm text-gray-500 font-main mb-2 tracking-wide uppercase">Developed by</p>
        <h1 className="text-6xl md:text-8xl font-signature text-black rotate-[-5deg]">
          Kunal.
        </h1>
      </motion.div>
      
    </div>
  );
};

export default Hero;