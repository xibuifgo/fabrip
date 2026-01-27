import styles from './bus.module.scss'
import { Navbar } from '../components/Navbar';

export default function BusinessesPage() {
  return (
    <div>
    <Navbar />
    <body className={styles['buss-root']}>
        <section className={styles["hero"]}>
            <div className={styles["hero-content"]}>
                <h1 className={styles["buss-title"]}>Grow Your Tailoring Business</h1>
                <p className={styles["hero-subtitle"]}>Put your business on the map</p>
                <a href="#get-started" className={styles["cta-button"]}>Get Started</a>
            </div>
        </section>

        {/* <!-- Stats Section --> */}
        <section className={styles["stats-section"]}>
            <div className={styles["container"]}>
                <div className={styles["section-header"]}>
                    <h2 className={styles["section-header-h2"]}>The Numbers Speak for Themselves</h2>
                    <p className={styles["section-header-p"]}>Join thousands of tailoring businesses already thriving on our platform</p>
                </div>

                <div className={styles["stats-grid"]}>
                    <div className={styles["stat-card"]}>
                        <span className={styles["stat-number"]}>85%</span>
                        <span className={styles["stat-label"]}>Increase in Customer Reach</span>
                    </div>
                    <div className={styles["stat-card"]}>
                        <span className={styles["stat-number"]}>3x</span>
                        <span className={styles["stat-label"]}>More Bookings on Average</span>
                    </div>
                    <div className={styles["stat-card"]}>
                        <span className={styles["stat-number"]}>10K+</span>
                        <span className={styles["stat-label"]}>Active Customers Monthly</span>
                    </div>
                    <div className={styles["stat-card"]}>
                        <span className={styles["stat-number"]}>24/7</span>
                        <span className={styles["stat-label"]}>Visibility & Accessibility</span>
                    </div>
                </div>
            </div>
        </section>

        {/* <!-- Benefits Section --> */}
        <section className={styles["benefits-section"]}>
            <div className={styles["container"]}>
                <div className={styles["section-header"]}>
                    <h2>Why Tailors Choose Us</h2>
                    <p>Everything you need to take your tailoring business to the next level</p>
                </div>

                <div className={styles["benefits-grid"]}>
                    <div className={styles["benefit-card"]}>
                        <span className={styles["benefit-icon"]}>🎯</span>
                        <h3>Targeted Exposure</h3>
                        <p>Reach customers actively searching for tailoring services in your area. Get discovered by the right people at the right time.</p>
                    </div>
                    <div className={styles["benefit-card"]}>
                        <span className={styles["benefit-icon"]}>📈</span>
                        <h3>Business Growth</h3>
                        <p>Track your performance with detailed analytics. Understand your customers and grow your revenue with data-driven insights.</p>
                    </div>
                    <div className={styles["benefit-card"]}>
                        <span className={styles["benefit-icon"]}>⭐</span>
                        <h3>Build Your Reputation</h3>
                        <p>Collect reviews and ratings from satisfied customers. Build trust and credibility that attracts new business.</p>
                    </div>
                    <div className={styles["benefit-card"]}>
                        <span className={styles["benefit-icon"]}>📅</span>
                        <h3>Easy Booking System</h3>
                        <p>Let customers book appointments directly through the app. Manage your schedule efficiently and reduce no-shows.</p>
                    </div>
                    <div className={styles["benefit-card"]}>
                        <span className={styles["benefit-icon"]}>💬</span>
                        <h3>Direct Communication</h3>
                        <p>Stay connected with customers through built-in messaging. Answer questions and build relationships effortlessly.</p>
                    </div>
                    <div className={styles["benefit-card"]}>
                        <span className={styles["benefit-icon"]}>📸</span>
                        <h3>Showcase Your Work</h3>
                        <p>Display your portfolio with high-quality images. Let your craftsmanship speak for itself and attract premium clients.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* <!-- Features Section --> */}
        <section className={styles["features-section"]}>
            <div className={styles["container"]}>
                <div className={styles["section-header"]}>
                    <h2>Powerful Features for Your Business</h2>
                    <p>Everything you need, all in one place</p>
                </div>

                <div className={styles["features-content"]}>
                    <ul className={styles["feature-list"]}>
                        <li className={styles["feature-item"]}>
                            <div className={styles["feature-icon"]}>✓</div>
                            <div className={styles["feature-content"]}>
                                <h4>Professional Business Profile</h4>
                                <p>Create a stunning profile with your services, pricing, portfolio, and customer reviews all in one place.</p>
                            </div>
                        </li>
                        <li className={styles["feature-item"]}>
                            <div className={styles["feature-icon"]}>✓</div>
                            <div className={styles["feature-content"]}>
                                <h4>Smart Appointment Management</h4>
                                <p>Automated scheduling system that syncs with your calendar. Send reminders and reduce missed appointments.</p>
                            </div>
                        </li>
                        <li className={styles["feature-item"]}>
                            <div className={styles["feature-icon"]}>✓</div>
                            <div className={styles["feature-content"]}>
                                <h4>Secure Payment Processing</h4>
                                <p>Accept deposits and payments directly through the platform. Fast, secure, and hassle-free transactions.</p>
                            </div>
                        </li>
                        <li className={styles["feature-item"]}>
                            <div className={styles["feature-icon"]}>✓</div>
                            <div className={styles["feature-content"]}>
                                <h4>Marketing Tools & Promotions</h4>
                                <p>Run special offers, attract new customers, and keep existing ones coming back with built-in promotional tools.</p>
                            </div>
                        </li>
                    </ul>
                    <div className={styles["feature-image"]}>
                        App Dashboard
                    </div>
                </div>
            </div>
        </section>

        {/* <!-- CTA Section --> */}
        <section className={styles["cta-section"]} id="get-started">
            <div className={styles["container"]}>
                <h2>Ready to Grow Your Business?</h2>
                <p>Join thousands of successful tailors already on our platform</p>
                <div className={styles["cta-buttons"]}>
                    <a href="#" className={styles["btn-primary"]}>Get Started Free</a>
                    <a href="#" className={styles["btn-secondary"]}>Schedule a Demo</a>
                </div>
            </div>
        </section>

        {/* <!-- Footer --> */}
        <footer>
            <div className={styles["container"]}>
                <div className={styles["footer-content"]}>
                    <div className={styles["footer-section"]}>
                        <h4>About Us</h4>
                        <p>Empowering tailoring businesses to reach more customers and grow their revenue through innovative technology.</p>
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
    </body>
    </div>
  )
}