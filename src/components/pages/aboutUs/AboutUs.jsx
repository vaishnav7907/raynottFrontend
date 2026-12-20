import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div className="min-h-screen w-full bg-black flex justify-center items-center px-5 py-16 md:px-10">
      <div className="max-w-5xl w-full flex flex-col items-center text-center">
        <div className="flex flex-col items-center mb-10">
          <p className="text-amber-400 uppercase tracking-[0.3em] text-sm font-semibold mb-3">
            Discover Our Story
          </p>

          <div className="flex items-center gap-3">
            <h1 className="text-white text-3xl md:text-5xl font-bold capitalize">
              About us
            </h1>
          </div>

          <div className="w-20 h-1 bg-amber-400 rounded-full mt-5"></div>
        </div>

        <div className="border border-gray-800 bg-[#101010] rounded-2xl p-6 md:p-10 shadow-xl">
          <p className="text-gray-300 text-sm md:text-lg leading-8 md:leading-9 text-center">
            At Raynott International School, we are dedicated to providing
            quality education in a supportive, inspiring, and student-centered
            learning environment. We believe every child has unique talents and
            the potential to achieve greatness. Our focus is on nurturing young
            minds through innovative teaching methods, academic excellence,
            creativity, and character development. We encourage students to
            think independently, explore new opportunities, build confidence,
            and develop strong moral values. Beyond academics, we aim to promote
            discipline, leadership, teamwork, and essential life skills that
            prepare students to face future challenges. Our commitment is to
            shape responsible, confident, and compassionate individuals who can
            make a positive difference in the world.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
