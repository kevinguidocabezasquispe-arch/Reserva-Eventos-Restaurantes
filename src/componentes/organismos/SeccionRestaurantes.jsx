
import TarjetaRestaurante from "../moleculas/TarjetaRestaurante";

export default function SeccionRestaurantes({ restaurantes }) {
  return (
    <section className="seccion-restaurantes">

      <div className="seccion-restaurantes__encabezado">
        <h2>Fine Dining</h2>
        <a href="/restaurantes">Ver todos ❯</a>
      </div>

      <div className="seccion-restaurantes__lista">

        {restaurantes.map((restaurante) => (
          <TarjetaRestaurante
            key={restaurante.id}
            {...restaurante}
          />
        ))}

      </div>

    </section>
  );
}
