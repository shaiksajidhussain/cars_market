import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDarkMode } from '../hooks/useDarkMode';

const Navbar = () => {
  const [isDark, toggleDarkMode] = useDarkMode();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-dark-bg border-b border-light-border dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="text-2xl font-bold text-primary">
              CarMarket
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-light-text dark:text-dark-text hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to="/browse"
              className="text-light-text dark:text-dark-text hover:text-primary transition-colors"
            >
              Browse Cars
            </Link>
            <Link
              to="/sell"
              className="text-light-text dark:text-dark-text hover:text-primary transition-colors"
            >
              Sell Your Car
            </Link>
            <Link
              to="/about"
              className="text-light-text dark:text-dark-text hover:text-primary transition-colors"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-light-text dark:text-dark-text hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            >
              {isDark ? '☀️' : '🌙'}
            </motion.button>
            <Link
              to="/login"
              className="hidden md:block px-4 py-2 rounded-lg bg-primary text-white hover:bg-opacity-90 transition-colors"
            >
              Login
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-light-border dark:border-gray-800"
            >
              <div className="py-4 space-y-3">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 text-light-text dark:text-dark-text hover:text-primary transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/browse"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 text-light-text dark:text-dark-text hover:text-primary transition-colors"
                >
                  Browse Cars
                </Link>
                <Link
                  to="/sell"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 text-light-text dark:text-dark-text hover:text-primary transition-colors"
                >
                  Sell Your Car
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 text-light-text dark:text-dark-text hover:text-primary transition-colors"
                >
                  About Us
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 text-light-text dark:text-dark-text hover:text-primary transition-colors"
                >
                  Contact
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 mx-4 bg-primary text-white rounded-lg text-center"
                >
                  Login
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;

