import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: '🔍',
      title: 'Smart Search & Filters',
      description: 'Search cars by brand, price range, fuel type, transmission, mileage, and year — all in real time.',
    },
    {
      icon: '✅',
      title: 'Verified Listings',
      description: 'Every car goes through quality checks to ensure genuine ownership and accurate details.',
    },
    {
      icon: '📸',
      title: 'High-Quality Car Gallery',
      description: '360° car images with smooth animations for an immersive viewing experience.',
    },
    {
      icon: '🌙',
      title: 'Light & Dark Mode',
      description: 'Switch effortlessly between light and dark mode for comfortable browsing anytime.',
    },
    {
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Optimized for mobile, tablet, and desktop — smooth and fast everywhere.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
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
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Experience the best in car buying and selling
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-light-card dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-light-text dark:text-dark-text">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;

