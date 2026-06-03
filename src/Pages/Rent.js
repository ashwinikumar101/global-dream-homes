import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function Rent() {

  const [properties, setProperties] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/rent-properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (

    <BackgroundSlider>

      <div style={{ padding: "40px" }}>

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            color: "white",
            marginBottom: "40px"
          }}
        >
          Rent Properties 🏡
        </motion.h1>

        <div className="cards">

          {properties.length === 0 ? (

            <h2
              style={{
                color: "white",
                textAlign: "center"
              }}
            >
              No Rental Properties Available
            </h2>

          ) : (

            properties.map((property) => (

              <motion.div
                className="card"
                key={property.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                style={{
                  background: "rgba(255,255,255,0.95)"
                }}
              >

                {property.image && (
                  <img
                    src={property.image}
                    alt={property.title}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover"
                    }}
                  />
                )}

                <div className="card-content">

                  <h2>{property.title}</h2>

                  <p>📍 {property.location}</p>

                  <h3>{property.price}</h3>

                  <p>{property.description}</p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: "12px 20px",
                      background: "#00b894",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer"
                    }}
                  >
                    Contact Owner
                  </motion.button>

                </div>

              </motion.div>

            ))

          )}

        </div>

      </div>

    </BackgroundSlider>

  );

}

export default Rent;