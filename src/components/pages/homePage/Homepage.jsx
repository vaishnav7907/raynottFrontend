import React from "react";
// import PagesNavbar from '../../pagesNavbar/PagesNavbar'
import raynotttschool from "../../../assets/raynotttschool.jpeg";
const Homepage = () => {
  return (
    <div className="min-h-screen bg-black">
      <div>
        <div className="relative w-full min-h-[550px] lg:min-h-[650px] overflow-hidden">
          <div className="w-full h-28">
            <img
              src={raynotttschool}
              alt="Raynott International School"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          <div className="absolute inset-0 z-10 flex flex-col justify-center items-start px-6 md:px-12 lg:px-20">
            <p className="text-amber-300 uppercase tracking-[0.25em] text-xs md:text-sm font-semibold mb-5">
              Welcome to Raynott International School
            </p>

            <h1 className="text-white text-4xl md:text-5xl lg:text-7xl font-bold uppercase leading-tight max-w-4xl">
              Inspiring Young Minds,
              <span className="block text-amber-300">
                Building Bright Futures
              </span>
            </h1>

            <p className="text-gray-200 text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl mt-6">
              Providing quality education through innovative teaching, modern
              infrastructure, and holistic development programs.
            </p>

            <button className="mt-8 px-8 py-4 bg-amber-400 text-[#102B46] font-bold uppercase tracking-wider hover:bg-amber-300 transition-all duration-300">
              Explore More →
            </button>
          </div>
        </div>

        <div className="text-white py-12 px-5 md:px-10 lg:px-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">
            About Our School
            <span className="block w-16 h-1 bg-amber-400 mt-3"></span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3">
              <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                At Raynott International School, we believe that every child has
                the potential to achieve greatness. Our mission is to provide a
                nurturing, inclusive, and inspiring learning environment where
                students can discover their talents, develop confidence, and
                build a strong foundation for the future. We focus on academic
                excellence, innovative teaching methods, creativity, and
                character development. Through engaging learning experiences and
                dedicated educators, we encourage students to think
                independently, explore new ideas, and become responsible global
                citizens. Our commitment goes beyond textbooks and classrooms.
                We aim to develop well-rounded individuals with the knowledge,
                values, and skills needed to succeed in an ever-changing world.
              </p>
            </div>

            <div className="hidden md:flex justify-center h-full">
              <div className="w-[2px] h-full min-h-48 bg-amber-400"></div>
            </div>

            <div className="md:col-span-1 flex flex-col gap-8">
              <div>
                <h2 className="text-amber-400 text-xl font-semibold mb-2">
                  Our Vision
                </h2>
                <p className="text-gray-300 text-sm leading-7">
                  To inspire and empower every student to become a confident,
                  compassionate, and responsible individual.
                </p>
              </div>

              <div>
                <h2 className="text-amber-400 text-xl font-semibold mb-2">
                  Our Mission
                </h2>
                <p className="text-gray-300 text-sm leading-7">
                  To deliver quality education through innovation, creativity,
                  discipline, and holistic development.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-white py-12 px-5 md:px-10 lg:px-16 w-4xl rounded-2xl border-gray-400 border p-4  ">
          <div className="flex flex-col gap-4">
            <div className=" flex flex-col ">
              <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                <span className="text-amber-400 text-xl">"</span>
                At Raynott International School, we believe that education is
                not just about academic achievement; it is about developing the
                whole personality of every child.
              </p>
              <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                Our approach to learning encourages curiosity, critical
                thinking, creativity, and confidence. We strive to create a
                supportive and engaging environment where students feel
                encouraged to explore their interests, discover their talents,
                and learn from their experiences.
              </p>
              <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                Our dedicated educators work together to ensure that every
                student receives guidance, encouragement, and opportunities to
                grow academically, socially, and emotionally.
              </p>

              <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                Together, let us inspire every child to dream big, work hard,
                and achieve greatness.
                <span className="text-amber-400 text-xl">"</span>
              </p>
            </div>

            <div>
              <p>Warm Regards,</p>
              <p>Principal</p>
              <p>Raynott International School</p>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-end">
          <div className="text-white py-12 px-5 md:px-10 lg:px-16 w-4xl rounded-2xl border-gray-400 border p-4  mt-5  ">
            <div className="flex flex-col gap-4">
              <div className=" flex flex-col ">
                <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                  <span className="text-amber-400 text-xl">"</span>
                  At Raynott International School, we believe that education is
                  not just about academic achievement; it is about developing
                  the whole personality of every child.
                </p>
                <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                  Our approach to learning encourages curiosity, critical
                  thinking, creativity, and confidence. We strive to create a
                  supportive and engaging environment where students feel
                  encouraged to explore their interests, discover their talents,
                  and learn from their experiences.
                </p>
                <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                  Our dedicated educators work together to ensure that every
                  student receives guidance, encouragement, and opportunities to
                  grow academically, socially, and emotionally.
                </p>

                <p className="text-gray-300 text-sm md:text-base leading-8 text-justify">
                  Together, let us inspire every child to dream big, work hard,
                  and achieve greatness.
                  <span className="text-amber-400 text-xl">"</span>
                </p>
              </div>

              <div>
                <p>Warm Regards,</p>
                <p>Principal</p>
                <p>Raynott International School</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
