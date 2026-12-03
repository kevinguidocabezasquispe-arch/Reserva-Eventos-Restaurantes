
import Boton from "../atomos/Boton";

export default function TarjetaEvento({
  nombre,
  precio,
  imagen,
  puntuacion,
  ubicacion,
  fecha,
  hora,
}) {
  return (
    <article className="tarjeta-evento">

      <div className="tarjeta-evento__imagen">
        <img src={imagen} alt={nombre} />

        <span className="tarjeta-evento__precio">
          Bs {precio}
        </span>

        <button
          className="tarjeta-evento__favorito"
          aria-label="Agregar a favoritos"
        >
          ♡
        </button>
      </div>

      <div className="tarjeta-evento__contenido">

        <div className="tarjeta-evento__encabezado">
          <h3>{nombre}</h3>
          <span>⭐ {puntuacion}</span>
        </div>

        <p>📍 {ubicacion}</p>

        <div className="tarjeta-evento__informacion">
          <span>📅 {fecha}</span>
          <span>🕒 {hora}</span>
        </div>

        <Boton variante="principal">
          Ver evento
        </Boton>

      </div>
    </article>
  );
}
