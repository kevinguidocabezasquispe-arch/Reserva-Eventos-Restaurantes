
import { notFound } from "next/navigation";

import restaurantes from "@/datos/restaurantes";
import eventos from "@/datos/eventos";

import FormularioReserva from "@/componentes/organismos/FormularioReserva";

export default async function PaginaReserva({
  params,
  searchParams
}) {

  const { tipo, id } = await params;
  const consulta = await searchParams;

  let item = null;

  // BUSCAR RESTAURANTE O EVENTO

  if (tipo === "restaurante") {
    item = restaurantes.find(
      (elemento) => elemento.id === Number(id)
    );
  }

  if (tipo === "evento") {
    item = eventos.find(
      (elemento) => elemento.id === Number(id)
    );
  }

  if (!item) {
    notFound();
  }

  // RECUPERAR DATOS DE LA RESERVA

  const reserva = {
    fecha: consulta.fecha || "",
    hora: consulta.hora || "",
    horaOficial:
      consulta.horaOficial || consulta.hora || "",
    invitados:
      consulta.invitados || consulta.entradas || "1",
    entradas:
      consulta.entradas || consulta.invitados || "1",
    servicio: consulta.servicio || "",
    acceso: consulta.acceso || ""
  };

  return (
    <FormularioReserva
      item={item}
      tipo={tipo}
      reserva={reserva}
    />
  );
}
