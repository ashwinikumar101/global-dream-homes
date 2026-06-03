import { useState } from "react";
import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function Upload() {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState("Sale");

  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");

  const uploadProperty = async () => {

    try {

      let imageUrl = "";

      if (image) {

        const formData = new FormData();

        formData.append("image", image);

        const uploadResponse = await fetch(
          "http://localhost:5000/upload-image",
          {
            method: "POST",
            body: formData
          }
        );

        const uploadData =
          await uploadResponse.json();

        imageUrl = uploadData.imageUrl;

      }

      const response = await fetch(
        "http://localhost:5000/add-property",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title,
            price,
            location,
            image: imageUrl,
            description,
            propertyType,
            ownerName,
            ownerPhone,
            ownerEmail,
            status: "Available"
          }),
        }
      );

      const data = await response.text();

      alert(data);

      setTitle("");
      setPrice("");
      setLocation("");
      setImage(null);
      setDescription("");
      setPropertyType("Sale");
      setOwnerName("");
      setOwnerPhone("");
      setOwnerEmail("");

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
            width: "550px",
            background: "rgba(255,255,255,0.95)",
            padding: "30px",
            borderRadius: "15px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.2)"
          }}
        >

          <h1 style={{ textAlign: "center" }}>
            Upload Property 🏠
          </h1>

          <input
            type="text"
            placeholder="Property Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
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
            onChange={(e) =>
              setPrice(e.target.value)
            }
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
            onChange={(e) =>
              setLocation(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <select
            value={propertyType}
            onChange={(e) =>
              setPropertyType(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          >
            <option value="Sale">🏠 For Sale</option>
            <option value="Rent">🏡 For Rent</option>
          </select>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(e.target.files[0])
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <textarea
            placeholder="Property Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            rows="4"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <hr />

          <h3>Owner Information 👤</h3>

          <input
            type="text"
            placeholder="Owner Name"
            value={ownerName}
            onChange={(e) =>
              setOwnerName(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={ownerPhone}
            onChange={(e) =>
              setOwnerPhone(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px"
            }}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={ownerEmail}
            onChange={(e) =>
              setOwnerEmail(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px"
            }}
          />

          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            onClick={uploadProperty}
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
            Upload Property
          </motion.button>

        </motion.div>

      </div>

    </BackgroundSlider>

  );

}

export default Upload;