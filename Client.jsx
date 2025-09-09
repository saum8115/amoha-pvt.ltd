import React from 'react';
import wipro from '../assets/wipro.png'
import atul from '../assets/atul auto.png'
import vijay from '../assets/vijay ev.jpg' 
import mecpower from '../assets/mec power.png'
import sri from '../assets/sri devi.jpg'
import Ntf from '../assets/NTF.jpg'
import  ctml from '../assets/CTML.png'
import devu from '../assets/Devu-Tools.jpg'
import Jsg from '../assets/JSG.jpg'

const logos = [
  { name: 'Wipro', img: wipro },
  { name: 'Atul Auto', img: atul },
  { name: 'Vijay EV', img: vijay },
  { name: 'Mec-Power EV', img: mecpower },
  { name: 'Sri Devi', img: sri },
  { name: 'NTF', img: Ntf },
  { name: 'Devu Tools', img: devu },
    { name: 'CTML', img: ctml },
      { name: 'JSG', img: Jsg },
    ];

export default function Clients() {
  return (
    <section id="clients" className="py-12 bg-gray-100 overflow-hidden">
      <h1 className="text-4xl font-bold mb-6 text-center">Our Customers</h1>
        <p className="mb-12 font-medium text-gray-700 text-center max-w-3xl mx-auto">Our Customer are Our Spokeperson's</p>
      <div className="relative w-full">
    
        <div className="flex animate-scroll whitespace-nowrap gap-12 items-center">
          {logos.concat(logos).map((l, index) => (
            <div
              key={index}
              className="p-2 bg-white rounded shadow min-w-[140px] flex items-center justify-center"
            >
              <img src={l.img} alt={l.name} className="h-full object-contain p-2" />
            </div>
          ))}
        </div>
      </div>

      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: flex;
          animation: scroll 5s linear infinite;
        }
      `}</style>
    </section>
  );
}

