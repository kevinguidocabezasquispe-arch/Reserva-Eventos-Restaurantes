
import SeccionRestaurantes from "@/componentes/organismos/SeccionRestaurantes";
import restaurantes from "@/datos/restaurantes";

export default function Inicio() {
  return (
    <main className="pagina-inicio">

      {/* ENCABEZADO */}
      <header className="encabezado-principal">
        <h2 className="logo">Reserva<span>Ya</span></h2>

        <nav>
          <a href="/">Inicio</a>
          <a href="#restaurantes">Restaurantes</a>
        </nav>

        <span className="usuario">¡Bienvenido!</span>
      </header>

      {/* PRESENTACIÓN */}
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

      {/* CATÁLOGO DE RESTAURANTES */}
      <div id="restaurantes">
        <SeccionRestaurantes restaurantes={restaurantes} />
      </div>

    </main>
  );
}
