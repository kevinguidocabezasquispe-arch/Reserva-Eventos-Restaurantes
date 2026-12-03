
import SeccionRestaurantes from "@/componentes/organismos/SeccionRestaurantes";
import SeccionEventos from "@/componentes/organismos/SeccionEventos";

import restaurantes from "@/datos/restaurantes";
import eventos from "@/datos/eventos";

export default function Inicio() {
  return (
    <main className="pagina-inicio">

      <header className="encabezado-principal">
        <h2 className="logo">
          Reserva<span>Ya</span>
        </h2>

        <nav>
          <a href="/">Inicio</a>
          <a href="#restaurantes">Restaurantes</a>
          <a href="#deportes">Eventos</a>
        </nav>

        <span className="usuario">¡Bienvenido!</span>
      </header>

      <section className="bienvenida">
        <p className="bienvenida-etiqueta">
          DESCUBRE NUEVAS EXPERIENCIAS
        </p>

        <h1>
          Encuentra el lugar perfecto
          para disfrutar
        </h1>

        <p>
          Explora restaurantes increíbles y reserva
          tu próxima experiencia.
        </p>
      </section>

      <div id="restaurantes">
        <SeccionRestaurantes restaurantes={restaurantes} />
      </div>

      <SeccionEventos eventos={eventos} />

    </main>
  );
}
