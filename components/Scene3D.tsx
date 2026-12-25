// A place on the page for the object of the Cipher 3D scene (see CipherWorld): the scene finds
// the visible box nearest the top third of the screen and moves its object into it.
// core = gold sphere with rings, money = coins, matrix = star, tarot = cards.
export default function Scene3D({
  mode,
  height = 210,
  className = "",
}: {
  mode: "core" | "money" | "matrix" | "tarot";
  height?: number;
  className?: string;
}) {
  return <div className={`w3 ${className}`} data-w={mode} style={{ height }} aria-hidden />;
}
