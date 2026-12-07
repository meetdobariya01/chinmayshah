import React from "react";
import Header from "../../component/header/header";
import Footer from "../../component/footer/footer";
import { motion } from "framer-motion";
// import {
//   ArrowUpRight,
//   Sparkles,
//   Globe2,
//   Lightbulb,
//   TrendingUp,
// } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Ventures.css";

const ventures = [
  {
    name: "Crescent Electronics Pvt. Ltd.",
    logo: "/images/crescent.png",
    desc: "Leading edge in Apple enterprise IT infrastructure, cutting-edge technology, semiconductors and wearables.",
    link: "https://crescentworld.com",
    category: "Enterprise Technology",
    number: "01",
  },
  {
    name: "HorseTech Analytics",
    logo: "/images/horsetech.png",
    desc: "Technology-driven company building future-ready products.",
    link: "#",
    category: "Analytics & Technology",
    number: "02",
  },
  {
    name: "Starlight Tech Labs",
    logo: "/images/starlight-logo.png",
    desc: "Innovative IT solutions driving transformation through technology.",
    link: "https://starlighttechlabs.com",
    category: "Technology & Innovation",
    number: "03",
  },

  {
    name: "Accomation",
    logo: "/images/accomation.png",
    desc: "AI-powered accounting automation designed to simplify business operations.",
    link: "https://accomation.io",
    category: "AI & Automation",
    number: "04",
  },
  {
    name: "Startup Steroids",
    logo: "/images/startup-logo.png",
    desc: "Empowering early-stage founders with investor access and global exposure.",
    link: "https://startupsteroid.in",
    category: "Startup Ecosystem",
    number: "05",
  },

  {
    name: "Native91",
    logo: "/images/native91.png",
    desc: "Discover exceptional Indian brands, thoughtfully curated for your lifestyle.",
    link: "https://native91.com",
    category: "E-commerce & Lifestyle",
    number: "06",
  },
  {
    name: "Future Initiatives",
    logo: "/images/Accordsign.png",
    desc: "Secure, simple e-signatures for modern businesses and growing teams.",
    link: "https://accordsign.app/",
    category: "Digital Solutions",
    number: "07",
  },
  {
    name: "Future Initiatives",
    logo: "/images/liquid.png",
    desc: "Secure, simple e-signatures for modern businesses and growing teams.",
    link: "https://liquidtextnotability.com/",
    category: "Digital Solutions",
    number: "07",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export const Ventures = () => {
  return (
    <div>
      <Header />

      <div className="ventures-page">
        {/* HERO SECTION */}
        <section className="ventures-hero">
          <div className="ventures-hero-glow glow-one"></div>
          <div className="ventures-hero-glow glow-two"></div>

          <div className="container position-relative">
            <motion.div
              className="ventures-hero-content text-center"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              <div className="ventures-eyebrow">
                {/* <Sparkles size={15} /> */}
                <span>OUR ECOSYSTEM</span>
              </div>

              <h1>
                Building Tomorrow.
                <br />
                <span>Creating Impact.</span>
              </h1>

              <p>
                A growing ecosystem of ambitious ventures, innovative ideas, and
                businesses shaping the future through technology,
                entrepreneurship, and meaningful innovation.
              </p>

              <div className="ventures-hero-line"></div>

              <div className="ventures-hero-stats">
                <div>
                  <h3>07+</h3>
                  <span>Ventures</span>
                </div>

                <div className="stat-divider"></div>

                <div>
                  <h3>01</h3>
                  <span>Shared Vision</span>
                </div>

                <div className="stat-divider"></div>

                <div>
                  <h3>∞</h3>
                  <span>Possibilities</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section className="ventures-portfolio">
          <div className="container">
            <motion.div
              className="ventures-section-heading"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="ventures-eyebrow">
                {/* <Globe2 size={15} /> */}
                <span>OUR PORTFOLIO</span>
              </div>

              <h2>
                Explore Our <span>Ventures</span>
              </h2>

              <p>
                Independent ideas. Shared ambition. A diverse portfolio of
                businesses creating meaningful opportunities.
              </p>
            </motion.div>

            <motion.div
              className="row g-4 ventures-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
            >
              {ventures.map((venture) => (
                <motion.div
                  className="col-lg-3 col-md-6"
                  key={venture.number}
                  variants={cardVariants}
                >
                  <motion.div
                    className="venture-card h-100"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="venture-card-top">
                      <span className="venture-number">{venture.number}</span>

                      <span className="venture-card-icon">
                        {/* <ArrowUpRight size={19} /> */}
                      </span>
                    </div>

                    <div className="venture-logo-box">
                      <img
                        src={venture.logo}
                        alt={venture.name}
                        className={`venture-logo ${
                          venture.name === "Future Initiatives"
                            ? "venture-logo-wide"
                            : ""
                        }`}
                        loading="lazy"
                      />
                    </div>

                    <div className="venture-details">
                      <span className="venture-category">
                        {venture.category}
                      </span>

                      <h3>{venture.name}</h3>

                      <p>{venture.desc}</p>
                    </div>

                    <div className="venture-card-bottom">
                      <a
                        href={venture.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="venture-visit-link"
                        aria-label={`Visit ${venture.name} website`}
                      >
                        Explore Venture
                        {/* <ArrowUpRight size={17} /> */}
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* COLLABORATION SECTION */}
        <section className="ventures-cta">
          <div className="ventures-cta-glow"></div>

          <div className="container position-relative">
            <motion.div
              className="ventures-cta-content text-center"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="ventures-eyebrow justify-content-center">
                {/* <Lightbulb size={16} /> */}
                <span>LET'S BUILD SOMETHING GREAT</span>
              </div>

              <h2>
                Great Ideas Deserve
                <br />
                <span>Great Partnerships.</span>
              </h2>

              <p>
                Have an ambitious idea, a promising startup, or an opportunity
                to collaborate? Let's create something meaningful together.
              </p>

              <div className="ventures-cta-buttons">
                <a
                  href="mailto:access@starlighttechlabs.com?subject=Startup%20Pitch"
                  className="ventures-btn ventures-btn-primary"
                >
                  Pitch Your Startup
                  {/* <ArrowUpRight size={18} /> */}
                </a>

                <a
                  href="mailto:access@starlighttechlabs.com?subject=Investment%20Opportunity"
                  className="ventures-btn ventures-btn-outline"
                >
                  Invest With Us
                  {/* <TrendingUp size={18} /> */}
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Ventures;
