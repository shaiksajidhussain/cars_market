import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cars } from '../data/cars';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === parseInt(id));

  if (!car) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Car not found</h2>
          <Link to="/browse" className="text-primary hover:underline">
            Browse all cars
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="mb-6 text-primary hover:underline flex items-center"
        >
          ← Back to Browse
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-light-card dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <h1 className="text-4xl font-bold mb-4 text-light-text dark:text-dark-text">
                {car.brand} {car.model}
              </h1>
              <p className="text-3xl font-bold text-primary mb-6">
                ${car.price.toLocaleString()}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Year</p>
                  <p className="text-lg font-semibold text-light-text dark:text-dark-text">
                    {car.year}
                  </p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Mileage</p>
                  <p className="text-lg font-semibold text-light-text dark:text-dark-text">
                    {car.mileage.toLocaleString()} mi
                  </p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Fuel Type</p>
                  <p className="text-lg font-semibold text-light-text dark:text-dark-text">
                    {car.fuelType}
                  </p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Transmission</p>
                  <p className="text-lg font-semibold text-light-text dark:text-dark-text">
                    {car.transmission}
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-3 text-light-text dark:text-dark-text">
                  Description
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{car.description}</p>
              </div>

              <div className="flex gap-4">
                <Link
                  to="/contact"
                  className="flex-1 text-center bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Contact Dealer
                </Link>
                <button className="flex-1 bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
                  Schedule Test Drive
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CarDetails;

