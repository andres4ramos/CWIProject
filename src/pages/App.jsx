import React from "react";
import { HashRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import Home from "./Home";
import Problem from "./Problem";
import Solution from "./Solution";
import Calculator from "./Calculator";
import About from "./About";

export default function App() {
  return (
    <Router>
      <Header />
      <main style={{ maxWidth: 960, margin: "0 auto", padding: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problem" element={<Problem />} />
          <Route path="/solution" element={<Solution />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

function Header() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    padding: "6px 10px",
    borderRadius: "8px",
  };

  function getActiveStyle({ isActive }) {
    if (isActive) {
      return { ...linkStyle, background: "rgba(255,255,255,0.2)" };
    } else {
      return { ...linkStyle, background: "transparent" };
    }
  }

  return (
    <header style={{ backgroundColor: "#004aad", color: "white", padding: "12px 0" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "0 16px", textAlign: "center" }}>
        <h1 style={{ margin: 0, fontSize: "22px" }}>CWI ROI Tool</h1>

        <nav
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "8px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <NavLink to="/" style={getActiveStyle} end>
            Home
          </NavLink>
          <NavLink to="/problem" style={getActiveStyle}>
            Problem
          </NavLink>
          <NavLink to="/solution" style={getActiveStyle}>
            Solution
          </NavLink>
          <NavLink to="/calculator" style={getActiveStyle}>
            Find ROI
          </NavLink>
          <NavLink to="/about" style={getActiveStyle}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5e7eb", marginTop: "24px" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "16px", textAlign: "center" }}>
        <small> CWI Project — React Phase 1</small>
      </div>
    </footer>
  );
}

export { Header, Footer };

