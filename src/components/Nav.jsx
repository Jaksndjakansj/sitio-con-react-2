import React from "react";
import { NavLink } from "react-router-dom";

const getStyle = ({isActive}) => ({
  padding: "8px 12px",
  marginRight: "8px",
  textDecoration: "none",
  color: isActive ? "#fff" : "#333",
  background: isActive ? "#28a745" : "transparent",
  borderRadius: "6px",
  fontWeight: 600
});

export default function Nav(){
  return (
    <nav className="nav">
      <div className="brand">Mi Sitio React</div>
      <div className="links">
        <NavLink to="/" style={getStyle}>Inicio</NavLink>
        <NavLink to="/services" style={getStyle}>Servicios</NavLink>
        <NavLink to="/contact" style={getStyle}>Contacto</NavLink>
      </div>
    </nav>
  );
}
