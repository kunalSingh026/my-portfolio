import { useState } from 'react';
import { Link } from 'react-scroll'; // CHANGED: Imports from react-scroll now
import { FaBars, FaTimes, FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  // State to handle mobile menu (open/close)
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <div className="fixed w-full h-[80px] flex justify-between items-center px-4 bg-[#0a192f] text-gray-300 z-50 shadow-lg">
      
      {/* 1. Logo - Scrolls to Top */}
      <div>
        <h1 className="text-3xl font-bold text-pink-600 cursor-pointer">
            <Link to="home" smooth={true} duration={500}>PORTFOLIO</Link>
        </h1>
      </div>

      {/* 2. Desktop Menu */}
      <ul className="hidden md:flex gap-x-8 text-lg font-main">
        <li className="hover:text-pink-600 transition duration-300 cursor-pointer">
            <Link to="home" smooth={true} duration={500}>Home</Link>
        </li>
        <li className="hover:text-pink-600 transition duration-300 cursor-pointer">
            <Link to="skills" smooth={true} duration={500} offset={-80}>Skills</Link>
        </li>
        <li className="hover:text-pink-600 transition duration-300 cursor-pointer">
            <Link to="projects" smooth={true} duration={500} offset={-80}>Projects</Link>
        </li>
        <li className="hover:text-pink-600 transition duration-300 cursor-pointer">
            <Link to="services" smooth={true} duration={500} offset={-80}>Services</Link>
        </li>
        <li className="hover:text-pink-600 transition duration-300 cursor-pointer">
            <Link to="contact" smooth={true} duration={500} offset={-80}>Contact</Link>
        </li>
      </ul>

      {/* 3. Hamburger Icon (Mobile) */}
      <div onClick={handleClick} className="md:hidden z-10 cursor-pointer">
        {!nav ? <FaBars size={25} /> : <FaTimes size={25} />}
      </div>

      {/* 4. Mobile Menu (Overlay) */}
      <ul className={!nav ? 'hidden' : 'absolute top-0 left-0 w-full h-screen bg-[#0a192f] flex flex-col justify-center items-center'}>
        <li className="py-6 text-4xl hover:text-pink-600">
            <Link onClick={handleClick} to="home" smooth={true} duration={500}>Home</Link>
        </li>
        <li className="py-6 text-4xl hover:text-pink-600">
            <Link onClick={handleClick} to="skills" smooth={true} duration={500}>Skills</Link>
        </li>
        <li className="py-6 text-4xl hover:text-pink-600">
            <Link onClick={handleClick} to="projects" smooth={true} duration={500}>Projects</Link>
        </li>
        <li className="py-6 text-4xl hover:text-pink-600">
            <Link onClick={handleClick} to="services" smooth={true} duration={500}>Services</Link>
        </li>
        <li className="py-6 text-4xl hover:text-pink-600">
            <Link onClick={handleClick} to="contact" smooth={true} duration={500}>Contact</Link>
        </li>
      </ul>

      {/* 5. Social Icons (Fixed Left) */}
      <div className="hidden lg:flex fixed flex-col top-[35%] left-0">
        <ul>
          <li className="w-[160px] h-[60px] flex justify-between items-center ml-[-100px] hover:ml-[-10px] duration-300 bg-blue-600 px-4 rounded-r-md">
            <a className="flex justify-between items-center w-full text-gray-300" href="/">
              LinkedIn <FaLinkedin size={30} />
            </a>
          </li>
          <li className="w-[160px] h-[60px] flex justify-between items-center ml-[-100px] hover:ml-[-10px] duration-300 bg-[#333333] px-4 rounded-r-md">
            <a className="flex justify-between items-center w-full text-gray-300" href="/">
              Github <FaGithub size={30} />
            </a>
          </li>
        </ul>
      </div>

    </div>
  );
};

export default Navbar;