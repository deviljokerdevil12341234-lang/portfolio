import { motion } from "framer-motion";
import projects from "../data/projects";
import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <>
      <section
        id="projects"
        className="py-24 px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-6 text-center"
          >
            My{" "}
            <span className="text-[var(--main-color)]">
              Projects
            </span>
          </motion.h2>

          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            A collection of projects showcasing my journey in frontend
            development, UI design and Web3 technologies.
          </p>

          {/* Featured Project */}

          <div
            className="
            grid lg:grid-cols-2
            gap-10
            items-center
            mb-24
            "
          >

            <div
              onClick={() => setSelectedProject(featuredProject)}
              className="
              cursor-pointer
              overflow-hidden
              rounded-2xl
              border border-white/10
              "
            >

              <img
                src={featuredProject.image}
                alt={`${featuredProject.title} Project Screenshot`}
                className="
                w-full
                h-full
                object-cover
                hover:scale-105
                duration-700
                "
              />

            </div>

            <div className="space-y-5">

              <p className="text-[var(--main-color)]">
                Featured Project
              </p>

              <h3 className="text-4xl font-bold">
                {featuredProject.title}
              </h3>

              <p className="text-gray-300 leading-8">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-3">

                {featuredProject.tech.map((item) => (
                  <span
                    key={item}
                    className="
                    px-4 py-2
                    rounded-full
                    bg-[var(--second-bg-color)]
                    border border-white/10
                    text-sm
                    "
                  >
                    {item}
                  </span>
                ))}

              </div>

              <button
                className="
                px-5 py-2
                rounded-full
                border border-white/10
                text-gray-400
                cursor-default
                "
              >
                Coming Soon
              </button>

            </div>

          </div>

          {/* Other Projects */}

          <div
            className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-8
            "
          >

            {otherProjects.map((project) => (

              <div
                key={project.title}
                onClick={() => setSelectedProject(project)}
                className="
                cursor-pointer
                rounded-2xl
                overflow-hidden
                border border-white/10
                bg-[var(--second-bg-color)]
                hover:border-[var(--main-color)]
                hover:-translate-y-2
                transition-all duration-300
                "
              >

                <img
                  src={project.image}
                  alt={`${project.title} Project Screenshot`}
                  className="
                  w-full
                  h-56
                  object-cover
                  hover:scale-105
                  duration-500
                  "
                />

                <div className="p-6">

                  <h3 className="text-2xl font-semibold">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-gray-300">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">

                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="
                        px-3 py-1
                        rounded-full
                        text-sm
                        bg-black/20
                        "
                      >
                        {item}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* Modal */}

      {selectedProject && (
        <div
          className="
          fixed inset-0
          bg-black/80
          backdrop-blur-sm
          flex items-center justify-center
          z-[999]
          p-6
          "
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
          className="
          relative
          max-w-6xl
          w-full
          max-h-[90vh]
          overflow-y-auto
          bg-[#0c1021]
          border border-white/5
          rounded-3xl
          overflow-hidden
          "
          >

          <div className="bg-black/20 flex items-center justify-center"></div>
          {/* ================= MODAL CONTENT ================= */}

            <div
              className="
              grid
              lg:grid-cols-[1.2fr_1fr]
              "
            >

              {/* ===================================================
                  LEFT SIDE
                  PROJECT SCREENSHOT
              =================================================== */}

              <div
                className="
                bg-black/20
                flex
                items-center
                justify-center
                p-6
                "
              >

                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="
                  w-full
                  max-h-[600px]
                  object-contain
                  rounded-xl
                  "
                />

              </div>

              {/* ===================================================
                  RIGHT SIDE
                  PROJECT DETAILS
              =================================================== */}

              <div className="p-8 flex flex-col justify-center">

                {/* PROJECT TITLE */}

                <h3 className="text-4xl font-bold mb-4">
                  {selectedProject.title}
                </h3>

                {/* PROJECT DESCRIPTION */}

                <p className="text-gray-300 leading-8">
                  {selectedProject.description}
                </p>

                {/* TECH STACK */}

                <h4 className="mt-8 mb-3 text-lg font-semibold text-[var(--main-color)]">
                  Tech Stack
                </h4>

                <div className="flex flex-wrap gap-3">
                  {selectedProject.tech.map((item) => (
                    <span
                      key={item}
                      className="
                      px-4 py-2
                      rounded-full
                      bg-[var(--second-bg-color)]
                      border border-white/10
                      text-sm
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* PROJECT STATUS */}

                <div className="mt-8">

                  <button
                    className="
                    px-5 py-2
                    rounded-full
                    border border-white/10
                    text-gray-400
                    cursor-default
                    "
                  >
                    Coming Soon
                  </button>

                </div>

                {/* CLOSE ICON */}

                <button
                  onClick={() => setSelectedProject(null)}
                  className="
                  absolute
                  top-5
                  right-5
                  w-10
                  h-10
                  rounded-full
                  bg-black/30
                  flex
                  items-center
                  justify-center
                  text-white
                  hover:text-[var(--main-color)]
                  transition
                  "
                >
                  <FaTimes />
                </button>
               

              </div>

            </div>

            {/* ================= END MODAL CONTENT ================= */}
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;