export default function DownloadPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Stáhnout projekt
        </h1>
        <p className="text-gray-600 mb-8">
          Stáhněte si celý zdrojový kód e-shopu Zdravotnicek.cz
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 max-w-2xl mx-auto">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold mb-4">zdravotnicek-eshop.zip</h2>
          <p className="text-gray-600 mb-6">Velikost: ~80 KB</p>

          <a
            href="/download/zdravotnicek-eshop.zip"
            download
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            ⬇️ Stáhnout ZIP
          </a>

          <div className="mt-8 pt-8 border-t border-blue-200 text-left">
            <h3 className="font-bold mb-3">📋 Co je uvnitř:</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✅ Celý zdrojový kód Next.js aplikace</li>
              <li>✅ Všechny komponenty a stránky</li>
              <li>✅ TypeScript konfigurace</li>
              <li>✅ Tailwind CSS setup</li>
              <li>✅ 8 vzorových produktů</li>
            </ul>

            <h3 className="font-bold mt-6 mb-3">🚀 Jak spustit:</h3>
            <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm">
              <div>1. Rozbal ZIP soubor</div>
              <div>2. cd zdravotnicek-eshop</div>
              <div>3. npm install</div>
              <div>4. npm run dev</div>
              <div>5. Otevři http://localhost:3000</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
