import React from "react";
import { Link } from "react-router-dom";

export default function NotFound(){
  return (
    <section>
      <h1>404 - Página no encontrada</h1>
      <p>La ruta no existe. <Link to="/">Ir al inicio</Link></p>
    </section>
  );
}
