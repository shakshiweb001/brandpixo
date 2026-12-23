import React from 'react';
import { Link } from 'react-router-dom';
import { m as motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import styles from './HomeHero.module.scss';

const ease = [0.16, 1, 0.3, 1];

export default function HomeHero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const driftUp = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : -48]);
  const driftDown = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : 36]);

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
          <div className={styles.glow} aria-hidden="true" />

          <figure className={styles.browser}>
            <div className={styles.browserBar} aria-hidden="true"><i /><i /><i /><span>Your website</span></div>
            <img
              src="/illustrations/hero-page.webp"
              alt="Example website page with a clear headline, one main button, services and customer reviews"
              width="1000"
              height="1250"
              fetchPriority="high"
              decoding="async"
            />
          </figure>

          <motion.figure className={styles.appCard} style={{ y: driftUp }}>
            <img
              src="/illustrations/hero-enquiry.webp"
              alt="Example website enquiry form with name, phone and project fields"
              width="800"
              height="600"
              decoding="async"
            />
          </motion.figure>

          <motion.figure className={styles.clientCard} style={{ y: driftDown }}>
            <img
              src="/illustrations/hero-mobile.webp"
              alt="Example mobile page with large text and a message button"
              width="600"
              height="800"
              decoding="async"
            />
          </motion.figure>
        </motion.div>
      </div>

      <a className={styles.scrollCue} href="#studio"><FiArrowDown /><span>Explore our studio</span></a>
    </section>
  );
}
