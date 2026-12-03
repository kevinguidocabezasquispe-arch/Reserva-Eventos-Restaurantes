
"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const CLAVE_PUNTOS = "reservaya_puntos";
const CLAVE_ANTERIOR = "puntosUsuario";
const PUNTOS_INICIALES = 850;
const PUNTOS_POR_RESERVA = 50;

export default function FormularioReserva({ item, tipo, reserva = {} }) {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ocasion, setOcasion] = useState("");
  const [solicitud, setSolicitud] = useState("");
  const [acepta, setAcepta] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const envioEnCurso = useRef(false);

  const fecha = reserva.fecha || item.fecha || "Por confirmar";
  const hora = reserva.hora || item.hora || "Por confirmar";

  const cantidad = Number(
    reserva.invitados || reserva.entradas || 2
  );

  const ubicacion = item.direccion || item.ubicacion || "";

  const volver =
    tipo === "restaurante"
      ? `/restaurantes/${item.id}`
      : `/eventos/${item.id}`;

  function confirmarReserva(e) {
    e.preventDefault();

    if (!acepta || envioEnCurso.current) return;

    envioEnCurso.current = true;
    setEnviando(true);

    try {
      // 1. LEER EL SALDO ACTUAL
      const saldoGuardado = localStorage.getItem(CLAVE_PUNTOS);

      let puntosAnteriores =
        saldoGuardado === null
          ? PUNTOS_INICIALES
          : Number(saldoGuardado);

      if (
        !Number.isFinite(puntosAnteriores) ||
        puntosAnteriores < 0
      ) {
        puntosAnteriores = PUNTOS_INICIALES;
      }

      // 2. SUMAR 50 PUNTOS UNA SOLA VEZ
      const puntosGanados = PUNTOS_POR_RESERVA;

      const puntosTotales =
        puntosAnteriores + puntosGanados;

      // 3. IDENTIFICADOR ÚNICO DE RESERVA
      const reservaId =
        globalThis.crypto?.randomUUID?.() ||
        `reserva-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}`;

      // 4. PREPARAR LOS DATOS
      const datos = {
        reservaId,
        tipo,
        itemId: item.id,
        nombreItem: item.nombre,
        imagen: item.imagen,
        ubicacion,

        nombre,
        correo,
        telefono,
        ocasion,
        solicitud,

        fecha,
        hora,
        horaOficial: reserva.horaOficial || "",
        servicio: reserva.servicio || "",
        acceso: reserva.acceso || "",

        cantidad,
        precio: Number(item.precio),

        puntosAnteriores,
        puntosGanados,
        puntosTotales,

        fechaReserva: new Date().toISOString()
      };

      // 5. GUARDAR EL MISMO SALDO EN AMBAS CLAVES
      localStorage.setItem(
        CLAVE_PUNTOS,
        String(puntosTotales)
      );

      localStorage.setItem(
        CLAVE_ANTERIOR,
        String(puntosTotales)
      );

      // 6. GUARDAR LA RESERVA
      localStorage.setItem(
        "reservaConfirmada",
        JSON.stringify(datos)
      );

      // 7. AVISAR A LA PANTALLA PRINCIPAL
      window.dispatchEvent(
        new Event("reservaya-puntos-actualizados")
      );

      // 8. ABRIR CONFIRMACIÓN
      router.push("/confirmacion");

    } catch (error) {
      console.error("Error al confirmar reserva:", error);

      envioEnCurso.current = false;
      setEnviando(false);

      alert("No se pudo completar la reserva. Intenta nuevamente.");
    }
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

          <div className="reservation-preview">

            {/* ENCABEZADO */}
            <header className="reservation-header">
              <Link
                href={volver}
                className="reservation-back"
              >
                ‹
              </Link>

              <div>
                <h1>Reservation Preview</h1>

                <p>
                  Confirm if there are errors in the entered details.
                </p>
              </div>
            </header>

            {/* RESUMEN */}
            <section className="reservation-summary">
              <img
                src={item.imagen}
                alt={item.nombre}
              />

              <div className="reservation-summary__info">
                <h2>{item.nombre}</h2>

                <p>📍 {ubicacion}</p>

                <p>
                  {tipo === "evento" ? "🎟️" : "♟"}{" "}
                  {cantidad}{" "}
                  {tipo === "evento" ? "Entradas" : "Guests"}
                </p>

                <p>📅 {fecha}</p>
                <p>🕒 {hora}</p>

                {reserva.servicio && (
                  <p>{reserva.servicio}</p>
                )}

                {reserva.acceso && (
                  <p>Acceso: {reserva.acceso}</p>
                )}
              </div>
            </section>

            {/* FORMULARIO */}
            <form onSubmit={confirmarReserva}>

              <div className="reservation-form-title">
                {tipo === "evento"
                  ? "Event Details"
                  : "Dinner Details"}
              </div>

              {/* NOMBRE */}
              <div className="reservation-field">
                <label htmlFor="nombre">
                  Full Name
                </label>

                <input
                  id="nombre"
                  type="text"
                  placeholder="Enter your Full Name"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>

              {/* CORREO */}
              <div className="reservation-field">
                <label htmlFor="correo">
                  Email Address
                </label>

                <input
                  id="correo"
                  type="email"
                  placeholder="Enter your Email Address"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                />
              </div>

              {/* TELEFONO */}
              <div className="reservation-field">
                <label htmlFor="telefono">
                  Phone Number
                </label>

                <div className="reservation-phone">
                  <span>🇧🇴 +591</span>

                  <input
                    id="telefono"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* OCASION */}
              <div className="reservation-field">
                <label htmlFor="ocasion">
                  Select an Occasion (Optional)
                </label>

                <select
                  id="ocasion"
                  value={ocasion}
                  onChange={(e) => setOcasion(e.target.value)}
                >
                  <option value="">Select Occasion</option>
                  <option value="Cumpleaños">Birthday</option>
                  <option value="Aniversario">Anniversary</option>
                  <option value="Celebración">Celebration</option>
                  <option value="Reunión">Special Meeting</option>
                </select>
              </div>

              {/* SOLICITUD ESPECIAL */}
              <div className="reservation-field">
                <label htmlFor="solicitud">
                  Add a Special Request (Optional)
                </label>

                <textarea
                  id="solicitud"
                  placeholder="Enter your special request"
                  value={solicitud}
                  onChange={(e) => setSolicitud(e.target.value)}
                  rows={4}
                />
              </div>

              {/* PRECIO */}
              <div
                style={{
                  fontSize: "11px",
                  margin: "12px 0",
                  color: "#555"
                }}
              >
                Precio referencial:{" "}
                <strong>Bs {item.precio}</strong>
              </div>

              {/* TERMINOS */}
              <label className="reservation-terms">
                <input
                  type="checkbox"
                  checked={acepta}
                  onChange={(e) => setAcepta(e.target.checked)}
                />

                <span>
                  By clicking "Proceed" you agree to the
                  <a href="#terminos"> Terms of Use </a>
                  and
                  <a href="#privacidad"> Privacy Policy.</a>
                </span>
              </label>

              {/* CONFIRMAR */}
              <button
                type="submit"
                className="reservation-proceed"
                disabled={!acepta || enviando}
              >
                {enviando ? "Processing..." : "Proceed"}
              </button>

            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
