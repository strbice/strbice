'use client';

import Link from 'next/link';
import { useCart } from '@/lib/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Váš košík je prázdný
          </h1>
          <p className="text-gray-600 mb-8">
            Přidejte si produkty, které vás zajímají
          </p>
          <Link
            href="/produkty"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Zobrazit produkty
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Nákupní košík</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Seznam položek */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4"
            >
              {/* Obrázek */}
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🏥</span>
              </div>

              {/* Informace */}
              <div className="flex-grow">
                <Link
                  href={`/produkt/${item.id}`}
                  className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-gray-600 mt-1">{item.category}</p>
                <p className="text-blue-600 font-bold mt-2">{item.price} Kč / ks</p>
              </div>

              {/* Množství */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                >
                  -
                </button>
                <span className="w-12 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* Celková cena */}
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">
                  {item.price * item.quantity} Kč
                </p>
              </div>

              {/* Odstranit */}
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 hover:text-red-700 p-2"
                title="Odstranit"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Vyprázdnit košík
          </button>
        </div>

        {/* Souhrn objednávky */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Souhrn objednávky
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Mezisoučet</span>
                <span>{getTotalPrice()} Kč</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Doprava</span>
                <span className="text-green-600 font-semibold">Zdarma</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-xl font-bold">
                <span>Celkem</span>
                <span className="text-blue-600">{getTotalPrice()} Kč</span>
              </div>
            </div>

            <Link
              href="/objednavka"
              className="block w-full bg-blue-600 text-white text-center py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-3"
            >
              Pokračovat k objednávce
            </Link>

            <Link
              href="/produkty"
              className="block w-full text-center text-blue-600 hover:text-blue-700 font-medium"
            >
              Pokračovat v nákupu
            </Link>

            {/* Výhody */}
            <div className="mt-6 pt-6 border-t space-y-3">
              <div className="flex items-start text-sm text-gray-600">
                <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Doprava zdarma nad 1000 Kč</span>
              </div>
              <div className="flex items-start text-sm text-gray-600">
                <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Doručení do 24 hodin</span>
              </div>
              <div className="flex items-start text-sm text-gray-600">
                <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>14 dní na vrácení zboží</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
