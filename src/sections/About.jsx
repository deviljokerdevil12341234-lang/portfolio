import { motion } from "framer-motion";
import { FaBriefcase, FaCode, FaLaptopCode } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-bold  mb-14"
        >
          About <span className="text-[var(--main-color)]">Me</span>
        </motion.h2>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}

          <div className="space-y-6 ">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            ></motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="
              p-6
              rounded-2xl
              bg-[var(--second-bg-color)]
              border border-white/10
              hover:border-[var(--main-color)]
              hover:shadow-[0_0_20px_rgba(0,238,255,0.12)]
              hover:-translate-y-2
              transition-all duration-300
              "
            >
              <FaBriefcase
                className="text-[var(--main-color)] text-3xl mb-4"
              />

              <h3 className="text-xl font-semibold mb-2">
                Experience
              </h3>

              <p className="text-gray-300">
                Learning frontend development through projects,
                experimentation and continuous improvement.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="
              p-6
              rounded-2xl
              bg-[var(--second-bg-color)]
              border border-white/10
              hover:border-[var(--main-color)]
              hover:shadow-[0_0_20px_rgba(0,238,255,0.12)]
              hover:-translate-y-2
              transition-all duration-300
              "
            >
              <FaCode
                className="text-[var(--main-color)] text-3xl mb-4"
              />

              <h3 className="text-xl font-semibold mb-2">
                Projects
              </h3>

              <p className="text-gray-300">
                Creating responsive websites, UI concepts
                and interactive web applications.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="
              p-6
              rounded-2xl
              bg-[var(--second-bg-color)]
              border border-white/10
              hover:border-[var(--main-color)]
              hover:shadow-[0_0_20px_rgba(0,238,255,0.12)]
              hover:-translate-y-2
              transition-all duration-300
              "
            >
              <FaLaptopCode
                className="text-[var(--main-color)] text-3xl mb-4"
              />

              <h3 className="text-xl font-semibold mb-2">
                Tech Stack
              </h3>

              <p className="text-gray-300">
                React, Tailwind CSS, JavaScript, Git
                and modern frontend tools.
              </p>
            </motion.div>

          </div>

          {/* RIGHT */}

         <div>

            <p className="text-[var(--main-color)] uppercase tracking-[4px] mb-4">
              Who I Am
            </p>

            <h3 className="text-4xl font-bold leading-tight">
              <div className="w-20 h-1 bg-[var(--main-color)] rounded-full mt-5 mb-8"></div>
              Building Modern Interfaces
              <br />
              With Creativity & Logic
            </h3>

            <p className="mt-8 text-gray-300 leading-8">
              I'm Divya, an engineering student and frontend developer
              who enjoys transforming ideas into clean, interactive
              and user-friendly web experiences.
            </p>

            <p className="mt-6 text-gray-300 leading-8">
              What started with simple HTML, CSS and JavaScript
              projects gradually evolved into a passion for building
              modern applications using React and Tailwind CSS.
            </p>

          

            <div className="mt-10">
              <h4 className="text-xl font-semibold mb-5">
                What I Do
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-gray-300">✓ Responsive Websites</div>
                <div className="text-gray-300">✓ React Applications</div>
                <div className="text-gray-300">✓ UI Development</div>
                <div className="text-gray-300">✓ Modern Animations</div>
              </div>

            </div>

            <div className="mt-10">

              <blockquote
                className="
                border-l-4
                border-[var(--main-color)]
                pl-5
                italic
                text-gray-300
                "
              >
                "Building interfaces that are simple,
                functional and visually engaging."
              </blockquote>
            </div>
            <div className="mt-10 flex flex-wrap gap-6">

              {/* <div>
                <h4 className="text-2xl font-bold text-[var(--main-color)]">
                  5+
                </h4>
                <p className="text-sm text-gray-400">
                  Projects
                </p>
              </div> */}

              <div>
                <h4 className="text-2xl font-bold text-[var(--main-color)]">
                  React
                </h4>
                <p className="text-sm text-gray-400">
                  Primary Stack
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-[var(--main-color)]">
                  Open
                </h4>
                <p className="text-sm text-gray-400">
                  To Learn
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;