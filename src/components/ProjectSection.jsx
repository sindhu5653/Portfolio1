import React from "react";
import { useInView } from "react-intersection-observer";
import { IoHome } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa"; // E-commerce cart icon

const projects = [
  {
    title: "Freshkart E-commerce Website",
    description:
      "Created an E-commerce website using Node.js, Express.js, React.js, and MongoDB.",
    logo: <FaShoppingCart size={80} color="#000" />, // E-commerce React Icon
    link: "https://github.com/sindhu5653/freshkart", // Add project link
  },
   {
    title: "Real-Estate Web Application",
    description:
      "Created a Real Estate web application using HTML, CSS, JavaScript, and React.",
    logo: <IoHome size={80} color="#050505ff" />, // Real Estate React Icon
    link: "https://github.com/sindhu5653/Real-estate", // Add project link
  },
  {
    title: "E-commerce Website",
    description:
      "Created an E-commerce website using HTML, CSS, JavasScript, and  React.js.",
    logo: <FaShoppingCart size={80} color="#000" />, // E-commerce React Icon
    link: "https://github.com/sindhu5653/veg-ui-React", // Add project link
  },
];

const ProjectSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true, // Animation triggers only once
    threshold: 0.1,    // Trigger when 10% of the section is in view
  });

  return (
    <section
      id="projects"
      className={`container mx-auto py-20 px-6 relative bg-cover bg-center ${
        inView ? "animate-zoom-in" : ""
      }`}
      style={{ backgroundImage: `url('/project.jpg')` }} // Update image path accordingly
      ref={ref}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10">
        <h2
          className={`text-4xl font-bold text-center mb-12 text-white ${
            inView ? "animate-fade-in-down" : ""
          }`}
        >
          My Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link} // Link to the project
              target="_blank" // Open the link in a new tab
              rel="noopener noreferrer"
              className={`bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 ${
                inView ? "hover:scale-110" : ""
              }`}
            >
              <div className="w-full h-48 flex justify-center items-center bg-white">
                {project.logo}
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2 text-white">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm">{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
