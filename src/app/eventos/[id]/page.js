
import { notFound } from "next/navigation";

import eventos from "@/datos/eventos";
import DetalleEvento from "@/componentes/organismos/DetalleEvento";

export default async function PaginaDetalleEvento({ params }) {
  const { id } = await params;

  const evento = eventos.find(
    (item) => item.id === Number(id)
  );

  if (!evento) {
    notFound();
  }

  return (
    <DetalleEvento evento={evento} />
  );
}
