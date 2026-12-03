
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function obtenerFechaHoy() {
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

export default function DetalleRestaurante({ restaurante }) {
  const router = useRouter();

  const [invitados, setInvitados] = useState(2);
  const [fecha, setFecha] = useState("");
  const [comida, setComida] = useState("Lunch");
  const [hora, setHora] = useState("");
  const [guardado, setGuardado] = useState(false);

  // FECHA AUTOMATICA
  useEffect(() => {
    setFecha(obtenerFechaHoy());
  }, []);

  // HORARIOS
  const horariosAlmuerzo = [
    "1:00 pm", "1:30 pm", "2:00 pm",
    "2:30 pm", "3:00 pm", "3:30 pm",
    "4:00 pm", "4:30 pm", "5:00 pm",
    "5:30 pm"
  ];

  const horariosCena = [
    "6:00 pm", "6:30 pm", "7:00 pm",
    "7:30 pm", "8:00 pm", "8:30 pm",
    "9:00 pm", "9:30 pm", "10:00 pm",
    "10:30 pm", "11:00 pm", "11:30 pm"
  ];

  // INFORMACION
  const ubicacion =
    restaurante.direccion || restaurante.nombre;

  const telefono =
    restaurante.telefono || restaurante.phone || "";

  const sitioWeb =
    restaurante.sitioWeb ||
    restaurante.website ||
    restaurante.web || "";

  // NAVEGACION AL FORMULARIO
  function continuarReserva() {
    if (!fecha) {
      alert("Selecciona una fecha para continuar.");
      return;
    }

    if (!hora) {
      alert("Selecciona un horario para continuar.");
      return;
    }

    const parametros = new URLSearchParams({
      fecha: fecha,
      hora: hora,
      horaOficial: hora,
      invitados: String(invitados),
      entradas: String(invitados),
      servicio: comida
    });

    router.push(
      `/reservar/restaurante/${restaurante.id}?${parametros.toString()}`
    );
  }

  // SELECCION DE HORARIOS
  function mostrarHorarios(titulo, lista) {
    return (
      <section className="bloque-horarios">

        <h3>{titulo}</h3>

        <div className="detalle-restaurante__horarios">

          {lista.map((horario) => (
            <button
              key={horario}
              type="button"
              aria-pressed={
                comida === titulo && hora === horario
              }
              className={
                comida === titulo && hora === horario
                  ? "seleccionado"
                  : ""
              }
              onClick={() => {
                setComida(titulo);
                setHora(horario);
              }}
            >
              {horario}
            </button>
          ))}

        </div>

      </section>
    );
  }

  return (
    <main className="app-iphone">

      <div className="iphone-marco">

        <div className="iphone-pantalla iphone-pantalla--detalle">

          {/* BARRA IPHONE */}

          <div className="status-bar">

            <span className="status-bar__hora">9:41</span>

            <div className="status-bar__isla"></div>

            <div className="status-bar__iconos">
              <span>▮▮▮</span>
              <span>◠</span>
              <span>▱</span>
            </div>

          </div>

          {/* CONTENIDO */}

          <div className="detalle-restaurante">

            {/* PORTADA */}

            <div className="detalle-restaurante__portada">

              <img
                src={restaurante.imagen}
                alt={restaurante.nombre}
              />

              <button
                type="button"
                className="detalle-restaurante__volver"
                onClick={() => router.back()}
              >
                ←
              </button>

              <span className="detalle-restaurante__contador">
                ★ {restaurante.puntuacion}
              </span>

            </div>

            <section className="detalle-restaurante__contenido">

              {/* NOMBRE Y UBICACION */}

              <div className="detalle-restaurante__encabezado">

                <div>
                  <h1>{restaurante.nombre}</h1>
                  <p>📍 {ubicacion}</p>
                </div>

                <strong>Bs {restaurante.precio}</strong>

              </div>

              {/* ACCIONES */}

              <div className="detalle-restaurante__acciones">

                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: restaurante.nombre,
                        url: window.location.href
                      }).catch(() => {});
                    } else {
                      navigator.clipboard?.writeText(
                        window.location.href
                      );
                    }
                  }}
                >
                  ↗ Compartir
                </button>

                <button
                  type="button"
                  onClick={() => setGuardado(!guardado)}
                >
                  {guardado ? "♥ Guardado" : "♡ Guardar"}
                </button>

                <span>
                  ⭐ {restaurante.puntuacion} puntos
                </span>

              </div>

              {/* RESERVA */}

              <div className="detalle-restaurante__reserva">

                {/* INVITADOS */}

                <div className="detalle-restaurante__selector">

                  <label>Número de invitados</label>

                  <div className="detalle-restaurante__personas">

                    <button
                      type="button"
                      onClick={() =>
                        setInvitados(
                          Math.max(1, invitados - 1)
                        )
                      }
                    >
                      −
                    </button>

                    <strong>
                      {invitados} invitados
                    </strong>

                    <button
                      type="button"
                      onClick={() =>
                        setInvitados(
                          Math.min(20, invitados + 1)
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

                {/* FECHA */}

                <div className="detalle-restaurante__selector">

                  <label htmlFor="fecha-restaurante">
                    Selecciona la fecha
                  </label>

                  <input
                    id="fecha-restaurante"
                    type="date"
                    value={fecha}
                    min={obtenerFechaHoy()}
                    onChange={(e) => {
                      setFecha(e.target.value);
                      setHora("");
                    }}
                  />

                </div>

                {/* ALMUERZO */}

                {mostrarHorarios(
                  "Lunch",
                  horariosAlmuerzo
                )}

                {/* CENA */}

                {mostrarHorarios(
                  "Dinner",
                  horariosCena
                )}

              </div>

              {/* BOTON CONTINUAR */}

              <button
                type="button"
                className="detalle-restaurante__continuar"
                onClick={continuarReserva}
              >
                Continuar con la reserva
              </button>

              {/* INFORMACION */}

              <section className="restaurante-informacion">

                <h3>
                  About {restaurante.nombre}
                </h3>

                <p>
                  {restaurante.descripcion ||
                    `Descubre ${restaurante.nombre} y disfruta de una experiencia culinaria especial. Elige tu fecha preferida y reserva tu próxima visita.`}
                </p>

                {/* MAPA */}

                <div className="restaurante-mapa">

                  <iframe
                    title={`Mapa de ${restaurante.nombre}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(ubicacion)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                </div>

                {/* DIRECCIONES */}

                <a
                  className="restaurante-contacto"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ubicacion)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  📍 Get Directions
                </a>

                {/* TELEFONO */}

                {telefono && (
                  <a
                    className="restaurante-contacto"
                    href={`tel:${telefono}`}
                  >
                    ☎ {telefono}
                  </a>
                )}

                {/* PAGINA WEB */}

                {sitioWeb && (
                  <a
                    className="restaurante-contacto"
                    href={
                      sitioWeb.startsWith("http")
                        ? sitioWeb
                        : `https://${sitioWeb}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    🌐 {sitioWeb}
                  </a>
                )}

              </section>

            </section>

          </div>

        </div>

      </div>

    </main>
  );
}
