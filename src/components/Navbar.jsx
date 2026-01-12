import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Dashboard", href: "#dashboard" },
    { name: "Jobs", href: "#jobs" },
    { name: "Skills", href: "#skills" },
    { name: "Profile", href: "#profile" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#dbe6db]/90 backdrop-blur-lg border-b border-[#aaaaaa]"
          : "bg-[#dbe6db]/80 backdrop-blur-xl"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-[#d5defd] to-[#f0cbd7] flex items-center justify-center">
              <span className="font-bold text-gray-700">CT</span>
            </div>
            <span className="text-lg font-semibold text-gray-800">
              CareerTrack
            </span>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.li key={item.name} whileHover={{ y: -2 }}>
                <a
                  href={item.href}
                  className="relative text-gray-700 font-medium hover:text-gray-900"
                >
                  {item.name}
                  <motion.span
                    className="absolute left-0 -bottom-1 h-[2px] w-full bg-[#d5defd]"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    style={{ originX: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>
              </motion.li>
            ))}
          </ul>

          {/* Mobile Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-[#f0cbd7]/40"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#dbe6db] border-t border-[#aaaaaa]"
          >
            <ul className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 text-gray-700 font-medium hover:text-gray-900"
                >
                  {item.name}
                </a>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
