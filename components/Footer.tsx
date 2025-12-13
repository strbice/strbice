import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* O nás */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Zdravotnicek.cz</h3>
            <p className="text-gray-400 text-sm">
              Váš spolehlivý partner pro zdravotní pomůcky. Kvalita a péče o vaše zdraví.
            </p>
          </div>

          {/* Rychlé odkazy */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Rychlé odkazy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/produkty" className="text-gray-400 hover:text-white transition-colors">
                  Produkty
                </Link>
              </li>
              <li>
                <Link href="/o-nas" className="text-gray-400 hover:text-white transition-colors">
                  O nás
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="text-gray-400 hover:text-white transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Zákaznický servis */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Zákaznický servis</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/doprava" className="text-gray-400 hover:text-white transition-colors">
                  Doprava a platba
                </Link>
              </li>
              <li>
                <Link href="/reklamace" className="text-gray-400 hover:text-white transition-colors">
                  Reklamace
                </Link>
              </li>
              <li>
                <Link href="/obchodni-podminky" className="text-gray-400 hover:text-white transition-colors">
                  Obchodní podmínky
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📞 +420 123 456 789</li>
              <li>📧 info@zdravotnicek.cz</li>
              <li>🕐 Po-Pá: 8:00 - 17:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Zdravotnicek.cz. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}
