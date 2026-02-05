import React from "react";
import "./navbar.css";

function Navbar(props) {
  return (
    <nav className="navbar">
      <div className="logo">My App</div>
      <ul className="nav-links">
        <li>{props.name}</li>
        <li>Place</li>
        <li>Number</li>
      </ul>
    </nav>
  );
}

export default Navbar;
