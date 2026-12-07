import React from "react";
import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  FaBullseye,
  FaCogs,
  FaChartLine,
  FaLaptopCode,
  FaStore,
  FaShoppingBag,
  FaIndustry,
} from "react-icons/fa";
import Header from "../../component/header/header";
import Footer from "../../component/footer/footer";
import "./gmt.css";

const features = [
  {
    icon: <FaBullseye />,
    title: "Strategy-First Approach",
    text: "Define ICP, positioning, and pricing before spending.",
  },
  {
    icon: <FaCogs />,
    title: "Tech-Enabled Execution",
    text: "CRM, automation, and analytics dashboards setup.",
  },
  {
    icon: <FaChartLine />,
    title: "Measurable Growth",
    text: "Campaigns optimized for ROI and scaling.",
  },
];
const sectors = [
  {
    icon: <FaLaptopCode />,
    tag: "SAAS",
    title: "SaaS Companies",
    desc: "From product-led growth to enterprise sales motions.",
    points: [
      "ICP definition",
      "Freemium funnel",
      "SEO engine",
      "SDR automation",
    ],
  },
  {
    icon: <FaStore />,
    tag: "MSME",
    title: "MSMEs & SMBs",
    desc: "Small businesses deserve big-brand GTM firepower.",
    points: [
      "Digital presence",
      "Local strategy",
      "CRM setup",
      "Paid campaigns",
    ],
  },
  {
    icon: <FaShoppingBag />,
    tag: "D2C",
    title: "D2C Brands",
    desc: "Build strong customer relationships and scale fast.",
    points: [
      "Brand positioning",
      "Store optimization",
      "Performance marketing",
      "Influencer growth",
    ],
  },
  {
    icon: <FaIndustry />,
    tag: "MANUFACTURERS",
    title: "Manufacturers & OEMs",
    desc: "Modern scalable sales engines for manufacturers.",
    points: [
      "Export strategy",
      "Lead generation",
      "Catalog setup",
      "Distributor network",
    ],
  },
];

const steps = [
  {
    no: "01",
    title: "GTM Audit",
    text: "We deep-dive into your business, product, market, and competition.",
  },
  {
    no: "02",
    title: "Strategy Blueprint",
    text: "Define ICP, positioning, channels, pricing, and a launch roadmap.",
  },
  {
    no: "03",
    title: "Tech & Tool Stack",
    text: "Set up CRM, automation, analytics, and landing pages.",
  },
  {
    no: "04",
    title: "Launch & Activate",
    text: "Execute campaigns, outreach, content, and ads in sync.",
  },
  {
    no: "05",
    title: "Scale & Optimize",
    text: "Continuously measure, optimize, and accelerate growth.",
  },
];
const plans = [
  {
    tag: "STARTER",
    name: "GTM Launchpad",
    price: "₹49K",
    unit: "/project",
    features: [
      "GTM Audit & ICP Definition",
      "Market & Competitor Analysis",
      "90-Day GTM Roadmap",
      "Brand Positioning Document",
      "Channel Recommendation Report",
      "2 Strategy Sessions",
    ],
  },
  {
    tag: "GROWTH",
    name: "GTM Execute",
    price: "₹1.2L",
    unit: "/month",
    featured: true,
    features: [
      "Everything in Launchpad",
      "CRM Setup & Automation",
      "Performance Marketing",
      "Content & SEO Program",
      "Outbound Sales Playbook",
      "Weekly Growth Reviews",
      "Dedicated GTM Strategist",
    ],
  },
  {
    tag: "ENTERPRISE",
    name: "GTM Command",
    price: "Let’s Talk",
    unit: "",
    features: [
      "Everything in GTM Execute",
      "Multi-channel & Multi-market",
      "Sales Team Enablement",
      "Product-Market Fit Sprints",
      "Alliance Strategy",
      "Embedded GTM Team Access",
    ],
  },
];
const industries = [
  "💻 SaaS & Tech",
  "🛒 E-Commerce & D2C",
  "🏭 Manufacturing",
  "🍔 Food & Beverage",
  "🏥 HealthTech",
  "🎓 EdTech",
  "🏢 Real Estate & PropTech",
  "💼 B2B Services",
  "🌿 FMCG & CPG",
  "🔧 Industrial & Engineering",
  "💳 FinTech",
  "🚚 Logistics & Supply Chain",
];
const points = [
  {
    no: "01",
    title: "Tech-Native GTM",
    text: "Every strategy is backed by the technology stack required for execution.",
  },
  {
    no: "02",
    title: "Domain-Specific Playbooks",
    text: "Tailored frameworks for SaaS, D2C, MSMEs, and manufacturing.",
  },
  {
    no: "03",
    title: "Startup-Speed Execution",
    text: "90-day sprints and weekly wins that compound over time.",
  },
  {
    no: "04",
    title: "Revenue Accountability",
    text: "Success is measured by pipeline, MRR, and market share.",
  },
];

const Gtmguru = () => {
  return (
    <div>
      {/* <Header/> */}
      <Header />
      <div className="gtm-guru-page">
        {/* Main Content */}
        <section className="hero-section d-flex align-items-center text-center ">
          <div className="container">
            <span className="badge rounded-pill px-4 py-2 mb-4 hero-badge">
              A PREMIUM GTM OFFERING
            </span>

            <h1 className="display-1 fw-bold hero-title-gtmguru mb-4">
              GTM GURU
            </h1>

            <p className="lead text-secondary mx-auto mb-5 hero-text">
              Go-To-Market as a Service built for SaaS, MSMEs, D2C brands and
              manufacturers ready to launch smarter and scale faster.
            </p>

            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-5">
              {/* <button className="btn btn-dark btn-lg px-4 py-3">
                Book a Free Audit
              </button>
              <button className="btn btn-outline-dark btn-lg px-4 py-3">
                Explore Services
              </button> */}
            </div>

            <div className="row g-4 mt-4 text-dark ">
              {[
                ["40+", "Brands Launched"],
                ["3x", "Avg. Revenue Lift"],
                ["90", "Days to Market"],
                ["4.9★", "Client Satisfaction"],
              ].map(([num, label]) => (
                <div className="col-6 col-md-3 border rounded p-4" key={label}>
                  <h2 className="fw-bold">{num}</h2>
                  <p className="text-secondary mb-0">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5 gtm-section">
          <Container>
            <Row className="align-items-center g-5">
              <Col lg={6}>
                <span className="text-uppercase fw-bold small ">
                  What is GTM Guru?
                </span>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="display-3 fw-bold my-3"
                >
                  Your end-to-end <br />
                  Go-To-Market engine
                </motion.h2>

                <p className="lead text-muted mb-4">
                  GTM Guru combines strategy, technology, and execution to help
                  businesses reach customers faster and more profitably.
                </p>

                {features.map((item) => (
                  <div key={item.title} className="d-flex mb-4">
                    <div className="icon-box me-3">{item.icon}</div>
                    <div>
                      <h5 className="mb-1">{item.title}</h5>
                      <p className="text-muted mb-0">{item.text}</p>
                    </div>
                  </div>
                ))}
              </Col>

              <Col lg={6} className="text-center">
                <div className="orbit-wrapper mx-auto">
                  <div className="center-circle">
                    GTM
                    <br />
                    GURU
                  </div>
                  <div className="orbit orbit-1"></div>
                  <div className="orbit orbit-2"></div>
                  <span className="satellite s1">🚀</span>
                  <span className="satellite s2">🎯</span>
                  <span className="satellite s3">📊</span>
                  <span className="satellite s4">🔑</span>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="py-5 bg-light">
          <Container>
            <div className="text-center mb-5">
              <small className="text-uppercase fw-bold text-primary">
                Who We Serve
              </small>
              <h2 className="display-5 fw-bold mt-2">
                Built for every business <br /> stage and model
              </h2>
              <p className="text-muted mx-auto" style={{ maxWidth: 600 }}>
                Whether you’re launching a product, entering a new market, or
                scaling distribution, we have a playbook for you.
              </p>
            </div>

            <Row className="g-4">
              {sectors.map((item, i) => (
                <Col md={6} key={item.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="h-100 border-0 shadow-sm rounded-4 p-4 serve-card">
                      <div className="icon-box mb-3">{item.icon}</div>
                      <h4 className=" ">{item.title}</h4>
                      <p className="text-muted">{item.desc}</p>

                      <ul className="list-unstyled mt-3">
                        {item.points.map((p) => (
                          <li key={p} className="mb-2">
                            <span className="bullet me-2">•</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="py-5 process-section">
          <Container>
            <div className="text-center mb-5">
              <small className="text-uppercase fw-bold text-primary">
                How It Works
              </small>
              <h2 className="display-4 fw-bold mt-2">
                From discovery to <br />
                market domination
              </h2>
            </div>

            <Row className="position-relative g-4">
              <div className="timeline-line" />

              {steps.map((step, i) => (
                <Col lg key={step.no}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center position-relative"
                  >
                    <div className="step-circle mx-auto mb-3">{step.no}</div>

                    <h5>{step.title}</h5>
                    <p className="text-muted">{step.text}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="py-5 bg-light">
          <Container>
            <div className="text-center mb-5">
              <small className="text-uppercase fw-bold text-primary">
                Packages
              </small>
              <h2 className="display-4 fw-bold">
                Transparent pricing.
                <br />
                No surprises.
              </h2>
              <p className="text-muted">
                Choose a plan that fits your stage, or contact us for a custom
                engagement.
              </p>
            </div>

            <Row className="g-4">
              {plans.map((plan, i) => (
                <Col lg={4} key={plan.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <Card
                      className={`h-100 border-0 shadow-sm rounded-4 p-4 ${plan.featured ? "featured-card" : ""}`}
                    >
                      <div className="d-flex justify-content-between">
                        <small className="fw-bold text-primary">
                          {plan.tag}
                        </small>
                        {plan.featured && (
                          <Badge pill bg="primary">
                            Most Popular
                          </Badge>
                        )}
                      </div>

                      <h3 className="fw-bold mt-3">{plan.name}</h3>

                      <div className="my-4">
                        <span className="display-5 fw-bold">{plan.price}</span>
                        <span className="text-muted ms-2">{plan.unit}</span>
                      </div>

                      <ul className="list-unstyled flex-grow-1">
                        {plan.features.map((f) => (
                          <li key={f} className="mb-2">
                            <span className="text-primary me-2">•</span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <Button
                        className={`w-100 rounded-3 mt-3 ${
                          plan.featured ? "btn-gradient border-0" : ""
                        }`}
                        variant={plan.featured ? "" : "outline-dark"}
                      >
                        {plan.featured ? "Claim This Plan →" : "Get Started →"}
                      </Button>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="py-5 bg-light">
          <Container className="text-center">
            <p className="text-uppercase fw-bold text-primary small mb-2">
              Industries
            </p>

            <h2 className="display-4 fw-bold mb-5">
              We’ve launched across <br />
              every sector
            </h2>

            <div className="d-flex flex-wrap justify-content-center gap-3">
              {industries.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Badge
                    bg="white"
                    text="dark"
                    pill
                    className="industry-pill px-4 py-3 fs-6 fw-normal"
                  >
                    {item}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-5 bg-light">
          <Container>
            <Row className="g-5 align-items-start">
              <Col lg={6}>
                <p className="text-uppercase text-primary fw-bold small mb-2">
                  Why GTM Guru
                </p>

                <h2 className="display-4 fw-bold mb-4">
                  Strategy meets <br />
                  execution – finally
                </h2>

                <p className="text-muted mb-5">
                  We stay with you from planning through launch, ensuring ideas
                  turn into measurable business outcomes.
                </p>

                {points.map((item, i) => (
                  <motion.div
                    key={item.no}
                    className="bg-white rounded-4 p-4 shadow-sm mb-3 d-flex gap-4"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="fw-bold text-primary fs-4">{item.no}</span>
                    <div>
                      <h5>{item.title}</h5>
                      <p className="text-muted mb-0">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </Col>

              <Col lg={6}>
                <motion.div
                  className="bg-white rounded-4 shadow-sm p-5 h-100"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <blockquote className="fs-3 fw-semibold mb-5">
                    “We don’t just plan the route — we drive the car until you
                    reach your destination.”
                  </blockquote>

                  <Row className="g-4">
                    {[
                      ["40+", "GTM Engagements"],
                      ["₹50Cr+", "Revenue Unlocked"],
                      ["12+", "Industries Served"],
                      ["4.9★", "Average Rating"],
                    ].map(([value, label]) => (
                      <Col xs={6} key={label}>
                        <h3 className="fw-bold">{value}</h3>
                        <p className="text-muted mb-0">{label}</p>
                      </Col>
                    ))}
                  </Row>
                </motion.div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Gtmguru;
