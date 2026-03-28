import React, { useRef } from "react";
import styles from "./Hero.module.scss";
import {
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcVisa,
} from "react-icons/fa";
import { motion, useMotionValue, useTransform } from "framer-motion";

const Hero = () => {
  const mockCardRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  // Framer Motion values for smooth rotation
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const rotateXTransform = useTransform(rotateX, (v) => v);
  const rotateYTransform = useTransform(rotateY, (v) => v);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (max ±10 deg)
    const rotY = ((x - centerX) / centerX) * 10;
    const rotX = ((centerY - y) / centerY) * 10;

    rotateX.set(rotX);
    rotateY.set(rotY);

    // Small rotation for icons container
    if (iconsRef.current) {
      iconsRef.current.style.transform = `rotateY(${rotY / 2}deg) rotateX(${rotX / 2}deg)`;
    }
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    if (iconsRef.current) iconsRef.current.style.transform = "";
  };

  return (
    <div
      className={styles.hero}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Parallax background layers */}
      <div className={styles.backgroundLayer1}></div>
      <div className={styles.backgroundLayer2}></div>

      {/* Card 1: Mock Card */}
      <motion.div
        className={styles.card}
        style={{
          rotateX: rotateXTransform,
          rotateY: rotateYTransform,
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Secure Global Transactions</h2>
        <div className={styles.text}>
          <h1>
            Smarter Payments <br /> for Modern Businesses
          </h1>
          <p>
            Streamline transactions, gain insights, and scale your financial
            operations with confidence.
          </p>

          <div className={styles.actions}>
            <button className={styles["btn-primary"]}>Start Free</button>
            <button className={styles["btn-secondary"]}>Live Demo</button>
          </div>

          <motion.div
            ref={mockCardRef}
            className={styles["mock-card"]}
            animate={{
              y: [0, -10, 5, 0],
              rotateY: [0, 5, -5, 0],
              rotateX: [0, 3, -3, 0],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            Dashboard Preview
          </motion.div>
        </div>
      </motion.div>

      {/* Card 2: Credit Card Icons */}
      <div className={styles.card}>
        <h2>We Support All Major Cards</h2>
        <div ref={iconsRef} className={styles.icons}>
          {/* 3D stacked icons */}
          <motion.div
            className={styles.iconWrapper}
            animate={{
              y: [0, -8, 4, 0],
              rotateY: [0, 10, -10, 0],
              rotateX: [0, 5, -5, 0],
            }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <FaCcVisa />
          </motion.div>
          <motion.div
            className={styles.iconWrapper}
            animate={{
              y: [0, -6, 3, 0],
              rotateY: [0, 8, -8, 0],
              rotateX: [0, 4, -4, 0],
            }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
          >
            <FaCcMastercard />
          </motion.div>
          <motion.div
            className={styles.iconWrapper}
            animate={{
              y: [0, -5, 2, 0],
              rotateY: [0, 6, -6, 0],
              rotateX: [0, 3, -3, 0],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <FaCcAmex />
          </motion.div>
          <motion.div
            className={styles.iconWrapper}
            animate={{
              y: [0, -7, 3, 0],
              rotateY: [0, 9, -9, 0],
              rotateX: [0, 5, -5, 0],
            }}
            transition={{ repeat: Infinity, duration: 5.8, ease: "easeInOut" }}
          >
            <FaCcDiscover />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
