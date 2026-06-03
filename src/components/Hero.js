import { motion } from "framer-motion";

function Hero() {

  return (

    <div className="hero">

      <motion.img
        src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
        alt="Happy Family New Home"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          width: "320px",
          borderRadius: "20px",
          marginBottom: "20px"
        }}
      />

      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Find Your Dream Home 🌍
      </motion.h1>

      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Luxury Homes • Happy Families • Better Living
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Explore Properties
      </motion.button>

    </div>

  );

}

export default Hero;