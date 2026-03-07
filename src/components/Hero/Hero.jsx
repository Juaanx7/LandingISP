import { motion } from "framer-motion";
import "./Hero.scss";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay" />

      <div className="hero__content">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Next-gen connectivity
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Hyper-Speed <br />
          Internet for the <br />
          <span>Modern World</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Experience unparalleled stability and fiber-optic speeds designed
          for the next generation of streaming, gaming, and remote work.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a href="#plans" className="hero__btn hero__btn--primary">
            View Plans
          </a>
          <a href="#coverage" className="hero__btn hero__btn--secondary">
            Check Availability
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;