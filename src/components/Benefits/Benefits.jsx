import "./Benefits.scss";
import { motion } from "framer-motion";
import {
  HiOutlineBolt,
  HiOutlineSignal,
  HiOutlineShieldCheck,
  HiOutlineChatBubbleBottomCenterText,
} from "react-icons/hi2";

const benefitsData = [
  {
    icon: <HiOutlineBolt />,
    title: "Ultra-fast speeds",
    text: "Gigabit transfers in seconds. Download 4K movies in the blink of an eye.",
  },
  {
    icon: <HiOutlineSignal />,
    title: "Low latency",
    text: "Sub-10ms ping for competitive gaming and seamless 8K live streaming.",
  },
  {
    icon: <HiOutlineShieldCheck />,
    title: "Reliable connection",
    text: "99.9% uptime guaranteed by our state-of-the-art redundant mesh network.",
  },
  {
    icon: <HiOutlineChatBubbleBottomCenterText />,
    title: "24/7 Pro support",
    text: "Our domestic expert team is always online to help with your technical needs.",
  },
];

function Benefits() {
  return (
    <section className="benefits" id="support">
      <div className="benefits__container">
        <motion.div
          className="benefits__heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Engineered for Excellence</h2>
          <span className="benefits__line" />
          <p>
            Our network is built on pure fiber-optic technology, delivering
            speed and reliability where others fail.
          </p>
        </motion.div>

        <div className="benefits__grid">
          {benefitsData.map((item, index) => (
            <motion.article
              className="benefits__card"
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="benefits__icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;