import "./Pricing.scss";
import { motion } from "framer-motion";
import { HiOutlineCheckCircle } from "react-icons/hi2";

const plans = [
  {
    name: "Basic",
    price: "$49",
    speed: "Perfect for small households",
    features: [
      "100 Mbps Download",
      "Unlimited Data Usage",
      "Standard Router included",
    ],
    buttonText: "Select Basic",
    featured: false,
  },
  {
    name: "Home",
    price: "$79",
    speed: "Optimized for 4K streaming & gaming",
    features: [
      "500 Mbps Download",
      "Priority Technical Support",
      "Wi-Fi 6 Smart Router",
      "No Installation Fees",
    ],
    buttonText: "Get Started Now",
    featured: true,
    badge: "MOST POPULAR",
  },
  {
    name: "Pro",
    price: "$129",
    speed: "For heavy users and smart homes",
    features: [
      "1 Gbps Download",
      "Static IP Address",
      "Whole-home Mesh System",
      "Dedicated 24/7 Account Manager",
    ],
    buttonText: "Go Pro",
    featured: false,
  },
];

function Pricing() {
  return (
    <section className="pricing" id="plans">
      <div className="pricing__container">
        <motion.div
          className="pricing__heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Transparent Pricing</h2>
          <p>Choose the plan that fits your digital lifestyle.</p>
        </motion.div>

        <div className="pricing__grid">
          {plans.map((plan, index) => (
            <motion.article
              className={`pricing__card ${
                plan.featured ? "pricing__card--featured" : ""
              }`}
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              {plan.featured && (
                <span className="pricing__badge">{plan.badge}</span>
              )}

              <span className="pricing__plan">{plan.name}</span>

              <div className="pricing__price-wrap">
                <strong className="pricing__price">{plan.price}</strong>
                <span className="pricing__per">/mo</span>
              </div>

              <p className="pricing__subtitle">{plan.speed}</p>

              <ul className="pricing__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <HiOutlineCheckCircle />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`pricing__button ${
                  plan.featured ? "pricing__button--featured" : ""
                }`}
              >
                {plan.buttonText}
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;