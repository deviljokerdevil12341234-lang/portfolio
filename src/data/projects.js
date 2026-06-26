import shayrichain from "../assets/projects/shayrichain.png";
import portfolio from "../assets/projects/portfolio.png";
import travel from "../assets/projects/safarsaga.png";
import amazon from "../assets/projects/amazon.png";

const projects = [
  {
    title: "ShayriChain",
    description:
      "A Web3 decentralized application built on blockchain technology for secure emotional cryptocurrency transfers.",
    image: shayrichain,
    tech: ["Blockchain", "React", "Web3"],
    github: null,
    live: null,
    featured: true,
  },

  {
    title: "Portfolio Website",
    description:
      "Modern developer portfolio built using React, Tailwind CSS and Framer Motion.",
    image: portfolio,
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: null,
    live: null,
  },

  {
    title: "SafarSaga",
    description:
      "SafarSaga : A responsive travel booking platform designed to simplify trip planning with a clean and intuitive user experience.",
    image: travel,
    tech: ["HTML", "CSS", "JavaScript"],
    github: null,
    live: null,
  },

  {
    title: "E-Commerce Landing Page",
    description:
      "Frontend landing page inspired by Amazon's design and layout.",
    image: amazon,
    tech: ["HTML", "CSS"],
    github: null,
    live: null,
  },
];

export default projects;