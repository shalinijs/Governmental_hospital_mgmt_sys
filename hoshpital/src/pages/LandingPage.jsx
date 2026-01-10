import { motion } from "framer-motion";
import { Container, Navbar, Nav, Carousel } from "react-bootstrap";
import "../styles/landing.css";
import hospitalImg from "../assets/hospital.jpg";
import scheme1 from "../assets/scheme1.jpg";
import scheme2 from "../assets/scheme1.jpg";
import scheme3 from "../assets/scheme1.jpg";

const schemes = [
  {
    title: "Ayushman Bharat",
    desc: "Cashless treatment up to ₹5 Lakhs for eligible families.",
    img: scheme1
  },
  {
    title: "CM Health Insurance",
    desc: "State-sponsored insurance for secondary & tertiary care.",
    img: scheme2
  },
  {
    title: "Free Emergency Care",
    desc: "Immediate treatment for accident & emergency cases.",
    img: scheme3
  }
];

const glowHover = {
  hover: { scale: 1.08, boxShadow: "0 0 25px #38bdf8" },
  tap: { scale: 0.95 }
};

const LandingPage = () => {
  return (
    <>
      {/* NAVBAR */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="glass-nav glass-common"
      >
        <Navbar expand="lg">
          <Container>
            <motion.div
              className="brand-neon"
              animate={{ opacity: [0.7, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Govt General Hospital
            </motion.div>

            <Nav className="ms-auto nav-actions">
              <motion.button className="nav-btn" {...glowHover}>
                Book Appointment
              </motion.button>
              <motion.button className="nav-btn emergency pulse" {...glowHover}>
                Emergency First Aid
              </motion.button>
              <motion.button className="nav-btn outline" {...glowHover}>
                Staff Login
              </motion.button>
            </Nav>
          </Container>
        </Navbar>
      </motion.div>

      {/* HERO */}
      <section className="hero-section">
        <Container>
          <div className="row align-items-center">
            {/* TEXT */}
            <div className="col-md-6 text-center text-md-start">
              <motion.h1
                className="hero-title"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.4 }}
              >
                Smart Government Hospital
              </motion.h1>

              <motion.p
                className="hero-sub"
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                AI-Powered Emergency Care & Digital Healthcare Services
              </motion.p>

              <motion.p
                className="hero-desc text-md-start text-center"
                initial={{ y: 40, opacity: 0, filter: "blur(8px)" }}
                whileInView={{ y: 0, opacity: 1, filter: "blur(0)" }}
                transition={{ duration: 1 }}
              >
                A government healthcare institution providing affordable and accessible medical services through advanced infrastructure, skilled healthcare professionals, and real-time digital monitoring systems. The hospital ensures 24×7 emergency care, preventive services, and government-supported treatment schemes for comprehensive public healthcare delivery.
              </motion.p>
            </div>

            {/* IMAGE */}
            <div className="col-md-6 text-center">
              <motion.img
                src={hospitalImg}
                alt="Hospital"
                className="hero-image"
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              />
            </div>
          </div>

          {/* ECG / Stethoscope Line */}
          <motion.div
            className="footer-divider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <svg viewBox="0 0 1200 100" preserveAspectRatio="none">
              <path
                d="M0 50 L150 50 L180 20 L220 80 L260 50 L1200 50"
                className="ecg-path"
              />
            </svg>
          </motion.div>

        </Container>
      </section>

      {/* SCHEMES CAROUSEL */}
      <section className="scheme-section">
        <Container>
          <h2 className="section-title">Government Health Schemes</h2>

          <Carousel fade indicators={false} controls={false} interval={3000}>
            {schemes.map((scheme, i) => (
              <Carousel.Item key={i}>
                <motion.div
                  className="scheme-card d-flex flex-column align-items-center"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 1 }}
                >
                  <motion.img
                    src={scheme.img}
                    alt={scheme.title}
                    className="scheme-img mb-3"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                  />
                  <h3>{scheme.title}</h3>
                  <p>{scheme.desc}</p>
                </motion.div>
              </Carousel.Item>
            ))}
          </Carousel>
        </Container>
      </section>

      <section className="emergency-section">
        <Container>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Emergency & Patient Support
          </motion.h2>

          <div className="row g-4 mt-4">

            {[
              { title: "24×7 Emergency Care", desc: "Immediate medical attention for critical cases." },
              { title: "First Aid Services", desc: "Initial medical assistance and first-aid support provided during emergencies." },
              { title: "AI Patient Triage", desc: "Priority-based treatment using AI assessment." },
              { title: "Digital OPD Support", desc: "Online appointments and queue management." }
            ].map((item, i) => (
              <div className="col-md-3 col-sm-6" key={i}>
                <motion.div
                  className="support-card"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                >
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </motion.div>
              </div>
            ))}

          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="footer mt-5 glass-common">
        <Container>
          <div className="row text-center text-md-start">
            <div className="col-md-4">
              <h6>Government General Hospital</h6>
              <p className="footer-muted">24×7 Emergency & Public Healthcare Services</p>
            </div>
            <div className="icon-strip col-md-4">
              <span>➕</span>
              <span>💉</span>
              <span>❤️</span>
              <span>🩺</span>
              <span>🚑</span>
            </div>
            <div className="col-md-4 text-md-end">
              <p className="footer-emergency">
                🚑 Emergency Helpline: <span>108</span> | Hospital Desk: <span>104</span>
              </p>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
};

export default LandingPage;
