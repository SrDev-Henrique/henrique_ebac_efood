import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>efood</h1>
      <p>As melhores experiências gastronômicas em um só lugar.</p>
      <Link href="/preview">Acessar vitrine de componentes</Link>
    </main>
  );
}
