import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function Dashboard() {

  const [properties, setProperties] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Sale");
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {

    loadProperties();

  }, []);

  const loadProperties = () => {

    fetch("http://localhost:5000/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
      });

  };

  const startEdit = (property) => {

    setEditingId(property.id);

    setTitle(property.title || "");
    setPrice(property.price || "");
    setLocation(property.location || "");
    setDescription(property.description || "");
    setPropertyType(property.propertyType || "Sale");

    setOwnerName(property.ownerName || "");
    setOwnerPhone(property.ownerPhone || "");
    setOwnerEmail(property.ownerEmail || "");

    setImage(property.image || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  const updateProperty = async () => {

    const response = await fetch(
      `http://localhost:5000/update-property/${editingId}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          price,
          location,
          image,
          description,
          propertyType,
          ownerName,
          ownerPhone,
          ownerEmail
        }),
      }
    );

    const data = await response.text();

    alert(data);

    setEditingId(null);

    loadProperties();

  };

  const deleteProperty = async (id) => {

    const response = await fetch(
      `http://localhost:5000/delete-property/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.text();

    alert(data);

    loadProperties();

  };

  return (

    <BackgroundSlider>

      <div style={{ padding: "30px" }}>

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            color: "white"
          }}
        >
          My Dashboard 📊
        </motion.h1>

        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            textAlign: "center",
            color: "white",
            marginBottom: "30px"
          }}
        >
          Total Properties: {properties.length}
        </motion.h3>

        {editingId && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              maxWidth: "600px",
              margin: "auto",
              background: "rgba(255,255,255,0.95)",
              padding: "25px",
              borderRadius: "15px",
              marginBottom: "30px"
            }}
          >

            <h2>Edit Property ✏️</h2>

            <input
              type="text"
              placeholder="Property Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            />

            <input
              type="text"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            />

            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            >
              <option value="Sale">
                For Sale
              </option>

              <option value="Rent">
                For Rent
              </option>
            </select>

            <input
              type="text"
              placeholder="Owner Name"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            />

            <input
              type="text"
              placeholder="Owner Phone"
              value={ownerPhone}
              onChange={(e) => setOwnerPhone(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "10px"
              }}
            />

            <input
              type="email"
              placeholder="Owner Email"
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginBottom: "15px"
              }}
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={updateProperty}
              style={{
                width: "100%",
                padding: "12px",
                background: "#00b894",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Save Changes
            </motion.button>

          </motion.div>

        )}

        <div className="cards">

          {properties.map((property) => (

            <motion.div
              key={property.id}
              className="card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5 }}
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

                <p>
                  {property.propertyType === "Rent"
                    ? "🏡 For Rent"
                    : "🏠 For Sale"}
                </p>

                <p>
                  <strong>Owner:</strong>
                  {" "}
                  {property.ownerName}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => startEdit(property)}
                >
                  ✏️ Edit
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {

                    localStorage.setItem(
                      "selectedProperty",
                      JSON.stringify(property)
                    );

                    window.location.href =
                      "/property";

                  }}
                  style={{
                    marginLeft: "10px"
                  }}
                >
                  👁 View
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    deleteProperty(property.id)
                  }
                  style={{
                    marginLeft: "10px",
                    background: "red",
                    color: "white"
                  }}
                >
                  🗑 Delete
                </motion.button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </BackgroundSlider>

  );

}

export default Dashboard;