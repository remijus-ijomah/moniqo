import React, { useState } from "react";
import styles from "./Navbar.module.scss";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Moniqo</div>

      {/* Hamburger Icon for Mobile */}
      <div className={styles.hamburger} onClick={toggleMenu}>
        {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
      </div>

      {/* Nav Links */}
      <div className={`${styles.navLinks} ${isOpen ? styles.active : ""}`}>
        <NavLink to={"#features"} onClick={() => setIsOpen(false)}>
          Features
        </NavLink>
        <NavLink to={"#about"} onClick={() => setIsOpen(false)}>
          About
        </NavLink>
        <NavLink to={"#contact"} onClick={() => setIsOpen(false)}>
          Contact
        </NavLink>
        <button className={styles.startBtn}>Start Free</button>
      </div>
    </nav>
  );
};

export default Navbar;
