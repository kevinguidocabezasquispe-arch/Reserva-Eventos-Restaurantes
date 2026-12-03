
import Link from "next/link";

export default function TarjetaRestaurante({
  id,
  nombre,
  direccion,
  precio,
  puntuacion,
  imagen
}) {
  return (
    <article className="tarjeta-restaurante">

      <div
        className="tarjeta-restaurante__imagen"
        style={
          imagen
            ? { backgroundImage: `url("${imagen}")` }
            : undefined
        }
        role="img"
        aria-label={`Imagen de ${nombre}`}
      >
        <span className="tarjeta-restaurante__precio">
          Bs {precio}
        </span>

        <button
          className="tarjeta-restaurante__favorito"
          type="button"
          aria-label="Agregar a favoritos"
        >
          ♥
        </button>
      </div>

      <div className="tarjeta-restaurante__contenido">

        <div className="tarjeta-restaurante__encabezado">
          <h3>{nombre}</h3>
          <span>⭐ {puntuacion}</span>
        </div>

        <p>📍 {direccion}</p>

        <Link
          href={`/restaurantes/${id}`}
          className="boton boton--principal"
        >
          Reservar ahora
        </Link>

      </div>
    </article>
  );
}
