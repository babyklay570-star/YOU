export default function Hero() {
  return (
    <header className="relative bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-lg">
          <div className="bg-[url('/hero.jpg')] bg-cover bg-center h-96 flex items-center justify-center">
            <div className="bg-black/40 p-8 rounded text-center">
              <h1 className="text-white text-4xl md:text-6xl font-bold mb-4">YOU — Vista quem você é.</h1>
              <p className="text-white/90 mb-6">Peças urbanas e confortáveis para se expressar sem esforço.</p>
              <a href="/colecao" className="inline-block bg-[#FF6B6B] text-white px-6 py-3 rounded-md font-medium hover:bg-[#ff5252] transition">Ver coleção</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
