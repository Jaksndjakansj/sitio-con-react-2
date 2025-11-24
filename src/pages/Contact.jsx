import React from "react";

export default function Contact(){
  return (
    <section>
      <h1>Contacto</h1>
      <form onSubmit={(e)=>e.preventDefault()}>
        <label>Nombre<br/><input/></label><br/><br/>
        <label>Correo<br/><input type="email"/></label><br/><br/>
        <label>Mensaje<br/><textarea/></label><br/><br/>
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}
