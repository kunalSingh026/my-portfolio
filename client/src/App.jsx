import Hero from "./components/Hero";
import Cursor from "./components/Cursor";
import SideNav from "./components/SideNav";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact"; // <--- Import Contact

function App() {
  return (
    <div className="bg-[#E6D4FF]">
      <Cursor />
      <SideNav />

      {/* --- CONTENT --- */}
      <Hero />
      <Skills />
      <Projects />
      <Services />
      
      {/* 5. Contact Section (Dark Mode Finale) */}
      <Contact /> 
      
    </div>
  );
}

export default App;