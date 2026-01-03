import { motion } from "framer-motion";
import { FaCode, FaServer, FaBrain, FaLayerGroup } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Full Stack Development",
    icon: <FaCode />,
    desc: "Building robust, scalable web applications from scratch. I handle both the frontend beauty and backend logic using the MERN stack and Django.",
    tags: ["React", "Django", "Node.js", "Tailwind"]
  },
  {
    id: 2,
    title: "UI UX Design",
    icon: <FaLayerGroup />,
    desc: "Crafting intuitive and engaging user interfaces. I focus on user-centered design principles to create seamless digital experiences.",
    tags: ["Figma", "Canva", "WixStudio", "Prototyping", "User Research"]
  },
  {
    id: 3,
    title: "Web3 & Blockchain",
    icon: <FaLayerGroup />,
    desc: "Developing decentralized applications (DApps) and smart contracts. I focus on secure, transparent, and efficient blockchain solutions.",
    tags: ["Solidity", "Web3.js", "Smart Contracts", "DeFi"]
  },
  {
    id: 4,
    title: "Backend Architecture",
    icon: <FaServer />,
    desc: "Designing the invisible backbone. I create secure APIs, manage databases (SQL/NoSQL), and ensure your server runs 24/7.",
    tags: ["REST APIs", "PostgreSQL", "MongoDB", "AWS"]
  }
];

const ServiceCard = ({ service }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: service.id * 0.1 }}
    className="bg-white/40 backdrop-blur-lg border border-white/50 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:bg-white/60 transition-all duration-300 group cursor-default"
  >
    {/* Icon Bubble */}
    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-purple-600 text-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-sm">
      {service.icon}
    </div>

    {/* Title & Desc */}
    <h3 className="text-2xl font-bold text-gray-800 mb-3 font-main group-hover:text-purple-700 transition-colors">
      {service.title}
    </h3>
    <p className="text-gray-600 leading-relaxed font-light mb-6">
      {service.desc}
    </p>

    {/* Tags */}
    <div className="flex flex-wrap gap-2">
      {service.tags.map((tag, idx) => (
        <span key={idx} className="text-xs font-semibold px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
          #{tag}
        </span>
      ))}
    </div>
  </motion.div>
);

const Services = () => {
  return (
    <div name="services" className="w-full min-h-screen relative bg-[#F5F5F7] py-32 overflow-hidden flex items-center justify-center">
      
      {/* --- Dynamic Background Mesh --- */}
      {/* Large Purple Blob */}
      <motion.div 
        animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-200 rounded-full blur-[120px] opacity-50 pointer-events-none"
      />
      {/* Large Blue Blob */}
      <motion.div 
        animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-200 rounded-full blur-[120px] opacity-50 pointer-events-none"
      />

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-purple-600 font-bold tracking-widest uppercase mb-2"
          >
            What I Offer
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold font-main text-gray-800"
          >
            Design. Build. <span className="text-purple-600">Scale.</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>



      </div>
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

export default Services;