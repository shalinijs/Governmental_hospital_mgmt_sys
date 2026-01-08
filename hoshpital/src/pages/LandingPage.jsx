import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ThreeBackground from "../components/ThreeBackground";
import "../styles/landing.css";

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="three-bg">
        <ThreeBackground />
      </div>

      <motion.div
        className="content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1>Smart Government Hospital</h1>
        <p className="tagline">
          AI-Powered Healthcare & Emergency Support System
        </p>

        <section className="info">
          <h3>About Hospital</h3>
          <p>
            This government hospital provides affordable and quality healthcare
            services supported by digital systems, AI-based triage, and
            emergency response technologies.
          </p>

          <h3>Emergency Helpline</h3>
          <ul>
            <li>🚑 Ambulance: 108</li>
            <li>🏥 Help Desk: 044-XXXXXXX</li>
            <li>👮 Police: 100</li>
          </ul>

          <h3>Government Health Schemes</h3>
          <p>
            Ayushman Bharat, CM Comprehensive Health Scheme, Free Emergency Care
          </p>
        </section>

        <div className="actions">
          <Link to="/appointment" className="btn primary">
            Book Appointment
          </Link>

          <Link to="/first-aid" className="btn emergency">
            Emergency First Aid
          </Link>

          <Link to="/login" className="btn outline">
            Staff Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
