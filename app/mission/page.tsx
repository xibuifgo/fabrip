'use client';

import styles from './mission.module.scss';
import { Navbar } from '../components/Navbar';
import { useEffect } from 'react';

export default function MissionPage() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach(el => {
      observer.observe(el);
    });

    return () => {
      document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.unobserve(el);
      });
    };
  }, []);
  return (
    <div>
    <Navbar />
    <main className={styles.missionRoot}>
        <header className={styles.header}>
            <h1 className={styles.missionTitle}>Our Mission</h1>
            <p className={styles.tagline}>Empowering innovation through collaboration and excellence</p>
        </header>

        <section className={styles["mission-section"]}>
            <div className={styles["container"]}>
                <div className={styles["mission-content"]}>
                    <div className={styles["mission-text"]}>
                        <h2>What Drives Us</h2>
                        <p>We believe in creating meaningful solutions that make a lasting impact. Our mission is to push boundaries, embrace innovation, and deliver excellence in everything we do.</p>
                        <p>Through dedication and collaboration, we strive to build a better future for our clients, our team, and the communities we serve.</p>
                    </div>
                    <div className={styles["mission-image"]}>
                        Mission Image
                    </div>
                </div>

                <div className={styles["values-grid"]}>
                    <div className={styles["value-card"]}>
                        <h3>Innovation</h3>
                        <p>We constantly seek new ways to solve problems and push the boundaries of what's possible.</p>
                    </div>
                    <div className={styles["value-card"]}>
                        <h3>Integrity</h3>
                        <p>We conduct our business with transparency, honesty, and strong moral principles.</p>
                    </div>
                    <div className={styles["value-card"]}>
                        <h3>Excellence</h3>
                        <p>We are committed to delivering the highest quality in all our endeavors.</p>
                    </div>
                </div>
            </div>
        </section>

        <section className={styles["team-section"]}>
            <div className={styles["container"]}>
                <h2>Meet Our Team</h2>
                <div className={styles["team-grid"]}>
                    <div className={styles["team-member"]}>
                        <div className={styles["team-photo"]}>👤</div>
                        <h3>Sarah Johnson</h3>
                        <p className={styles.role}>Chief Executive Officer</p>
                        <p>With over 15 years of industry experience, Sarah leads our vision with passion and strategic insight.</p>
                    </div>
                    <div className={styles["team-member"]}>
                        <div className={styles["team-photo"]}>👤</div>
                        <h3>Michael Chen</h3>
                        <p className={styles.role}>Chief Technology Officer</p>
                        <p>Michael drives our technical innovation, ensuring we stay at the forefront of technology.</p>
                    </div>
                    <div className={styles["team-member"]}>
                        <div className={styles["team-photo"]}>👤</div>
                        <h3>Emily Rodriguez</h3>
                        <p className={styles.role}>Head of Design</p>
                        <p>Emily crafts beautiful, user-centered experiences that delight and inspire.</p>
                    </div>
                    <div className={styles["team-member"]}>
                        <div className={styles["team-photo"]}>👤</div>
                        <h3>David Park</h3>
                        <p className={styles.role}>Head of Operations</p>
                        <p>David ensures seamless execution and operational excellence across all our initiatives.</p>
                    </div>
                </div>
            </div>
        </section>
    </main>
    </div>
  );
}