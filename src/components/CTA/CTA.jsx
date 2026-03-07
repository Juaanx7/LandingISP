import "./CTA.scss";
import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="cta" id="contact">
      <motion.div
        className="cta__container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <h2>Ready to Experience the Speed?</h2>

        <p>
          Get your free installation and start enjoying hyper-fast fiber
          connectivity built for work, gaming and streaming.
        </p>

        <div className="cta__actions">
          <a href="#plans" className="cta__button cta__button--primary">
            Get Started Today
          </a>

          <a href="#contact" className="cta__button cta__button--secondary">
            Message Us on WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default CTA;