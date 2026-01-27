import { Navbar } from '../components/Navbar'
import styles from './content.module.scss'

export default function ForContentPage() {
    return(
        <div className={styles["cont-root"]}>
        <Navbar />
        <body>
            {/* <!-- Hero Section --> */}
            <section className={styles["hero"]}>
                <div className={styles["hero-content"]}>
                    <h1 className={styles['cont-title']}>Amplify Your Upcycling Content</h1>
                    <p className={styles["hero-subtitle"]}>Connect with a passionate community of sustainability enthusiasts</p>
                    <a href="#get-started" className={styles["cta-button"]}>Get Started</a>
                </div>
            </section>

            {/* <!-- Stats Section --> */}
            <section className={styles["stats-section"]}>
                <div className={styles["container"]}>
                    <div className={styles["section-header"]}>
                        <h2>Your Content, Amplified</h2>
                        <p>Join a thriving community of upcycling creators reaching engaged audiences</p>
                    </div>

                    <div className={styles["stats-grid"]}>
                        <div className={styles["stat-card"]}>
                            <span className={styles["stat-number"]}>92%</span>
                            <span className={styles["stat-label"]}>Audience Engagement Rate</span>
                        </div>
                        <div className={styles["stat-card"]}>
                            <span className={styles["stat-number"]}>5x</span>
                            <span className={styles["stat-label"]}>Growth in Niche Followers</span>
                        </div>
                        <div className={styles["stat-card"]}>
                            <span className={styles["stat-number"]}>50K+</span>
                            <span className={styles["stat-label"]}>Active Sustainability Advocates</span>
                        </div>
                        <div className={styles["stat-card"]}>
                            <span className={styles["stat-number"]}>4.8★</span>
                            <span className={styles["stat-label"]}>Average Creator Rating</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Showcase Section --> */}
            <section className={styles["showcase-section"]}>
                <div className={styles["container"]}>
                    <div className={styles["section-header"]}>
                        <h2>See What Creators Are Making</h2>
                        <p>Real transformations from our upcycling community</p>
                    </div>

                    <div className={styles["showcase-grid"]}>
                        <div className={styles["showcase-item"]}>
                            <div className={styles["showcase-image"]}>
                                Before & After
                            </div>
                            <h3>Denim Jacket Transformation</h3>
                            <p>By @EcoStyler</p>
                        </div>
                        <div className={styles["showcase-item"]}>
                            <div className={styles["showcase-image"]}>
                                Project Gallery
                            </div>
                            <h3>Vintage Tee Upcycle</h3>
                            <p>By @SustainableSewing</p>
                        </div>
                        <div className={styles["showcase-item"]}>
                            <div className={styles["showcase-image"]}>
                                Tutorial Preview
                            </div>
                            <h3>Patchwork Pants DIY</h3>
                            <p>By @ZeroWasteCreative</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section className={styles["features-section"]}>
                <div className={styles["container"]}>
                    <div className={styles["section-header"]}>
                        <h2>Powerful Tools for Content Creators</h2>
                        <p>Everything you need to create, share, and grow</p>
                    </div>

                    <div className={styles["features-content"]}>
                        <ul className={styles["feature-list"]}>
                            <li className={styles["feature-item"]}>
                                <div className={styles["feature-icon"]}>✓</div>
                                <div className={styles["feature-content"]}>
                                    <h4>Creator Profile & Portfolio</h4>
                                    <p>Build a stunning profile showcasing your best upcycling projects, tutorials, and transformations all in one place.</p>
                                </div>
                            </li>
                            <li className={styles["feature-item"]}>
                                <div className={styles["feature-icon"]}>✓</div>
                                <div className={styles["feature-content"]}>
                                    <h4>Content Scheduling & Planning</h4>
                                    <p>Plan your content calendar, schedule posts in advance, and maintain consistent engagement with your audience.</p>
                                </div>
                            </li>
                            <li className={styles["feature-item"]}>
                                <div className={styles["feature-icon"]}>✓</div>
                                <div className={styles["feature-content"]}>
                                    <h4>Engagement & Community Tools</h4>
                                </div>
                                <div className={styles["feature-icon"]}>✓</div>
                                <div className={styles["feature-content"]}>
                                    <h4>Content Scheduling & Planning</h4>
                                    <p>Plan your content calendar, schedule posts in advance, and maintain consistent engagement with your audience.</p>
                                </div>
                            </li>
                            <li className={styles["feature-item"]}>
                                <div className={styles["feature-icon"]}>✓</div>
                                <div className={styles["feature-content"]}>
                                    <h4>Engagement & Community Tools</h4>
                                    <p>Respond to comments, host live workshops, and build a loyal community around your upcycling content.</p>
                                </div>
                            </li>
                            <li className={styles["feature-item"]}>
                                <div className={styles["feature-icon"]}>✓</div>
                                <div className={styles["feature-content"]}>
                                    <h4>Brand Partnerships & Sponsorships</h4>
                                    <p>Connect with eco-conscious brands looking for authentic creators to partner with on campaigns and promotions.</p>
                                </div>
                            </li>
                        </ul>
                        <div className={styles["feature-image"]}>
                            Creator Dashboard
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Community Section --> */}
            <section className={styles["community-section"]}>
                <div className="container">
                    <div className="section-header">
                        <h2>Join a Thriving Community</h2>
                        <p>Connect, collaborate, and create with like-minded upcyclers</p>
                    </div>

                    <div className={styles["community-grid"]}>
                        <div className={styles["community-card"]}>
                            <div className={styles["community-image large"]}>
                                Community Workshop
                            </div>
                            <div className={styles["community-content"]}>
                                <h3>Weekly Challenges</h3>
                                <p>Participate in themed upcycling challenges and showcase your creativity to the community.</p>
                            </div>
                        </div>
                        <div className={styles["community-card"]}>
                            <div className={styles["community-content"]}>
                                <h3>Live Events</h3>
                                <p>Host or join live upcycling workshops, Q&A sessions, and collaborative design streams.</p>
                            </div>
                            <div className={styles["community-image"]}>
                                Live Stream
                            </div>
                        </div>
                        <div className={styles["community-card"]}>
                            <div className={styles["community-image"]}>
                                Creator Meetup
                            </div>
                            <div className={styles["community-content"]}>
                                <h3>Creator Network</h3>
                                <p>Build connections with other creators and grow together through shared knowledge and support.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <section className="cta-section" id="get-started">
                <div className="container">
                    <h2>Ready to Grow Your Creative Community?</h2>
                    <p>Join thousands of upcycling creators already inspiring sustainable living</p>
                    <div className="cta-buttons">
                        <a href="#" className="btn-primary">Start Creating Free</a>
                        <a href="#" className="btn-secondary">View Success Stories</a>
                    </div>
                </div>
            </section>

            {/* <!-- Footer --> */}
            <footer className={styles["cont-footer"]}>
                <div className={styles["container"]}>
                    <div className={styles["footer-content"]}>
                        <div className={styles["footer-section"]}>
                            <h4>About Us</h4>
                            <p>Empowering upcycling creators to reach passionate audiences and build sustainable communities through innovative content tools.</p>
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
    );
}