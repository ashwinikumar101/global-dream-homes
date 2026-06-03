import { useState, useEffect } from "react";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {

    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedFavorites);

  }, []);

  return (

    <div style={{ padding: "30px" }}>

      <h1>My Favorites ❤️</h1>

      <h3>Total Favorites: {favorites.length}</h3>

      {favorites.length === 0 ? (

        <p>No favorite properties yet.</p>

      ) : (

        favorites.map((property) => (

          <div
            key={property.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px"
            }}
          >

            {property.image && (
              <img
                src={property.image}
                alt={property.title}
                style={{
                  width: "250px",
                  borderRadius: "10px"
                }}
              />
            )}

            <h2>{property.title}</h2>

            <p>{property.location}</p>

            <h3>{property.price}</h3>

            <p>{property.description}</p>

          </div>

        ))

      )}

    </div>

  );

}

export default Favorites;