import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import BackgroundSlider from "../components/BackgroundSlider";

function Home() {

  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [properties, setProperties] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const deleteProperty = async (id) => {

    const response = await fetch(
      `http://localhost:5000/delete-property/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.text();

    alert(data);

    setProperties(
      properties.filter(
        (property) => property.id !== id
      )
    );

  };

  const addToFavorites = (property) => {

    const favorites =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    const alreadyExists = favorites.find(
      (item) => item.id === property.id
    );

    if (!alreadyExists) {

      favorites.push(property);

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      alert("Added to Favorites ❤️");

    } else {

      alert("Already in Favorites ❤️");

    }

  };

  const filteredProperties = properties.filter(
    (property) => {

      const locationMatch =
        property.location
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const typeMatch =
        propertyType === "All"
          ? true
          : property.propertyType === propertyType;

      const priceMatch =
        maxPrice === ""
          ? true
          : parseInt(
              property.price.replace(/[^\d]/g, "")
            ) <= parseInt(maxPrice);

      return (
        locationMatch &&
        typeMatch &&
        priceMatch
      );

    }
  );

  return (

    <BackgroundSlider>

      <motion.div
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >

        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
          alt="Happy Family Home"
          style={{
            width: "320px",
            borderRadius: "20px",
            marginBottom: "20px"
          }}
        />

        <motion.h1
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Find Your Dream Home 🌍
        </motion.h1>

        <motion.p
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ duration: 1 }}
        >
          Luxury Homes • Happy Families • Better Living
        </motion.p>

      </motion.div>

      <div
        className="search-box"
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "30px"
        }}
      >

        <input
          type="text"
          placeholder="Search Location..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={propertyType}
          onChange={(e) =>
            setPropertyType(e.target.value)
          }
        >
          <option value="All">
            All Properties
          </option>

          <option value="Sale">
            For Sale
          </option>

          <option value="Rent">
            For Rent
          </option>
        </select>

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(e.target.value)
          }
        />

      </div>

      <div className="cards">

        {filteredProperties.map((property) => (

          <motion.div
            className="card"
            key={property.id}
            initial={{
              opacity: 0,
              y: 50
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5
            }}
            whileHover={{
              scale: 1.03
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

              <p>
                {property.propertyType === "Rent"
                  ? "🏡 For Rent"
                  : "🏠 For Sale"}
              </p>

              <motion.button
                whileHover={{
                  scale: 1.1
                }}
                whileTap={{
                  scale: 0.95
                }}
                onClick={() => {

                  localStorage.setItem(
                    "selectedProperty",
                    JSON.stringify(property)
                  );

                  window.location.href =
                    "/property";

                }}
              >
                View Details
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.1
                }}
                whileTap={{
                  scale: 0.95
                }}
                onClick={() =>
                  addToFavorites(property)
                }
                style={{
                  marginLeft: "10px"
                }}
              >
                ❤️ Favorite
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.1
                }}
                whileTap={{
                  scale: 0.95
                }}
                onClick={() =>
                  deleteProperty(property.id)
                }
                style={{
                  marginLeft: "10px"
                }}
              >
                Delete
              </motion.button>

            </div>

          </motion.div>

        ))}

      </div>

    </BackgroundSlider>

  );

}

export default Home;