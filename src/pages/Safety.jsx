import Footer from "../components/Footer";
import Header from "../components/Header";
import "./safety.css";

import whyImg from "../assets/safety.webp";
import googlePlay from "../assets/google-Play.gif";
import appStore from "../assets/app-store-black.gif";
import helpImg from "../assets/need-helpwere-here.jpg";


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
                            <div class="rule-item">Share personal details only when you're ready</div>
                            <div class="rule-item">Move at your own pace</div>
                            <div class="rule-item">Keep conversations on the app until you feel secure</div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="redflags-section">
                <div className="container">

                    <h2 className="rf-title">Red Flags to Watch Out For</h2>
                    <p className="rf-subtitle">
                        If you notice any of these, report the profile right away:
                    </p>

                    <div className="rf-grid">

                        <div className="rf-item">
                            <span className="rf-icon">💰</span>
                            <p>Asking for money or gifts</p>
                        </div>

                        <div className="rf-item">
                            <span className="rf-icon">⚠️</span>
                            <p>Pushing for quick meetups</p>
                        </div>

                        <div className="rf-item">
                            <span className="rf-icon">❓</span>
                            <p>Avoiding basic questions</p>
                        </div>

                        <div className="rf-item">
                            <span className="rf-icon">🔗</span>
                            <p>Links to “other apps” or “private sites”</p>
                        </div>

                        <div className="rf-item rf-item-wide">
                            <span className="rf-icon">🚩</span>
                            <p>Inconsistent stories or odd behavior</p>
                        </div>

                    </div>

                    <p className="rf-footer">If it feels off, it probably is.</p>

                </div>
            </section>

            <section className="meet-real-section">
                <div className="container">
                    <div className="meet-real-box">

                        <h2>Meeting in Real Life</h2>
                        <p className="meet-subtitle">
                            A quick checklist before you meet someone:
                        </p>

                        <div className="meet-list">

                            <div className="meet-col">
                                <p>
                                    <span className="icon-check">✔</span>
                                    Choose a public place
                                </p>
                                <p>
                                    <span className="icon-check">✔</span>
                                    Share your plan with a friend
                                </p>
                            </div>

                            <div className="meet-col">
                                <p>
                                    <span className="icon-check">✔</span>
                                    Arrange your own ride
                                </p>
                                <p>
                                    <span className="icon-check">✔</span>
                                    Leave if something doesn't feel right
                                </p>
                            </div>

                        </div>

                        <p className="meet-footer">
                            You control the pace. You control the vibe.
                        </p>

                    </div>
                </div>
            </section>

            <section className="commitment-section">
                <div className="container">
                    <div className="commitment-box">
                        <h2>Our Commitment to You</h2>

                        <p className="commitment-lead">
                            Swipe Singles is built on trust, respect, and real connection.
                        </p>

                        <p className="commitment-text">
                            We protect your data, monitor the platform, and respond to issues fast —
                            because your safety isn't optional. It's part of who we are.
                        </p>
                    </div>
                </div>
            </section>

            <section className="help-support-section">
                <div className="container">
                    <div className="help-support-wrap">

                        {/* LEFT CONTENT */}
                        <div className="help-content">
                            <h2>Need Help? We’re Here.</h2>

                            <p className="help-subtext">
                                If you ever feel uncomfortable or see something suspicious, reach out.
                            </p>

                            <ul className="help-list">
                                <li><strong>Support:</strong> support@swipesingle.com</li>
                                <li><strong>In-App Safety Tools:</strong> Block, report, hide profile</li>
                                <li><strong>Response:</strong> Fast review by our safety team</li>
                            </ul>

                            <div className="cta-buttons">
                                <a href="https://play.google.com/store/apps/details?id=com.twinemain.app" className="cta-btn primary-btn">
                                    Download App
                                </a>
                                <a href="/support" className="cta-btn outline-btn">
                                    Learn More
                                </a>
                            </div>

                            <div className="app-icons">
                                <img src={googlePlay} alt="Google Play" className="download-icon" />
                                <img src={appStore} alt="App Store" className="download-icon" />
                            </div>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="help-image">
                            <img src={helpImg} alt="Swipe Singles Support" />
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Safety;
