import Header from "../components/Header";
import "./home.css";
// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";


// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Assets
import bgVideo from "../assets/swipe-singles-bg-banner-video.mp4";
import whyImg from "../assets/why-swipe-single.jpg";

import step1 from "../assets/create-your-profile.png";
import step2 from "../assets/set-your-intent.png";
import step3 from "../assets/get-matched-smarter.png";
import step4 from "../assets/connect-authentically.png";

import Ananya from "../assets/Ananya.jpg";
import Rohan from "../assets/Rohan.jpg";
import Leena from "../assets/Leena.jpg";
import Marcus from "../assets/Marcus.jpg";
import Bob from "../assets/Bob.jpg";

import Apppreview from "../assets/app-preview.jpg";
import Footer from "../components/Footer";
const Home = () => {
    return (
        <>
            <Header />

            {/* HERO */}
            <section className="eight-banner-section">
                <video className="bg-video" autoPlay muted loop playsInline>
                    <source src={bgVideo} type="video/mp4" />
                </video>

                <div className="container">
                    <div className="banner-content">
                        <h1>
                            REAL PEOPLE.<br />
                            REAL CONNECTION.
                        </h1>

                        <p>
                            Swipe Singles is where meaningful matches start - real profiles,
                            honest intent, and genuine chemistry.
                        </p>
                        <div className="banner-buttons">
                            <a className="gradient-btn" href="#">
                                Get the App
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY SWIPE SINGLES */}
            <section className="why-section hide-mobile-tablet">
                <div className="container">
                    <div className="why-grid">

                        {/* LEFT CONTENT */}
                        <div className="why-text">
                            <h2>Dating that actually feels real.</h2>
                            <p>
                                Most apps chase swipes. We built Swipe Singles for conversations that go
                                somewhere. Every match is based on personality, intent, and shared
                                values - not just looks.
                            </p>

                            <a href="#" className="why-link">
                                Discover how it works →
                            </a>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="why-image">
                            <img
                                src={whyImg}
                                alt="Why Swipe Singles"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="how-section hide-mobile-tablet">
                <div className="container">

                    {/* Section heading */}
                    <div className="how-header">
                        <h2>
                            <span>From hello to something real.</span>
                        </h2>
                        <p>A simple path from your first message to genuine connection.</p>
                    </div>


                    {/* Cards */}
                    <div className="how-grid">

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={step1}
                                    alt="Create your profile"
                                />
                            </div>
                            <h4>Create your profile</h4>
                            <p>Be yourself - show your interests, humor, and vibe.</p>
                        </div>

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={step2}
                                    alt="Set your intent"
                                />
                            </div>
                            <h4>Set your intent</h4>
                            <p>Choose what you're looking for - casual or serious.</p>
                        </div>

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={step3}
                                    alt="Get matched smarter"
                                />
                            </div>
                            <h4>Get matched smarter</h4>
                            <p>Our algorithm filters by personality and intent.</p>
                        </div>

                        <div className="how-card">
                            <div className="icon-wrap">
                                <img
                                    src={step4}
                                    alt="Connect authentically"
                                />
                            </div>
                            <h4>Connect authentically</h4>
                            <p>Chat, meet, and let things unfold naturally.</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="testimonial-section hide-mobile-tablet">
                <div className="container">
                    <h2 className="testimonial-heading">
                        <span>What Our Users Say</span>
                    </h2>

                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        loop={true}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false,
                        }}
                        navigation
                        pagination={{ clickable: true }}
                        className="testimonial-swiper"
                    >
                        <SwiperSlide>
                            <div className="testimonial-card">
                                <img src={Ananya} alt="Bob" className="testimonial-avatar" />
                                <p className="testimonial-text">
                                    “It didn't feel like a dating app - it felt like meeting someone who already understood me.”
                                </p>
                                <h5>- Ananya, 30</h5>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="testimonial-card">
                                <img src={Bob} alt="Bob" className="testimonial-avatar" />
                                <p className="testimonial-text">
                                    “I've never had a match turn into such an effortless conversation.
                                    It felt real in a way I didn't think online dating could.”
                                </p>
                                <h5>- Bob, 29</h5>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="testimonial-card">
                                <img src={Rohan} alt="Rohan" className="testimonial-avatar" />
                                <p className="testimonial-text">
                                    “I found someone I can actually talk to. It's real, and it's rare.”
                                </p>
                                <h5>- Rohan, 28</h5>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="testimonial-card">
                                <img src={Leena} alt="Leena" className="testimonial-avatar" />
                                <p className="testimonial-text">
                                    “I wasn't expecting much, but the connection felt natural from the
                                    first message.”
                                </p>
                                <h5>- Leena, 27</h5>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="testimonial-card">
                                <img src={Marcus} alt="Marcus" className="testimonial-avatar" />
                                <p className="testimonial-text">
                                    “Most apps felt rushed. Here, I met someone who actually listens.”
                                </p>
                                <h5>- Marcus, 33</h5>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
            {/* CTA SECTION */}
            {/* APP DOWNLOAD SECTION */}
            <section className="app-download-section hide-mobile-tablet">
                <div className="container">
                    <div className="app-download-grid">

                        {/* LEFT CONTENT */}
                        <div className="app-download-text">
                            <h2>
                                Ready to meet someone real?
                                <br />
                                Get the app
                            </h2>

                            <p>
                                Scan the QR code to join a community built on intent, not impulse.
                            </p>

                            <div className="qr-box">
                                <img
                                    src="https://www.swipesingles.net/assets/img/qr-code.png"
                                    alt="Download Swipe Singles App"
                                />
                            </div>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="app-download-image">
                            <img
                                src={Apppreview}
                                alt="Swipe Singles App Preview"
                            />
                        </div>

                    </div>
                </div>
            </section>


            <Footer />

        </>
    );
};

export default Home;
