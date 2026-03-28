import React from "react";
import styles from "./Feature.module.scss";
import { FiZap, FiShield, FiTrendingUp } from "react-icons/fi";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FiZap />,
    title: "Fast Transactions",
    desc: "Process payments instantly with minimal latency.",
  },
  {
    icon: <FiShield />,
    title: "Secure by Design",
    desc: "Built with enterprise-grade security standards.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Real-time Insights",
    desc: "Monitor performance with live analytics.",
  },
];

const Feature = () => {
  return (
    <section className={styles.featureSection}>
      <h2 className={styles.featureTitle}>Our Features</h2>
      <div className={styles.featureWrapper}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className={styles.featureCard}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }} // stagger effect
          >
            <div className={styles.icon}>{feature.icon}</div>
            <h3 className={styles.title}>{feature.title}</h3>
            <p className={styles.desc}>{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
