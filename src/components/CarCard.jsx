import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CarCard = ({ car, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ scale: 1.05 }}
      className="bg-light-card dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
          ${car.price.toLocaleString()}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
          {car.brand} {car.model}
        </h3>
        
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <span className="font-semibold mr-2">Year:</span>
            {car.year}
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <span className="font-semibold mr-2">Mileage:</span>
            {car.mileage.toLocaleString()} mi
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <span className="font-semibold mr-2">Fuel:</span>
            {car.fuelType}
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <span className="font-semibold mr-2">Trans:</span>
            {car.transmission}
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="block w-full text-center bg-primary text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default CarCard;

