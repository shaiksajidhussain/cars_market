import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-bg border-t border-light-border dark:border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold text-primary mb-4">CarMarket</h3>
            <p className="text-light-text dark:text-dark-text text-sm">
              Drive Smart. Buy Better. Your trusted marketplace for pre-owned cars.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/browse" className="text-light-text dark:text-dark-text hover:text-primary">
                  Browse Cars
                </Link>
              </li>
              <li>
                <Link to="/sell" className="text-light-text dark:text-dark-text hover:text-primary">
                  Sell Your Car
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-light-text dark:text-dark-text hover:text-primary">
                  About Us
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-light-text dark:text-dark-text hover:text-primary">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-light-text dark:text-dark-text hover:text-primary">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-light-text dark:text-dark-text hover:text-primary">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-light-text dark:text-dark-text hover:text-primary">
                Facebook
              </a>
              <a href="#" className="text-light-text dark:text-dark-text hover:text-primary">
                Twitter
              </a>
              <a href="#" className="text-light-text dark:text-dark-text hover:text-primary">
                Instagram
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 pt-8 border-t border-light-border dark:border-gray-800 text-center text-sm text-light-text dark:text-dark-text">
          <p>&copy; 2024 CarMarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

