import { motion as Motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <Motion.section
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="py-20 text-center"
    >
      <h1 className="text-4xl md:text-5xl font-bold text-accent mb-4">
        <TypeAnimation
          sequence={[
            "Welcome to My Portfolio",
            1000,
            "I'm a Web Developer",
            1000,
            "I'm a Full Stack Developer",
            1000,
            "I'm a UI/UX Designer",
            1000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
        />
      </h1>
      <p className="text-xl max-w-3xl mx-auto mb-6">
        I design and code beautifully simple things, and I love what I do.
      </p>
      <a
        href="#projects"
        className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition-colors"
      >
        View Projects
      </a>
    </Motion.section>
  );
}

export default Hero;
