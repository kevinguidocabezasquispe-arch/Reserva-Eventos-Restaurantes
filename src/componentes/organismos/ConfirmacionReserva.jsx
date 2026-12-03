
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ConfirmacionReserva() {
  const [reserva, setReserva] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    try {
      const datos = localStorage.getItem("reservaConfirmada");

      if (!datos) {
        setReserva(null);
        return;
      }

      const reservaGuardada = JSON.parse(datos);

      // LEER EL SALDO SIN VOLVER A SUMAR PUNTOS
      const saldoGuardado = localStorage.getItem("reservaya_puntos");

      const saldo = Number(
        saldoGuardado ?? reservaGuardada.puntosTotales ?? 850
      );

      setReserva({
        ...reservaGuardada,
        puntosTotales: saldo
      });

    } catch (error) {
      console.error("Error al cargar confirmación:", error);
      setReserva(null);
    } finally {
      setCargando(false);
    }
  }, []);

  if (cargando) {
    return (
      <main className="app-iphone">
        <div className="iphone-marco">
          <div className="iphone-pantalla">
            <div className="confirmation-screen">
              <h2>Procesando tu reserva...</h2>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!reserva) {
    return (
      <main className="app-iphone">
        <div className="iphone-marco">
          <div className="iphone-pantalla">
            <div className="confirmation-screen">
              <h2>No encontramos una reserva</h2>
              <Link href="/">Volver al inicio</Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="app-iphone">
      <div className="iphone-marco">
        <div className="iphone-pantalla">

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

            <div className="confirmation-icon">
              ✓
            </div>

            <h1>¡Reserva confirmada!</h1>

            <p className="confirmation-subtitle">
              Tu reserva se realizó correctamente.
              ¡Gracias por elegirnos!
            </p>

            {/* DATOS DE RESERVA */}
            <div className="confirmation-card">

              <img
                src={reserva.imagen}
                alt={reserva.nombreItem}
              />

              <h2>{reserva.nombreItem}</h2>

              <p>📍 {reserva.ubicacion}</p>

              <div className="confirmation-details">

                <p>📅 Fecha: {reserva.fecha}</p>

                <p>🕒 Hora: {reserva.hora}</p>

                <p>👥 Cantidad: {reserva.cantidad}</p>

                <p>💰 Precio: Bs {reserva.precio}</p>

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

            <Link
              href="/"
              className="confirmation-home"
            >
              Volver al inicio
            </Link>

          </section>
        </div>
      </div>
    </main>
  );
}
