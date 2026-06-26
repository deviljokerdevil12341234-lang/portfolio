import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaDownload,
} from "react-icons/fa";
import hero from "../assets/pic 3 divya.png";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 lg:px-8"
    >
      <div className="max-w-[1400px] mx-auto w-full grid md:grid-cols-2 gap-8 items-center px-6">

        {/* LEFT */}

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h3
            variants={item}
            className="text-2xl font-semibold"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--main-color)]/30 bg-[var(--main-color)]/5 text-sm mb-6">
                👋 Welcome to my portfolio
            </div>

            <p>Hello, It's Me</p>
          </motion.h3>

          <motion.h1
            variants={item}
            className="text-6xl lg:text-7xl
              leading-none
              font-bold mt-2 tracking-tight"
          >
            Divya
          </motion.h1>

          <motion.h3
            variants={item}
            className="text-3xl mt-3"
          >
            And I'm a{" "}

            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Web Designer",
                2000,
                "Problem Solver",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
              className="text-[var(--main-color)] font-semibold"
            />
          </motion.h3>

          <motion.p
            variants={item}
            className="mt-6 text-gray-300 max-w-xl leading-8"
          >
            I build responsive and interactive web experiences using React,
            Tailwind CSS and modern frontend technologies, focusing on clean
            design, smooth animations and performance.
          </motion.p>

          {/* SOCIALS */}

          <motion.div
            variants={item}
            className="flex gap-4 mt-8"
          >
            <a
              href="#"
              className="w-12 h-12 rounded-full
              border border-[var(--main-color)]
              flex items-center justify-center
              text-[var(--main-color)]
              hover:bg-[var(--main-color)]
              hover:text-black
              hover:shadow-[0_0_20px_var(--main-color)]
              hover:-translate-y-1
              transition-all duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full
              border border-[var(--main-color)]
              flex items-center justify-center
              text-[var(--main-color)]
              hover:bg-[var(--main-color)]
              hover:text-black
              hover:shadow-[0_0_20px_var(--main-color)]
              hover:-translate-y-1
              transition-all duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full
              border border-[var(--main-color)]
              flex items-center justify-center
              text-[var(--main-color)]
              hover:bg-[var(--main-color)]
              hover:text-black
              hover:shadow-[0_0_20px_var(--main-color)]
              hover:-translate-y-1
              transition-all duration-300"
            >
              <FaInstagram />
            </a>
          </motion.div>

          {/* BUTTONS */}

          <motion.div
            variants={item}
            className="flex gap-5 mt-9 flex-wrap"
          >
            <button
              className="
              flex items-center gap-3
              px-8 py-4
              rounded-xl
              bg-gray-600
              text-white
              cursor-not-allowed
              "
            >
              <FaDownload />
              Download CV
            </button>

            <a
              href="#projects"
              className="
              px-8 py-4
              rounded-xl
              border border-white/20
              hover:border-[var(--main-color)]
              hover:text-[var(--main-color)]
              transition
              inline-flex
              items-center
              "
            >
              View Projects →
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT */}

        <div className="flex justify-center">
          <div className="relative">

            <div
              className="
              absolute inset-0
              bg-[var(--main-color)]
              opacity-15
              blur-[100px]
              rounded-full"
            />

            <motion.img
              animate={{
                y: [0, -15, 0],
                rotate: [0, 1, 0, -1, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              src={hero}
              alt="hero"
              className="
              relative
              w-[420px]
              h-[490px]
              lg:w-[350px]
              rounded-[40px]
              border-[3px]
              border-[var(--main-color)]
              shadow-[0_0_25px_rgba(0,238,255,0.25)]
              object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;