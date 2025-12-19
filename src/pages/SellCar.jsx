import { useState } from 'react';
import { motion } from 'framer-motion';

const SellCar = () => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    mileage: '',
    price: '',
    fuelType: '',
    transmission: '',
    description: '',
    contact: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your listing has been submitted. We will contact you soon.');
    setFormData({
      brand: '',
      model: '',
      year: '',
      mileage: '',
      price: '',
      fuelType: '',
      transmission: '',
      description: '',
      contact: '',
    });
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-light-text dark:text-dark-text">
            Sell Your Car
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            List your car and reach thousands of potential buyers
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-light-card dark:bg-gray-800 p-8 rounded-lg shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Brand *
              </label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Model *
              </label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Year *
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Mileage *
              </label>
              <input
                type="number"
                name="mileage"
                value={formData.mileage}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Price ($) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Fuel Type *
              </label>
              <select
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              >
                <option value="">Select</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Transmission *
              </label>
              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              >
                <option value="">Select</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
                Contact Info *
              </label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2 text-light-text dark:text-dark-text">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full p-3 border border-light-border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-700 text-light-text dark:text-dark-text"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
          >
            Submit Listing
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
};

export default SellCar;

