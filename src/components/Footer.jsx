import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

        <div>
          <h3 className="text-2xl font-bold">
            Divya<span className="text-[var(--main-color)]">.</span>
          </h3>

          <p className="text-gray-400 text-sm">
            Frontend Developer
          </p>
        </div>

        <div className="flex gap-5 text-xl">

          <a href="#">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="#">
            <FaInstagram />
          </a>

        </div>

        <p className="text-gray-500 text-sm">
          © 2026 Divya. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;