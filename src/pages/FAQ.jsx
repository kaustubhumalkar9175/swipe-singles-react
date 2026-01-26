import { useState } from "react";
import Header from "../components/Header";
import { faqData } from "../data/faqData";
import "../styles/faq.css";
import Footer from "../components/Footer";


const FAQ = () => {
    const [search, setSearch] = useState("");
    const [active, setActive] = useState(null);

    const toggleFAQ = (key) => {
        setActive(active === key ? null : key);
    };

    return (
        <>
            <Header />

            {/* HERO */}
            <section className="eight-banner-section-faq">
                <div className="container">
                    <h1>Frequently Asked Questions</h1>

                    <div className="faq-search">
                        <input
                            type="text"
                            placeholder="Search anything..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* FAQ CONTENT */}
            <section className="faq-section">
                <div className="container">

                    <div className="faq-grid">
                        {faqData.map((box, boxIndex) => (
                            <div
                                className={`faq-box ${boxIndex === 6 ? "single" : ""}`}
                                key={boxIndex}
                            >
                                <h3 className="faq-title">{box.title}</h3>

                                <div className="faq-list">
                                    {box.items
                                        .filter(item =>
                                            item.q.toLowerCase().includes(search.toLowerCase())
                                        )
                                        .map((item, i) => {
                                            const key = `${boxIndex}-${i}`;
                                            return (
                                                <div
                                                    className={`faq-item ${active === key ? "active" : ""}`}
                                                    key={key}
                                                    onClick={() => toggleFAQ(key)}
                                                >
                                                    <div className="faq-question">
                                                        {item.q}
                                                        <span className="faq-icon">
                                                            {active === key ? "−" : "+"}
                                                        </span>
                                                    </div>
                                                    <div className="faq-answer">{item.a}</div>
                                                </div>
                                            );
                                        })}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
            <Footer />

        </>
    );
};

export default FAQ;
