"use client";
import { motion } from "framer-motion";

export const FadeIn = ({ children, delay = 0, className = "", style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const SlideUp = ({ children, delay = 0, className = "", style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({ children, className = "", style = {} }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px" }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.1
        }
      }
    }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = "", style = {} }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);
