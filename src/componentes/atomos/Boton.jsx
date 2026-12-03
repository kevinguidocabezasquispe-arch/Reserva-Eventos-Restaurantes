
export default function Boton({
  children,
  variante = "principal",
  tipo = "button",
  onClick,
  disabled = false
}) {
  return (
    <button
      type={tipo}
      className={`boton boton--${variante}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
