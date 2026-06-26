
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { IoLogoJavascript } from "react-icons/io5";

const skills = [
  { name: "HTML & CSS", level: 90 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Git & GitHub", level: 75 },
];

const techs = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <IoLogoJavascript />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" },
];


const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-10 w-full">

        {/* Heading */}

        <h2 className="text-5xl font-bold  mt-6">
          My <span className="text-[var(--main-color)]">Skills</span>
        </h2>
        <div className="w-50 h-1 bg-[var(--main-color)] rounded-full mt-3 mb-2"></div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* LEFT */}

          <div className="space-y-6">

            {skills.map((skill, index) => (
              <div key={index}>

                <div className="flex justify-between mb-2">

                  <span className="font-medium">
                    {skill.name}
                  </span>

                  <span className="text-[var(--main-color)]">
                    {skill.level}%
                  </span>

                </div>

                <div className="h-3 rounded-full bg-[var(--second-bg-color)] overflow-hidden">

                  <motion.div
                    key={index}
                    initial={{ width: 0 }}
                    whileInView={{
                      width: `${skill.level}%`,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: index * 0.2,
                    }}
                    className="
                    h-full
                    bg-gradient-to-r
                    from-cyan-400
                    to-cyan-300
                    rounded-full
                    shadow-[0_0_15px_rgba(0,238,255,0.4)]
                    "
                  />

                </div>

              </div>
            ))}

          </div>

          {/* RIGHT */}

          <div>

            <h3 className="text-3xl font-bold mb-8">
              Tech I Work With
            </h3>

            <div className="grid grid-cols-2 gap-4">

              {techs.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  className="
                  group
                  p-5
                  rounded-xl
                  bg-[var(--second-bg-color)]
                  border border-white/10
                  hover:border-[var(--main-color)]
                  hover:-translate-y-2
                  hover:shadow-[0_0_20px_rgba(0,238,255,0.15)]
                  transition-all duration-300
                  "
                >

                  <div className="text-3xl text-[var(--main-color)] mb-3">
                    {tech.icon}
                  </div>

                  <h4 className="font-medium">
                    {tech.name}
                  </h4>

                </motion.div>
              ))}

            </div>

            <p className="mt-10 text-gray-300 leading-8">
              I enjoy building modern, responsive and
              interactive user interfaces using React
              and Tailwind CSS while continuously
              improving my frontend development skills.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;