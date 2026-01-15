import Footer from "../components/Footer";
import Header from "../components/Header";
import "./about.css";

import storyImg from "../assets/our-story.webp";

import intentImg from "../assets/intent-driven-matching.webp";
import conversationImg from "../assets/real-conversations.webp";
import verifiedImg from "../assets/verified-profiles.webp";
import privacyImg from "../assets/privacy-first-experience.webp";

import googlePlay from "../assets/google-Play.gif";
import appStore from "../assets/app-store-black.gif";

const About = () => {
    return (
        <>
            <Header />

            {/* ABOUT HERO */}
            <section id="eight-banner-about" className="eight-banner-section-about">
                <div className="container">
                    <div className="banner-content-about">
                        <h1>
                            We’re Not Just <br /> Another Dating App
                        </h1>

                        <p>We’re built for people who want something real.</p>

                        <div className="banner-buttons-about">
                            <a href="#" className="gradient-btn">
                                Get the App
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            <section className="final-cta-1 about-story-section">
                <div className="container">
                    <h2 className="cta-heading text-center">Our Story</h2>

                    <div className="about-story-grid">

                        {/* IMAGE */}
                        <div className="about-story-image">
                            <img
                                src={storyImg}
                                alt="Swipe Singles Story"
                            />
                        </div>

                        {/* CONTENT */}
                        <div className="about-story-content">
                            <p className="cta-subtext text-center">
                                Swipe Singles began with a simple belief: real connection still matters.
                                <br /><br />
                                Somewhere between endless swipes, fast matches, and conversations that
                                fade in minutes, the heart of dating got lost. It became routine. It
                                became loud. It became crowded with people who weren't always showing
                                their real selves.
                                <br /><br />
                                We wanted to build something that felt different: something slower,
                                safer, more intentional. A place where conversations actually mean
                                something, and where people show up with honesty, not pressure.
                                <br /><br />
                                Swipe Singles is for anyone who’s tired of the usual noise from dating
                                apps. If you care more about the chemistry than the algorithm, more
                                about values than perfect photos, and more about finding someone who
                                truly gets you.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <section className="about-believe-section">
                <div className="container">
                    <div className="about-believe-box">
                        <h2>What We Believe</h2>
                        <p>We believe dating should feel human again.</p>

                        <p>That chemistry isn’t built through algorithms alone-
                            it’s built through honesty, laughter, and shared values.</p>

                        <p>Swipe Singless is more than just another app.
                            It’s a quiet space in a loud digital world-
                            made for people who still believe that something meaningful
                            can start with a single swipe.</p>
                    </div>
                </div>
            </section>
            {/* HOW WE’RE DIFFERENT */}
            <section className="how-section about-how-different">
                <div className="container">

                    {/* Section header */}
                    <div className="how-header">
                        <h2>How We’re Different</h2>
                        <p>
                            We don’t chase numbers or endless matches. We care about quality
                            connections — the kind that actually last.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="how-grid">

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={intentImg}
                                    alt="Intent driven matching"
                                />
                            </div>
                            <h4>Intent-driven matching</h4>
                            <p>You define your goals; we connect you with like-minded people.</p>
                        </div>

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={conversationImg}
                                    alt="Real conversations"
                                />
                            </div>
                            <h4>
                                Real <br /> conversations
                            </h4>
                            <p>Thoughtful prompts help break the ice without the awkward openers.</p>
                        </div>

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={verifiedImg}
                                    alt="Verified profiles"
                                />
                            </div>
                            <h4>
                                Verified <br /> profiles
                            </h4>
                            <p>
                                Every profile is checked for authenticity, so you can connect with
                                confidence.
                            </p>
                        </div>

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={privacyImg}
                                    alt="Privacy first experience"
                                />
                            </div>
                            <h4>Privacy-first experience</h4>
                            <p>You’re always in control of your visibility and data.</p>
                        </div>

                    </div>
                </div>
            </section>
            {/* OUR VALUES */}
            <section className="stats-section">
                <div className="container">
                    <h2 className="stats-title">Our Values</h2>

                    <div className="stats-grid">

                        <div className="stats-box box-authenticity">
                            <h3>Authenticity</h3>
                            <p>Be yourself — because real stories start with real people.</p>
                        </div>

                        <div className="stats-box box-respect">
                            <h3>Respect</h3>
                            <p>Swipe Singles is a safe and inclusive space for all.</p>
                        </div>

                        <div className="stats-box box-clarity">
                            <h3>Intent</h3>
                            <p>Know what you want, and find people who want it too.</p>
                        </div>

                        <div className="stats-box box-connection">
                            <h3>Connection</h3>
                            <p>Every message, every match, every moment has meaning.</p>
                        </div>

                    </div>
                </div>
            </section>
            {/* FINAL CTA */}
            <section className="cta-movement-section">
                <div className="container">
                    <h2 className="cta-title">
                        Ready to stop swiping and start connecting?
                    </h2>

                    <div className="cta-buttons">
                        <a
                            href="#"
                            className="cta-btn primary-btn"
                            onClick={(e) => e.preventDefault()}
                        >
                            Download App
                        </a>

                        <a href="/about" className="cta-btn outline-btn">
                            Learn More
                        </a>
                    </div>

                    {/* STORE ICONS */}
                    <div className="app-icons">
                        <a
                            href="https://play.google.com/store/apps/details?id=com.twinemain.app"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <img
                                src={googlePlay}
                                alt="Google Play"
                                className="store-icon"
                            />
                        </a>

                        <a href="#" onClick={(e) => e.preventDefault()}>
                            <img
                                src={appStore}
                                alt="App Store"
                                className="store-icon"
                            />
                        </a>
                    </div>
                </div>
            </section>


            <Footer />
        </>
    );
};

export default About;
