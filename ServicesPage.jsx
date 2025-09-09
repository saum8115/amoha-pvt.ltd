import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  { slug: "product-design", title: "Product Design & Reverse Engineering", desc: "NX, AutoCAD based design, mold flow analysis.", img: "/assets/Cad.jpg" },
  { slug: "tool-design", title: "Tool & Mold Design", desc: "Design, prototyping and mass production tools.", img: "/assets/tool.jpg" },
  { slug: "injection-molding", title: "Injection Molding & Manufacturing", desc: "IMM 100-150 ton, quality on time.", img: "/assets/injection.jpg" },
  { slug: "3d-printing", title: "Prototyping & 3D Printing", desc: "Rapid prototyping services to validate designs.", img: "/assets/3d printing.jpeg" },
  { slug: "quality-testing", title: "Quality Assurance & Testing", desc: "Comprehensive QA with PPAP, dimensional validation.", img: "/assets/quality.jpg" },
  { slug: "assembly-packaging", title: "Assembly & Packaging", desc: "Sub-assembly, finishing, and packaging.", img: "/assets/pacakaging.jpg" }
];

export default function ServicesPage() {
  return (
    <section className="relative w-full py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <Link
              to={`/services/${s.slug}`}
              key={s.slug}
              className="p-6 border rounded-lg shadow-lg bg-white text-center hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <img src={s.img} alt={s.title} className="w-20 h-20 mx-auto mb-4 object-cover rounded-full" />
              <h3 className="font-semibold text-lg text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-700">{s.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
