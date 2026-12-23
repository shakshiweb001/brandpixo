import React from 'react';
import { Link } from 'react-router-dom';
import { m as motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import styles from './HomeHero.module.scss';

const ease = [0.16, 1, 0.3, 1];
const photo = (width) => `https://images.unsplash.com/photo-1758876203026-99a024dc43b9?auto=format&fit=crop&w=${width}&h=${Math.round(width * 1.12)}&q=78`;

export default function HomeHero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    // Content is never hidden (opacity stays 1) so text and images can paint immediately.
    initial: reduceMotion ? false : { y: 16 },
    animate: { y: 0 },
    transition: { duration: 0.8, ease, delay },
  });

  return (
    <section className={styles.hero} id="home">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <motion.span className={styles.eyebrow} {...reveal(0.05)}>Website design · WordPress · Branding · SEO</motion.span>
          <motion.h1 {...reveal(0.12)}>
            Website design and development agency for{' '}
            <span className={styles.highlight}>businesses ready to grow.</span>
          </motion.h1>
          <motion.p className={styles.lead} {...reveal(0.22)}>
            BrandPixo combines thoughtful strategy, distinctive design and reliable development to create websites that explain what you do, build trust and turn the right visitors into enquiries. From WordPress websites to custom digital experiences, we shape each project around your business goals.
          </motion.p>
          <motion.div className={styles.actions} {...reveal(0.32)}>
            <Link to="/contact" className={styles.primary}>Discuss your website <FiArrowUpRight /></Link>
            <Link to="/services" className={styles.secondary}>See our services</Link>
          </motion.div>
        </div>

        <motion.div
          className={styles.visual}
          initial={reduceMotion ? false : { scale: 0.97 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        >
          <div className={styles.backing} aria-hidden="true" />
          <figure className={styles.photo}>
            {/* Photo by Vitaly Gariev on Unsplash (free licence) */}
            <img
              src={photo(1000)}
              srcSet={[480, 720, 1000, 1400].map((width) => `${photo(width)} ${width}w`).join(', ')}
              sizes="(max-width: 1024px) min(92vw, 610px), 40vw"
              alt="Two people planning a website together at a laptop, with project notes on the wall behind them"
              width="1000"
              height="1120"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </motion.div>
      </div>

      <a className={styles.scrollCue} href="#studio"><FiArrowDown /><span>Explore our studio</span></a>
    </section>
  );
}
