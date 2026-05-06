import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "vite-project/src/home.jsx";
import About from "vite-project/src/about.jsx";
import Contact from "vite-project/src/contact.jsx";

function App() {
  return (
    <div>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="vite-project/src/home.jsx" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="vite-project/src/about.jsx" style={{ marginRight: "10px" }}>About</Link>
        <Link to="vite-project/src/contact.jsx">Contact</Link>
      </nav>

      <Routes>
        <Route path="vite-project/src" element={<Home />} />
        <Route path="vite-project/src" element={<About />} />
        <Route path="vite-project/src" element={<Contact />} />
      </Routes>
    </div>
  );
}


export default App;
