
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

import restaurantes from "@/datos/restaurantes";
import eventos from "@/datos/eventos";

const CLAVE_PUNTOS = "reservaya_puntos";
const PUNTOS_INICIALES = 850;

// TARJETA DE EVENTO
function TarjetaEvento({ evento }) {
  return (
    <Link
      href={`/eventos/${evento.id}`}
      className="mobile-card"
      aria-label={`Ver ${evento.nombre}`}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit"
      }}
    >
      <div className="mobile-card__image-wrapper">
        <img
          src={evento.imagen}
          alt={evento.nombre}
          className="mobile-card__image"
        />

        <span className="mobile-card__price">
          ${evento.precio}
        </span>

        <span className="mobile-card__fav">♥</span>
      </div>

      <div className="mobile-card__body">
        <div className="mobile-card__title-row">
          <h3>{evento.nombre}</h3>

          <span className="mobile-card__rating">
            ⭐ {evento.puntuacion}
          </span>
        </div>

        <p className="mobile-card__meta">
          📍 {evento.ubicacion}
        </p>

        <div className="mobile-card__schedule">
          <span>📅 {evento.fecha}</span>
          <span>🕒 {evento.hora}</span>
        </div>
      </div>
    </Link>
  );
}

// SECCIONES DE EVENTOS
function SeccionEventos({ titulo, lista }) {
  return (
    <section className="mobile-section">
      <div className="mobile-section__header">
        <h2>{titulo}</h2>
        <a href="#eventos">See all ❯</a>
      </div>

      <div className="cards-scroll">
        {lista.map((evento) => (
          <TarjetaEvento
            key={evento.id}
            evento={evento}
          />
        ))}
      </div>
    </section>
  );
}

// PANTALLA PRINCIPAL
export default function Inicio() {
  const [puntos, setPuntos] = useState(PUNTOS_INICIALES);

  // LEER EL SALDO REAL GUARDADO
  useEffect(() => {
    function cargarPuntos() {
      const guardados = localStorage.getItem(CLAVE_PUNTOS);

      if (guardados === null) {
        localStorage.setItem(
          CLAVE_PUNTOS,
          String(PUNTOS_INICIALES)
        );

        setPuntos(PUNTOS_INICIALES);
        return;
      }

      const saldo = Number(guardados);

      if (Number.isFinite(saldo) && saldo >= 0) {
        setPuntos(saldo);
      }
    }

    cargarPuntos();

    window.addEventListener("storage", cargarPuntos);
    window.addEventListener(
      "reservaya-puntos-actualizados",
      cargarPuntos
    );

    return () => {
      window.removeEventListener("storage", cargarPuntos);
      window.removeEventListener(
        "reservaya-puntos-actualizados",
        cargarPuntos
      );
    };
  }, []);

  const eventosDeportivos = eventos.filter(
    (evento) => evento.categoria === "Live Sport"
  );

  const eventosMusicales = eventos.filter(
    (evento) => evento.categoria === "Music Events"
  );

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

          {/* ENCABEZADO */}
          <section className="home-header">
            <div className="home-header__top">
              <div>
                <h1>Good Morning</h1>

                <div className="points-pill">
                  <span className="points-pill__icon">
                    🏅
                  </span>

                  <span>{puntos} Points</span>
                </div>
              </div>

              <div className="home-header__actions">
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Notificaciones"
                >
                  🔔
                </button>

                <div className="avatar-usuario">
                  🧑🏽
                </div>
              </div>
            </div>
          </section>

          {/* TARJETA DE PUNTOS */}
          <section className="loyalty-card">
            <div className="loyalty-card__content">
              <div>
                <p className="loyalty-card__label">
                  Loyalty Points
                </p>

                <h2>
                  {puntos} <span>Pts</span>
                </h2>

                <p className="loyalty-card__text">
                  Earn more points and Enjoy exclusive benefits
                </p>
              </div>

              <div className="loyalty-card__gift">
                🎁
              </div>
            </div>

            <div className="loyalty-card__bottom">
              <div>
                <strong>Free 50 Points</strong>
                <p>Time Remaining: 10:45:22</p>
              </div>

              <button type="button">
                Claim
              </button>
            </div>
          </section>

          {/* INDICADORES */}
          <div className="slider-dots">
            <span className="activo"></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* RESTAURANTES */}
          <section className="mobile-section">
            <div className="mobile-section__header">
              <h2>Fine Dining</h2>
              <a href="#fine-dining">See all ❯</a>
            </div>

            <div
              className="cards-scroll"
              id="fine-dining"
            >
              {restaurantes.map((restaurante) => (
                <Link
                  href={`/restaurantes/${restaurante.id}`}
                  className="mobile-card"
                  key={restaurante.id}
                  style={{
                    display: "block",
                    textDecoration: "none",
                    color: "inherit"
                  }}
                  aria-label={`Ver ${restaurante.nombre}`}
                >
                  <div className="mobile-card__image-wrapper">
                    <img
                      src={restaurante.imagen}
                      alt={restaurante.nombre}
                      className="mobile-card__image"
                    />

                    <span className="mobile-card__price">
                      ${restaurante.precio}
                    </span>

                    <span className="mobile-card__fav">
                      ♥
                    </span>
                  </div>

                  <div className="mobile-card__body">
                    <div className="mobile-card__title-row">
                      <h3>{restaurante.nombre}</h3>

                      <span className="mobile-card__rating">
                        ⭐ {restaurante.puntuacion}
                      </span>
                    </div>

                    <p className="mobile-card__meta">
                      📍 {restaurante.direccion}
                    </p>

                    <span className="mobile-card__link">
                      Ver restaurante
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* DEPORTES */}
          <div id="eventos">
            <SeccionEventos
              titulo="Live Sport"
              lista={eventosDeportivos}
            />
          </div>

          {/* MÚSICA */}
          <SeccionEventos
            titulo="Music Events"
            lista={eventosMusicales}
          />

          {/* NAVEGACIÓN INFERIOR */}
          <nav className="bottom-nav">
            <a href="/" className="bottom-nav__item active">
              <span>⌂</span>
              <small>Home</small>
            </a>

            <a href="#eventos" className="bottom-nav__item">
              <span>◎</span>
              <small>Explore</small>
            </a>

            <a href="#fine-dining" className="bottom-nav__item">
              <span>⌕</span>
              <small>Search</small>
            </a>

            <a href="#fine-dining" className="bottom-nav__item">
              <span>♡</span>
              <small>Saved</small>
            </a>
          </nav>

        </div>
      </div>
    </main>
  );
}
