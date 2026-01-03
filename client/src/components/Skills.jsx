import { motion } from "framer-motion";

// ... (Keep existing arrays and component exactly the same) ...
const skillsRow1 = ["React", "Node.js", "Django", "MongoDB", "MERN Stack", "Java", "Cloud Computing", "JavaScript"];
const skillsRow2 = ["Networking", "CyberSecurity", "Git", "GitHub", "SQLite", "C", "C++", "REST APIs"];

const SkillBadge = ({ name }) => (
  <div className="mx-2 md:mx-4 px-6 py-3 rounded-full bg-purple-50 border border-purple-100 text-purple-900 shadow-sm hover:scale-110 hover:shadow-md hover:bg-purple-100 transition-all cursor-default select-none">
    <h3 className="text-lg md:text-xl font-medium font-main whitespace-nowrap">{name}</h3>
  </div>
);

const Skills = () => {
  return (
    <div name="skills" className="w-full pt-32 pb-48 bg-white relative overflow-hidden flex flex-col justify-center">
      
      {/* Background Glow */}
      <div className="absolute top-[-50%] left-[50%] w-[600px] h-[600px] bg-purple-200 rounded-full blur-[120px] opacity-30 translate-x-[-50%] pointer-events-none" />

      {/* Content */}
      <div className="max-w-screen-lg mx-auto p-4 mb-16 text-center relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold font-main text-gray-800"
        >
          Technical <span className="text-purple-600">Arsenal</span>
        </motion.p>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-4 text-xl text-gray-500 font-main font-light"
        >
          The tools I use to bring ideas to life.
        </motion.p>
      </div>

      {/* Marquee Rows */}
      <div className="flex flex-col gap-8 relative z-10">
        <div className="flex overflow-hidden relative w-full mask-gradient">
          <motion.div className="flex min-w-full" animate={{ x: ["0%", "-100%"] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }}>
            {[...skillsRow1, ...skillsRow1, ...skillsRow1].map((skill, index) => <SkillBadge key={`row1-${index}`} name={skill} />)}
          </motion.div>
        </div>
        <div className="flex overflow-hidden relative w-full mask-gradient">
          <motion.div className="flex min-w-full" animate={{ x: ["-100%", "0%"] }} transition={{ repeat: Infinity, duration: 35, ease: "linear" }}>
            {[...skillsRow2, ...skillsRow2, ...skillsRow2].map((skill, index) => <SkillBadge key={`row2-${index}`} name={skill} />)}
          </motion.div>
        </div>
      </div>

      {/* --- WAVE DIVIDER (FIXED) --- */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0]">
        {/* Added 'rotate-180' here to make it a HILL instead of a VALLEY */}
        <svg 
            data-name="Layer 1" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="relative block w-[calc(100%+1.3px)] h-[100px] transform rotate-180 scale-x-[-1]"
        >
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#11071F"></path>
        </svg>
      </div>

    </div>
  );
};

export default Skills;