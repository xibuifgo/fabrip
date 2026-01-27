'use client';

import styles from './contact.module.scss';
import { Navbar } from '../components/Navbar';
import { useEffect, useRef, useState } from 'react';

export default function ContactUsPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Form submission handler
    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      
      const submitBtn = formRef.current?.querySelector('.submit-btn') as HTMLButtonElement;
      
      if (!submitBtn) return;

      // Show loading state
      setIsLoading(true);
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Simulate form submission
      setTimeout(() => {
        setShowSuccess(true);
        setIsLoading(false);
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
        
        // Reset form
        if (formRef.current) {
          formRef.current.reset();
        }
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setShowSuccess(false);
        }, 5000);
      }, 1500);
    };

    const form = formRef.current;
    if (form) {
      form.addEventListener('submit', handleFormSubmit as any);
    }

    return () => {
      if (form) {
        form.removeEventListener('submit', handleFormSubmit as any);
      }
    };
  }, []);

  useEffect(() => {
    // Input focus animation
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      const handleFocus = () => {
        const parent = input.parentElement;
        if (parent) {
          parent.style.transform = 'scale(1.02)';
        }
      };
      
      const handleBlur = () => {
        const parent = input.parentElement;
        if (parent) {
          parent.style.transform = 'scale(1)';
        }
      };
      
      input.addEventListener('focus', handleFocus);
      input.addEventListener('blur', handleBlur);
      
      return () => {
        input.removeEventListener('focus', handleFocus);
        input.removeEventListener('blur', handleBlur);
      };
    });
  }, []);
  return (
    <div>
    <Navbar />
    <main className={styles.contactRoot}>
        <header className={styles.header}>
            <h1 className={styles.contactTitle}>Get In Touch</h1>
            <p className={styles.tagline}>We'd love to hear from you. Let's start a conversation.</p>
        </header>

        <section className={styles["contact-section"]}>
            <div className={styles["container"]}>
                <div className={styles["contact-wrapper"]}>
                    <div className={styles["contact-info"]}>
                        <h2>Contact Information</h2>
                        <p>Have a question or want to work together? Fill out the form and we'll get back to you as soon as possible.</p>

                        <div className={styles["info-card"]}>
                            <h3><span className={styles["icon"]}>📧</span> Email</h3>
                            <p><a href="mailto:info@company.com">info@company.com</a></p>
                            <p><a href="mailto:support@company.com">support@company.com</a></p>
                        </div>
                    </div>

                    <div className={styles["contact-form"]}>
                        <h3>Send us a message</h3>
                        <form id="contactForm" ref={formRef}>
                            <div className={styles["form-group"]}>
                                <label htmlFor="name">Full Name *</label>
                                <input type="text" id="name" name="name" placeholder="John Doe" required />
                            </div>

                            <div className={styles["form-group"]}>
                                <label htmlFor="email">Email Address *</label>
                                <input type="email" id="email" name="email" placeholder="john@example.com" required />
                            </div>

                            <div className={styles["form-group"]} >
                                <label htmlFor="subject">Subject *</label>
                                <select id="subject" name="subject" required>
                                    <option value="">Select a subject</option>
                                    <option value="general">General Inquiry</option>
                                    <option value="support">Technical Support</option>
                                    <option value="partnership">Partnership Opportunity</option>
                                    <option value="feedback">Feedback</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className={styles["form-group"]}>
                                <label htmlFor="message">Message *</label>
                                <textarea id="message" name="message" placeholder="Tell us how we can help you..." required></textarea>
                            </div>

                            <button type="submit" className={styles["submit-btn"]}>Send Message</button>

                            <div className={`${styles["success-message"]} ${showSuccess ? styles.show : ''}`}>
                                ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>

        <footer className={styles["contact-footer"]}>
            <div className={styles["container"]}>
                <div className={styles["footer-content"]}>
                    <div className={styles["footer-section"]}>
                        <h4>About Us</h4>
                        <p>Empowering innovation through collaboration and excellence. We're committed to making a lasting impact.</p>
                    </div>
                    <div className={styles["footer-section"]}>
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#mission">Mission</a></li>
                            <li><a href="#team">Team</a></li>
                            <li><a href="#contact">Contact</a></li>
                            <li><a href="#privacy">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div className={styles["footer-section"]}>
                        <h4>Connect</h4>
                        <div className={styles["social-links"]}>
                            <a href="#" className={styles["social-icon"]}>LinkedIn</a>
                            <a href="#" className={styles["social-icon"]}>Twitter</a>
                            <a href="#" className={styles["social-icon"]}>Facebook</a>
                        </div>
                    </div>
                </div>
                <div className={styles["footer-bottom"]}>
                    <p>&copy; 2026 Your Company. All rights reserved.</p>
                </div>
            </div>
        </footer>
    </main>
    </div>
  );
}