const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Database Connection

const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("SQLite Connected ✅");
  }
});

// Add Missing Columns

db.run(
  "ALTER TABLE properties ADD COLUMN propertyType TEXT",
  (err) => {
    if (err) {
      console.log("propertyType column already exists");
    } else {
      console.log("propertyType column added ✅");
    }
  }
);

db.run(
  "ALTER TABLE properties ADD COLUMN ownerName TEXT",
  (err) => {
    if (err) {
      console.log("ownerName column already exists");
    } else {
      console.log("ownerName column added ✅");
    }
  }
);

db.run(
  "ALTER TABLE properties ADD COLUMN ownerPhone TEXT",
  (err) => {
    if (err) {
      console.log("ownerPhone column already exists");
    } else {
      console.log("ownerPhone column added ✅");
    }
  }
);

db.run(
  "ALTER TABLE properties ADD COLUMN ownerEmail TEXT",
  (err) => {
    if (err) {
      console.log("ownerEmail column already exists");
    } else {
      console.log("ownerEmail column added ✅");
    }
  }
);

// Properties Table

db.run(`
CREATE TABLE IF NOT EXISTS properties (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  price TEXT,
  location TEXT,
  image TEXT,
  description TEXT,
  propertyType TEXT,
  ownerName TEXT,
  ownerPhone TEXT,
  ownerEmail TEXT
)
`);

// Users Table

db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT,
  password TEXT
)
`);

// Home

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// Add Property

app.post("/add-property", (req, res) => {

  const {
    title,
    price,
    location,
    image,
    description,
    propertyType,
    ownerName,
    ownerPhone,
    ownerEmail
  } = req.body;

  db.run(
    `INSERT INTO properties
    (
      title,
      price,
      location,
      image,
      description,
      propertyType,
      ownerName,
      ownerPhone,
      ownerEmail
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      price,
      location,
      image,
      description,
      propertyType,
      ownerName,
      ownerPhone,
      ownerEmail
    ],

    function (err) {

      if (err) {
        res.send(err.message);
      } else {
        res.send("Property Added Successfully ✅");
      }

    }
  );

});

// Get All Properties

app.get("/properties", (req, res) => {

  db.all(
    "SELECT * FROM properties",
    [],
    (err, rows) => {

      if (err) {
        res.send(err.message);
      } else {
        res.json(rows);
      }

    }
  );

});

// Sale Properties

app.get("/sale-properties", (req, res) => {

  db.all(
    `SELECT * FROM properties
     WHERE propertyType = 'Sale'`,
    [],
    (err, rows) => {

      if (err) {
        res.send(err.message);
      } else {
        res.json(rows);
      }

    }
  );

});

// Rent Properties

app.get("/rent-properties", (req, res) => {

  db.all(
    `SELECT * FROM properties
     WHERE propertyType = 'Rent'`,
    [],
    (err, rows) => {

      if (err) {
        res.send(err.message);
      } else {
        res.json(rows);
      }

    }
  );

});

// Update Property

app.put("/update-property/:id", (req, res) => {

  const id = req.params.id;

  const {
    title,
    price,
    location,
    image,
    description,
    propertyType,
    ownerName,
    ownerPhone,
    ownerEmail
  } = req.body;

  db.run(
    `UPDATE properties
     SET title = ?,
         price = ?,
         location = ?,
         image = ?,
         description = ?,
         propertyType = ?,
         ownerName = ?,
         ownerPhone = ?,
         ownerEmail = ?
     WHERE id = ?`,
    [
      title,
      price,
      location,
      image,
      description,
      propertyType,
      ownerName,
      ownerPhone,
      ownerEmail,
      id
    ],

    function (err) {

      if (err) {
        res.send(err.message);
      } else {
        res.send("Property Updated ✅");
      }

    }
  );

});

// Delete Property

app.delete("/delete-property/:id", (req, res) => {

  const id = req.params.id;

  db.run(
    "DELETE FROM properties WHERE id = ?",
    [id],

    function (err) {

      if (err) {
        res.send(err.message);
      } else {
        res.send("Property Deleted ✅");
      }

    }
  );

});

// Register

app.post("/register", (req, res) => {

  const { email, password } = req.body;

  db.run(
    `INSERT INTO users (email, password)
     VALUES (?, ?)`,
    [email, password],

    function (err) {

      if (err) {
        res.send(err.message);
      } else {
        res.send("User Registered Successfully ✅");
      }

    }
  );

});

// Login

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users
     WHERE email = ? AND password = ?`,
    [email, password],

    (err, row) => {

      if (err) {
        res.send(err.message);
      } else if (row) {
        res.send("Login Successful ✅");
      } else {
        res.send("Invalid Email or Password ❌");
      }

    }
  );

});
app.post(
  "/upload-image",
  upload.single("image"),
  (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    res.json({
      imageUrl:
        `http://localhost:5000/uploads/${req.file.filename}`
    });

  }
);

// Start Server

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});