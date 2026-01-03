import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    // --- PASTE YOUR KEYS BELOW ---
    emailjs.sendForm(
      'service_2pyejph',    // STEP 1: Paste Service ID here (e.g., 'service_x9s8f7d')
      'template_z08hpcf',   // STEP 2: Paste Template ID here (e.g., 'template_a8d7f6g')
      form.current,
      'sPoXhaxM-HEQjcB5N'   // STEP 3: This Public Key looks correct! Keep it.
    )
    .then((result) => {
        console.log(result.text);
        alert("Message Sent Successfully!");
        setLoading(false);
        e.target.reset(); // Clears the form after sending
    }, (error) => {
        console.log(error.text);
        alert("Failed to send message. Please try again.");
        setLoading(false);
    });
  };

  return (
    <div name="contact" className="w-full min-h-screen bg-[#050505] text-white relative overflow-hidden flex items-center justify-center py-20">
      
      {/* Background Glows */}
      <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-purple-700/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-blue-700/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* --- LEFT SIDE: INFO --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <p className="text-purple-400 font-bold tracking-widest uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="text-5xl md:text-7xl font-bold font-main leading-tight mb-6">
            Let's build something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              legendary.
            </span>
          </h1>
          <p className="text-gray-400 text-lg font-light max-w-md mb-10">
            I'm currently looking for internships and new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-purple-600 hover:border-purple-600 transition-all hover:scale-110 group">
              <FaLinkedin size={20} className="text-gray-300 group-hover:text-white" />
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gray-700 hover:border-gray-700 transition-all hover:scale-110 group">
              <FaGithub size={20} className="text-gray-300 group-hover:text-white" />
            </a>
            <a href="mailto:your.email@example.com" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all hover:scale-110 group">
              <FaEnvelope size={20} className="text-gray-300 group-hover:text-white" />
            </a>
          </div>
        </motion.div>

        {/* --- RIGHT SIDE: FORM --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* NOTICE: No 'action' link here. It uses onSubmit only. */}
          <form 
            ref={form} 
            onSubmit={sendEmail}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500" />

            <h3 className="text-2xl text-white font-bold mb-8">Send me a message</h3>

            <div className="flex flex-col gap-6">
              {/* Name */}
              <div className="relative group">
                <input 
                  type="text" 
                  name="name" 
                  required
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-transparent peer" 
                  placeholder="Name"
                />
                <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-purple-400">
                  Your Name
                </label>
              </div>

              {/* Email */}
              <div className="relative group">
                <input 
                  type="email" 
                  name="email" 
                  required
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-transparent peer" 
                  placeholder="Email"
                />
                <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-purple-400">
                  Your Email
                </label>
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea 
                  name="message" 
                  rows="4"
                  required
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-transparent peer resize-none" 
                  placeholder="Message"
                ></textarea>
                <label className="absolute left-0 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-purple-400">
                  Your Message
                </label>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={loading}
                className="mt-4 w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"} 
                {!loading && <FaPaperPlane />}
              </button>
            </div>
          </form>
        </motion.div>

      </div>
      
      {/* Footer Text */}
      <div className="absolute bottom-4 text-center w-full text-gray-600 text-sm">
        <p>© 2026 Kunal. Developed with ❤️ & React.</p>
      </div>

    </div>
  );
};

export default Contact;