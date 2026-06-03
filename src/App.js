import './App.css';

import { useState } from 'react';

import Navbar from './components/Navbar';

import Home from './Pages/Home';
import Buy from './Pages/Buy';
import Rent from './Pages/Rent';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Upload from './Pages/Upload';
import PropertyDetails from './Pages/PropertyDetails';
import Dashboard from './Pages/Dashboard';
import Favorites from './Pages/Favorites';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

function App() {

  const [darkMode, setDarkMode] = useState(false);

  return (

    <div className={darkMode ? "dark" : ""}>

      <BrowserRouter>

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/buy"
            element={<Buy />}
          />

          <Route
            path="/rent"
            element={<Rent />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/upload"
            element={<Upload />}
          />

          <Route
            path="/property"
            element={<PropertyDetails />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/favorites"
            element={<Favorites />}
          />

          {/* 404 Page */}

          <Route
            path="*"
            element={
              <div
                style={{
                  minHeight: "80vh",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column"
                }}
              >
                <h1>404 ❌</h1>

                <h2>Page Not Found</h2>

                <p>
                  The page you are looking for does not exist.
                </p>
              </div>
            }
          />

        </Routes>

      </BrowserRouter>

    </div>

  );

}

export default App;