import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function PropertyDetails() {

  const property = JSON.parse(
    localStorage.getItem("selectedProperty")
  );

  if (!property) {

    return (

      <BackgroundSlider>

        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white"
          }}
        >
          <h1>No Property Selected ❌</h1>
        </div>

      </BackgroundSlider>

    );

  }

  return (

    <BackgroundSlider>

      <div
        style={{
          minHeight: "100vh",
          padding: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            maxWidth: "1000px",
            width: "100%",
            background: "rgba(255,255,255,0.95)",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
        >

          {property.image && (

            <img
              src={property.image}
              alt={property.title}
              style={{
                width: "100%",
                height: "450px",
                objectFit: "cover"
              }}
            />

          )}

          <div style={{ padding: "30px" }}>

            <h1>{property.title}</h1>

            <p
              style={{
                fontSize: "18px",
                color: "#555"
              }}
            >
              📍 {property.location}
            </p>

            <h2
              style={{
                color: "#00b894",
                marginTop: "15px"
              }}
            >
              {property.price}
            </h2>

            <h3 style={{ marginTop: "20px" }}>
              Property Type
            </h3>

            <p>
              {property.propertyType === "Rent"
                ? "🏡 Rental Property"
                : "🏠 Property For Sale"}
            </p>

            <h3>Description</h3>

            <p
              style={{
                lineHeight: "1.8"
              }}
            >
              {property.description}
            </p>

            <hr style={{ margin: "25px 0" }} />

            <h3>Owner Information 👤</h3>

            <p>
              <strong>Name:</strong>{" "}
              {property.ownerName || "Not Available"}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {property.ownerPhone || "Not Available"}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {property.ownerEmail || "Not Available"}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "20px"
              }}
            >

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {

                  if (property.ownerPhone) {

                    window.open(
                      `tel:${property.ownerPhone}`
                    );

                  } else {

                    alert(
                      "Phone Number Not Available"
                    );

                  }

                }}
                style={{
                  padding: "14px 25px",
                  background: "#00b894",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                📞 Call Owner
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {

                  if (property.ownerEmail) {

                    window.location.href =
                      `mailto:${property.ownerEmail}`;

                  } else {

                    alert(
                      "Email Not Available"
                    );

                  }

                }}
                style={{
                  padding: "14px 25px",
                  background: "#111",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                📧 Email Owner
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {

                  if (property.ownerPhone) {

                    const phone =
                      property.ownerPhone.replace(/\D/g, "");

                    window.open(
                      `https://wa.me/${phone}`,
                      "_blank"
                    );

                  } else {

                    alert(
                      "WhatsApp Number Not Available"
                    );

                  }

                }}
                style={{
                  padding: "14px 25px",
                  background: "#25D366",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                💬 WhatsApp Owner
              </motion.button>

            </div>

          </div>

        </motion.div>

      </div>

    </BackgroundSlider>

  );

}

export default PropertyDetails;