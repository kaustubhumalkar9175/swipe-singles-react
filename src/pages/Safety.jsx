import Footer from "../components/Footer";
import Header from "../components/Header";
import "./safety.css";

import whyImg from "../assets/safety.webp";

const Safety = () => {
    return (
        <>
            <Header />

            {/* SAFETY HERO */}
            <section
                id="eight-banner-about"
                className="eight-banner-section-safety"
            >
                <div className="container">
                    <div className="banner-content-safety">
                        <h1>
                            Stay safe. <br />
                            Stay confident. <br />
                            Stay connected.
                        </h1>

                        <p>
                            We want you to meet real people and feel good while doing it.
                            Here's how we keep things safe, honest, and respectful.
                        </p>

                        <div className="banner-buttons-about">
                            <a href="#" className="gradient-btn">
                                Get the App
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            {/* WHY SAFETY MATTERS */}
            <section className="safety-why-section">
                <div className="container">
                    <h2 className="cta-heading text-center">
                        Why Safety Matters to Us
                    </h2>

                    <div className="safety-why-grid">
                        {/* LEFT IMAGE */}
                        <div className="safety-image">
                            <img
                                src={whyImg}
                                alt="Swipe Singles App Preview"
                            />
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="safety-text">
                            <p className="cta-subtext">
                                Real connection only works when people feel protected.
                                <br /><br />
                                So we've built Swipe Singles with safety woven into every detail -
                                from verified profiles to private controls that put you in charge.
                                <br /><br />
                                You should feel relaxed, respected, and confident every time you
                                open the app.
                                <br /><br />
                                Swipe Singles is for anyone who's tired of the usual noise from
                                dating apps. If you care more about the chemistry than the
                                algorithm, more about values than perfect photos, and more about
                                finding someone who truly gets you.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* SAFETY FEATURES */}
            <section className="safety-features-section">
                <div className="container">

                    <h2 className="section-title text-center">
                        How Swipe Singles Keeps You Safe
                    </h2>

                    <p className="section-subtitle text-center">
                        Smart tools that work quietly in the background so you can focus on meeting someone real.
                    </p>

                    <div className="safety-features-wrap">

                        <div className="safety-box">
                            <h3>Verified Profiles</h3>
                            <p>
                                We check profiles to make sure you're talking to genuine people,
                                not bots or fake accounts.
                            </p>
                        </div>

                        <div className="safety-box">
                            <h3>AI Protection</h3>
                            <p>
                                Our system spots suspicious behavior fast - spam, scams,
                                and inappropriate messages get removed.
                            </p>
                        </div>

                        <div className="safety-box">
                            <h3>Block & Report in One Tap</h3>
                            <p>
                                If someone makes you uncomfortable, block or report instantly.
                                Our team reviews every report.
                            </p>
                        </div>

                        <div className="safety-box">
                            <h3>Privacy Controls</h3>
                            <p>
                                Choose who sees your profile, what you share,
                                and when you're visible.
                            </p>
                        </div>

                        <div className="safety-box">
                            <h3>Data Protection</h3>
                            <p>
                                Your conversations and personal details stay safe. Period.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
            <section class="safety-rules-section py-5">
                <div class="container">
                    <div class="safety-rules-box text-white">

                        <h2>Your Safety, Your Rules</h2>
                        <p>A few simple reminders to help you keep the experience smooth:</p>

                        <div class="rules-grid">
                            <div class="rule-item">Trust your instincts</div>
                            <div class="rule-item">Share personal details only when you’re ready</div>
                            <div class="rule-item">Move at your own pace</div>
                            <div class="rule-item">Keep conversations on the app until you feel secure</div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Safety;
