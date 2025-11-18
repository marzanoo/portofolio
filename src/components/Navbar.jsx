import { motion as Motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Motion.nav
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-10 bg-bgDark/80 dark:bg-bgDark/80 light:bg-bgLight/80 backdrop-blur-md py-4 px-6 shadow-lg"
    >
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-accent">Marzanoo</h1>
        <div className="hidden md:flex items-center space-x-6">
          {[
            "About",
            "Skills",
            "Stats",
            "Projects",
            "Experience",
            "Contact",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-secondary hover:text-accent transition-colors"
            >
              {item}
            </a>
          ))}
          <ThemeToggle />
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4">
          <div className="flex flex-col items-center space-y-4">
            {[
              "About",
              "Skills",
              "Stats",
              "Projects",
              "Experience",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-secondary hover:text-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <ThemeToggle />
          </div>
        </div>
      )}
    </Motion.nav>
  );
}

export default Navbar;
