"use client";
import React, { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Peter Parker",
    role: "Lion Hunter",
    text: "Latin derived from Cicero's 1st-century BC text De Finibus Bonorum et Malorum lorem ipsum was born as a nonsense text Latin looks",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop", // Placeholder
  },
  {
    id: 2,
    name: "Bruce Wayne",
    role: "Aquarium Enthusiast",
    text: "The quality of the aquatic life and the professionalism of the staff is unmatched. My home aquarium has never looked more vibrant.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Clark Kent",
    role: "Marine Biologist",
    text: "I highly recommend Fishmeaqua for their commitment to fish health and sustainable practices. A top-tier experience for any hobbyist.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
];

const TestimonialSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-[#051129] text-white py-10 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left Side: Content */}
        <div className="lg:w-1/2 z-10">
          <h4 className="text-[#3b82f6] font-medium mb-2">Testimonials</h4>
          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            What Clients Say?
          </h2>

          <div className="relative">
            {/* Quote Icon */}
            <div className="bg-white w-14 h-14 flex items-center justify-center rounded-sm mb-6">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.017 21L14.017 18C14.017 14.686 16.686 12 20 12V6C16.686 6 14.017 8.686 14.017 12H11V21H14.017ZM3.017 21H6.017C6.017 17.686 8.686 15 12 15V9C8.686 9 6.017 11.686 6.017 15H3V21H3.017Z"
                  fill="#3b82f6"
                />
              </svg>
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-300 text-lg italic mb-8 leading-relaxed max-w-md">
              "{testimonials[activeTab].text}"
            </p>

            <h3 className="text-xl font-bold">
              {testimonials[activeTab].name}
            </h3>
            <p className="text-gray-400 text-sm">
              {testimonials[activeTab].role}
            </p>
          </div>
        </div>

        {/* Middle: Selection Avatars */}
        <div className="flex lg:flex-col flex-row gap-4">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(index)}
              className={`w-14 h-14 rounded-full border-2 transition-all duration-300 overflow-hidden ${
                activeTab === index
                  ? "border-white scale-110"
                  : "border-transparent opacity-60"
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Right Side: Large Image */}
        <div className="lg:w-1/2 flex justify-center ">
          <div className="relative w-80 h-96 md:w-[200px] md:h-[250px] bg-white rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={testimonials[activeTab].image}
              alt="Client"
              className="w-full h-full object-cover grayscale-[20%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
