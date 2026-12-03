
export default function PlantillaIphone({
  children,
  clasePantalla = ""
}) {
  return (
    <main className="app-iphone">
      <div className="iphone-marco">
        <div
          className={`iphone-pantalla ${clasePantalla}`.trim()}
        >
          {children}
        </div>
      </div>
    </main>
  );
}
