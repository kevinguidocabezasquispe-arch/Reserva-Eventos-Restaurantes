
import { notFound } from "next/navigation";

import restaurantes from "@/datos/restaurantes";
import DetalleRestaurante from "@/componentes/organismos/DetalleRestaurante";

export default async function PaginaDetalleRestaurante({ params }) {
  const { id } = await params;

  const restaurante = restaurantes.find(
    (item) => item.id === Number(id)
  );

  if (!restaurante) {
    notFound();
  }

  return (
    <DetalleRestaurante restaurante={restaurante} />
  );
}
