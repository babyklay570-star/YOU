import Hero from '../components/Hero'

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Hero />
      <section className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Mais vendidos</h2>
        <p className="text-sm text-gray-600">Exemplo de conteúdo — grid de produtos aqui.</p>
      </section>
    </main>
  )
}
