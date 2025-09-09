import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-black text-white">
   
      <motion.h2
        className="text-4xl font-bold mb-8 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Get in Touch
      </motion.h2>

      
      <motion.p
        className="text-center mb-12 max-w-2xl mx-auto text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Have a question or want to work together? Fill out the form below and we'll get back to you via email.
      </motion.p>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">
  
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p><strong>Address:</strong> Killa no-11, IMT Manesar, Sector-8, Gurugram, Haryana.</p>
          <p><strong>Landmark:</strong> DRI innovative air solution.</p>
          <p><strong>Pincode:</strong>122001</p>
          <p><strong>Email:</strong> info@amoha.asia</p>
          <p><strong>Phone:</strong> +91 8087249313</p>


          <div className="flex space-x-3 h-9">
         <a href="https://in.linkedin.com/"
         target="_blank" 
         rel="noopener noreferrer" 
         className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition">
          <FaLinkedinIn size={18}/>
          </a>
                    <a href="https://x.com/" 
                    target="_blank"
                     rel="noopener noreferrer" 
                     className="bg-sky-500 text-white p-2 rounded-full hover:bg-sky-600 transition">
                      <FaTwitter size={18} />
                      </a>
                    <a href="https://www.facebook.com/?_rdr" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition">
                      <FaFacebookF size={18} />
                      </a>
                       <a href="https://www.instagram.com/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-red-400 text-white p-2 rounded-full hover:bg-red-500 transition">
                      <FaInstagram size={18} />
                      </a>
                    
                  </div>

        </motion.div>

        <motion.form
          action="https://formspree.io/f/mblawjby" 
          method="POST"
          className="space-y-4 bg-gray-900 p-6 rounded-xl shadow-lg"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <input 
            type="text"
            name="name"
            required
            className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
            placeholder="Your Name" 
          />
          <input 
            type="email"
            name="email"
            required
            className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
            placeholder="Email" 
          />
          <textarea 
            name="message"
            required
            className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
            placeholder="Message" 
            rows={4} 
          />
          <button 
            type="submit"
            className="w-full py-3 bg-orange-500 rounded text-white font-semibold hover:bg-orange-600 hover:scale-105 transform transition"
          >
            Send Message
          </button>
        </motion.form>

        
      </div>
    </section>
  );
}
