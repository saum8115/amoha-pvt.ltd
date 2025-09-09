import React from "react";
import { motion } from "framer-motion";
import { FaSearch, FaPencilRuler, FaCogs, FaToolbox, FaCheckCircle } from "react-icons/fa";

const steps = [
  { title: "Pre Study", desc: "Initial analysis and research for your product.", icon: <FaSearch /> },
  { title: "Concept Design", desc: "Sketching and creating 3D concepts using CAD tools.", icon: <FaPencilRuler /> },
  { title: "Mold Flow", desc: "Simulation and validation of mold flow for plastic injection.", icon: <FaCogs /> },
  { title: "Tool Trials", desc: "Testing molds and tools before mass production.", icon: <FaToolbox /> },
  { title: "PPAP Approval", desc: "Production Part Approval Process to ensure quality.", icon: <FaCheckCircle /> },
];


const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3, 
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Process() {
  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Design & Manufacturing Process</h2>
        <p className="mb-12 text-gray-700 max-w-2xl mx-auto">
          Our structured approach ensures quality, efficiency, and timely delivery at every stage of your product development.
        </p>

        <motion.ol
          className="space-y-16 relative"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }} 
        >
       
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-orange-300 h-full"></div>

          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={item}
              className="relative flex flex-col md:flex-row md:items-center md:justify-between"
            >
            
              <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white text-xl shadow-lg hover:scale-110 transition">
                {step.icon}
              </div>

        
              <div
                className={`mt-12 md:mt-0 md:w-5/12 px-6 py-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2
                ${i % 2 === 0 ? "md:ml-auto text-left" : "md:mr-auto text-right"}`}
              >
                <h3 className="text-2xl font-bold mb-2 group-hover:text-orange-500 transition">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
