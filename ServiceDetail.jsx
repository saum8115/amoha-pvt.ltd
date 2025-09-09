import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ServiceDetail() {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold mb-4">
        {id.charAt(0).toUpperCase() + id.slice(1)} Service
      </h1>
      <p className="text-gray-700 mb-6">
        This is the detail page for <strong>{id}</strong> service. 
        You can add more details, images, and descriptions here.
      </p>
      <Link
        to="/#services"
        className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition"
      >
        ← Back to Services
      </Link>
    </div>
  );
}
