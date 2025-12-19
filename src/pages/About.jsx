import { motion } from 'framer-motion';

const About = () => {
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
            About CarMarket
          </h1>
          <p className="text-2xl text-primary font-semibold mb-8">
            Drive Smart. Buy Better.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-light-card dark:bg-gray-800 p-8 rounded-lg shadow-xl mb-8"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            Welcome to <span className="font-bold text-primary">CarMarket</span>, a modern marketplace for buying and selling trusted second-hand cars.
            We make car discovery simple, transparent, and reliable — combining verified listings, smooth browsing, and an immersive user experience.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            Whether you're searching for a budget-friendly daily driver or upgrading to your dream car, our platform helps you find the right car at the right price.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Our mission is to revolutionize the used car market by providing a seamless, trustworthy, and user-friendly experience for both buyers and sellers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-light-card dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-light-text dark:text-dark-text">
              Our Vision
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              To become the most trusted and preferred platform for buying and selling pre-owned vehicles, making car ownership accessible to everyone.
            </p>
          </div>

          <div className="bg-light-card dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-light-text dark:text-dark-text">
              Our Values
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Transparency, reliability, and customer satisfaction are at the core of everything we do. We believe every car deserves a second life.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

