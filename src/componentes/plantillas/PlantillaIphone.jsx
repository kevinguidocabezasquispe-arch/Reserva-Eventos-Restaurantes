
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PlantillaIphone from "@/componentes/plantillas/PlantillaIphone";

export default function ConfirmacionReserva() {
  const [reserva, setReserva] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    try {
      const datos = localStorage.getItem("reservaConfirmada");

      if (datos) {
        setReserva(JSON.parse(datos));
      } else {
        setReserva(null);
      }
    } catch (error) {
      console.error("Error al cargar la reserva:", error);
      setReserva(null);
    } finally {
      setCargando(false);
    }
  }, []);

  // CARGANDO
  if (cargando) {
    return (
      <PlantillaIphone>
        <section className="confirmation-screen">
          <h2>Procesando tu reserva...</h2>
        </section>
      </PlantillaIphone>
    );
  }

  // SIN RESERVA
  if (!reserva) {
    return (
      <PlantillaIphone>
        <section className="confirmation-screen">
          <h2>No encontramos una reserva</h2>

          <Link href="/" className="confirmation-home">
            Volver al inicio
          </Link>
        </section>
      </PlantillaIphone>
    );
  }

  // RESERVA CONFIRMADA
  return (
    <PlantillaIphone>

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

      <section className="confirmation-screen">

        {/* ICONO DE CONFIRMACION */}
        <div className="confirmation-icon">
          ✓
        </div>

        <h1>¡Reserva confirmada!</h1>

        <p className="confirmation-subtitle">
          Tu reserva se realizó correctamente.
          ¡Gracias por elegirnos!
        </p>

        {/* DATOS DE LA RESERVA */}
        <div className="confirmation-card">

          <img
            src={reserva.imagen}
            alt={reserva.nombreItem}
          />

          <h2>{reserva.nombreItem}</h2>

          <p>📍 {reserva.ubicacion}</p>

          <div className="confirmation-details">

            <p>
              📅 Fecha: {reserva.fecha}
            </p>

            <p>
              🕒 Hora: {reserva.hora}
            </p>

            <p>
              👥 Cantidad: {reserva.cantidad}
            </p>

            <p>
              💰 Precio: Bs {reserva.precio}
            </p>

          </div>

        </div>

        {/* PUNTOS GANADOS */}
        <div className="confirmation-points">

          <div className="confirmation-gift">
            🎁
          </div>

          <h2>¡Ganaste 50 puntos!</h2>

          <p>
            Gracias por realizar tu reserva.
            Sigue acumulando puntos y disfruta
            de beneficios exclusivos.
          </p>

          <strong>
            {reserva.puntosTotales} Pts
          </strong>

          <small>
            Tu nuevo saldo de puntos
          </small>

        </div>

        {/* VOLVER AL INICIO */}
        <Link
          href="/"
          className="confirmation-home"
        >
          Volver al inicio
        </Link>

      </section>

    </PlantillaIphone>
  );
}
