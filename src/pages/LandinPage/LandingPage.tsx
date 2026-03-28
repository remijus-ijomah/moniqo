import React from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Feature from "./components/Features/Feature";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";
import styles from './LandingPage.module.scss'
import { sectionVariant, fadeInUpVariant } from "../../utils/animations";

const LandingPage = () => {
  return (
    <div className={styles.landingPageWrapper}>
      <Navbar />

      {/* Hero Section with staggered children */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        {/* Each child animates individually */}
        <motion.div variants={fadeInUpVariant}>
          <Hero />
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        {/** Animate children one by one */}
        <motion.div variants={fadeInUpVariant}>
          <Feature />
        </motion.div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        id="cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        <motion.div variants={fadeInUpVariant}>
          <CTA />
        </motion.div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default LandingPage;
