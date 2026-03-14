import React from "react";
import { useInView } from "react-intersection-observer";
import "@fortawesome/fontawesome-free/css/all.min.css";

const ContactSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true, // Animation triggers only once
    threshold: 0.1,    // Trigger when 10% of the section is in view
  });

  return (
    <section
      id="contact"
      className={`bg-gray-900 py-20 ${inView ? "animate-fade-in-up" : ""}`}
      ref={ref}
    >
      <div className="container mx-auto text-center">
        <h2
          className={`text-4xl font-bold text-cyan-400 mb-12 ${
            inView ? "animate-slide-in-left" : ""
          }`}
        >
          Get In Touch
        </h2>
        <p
          className={`text-lg text-gray-300 mb-4 ${
            inView ? "animate-fade-in-down" : ""
          }`}
        >
          Feel free to get in touch with me. I am always open to discussing new
          projects, creative ideas, or opportunities to be part of your visions.
        </p>
        <p
          className={`text-lg text-gray-300 mb-8 ${
            inView ? "animate-zoom-in" : ""
          }`}
        >
          "Your potential is endless. Let's connect and build something great
          together."
        </p>

        <div className="flex justify-center space-x-8">
          {/* GitHub Link */}
          <a
            href="https://github.com/sindhu5653"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-cyan-400 text-lg font-medium hover:text-cyan-500 transition-colors duration-300 ${
              inView ? "animate-bounce" : ""
            }`}
          >
            <i className="fab fa-github text-2xl"></i> GitHub
          </a>

          {/* LinkedIn Link */}
          <a
            href="https://www.linkedin.com/in/sindhu-p-330baa362?utm_source=share_via&utm_content=profile&utm_medium=member_android_app"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-cyan-400 text-lg font-medium hover:text-cyan-500 transition-colors duration-300 ${
              inView ? "animate-bounce" : ""
            }`}
          >
            <i className="fab fa-linkedin text-2xl"></i> LinkedIn
          </a>

          {/* Email Link */}
          <a
            href="mailto:sindhupvly@gmail.com"
            className={`text-cyan-400 text-lg font-medium hover:text-cyan-500 transition-colors duration-300 ${
              inView ? "animate-bounce" : ""
            }`}
          >
            <i className="fas fa-envelope text-2xl"></i> Email
          </a>

          {/* Resume Link */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-cyan-400 text-lg font-medium hover:text-cyan-500 transition-colors duration-300 ${
              inView ? "animate-bounce" : ""
            }`}
          >
            <i className="fas fa-file-alt text-2xl"></i> Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
