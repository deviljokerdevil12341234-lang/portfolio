import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                    }
                });
            },
            {
            threshold: 0.6,
            }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

  return (
    <nav className="sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5">

        <div
          className="
          flex items-center justify-between
          rounded-2xl
          border border-white/10
          bg-[#1f242d]/95
          px-8 py-5
          "
        >

          {/* Logo */}

          <h1 className="text-3xl font-bold">
            Divya<span className="text-[var(--main-color)]">.</span>
          </h1>

          {/* Desktop Menu */}

            <ul className="hidden md:flex gap-12 font-medium">
                <li>
                    <a
                    href="#home"
                    className={`transition hover:text-[var(--main-color)] ${
                    activeSection === "home"
                        ? "text-[var(--main-color)]"
                        : ""
                    }`}
                    >
                    Home
                    </a>
                </li>

                <li>
                    <a
                    href="#about"
                    className={`transition hover:text-[var(--main-color)] ${
                    activeSection === "about"
                        ? "text-[var(--main-color)]"
                        : ""
                    }`}
                    >
                    About
                    </a>
                </li>

                <li>
                    <a
                    href="#skills"
                    className={`transition hover:text-[var(--main-color)] ${
                    activeSection === "skills"
                        ? "text-[var(--main-color)]"
                        : ""
                    }`}
                    >
                    Skills
                    </a>
                </li>

                <li>
                    <a
                    href="#projects"
                    className={`transition hover:text-[var(--main-color)] ${
                    activeSection === "projects"
                        ? "text-[var(--main-color)]"
                        : ""
                    }`}
                    >
                    Projects
                    </a>
                </li>

                <li>
                    <a
                    href="#contact"
                    className={`transition hover:text-[var(--main-color)] ${
                    activeSection === "contact"
                        ? "text-[var(--main-color)]"
                        : ""
                    }`}
                    >
                    Contact
                    </a>
                </li>

            </ul>

          {/* Desktop Button */}

          <a
            href="#contact"
            className="
            hidden md:block
            px-6 py-3
            rounded-full
            bg-[var(--main-color)]
            text-black
            font-semibold
            hover:shadow-[0_0_15px_var(--main-color)]
            transition
            "
          >
            Let's Talk
          </a>

          {/* Mobile Menu Icon */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-[var(--main-color)]"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}

        {menuOpen && (
          <div
            className="
            md:hidden
            mt-3
            rounded-2xl
            border border-white/10
            bg-[#1f242d]
            p-6
            "
          >
            <ul className="flex flex-col gap-5">

              <li> <a href="#home" onClick={() => setMenuOpen(false)}>Home</a> </li>
              <li> <a href="#about" onClick={() => setMenuOpen(false)}>About</a> </li>
              <li> <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a> </li>
              <li> <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a> </li>
              <li> <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a> </li>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="
                mt-2
                inline-block
                text-center
                px-5 py-3
                rounded-full
                bg-[var(--main-color)]
                text-black
                font-semibold
                "
              >
                Let's Talk
              </a>

            </ul>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;