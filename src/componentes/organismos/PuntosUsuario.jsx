
"use client";

import { useEffect, useState } from "react";

export default function PuntosUsuario({ tipo = "pill" }) {
  const [puntos, setPuntos] = useState(850);

  useEffect(() => {
    function actualizarPuntos() {
      const guardados = localStorage.getItem("puntosUsuario");

      if (guardados !== null) {
        const valor = Number(guardados);

        if (Number.isFinite(valor) && valor >= 0) {
          setPuntos(valor);
        }
      }
    }

    actualizarPuntos();

    window.addEventListener("focus", actualizarPuntos);

    return () => {
      window.removeEventListener("focus", actualizarPuntos);
    };
  }, []);

  if (tipo === "tarjeta") {
    return (
      <>
        {puntos} <span>Pts</span>
      </>
    );
  }

  return <>{puntos} Points</>;
}
