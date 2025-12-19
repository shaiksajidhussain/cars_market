import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-light-text dark:text-dark-text">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Get in touch with our team
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-light-card dark:bg-gray-800 p-8 rounded-lg shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-6 text-light-text dark:text-dark-text">
              Get in Touch
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">
                  📧 Email
                </h3>
                <p className="text-gray-600 dark:text-gray-400">info@carmarket.com</p>
              </div>
              <div>
                <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">
                  📞 Phone
                </h3>
                <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
              </div>
              <div>
                <h3 className="font-semibold text-light-text dark:text-dark-text mb-2">
                  📍 Address
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  123 Car Street<br />
                  Auto City, AC 12345
                </p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="bg-light-card dark:bg-gray-800 p-8 rounded-lg shadow-xl"
          >
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

