import React from "react";
import { Link } from "react-router-dom";
import product from "../assets/product design.png";
import mold from "../assets/3d mold.webp";
import injection from "../assets/injection.jpg";
import proto from "../assets/prototyping.jpg";
import quality from "../assets/quality.jpg";
import packaging from "../assets/pacakaging.jpg";

const services = [
  { id: "design", title: "Product Design & Reverse Engineering", img: product },
  { id: "tool", title: "Tool & Mold Design", img: mold },
  { id: "injection", title: "Injection Molding & Manufacturing", img: injection },
  { id: "prototyping", title: "Prototyping & 3D Printing", img: proto },
  { id: "quality", title: "Quality Assurance & Testing", img: quality },
  { id: "packaging", title: "Assembly & Packaging", img: packaging },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold mb-6 animate-fadeInUp">
          Our Services
        </h2>

        <p className="mb-12 font-medium text-gray-700 leading-relaxed max-w-2xl mx-auto animate-fadeInUp delay-200">
          We offer expert consulting and hands-on solutions to enhance your
          business, ensuring success, growth, and excellence with top-tier
          support.
        </p>

      
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="relative h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition block group"
            >
             
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-out"
                style={{ backgroundImage: `url(${service.img})` }}
              ></div>

           
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition duration-500"></div>

           
              <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center text-white">
                <h3
                  className="text-2xl font-bold mb-2 transform group-hover:-translate-y-2 
                  group-hover:scale-105 group-hover:text-orange-400 transition duration-500"
                >
                  {service.title}
                </h3>
                <p className="text-sm opacity-80 group-hover:opacity-100 transition duration-500">
                  Click to know more →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>


      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeInUp {
            animation: fadeInUp 10s ease forwards;
          }
          .delay-200 {
            animation-delay: 0.5s;
          }
        `}
      </style>
    </section>
  );
}
