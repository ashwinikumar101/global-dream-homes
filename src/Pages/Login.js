import { useState } from "react";
import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),

        }
      );

      const data = await response.text();

      if (data === "Login Successful ✅") {

        localStorage.setItem("user", email);

        alert(data);

        window.location.href = "/";

      } else {

        alert(data);

      }

    } catch (error) {

      alert("Backend Connection Error ❌");

      console.log(error);

    }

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
            width: "400px",
            background: "rgba(255,255,255,0.9)",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
        >

          <h1 style={{ textAlign: "center" }}>
            Login 🔐
          </h1>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px"
            }}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={loginUser}
            style={{
              width: "100%",
              padding: "14px",
              background: "#00b894",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Login
          </motion.button>

        </motion.div>

      </div>

    </BackgroundSlider>

  );

}

export default Login;