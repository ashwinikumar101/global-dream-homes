import { useState } from "react";
import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendMessage = () => {

    alert("Message Sent Successfully ✅");

    setName("");
    setEmail("");
    setMessage("");

  };

  return (

    <BackgroundSlider>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          padding: "20px"
        }}
      >

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            width: "600px",
            background: "rgba(255,255,255,0.9)",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
        >

          <h1 style={{ textAlign: "center" }}>
            Contact Us 📞
          </h1>

          <p style={{ textAlign: "center" }}>
            We'd love to hear from you.
          </p>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="5"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px"
            }}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendMessage}
            style={{
              width: "100%",
              padding: "14px",
              background: "#00b894",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Send Message
          </motion.button>

          <div
            style={{
              marginTop: "30px",
              textAlign: "center"
            }}
          >

            <h3>📍 Office Address</h3>
            <p>Global Dream Homes, India</p>

            <h3>📧 Email</h3>
            <p>supportglobaldreamhomes@gmail.com</p>

            <h3>📞 Phone</h3>
            <p>+91 8409921132</p>

          </div>

        </motion.div>

      </div>

    </BackgroundSlider>

  );

}

export default Contact;