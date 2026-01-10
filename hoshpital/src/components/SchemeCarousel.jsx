import { motion } from "framer-motion";

const schemes = [
  "Ayushman Bharat – PMJAY",
  "Chief Minister Health Insurance Scheme",
  "Free Emergency & Trauma Care",
  "Maternal & Child Health Scheme",
  "Senior Citizen Medical Support",
];

const SchemeCarousel = () => {
  return (
    <div style={{ overflow: "hidden", width: "100%" }}>
      <motion.div
        style={{ display: "flex", gap: "40px" }}
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
      >
        {schemes.map((s, i) => (
          <div key={i} className="scheme-card">
            {s}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default SchemeCarousel;
