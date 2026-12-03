
import TarjetaEvento from "../moleculas/TarjetaEvento";

export default function SeccionEventos({ eventos }) {

  const eventosDeportivos = eventos.filter(
    (evento) => evento.categoria === "deportivo"
  );

  const eventosMusicales = eventos.filter(
    (evento) => evento.categoria === "musical"
  );

  return (
    <section className="seccion-eventos">

      {/* EVENTOS DEPORTIVOS */}
      <div className="grupo-eventos" id="deportes">

        <div className="grupo-eventos__encabezado">
          <h2>Live Sport</h2>
          <a href="#deportes">Ver todos ❯</a>
        </div>

        <div className="grupo-eventos__lista">

          {eventosDeportivos.map((evento) => (
            <TarjetaEvento
              key={evento.id}
              {...evento}
            />
          ))}

        </div>
      </div>

      {/* EVENTOS MUSICALES */}
      <div className="grupo-eventos" id="musica">

        <div className="grupo-eventos__encabezado">
          <h2>Music Events</h2>
          <a href="#musica">Ver todos ❯</a>
        </div>

        <div className="grupo-eventos__lista">

          {eventosMusicales.map((evento) => (
            <TarjetaEvento
              key={evento.id}
              {...evento}
            />
          ))}

        </div>
      </div>

    </section>
  );
}
