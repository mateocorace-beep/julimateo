import React from "react";
// Mcor Lab — single-file React component (Tailwind CSS required in your project)
// Instructions: paste this component into your React app (e.g. pages/index.jsx or App.jsx).
// Replace image URLs and product data with your own assets.

export default function McorLabSite() {
  const products = [
    { id: 1, title: "Sweater MCOR – Color 1", price: "$70.000", img: "" },
    { id: 2, title: "Sweater MCOR – Color 2", price: "$70.000", img: "" },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      {/* Topbar */}
      <div className="bg-black text-white text-sm py-2 text-center">
        Envío gratuito por encima de $150 | Devoluciones extendidas
      </div>

      {/* Header / Nav */}
      <header className="bg-white sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-5">
            <div className="flex items-center space-x-6">
              <button className="md:hidden p-2">☰</button>
              <a href="#" className="text-2xl font-extrabold tracking-wide">Mcor <span className="font-light">lab</span></a>
            </div>

            <nav className="hidden md:flex items-center space-x-6 text-sm">
              <a href="#novedades" className="hover:underline">Novedades</a>
              <a href="#ropa" className="hover:underline">Ropa</a>
              <a href="#lookbook" className="hover:underline">Lookbook</a>
              <a href="#sobre" className="hover:underline">Sobre Nosotros</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button aria-label="search" className="hidden md:inline">🔍</button>
              <a href="#" className="relative">🛒<span className="sr-only">Carrito</span></a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">Mcor lab — ropa urbana con intención</h1>
              <p className="mt-6 text-lg text-gray-600">Colecciones cápsula, materiales seleccionados y diseño pensado para durar. Explora la nueva temporada.</p>

              <div className="mt-8 flex space-x-4">
                <a href="#ropa" className="inline-block bg-black text-white px-6 py-3 rounded-lg font-semibold">Comprar ahora</a>
                <a href="#lookbook" className="inline-block border border-gray-300 px-6 py-3 rounded-lg">Ver lookbook</a>
              </div>

              <div className="mt-10 text-sm text-gray-500">Novedades: edición limitada — sólo 120 unidades por diseño.</div>
            </div>

            <div className="order-first lg:order-last">
              <div className="aspect-w-16 aspect-h-12 rounded-xl overflow-hidden shadow-lg">
                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">Imagen principal</div" className="object-cover w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured / Collections */}
      <section id="novedades" className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold">Novedades</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <article key={p.id} className="group bg-white border rounded-lg overflow-hidden">
              <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                <img src={p.img} alt={p.title} className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium">{p.title}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-sm text-gray-600">{p.price}</div>
                  <button className="text-sm bg-black text-white px-3 py-1 rounded">Agregar</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lookbook / Editorial strip */}
      <section id="lookbook" className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Lookbook — FW25</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-lg overflow-hidden">
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">Lookbook 1</div>
            </div>
            <div className="rounded-lg overflow-hidden">
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">Lookbook 2</div>
            </div>
            <div className="rounded-lg overflow-hidden">
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">Lookbook 3</div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Story */}
      <section id="sobre" className="max-w-4xl mx-auto px-6 lg:px-8 py-12 text-center">
        <h2 className="text-2xl font-bold">Nuestra historia</h2>
        <p className="mt-4 text-gray-600">Mcor lab nace de la investigación de materiales y la curiosidad urbana. Buscamos reducir el desperdicio, trabajar con talleres locales, y crear piezas atemporales.</p>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold">Mcor lab</h4>
            <p className="mt-2 text-sm text-gray-600">Diseño y producción responsable.</p>
          </div>

          <div>
            <h4 className="font-bold">Atención</h4>
            <ul className="mt-2 text-sm text-gray-600 space-y-2">
              <li>FAQs</li>
              <li>Envíos</li>
              <li>Devoluciones</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold">Suscribite</h4>
            <p className="text-sm text-gray-600 mt-2">Recibí novedades y lanzamientos exclusivos.</p>
            <form className="mt-4 flex">
              <input aria-label="email" placeholder="tu@email.com" className="flex-1 border rounded-l px-3 py-2 text-sm" />
              <button className="bg-black text-white px-4 rounded-r">Enviar</button>
            </form>
          </div>
        </div>

        <div className="border-t py-4 text-center text-sm text-gray-500">© {new Date().getFullYear()} Mcor lab — Todos los derechos reservados</div>
      </footer>
    </div>
  );
}
