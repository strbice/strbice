'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { products } from '@/lib/data/products';
import { useState } from 'react';
import { useCart } from '@/lib/CartContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Produkt nenalezen</h1>
        <Link href="/produkty" className="text-blue-600 hover:underline">
          Zpět na produkty
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="text-blue-600 hover:underline">
              Domů
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li>
            <Link href="/produkty" className="text-blue-600 hover:underline">
              Produkty
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-600">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Obrázek */}
        <div>
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg aspect-square flex items-center justify-center">
            <span className="text-9xl">🏥</span>
          </div>
        </div>

        {/* Informace o produktu */}
        <div>
          <div className="text-sm text-blue-600 font-semibold mb-2">
            {product.category}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.name}
          </h1>

          <div className="text-4xl font-bold text-blue-600 mb-6">
            {product.price} Kč
          </div>

          {/* Dostupnost */}
          <div className="mb-6">
            {product.inStock ? (
              <div className="flex items-center text-green-600">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Skladem
              </div>
            ) : (
              <div className="flex items-center text-red-600">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
                Vyprodáno
              </div>
            )}
          </div>

          {/* Popis */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Popis produktu</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Specifikace */}
          {product.specs && product.specs.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-3">Specifikace</h2>
              <ul className="space-y-2">
                {product.specs.map((spec, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Množství a přidat do košíku */}
          {product.inStock && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Množství
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 h-10 text-center border border-gray-300 rounded-lg"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                {addedToCart ? '✓ Přidáno do košíku' : 'Přidat do košíku'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Doporučené produkty */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Mohlo by vás zajímat</h2>
        <div className="text-gray-600">
          <Link href="/produkty" className="text-blue-600 hover:underline">
            Zobrazit další produkty →
          </Link>
        </div>
      </div>
    </div>
  );
}
