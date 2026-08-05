import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary-700 mb-4">
            Burger MVP
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Sistema de gestão para hamburgueria pequena
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Link
            href="/menu"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold text-primary-600 mb-2">
              Cardápio Digital
            </h2>
            <p className="text-gray-600">
              Faça seu pedido online e envie pelo WhatsApp
            </p>
          </Link>

          <Link
            href="/admin"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold text-primary-600 mb-2">
              Painel Administrativo
            </h2>
            <p className="text-gray-600">
              Gestão de estoque, fornecedores e pedidos
            </p>
          </Link>

          <Link
            href="/cozinha"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold text-primary-600 mb-2">
              Cozinha
            </h2>
            <p className="text-gray-600">
              Fila de produção e status dos pedidos
            </p>
          </Link>
        </div>

        <div className="mt-16 text-center text-sm text-gray-500">
          <p>MVP - Versão 1.0.0</p>
        </div>
      </div>
    </main>
  )
}
