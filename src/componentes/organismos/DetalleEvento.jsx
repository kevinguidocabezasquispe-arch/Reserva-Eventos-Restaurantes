
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const horariosAnticipados = [
  "4:00 PM", "4:30 PM", "5:00 PM",
  "5:30 PM", "6:00 PM", "6:30 PM"
];

const horariosGenerales = [
  "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM", "9:30 PM",
  "10:00 PM", "10:30 PM", "11:00 PM",
  "11:30 PM"
];

export default function DetalleEvento({ evento }) {

  const router = useRouter();

  const [entradas, setEntradas] = useState(1);
  const [horarioSeleccionado, setHorarioSeleccionado] = useState("");

  const horariosAcceso =
    Array.isArray(evento.horariosAcceso) &&
    evento.horariosAcceso.length
      ? evento.horariosAcceso
      : horariosAnticipados;

  const horariosGeneral =
    Array.isArray(evento.horariosGenerales) &&
    evento.horariosGenerales.length
      ? evento.horariosGenerales
      : horariosGenerales;

  const ubicacion = evento.ubicacion || "Por confirmar";
  const mapa = encodeURIComponent(ubicacion);

  function seleccionarHorario(grupo, horario) {
    setHorarioSeleccionado(`${grupo}|${horario}`);
  }

  function continuarReserva() {

    if (!horarioSeleccionado) return;

    const [acceso, hora] = horarioSeleccionado.split("|");

    const parametros = new URLSearchParams({
      fecha: evento.fecha || "",
      hora,
      horaOficial: evento.hora || "",
      entradas: String(entradas),
      acceso
    });

    router.push(
      `/reservar/evento/${evento.id}?${parametros.toString()}`
    );
  }

  function mostrarHorarios(titulo, grupo, lista) {
    return (
      <section style={{ marginBottom: "22px" }}>

        <h3 style={{
          fontSize: "13px",
          marginBottom: "12px"
        }}>
          {titulo}
        </h3>

        <div className="detalle-restaurante__horarios">

          {lista.map((horario) => {

            const valor = `${grupo}|${horario}`;

            return (
              <button
                key={valor}
                type="button"
                className={
                  horarioSeleccionado === valor
                    ? "seleccionado"
                    : ""
                }
                onClick={() =>
                  seleccionarHorario(grupo, horario)
                }
              >
                {horario}
              </button>
            );

          })}

        </div>

      </section>
    );
  }

  return (
    <main className="app-iphone">

      <div className="iphone-marco">

        <div className="iphone-pantalla">

          <div className="status-bar">
            <span className="status-bar__hora">9:41</span>
            <div className="status-bar__isla"></div>

            <div className="status-bar__iconos">
              <span>▮▮▮</span>
              <span>◠</span>
              <span>▱</span>
            </div>
          </div>

          <div className="detalle-restaurante">

            <div className="detalle-restaurante__portada">

              <img
                src={evento.imagen}
                alt={evento.nombre}
              />

              <Link
                href="/"
                className="detalle-restaurante__volver"
              >
                ‹
              </Link>

            </div>

            <section className="detalle-restaurante__contenido">

              <div className="detalle-restaurante__encabezado">

                <div>
                  <h1>{evento.nombre}</h1>
                  <p>📍 {ubicacion}</p>
                </div>

                <strong>Bs {evento.precio}</strong>

              </div>

              <div className="detalle-restaurante__acciones">
                <span>⭐ {evento.puntuacion} puntos</span>
                <span>{evento.categoria}</span>
              </div>

              <div className="detalle-restaurante__selector">
                <label>Fecha oficial del evento</label>
                <p>📅 {evento.fecha}</p>
              </div>

              <div className="detalle-restaurante__selector">
                <label>Hora oficial del evento</label>
                <p>🕒 {evento.hora}</p>
              </div>

              <div className="detalle-restaurante__selector">

                <label>Número de entradas</label>

                <div className="detalle-restaurante__personas">

                  <button
                    type="button"
                    onClick={() =>
                      setEntradas(Math.max(1, entradas - 1))
                    }
                  >
                    −
                  </button>

                  <strong>{entradas} entradas</strong>

                  <button
                    type="button"
                    onClick={() =>
                      setEntradas(Math.min(20, entradas + 1))
                    }
                  >
                    +
                  </button>

                </div>

              </div>

              <div style={{ marginTop: "22px" }}>

                <h3 style={{
                  fontSize: "15px",
                  marginBottom: "18px"
                }}>
                  Selecciona tu horario
                </h3>

                {mostrarHorarios(
                  "Acceso anticipado",
                  "anticipado",
                  horariosAcceso
                )}

                {mostrarHorarios(
                  "Acceso general",
                  "general",
                  horariosGeneral
                )}

              </div>

              <section
                className="detalle-restaurante__sobre"
                style={{
                  borderTop: "1px solid #eee",
                  paddingTop: "20px",
                  marginTop: "15px"
                }}
              >
                <h3>Sobre {evento.nombre}</h3>

                <p>
                  {evento.descripcion ||
                    `Disfruta de ${evento.nombre} en ${ubicacion}. Consulta los detalles del evento y selecciona tu horario de acceso preferido.`}
                </p>
              </section>

              <section
                className="detalle-restaurante__mapa"
                style={{ marginTop: "20px" }}
              >

                <iframe
                  title={`Mapa de ${evento.nombre}`}
                  src={`https://maps.google.com/maps?q=${mapa}&output=embed`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "190px",
                    border: 0,
                    borderRadius: "10px"
                  }}
                />

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📍 Obtener indicaciones
                </a>

              </section>

              <section style={{
                marginTop: "20px",
                paddingBottom: "20px",
                fontSize: "12px"
              }}>

                <p>
                  ☎️ {evento.telefono || "Teléfono por confirmar"}
                </p>

                <p>
                  🌐 {evento.web || "Página web por confirmar"}
                </p>

              </section>

              <button
                type="button"
                className="detalle-restaurante__continuar"
                disabled={!horarioSeleccionado}
                onClick={continuarReserva}
              >
                Continuar con la reserva
              </button>

            </section>

          </div>

        </div>
      </div>
    </main>
  );
}
