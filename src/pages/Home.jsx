import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CarCard from '../components/CarCard';
import { cars } from '../data/cars';

const Home = () => {
  const featuredCars = cars.slice(0, 6);

  return (
    <div>
      <Hero />
      <Features />
      
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-light-text dark:text-dark-text">
              Featured Cars
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Discover our handpicked selection of quality pre-owned vehicles
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <CarCard key={car.id} car={car} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

