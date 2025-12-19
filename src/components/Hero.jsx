import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('https://imgs.search.brave.com/nnDU8UWrRlmzS_HkU1482uHnkmQppz5N8LIynocnRJ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjEx/MTcwOTI2NS9waG90/by9zYWx0Zm9yZC1l/bmdsYW5kLXNlY29u/ZC1oYW5kLWNhcnMt/YXJlLWRpc3BsYXll/ZC1mb3Itc2FsZS1v/dXRzaWRlLWEtdXNl/ZC1jYXItbG90LW9u/LW1heS0xOS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9Y2Ez/aERzSmxmZURoSmk1/RlMwMXV6dWRlZk5k/dXY5QzRraVdndm9m/NFUwZz0')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-dark-bg/80 z-0"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-5 z-[1]"></div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 relative"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
        >
          Find Your Next Car —<br />
          Smarter & Faster
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-light-text dark:text-dark-text mb-8 max-w-3xl mx-auto"
        >
          Browse verified pre-owned cars with transparent pricing, detailed inspections, and a seamless buying experience.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="/browse"
            className="px-8 py-4 bg-primary text-white rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
          >
            🚗 Browse Cars
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 bg-secondary text-white rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
          >
            📞 Contact Dealer
          </Link>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-light-bg dark:from-dark-bg to-transparent z-10"></div>
    </section>
  );
};

export default Hero;

