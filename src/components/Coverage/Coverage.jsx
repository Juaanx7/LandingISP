import "./Coverage.scss";
import { motion } from "framer-motion";
import { HiOutlineGlobeAlt, HiOutlineSignal } from "react-icons/hi2";
import mapImage from "../../assets/argentina-map.png";

function Coverage() {
  return (
    <section className="coverage" id="coverage">
      <div className="coverage__container">
        <motion.div
          className="coverage__media"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div className="coverage__image-wrap">
            <img src={mapImage} alt="Coverage map of Argentina" />
          </div>
        </motion.div>

        <motion.div
          className="coverage__content"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <h2>Coverage Across Argentina</h2>

          <p className="coverage__text">
            Our high-speed fiber backbone is rapidly expanding across Argentina.
            From the bustling streets of Buenos Aires to the tech hubs of
            Córdoba and Mendoza, our hybrid satellite-mesh technology ensures
            hyper-speed connectivity even in the most remote regions.
          </p>

          <div className="coverage__stats">
            <div className="coverage__stat">
              <span className="coverage__icon">
                <HiOutlineGlobeAlt />
              </span>
              <div>
                <strong>24 Provinces Covered</strong>
                <p>Full national reach with local hubs.</p>
              </div>
            </div>

            <div className="coverage__stat">
              <span className="coverage__icon">
                <HiOutlineSignal />
              </span>
              <div>
                <strong>98% Service Availability</strong>
                <p>In supported regions with zero-downtime maintenance.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Coverage;