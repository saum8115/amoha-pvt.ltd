import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import hero1 from "../assets/banner-1.jpg";
import hero2 from "../assets/banner-2.jpg";
import hero3 from "../assets/banner-3.jpg";
import hero4 from "../assets/banner-4.jpg";
import hero5 from "../assets/banner-5.jpg";

export default function Hero() {
 
  const slides = [
    {
      img: hero1,
      title: "AMOHA Automotives Pvt. Ltd.",
      desc: "One-stop solution for plastic product design, tool/mold design and manufacturing.",
    },
    {
      img: hero2,
      title: "Innovative Engineering",
      desc: "Delivering excellence in product development with cutting-edge technology.",
    },
    {
      img: hero3,
      title: "Trusted by Industry Leaders",
      desc: "Providing end-to-end solutions for global automotive and manufacturing brands.",
    },
     {
      img: hero4,
      title: "Trusted by Industry Leaders",
      desc: "Providing end-to-end solutions for global automotive and manufacturing brands.",
    },
     {
      img: hero5,
      title: "Trusted by Industry Leaders",
      desc: "Providing end-to-end solutions for global automotive and manufacturing brands.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative w-full h-screen overflow-hidden">

      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.img})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentIndex === index ? 1 : 0 }}
            transition={{ duration: 1.5 }}
          />
        ))}
      </div>

    
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70 z-10"></div>


      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <motion.h1
          key={slides[currentIndex].title}
          className="text-4xl md:text-6xl font-extrabold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {slides[currentIndex].title}
        </motion.h1>

        <motion.p
          key={slides[currentIndex].desc}
          className="text-lg md:text-xl mb-6 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {slides[currentIndex].desc}
        </motion.p>

        <Link
          to="services"
          smooth={true}
          duration={700}
          offset={-70}
          className="inline-block mt-4 px-8 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition cursor-pointer"
        >
          Our Services
        </Link>
      </div>

      <Link
        to="services"
        smooth={true}
        duration={700}
        offset={-70}
        className="absolute bottom-16 w-full flex justify-center z-20 cursor-pointer"
      >
        <motion.span
          className="text-white text-3xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ⬇
        </motion.span>
      </Link>

      
      <div className="absolute bottom-6 w-full flex justify-center space-x-3 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition ${
              currentIndex === idx ? "bg-orange-500 scale-125" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
