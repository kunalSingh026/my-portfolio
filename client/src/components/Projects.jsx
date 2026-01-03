import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// ... (Keep your projects array and ProjectCard component exactly the same) ...
const projects = [
  {
    id: 1,
    title: "Real-Time Chat App",
    category: "Full Stack (MERN)",
    description: "A cutting-edge chat application built with React, Node.js, and Socket.io for seamless real-time communication.",
    color: "from-yellow-400 via-orange-500 to-red-500", 
    shadow: "shadow-orange-500/20",
    btnColor: "bg-yellow-400 text-orange-900 hover:bg-yellow-300",
    github: "#", 
    live: "#"
  },
  {
    id: 2,
    title: "Movie Ticketing System",
    category: "Full Stack",
    description: "An innovative movie ticket booking platform featuring real-time seat selection and secure payment integration.",
    color: "from-cyan-300 via-cyan-500 to-blue-600",
    shadow: "shadow-cyan-500/20",
    btnColor: "bg-cyan-400 text-cyan-900 hover:bg-cyan-300",
    github: "#",
    live: "#"
  },
  {
    id: 3,
    title: "Code Review App",
    category: "Web3, Gemini",
    description: "A decentralized application enabling developers to submit and receive code reviews using blockchain technology.",
    color: "from-purple-500 via-purple-500 to-pink-500",
    shadow: "shadow-purple-500/20",
    btnColor: "bg-purple-300 text-purple-900 hover:bg-purple-200",
    github: "#",
    live: "#"
  }
];

const ProjectCard = ({ project }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="relative w-full md:w-[350px] h-[500px] group mx-auto"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-[20px] blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 transform rotate-6 scale-90 translate-y-4`} />
    <div className={`relative h-full w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-[20px] p-8 flex flex-col justify-between overflow-hidden shadow-2xl ${project.shadow}`}>
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      <div className="relative z-10">
        <h2 className="text-3xl font-bold text-white mb-2 font-main italic">{project.title}</h2>
        <p className="text-sm font-semibold text-gray-300 uppercase tracking-widest mb-6">{project.category}</p>
        <p className="text-gray-200 font-light leading-relaxed text-sm">{project.description}</p>
      </div>
      <div className="relative z-10 flex gap-4 mt-6">
        <a href={project.github} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-all hover:-translate-y-1"><FaGithub size={18} /> Code</a>
        <a href={project.live} className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-bold uppercase tracking-wide text-sm transition-transform transform hover:-translate-y-1 ${project.btnColor}`}><FaExternalLinkAlt size={14} /> Live</a>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <div name="projects" className="w-full min-h-screen bg-[#11071F] pt-32 pb-48 relative overflow-hidden flex items-center justify-center">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 font-main">Featured Projects</h2>
          <p className="text-gray-400 font-light text-lg">High-performance interfaces with a neon touch.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {projects.map((project) => ( <ProjectCard key={project.id} project={project} /> ))}
        </div>
      </div>

      {/* --- THE FIX: Clean Wave Divider --- */}
      {/* This SVG sits at the bottom and is colored the same as the Services section (#F5F5F7) */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px] transform rotate-180">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#F5F5F7"></path>
        </svg>
      </div>

    </div>
  );
};

export default Projects;