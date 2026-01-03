import { motion } from 'framer-motion';
import { Link } from 'react-scroll'; // We will install this in a second

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const SideNav = () => {
  return (
    <div className="fixed right-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-6 z-50">
      {sections.map((section) => (
        <Link
          key={section.id}
          to={section.id}
          smooth={true}
          duration={500}
          spy={true} // This makes it "light up" when you are in that section
          className="group flex items-center justify-end cursor-pointer"
          activeClass="active-nav"
        >
          {/* Label (Hidden by default, shows on hover or active) */}
          <span className="text-sm font-main mr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-gray-800 hidden md:block">
            {section.label}
          </span>

          {/* The "Line" */}
          <div className="w-8 h-[2px] bg-gray-400 transition-all duration-300 group-hover:w-12 group-hover:bg-black nav-line"></div>
        </Link>
      ))}
    </div>
  );
};

export default SideNav;