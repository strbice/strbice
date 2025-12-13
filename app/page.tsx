import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data/products';

export default function Home() {
  // Zobrazíme prvních 6 produktů
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      {/* Hero sekce */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Zdravotní pomůcky pro lepší kvalitu života
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Kvalitní produkty, rychlé doručení, profesionální poradce
            </p>
            <Link
              href="/produkty"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Zobrazit všechny produkty
            </Link>
          </div>
        </div>
      </section>

      {/* Výhody */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-lg font-semibold mb-2">Rychlé doručení</h3>
              <p className="text-gray-600">Doručení do 24 hodin po celé ČR</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-lg font-semibold mb-2">Ověřená kvalita</h3>
              <p className="text-gray-600">Certifikované zdravotnické pomůcky</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-lg font-semibold mb-2">Odborné poradenství</h3>
              <p className="text-gray-600">Pomůžeme vám s výběrem</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured produkty */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Naše nejoblíbenější produkty
            </h2>
            <p className="text-gray-600">
              Vyberte si z naší nabídky kvalitních zdravotních pomůcek
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/produkty"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Zobrazit všechny produkty
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
