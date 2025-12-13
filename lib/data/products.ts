import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Berle podpažní nastavitelné',
    description: 'Ergonomické podpažní berle s možností výškové regulace. Nosnost až 100 kg. Protiskluzová gumová koncovka.',
    price: 890,
    category: 'Ortopedické pomůcky',
    image: '/products/berle.jpg',
    inStock: true,
    specs: [
      'Výška: 97-119 cm',
      'Nosnost: 100 kg',
      'Hliníková konstrukce',
      'Protiskluzová koncovka'
    ]
  },
  {
    id: '2',
    name: 'Glukometr s příslušenstvím',
    description: 'Digitální glukometr pro měření hladiny cukru v krvi. Sada obsahuje 50 testovacích proužků a odběrové lancety.',
    price: 1290,
    category: 'Diagnostika',
    image: '/products/glukometr.jpg',
    inStock: true,
    specs: [
      '50 testovacích proužků',
      '50 lancet',
      'Paměť 500 měření',
      'Výsledek za 5 sekund'
    ]
  },
  {
    id: '3',
    name: 'Tlakoměr digitální automatický',
    description: 'Plně automatický tlakoměr na paži s detekcí arytmie. Paměť pro 2 uživatele, 60 měření každý.',
    price: 1490,
    category: 'Diagnostika',
    image: '/products/tlakomer.jpg',
    inStock: true,
    specs: [
      'Detekce arytmie',
      'Paměť 2x60 měření',
      'WHO indikátor',
      'Velikost manžety: 22-42 cm'
    ]
  },
  {
    id: '4',
    name: 'Chodítko čtyřbodové skládací',
    description: 'Lehké hliníkové chodítko s možností složení pro snadný transport. Nastavitelná výška.',
    price: 2490,
    category: 'Ortopedické pomůcky',
    image: '/products/choditko.jpg',
    inStock: true,
    specs: [
      'Výška: 77-98 cm',
      'Nosnost: 120 kg',
      'Hmotnost: 2,5 kg',
      'Skládací'
    ]
  },
  {
    id: '5',
    name: 'Kompresní punčochy III. třídy',
    description: 'Zdravotní kompresní punčochy pro podporu žilního systému. Prevence křečových žil.',
    price: 890,
    category: 'Kompresní terapie',
    image: '/products/puncoche.jpg',
    inStock: true,
    specs: [
      'Kompresní třída III',
      'Bavlna 80%',
      'Velikosti S-XXL',
      'Béžová barva'
    ]
  },
  {
    id: '6',
    name: 'Ortopedické vložky do bot',
    description: 'Gelové vložky s podélnou i příčnou klenbou. Vhodné proploché nohy a při bolesti klenby.',
    price: 450,
    category: 'Ortopedické pomůcky',
    image: '/products/vlozky.jpg',
    inStock: true,
    specs: [
      'Univerzální velikost',
      'Materiál: gel + EVA pěna',
      'Lze stříhat na míru',
      'Absorpce nárazů'
    ]
  },
  {
    id: '7',
    name: 'Polohovací polštář',
    description: 'Zdravotní polštář pro správné polohování. Vhodný po operacích, při bolestech zad.',
    price: 790,
    category: 'Rehabilitace',
    image: '/products/polstar.jpg',
    inStock: false,
    specs: [
      'Rozměr: 60x40x15 cm',
      'Výplň: paměťová pěna',
      'Potah snímatelný',
      'Pratelný potah'
    ]
  },
  {
    id: '8',
    name: 'Zápěstní fixace s dlahou',
    description: 'Ortéza zápěstí s kovovou dlahou pro stabilizaci při úrazech nebo artróze.',
    price: 650,
    category: 'Ortopedické pomůcky',
    image: '/products/zapesti.jpg',
    inStock: true,
    specs: [
      'Levá/pravá ruka',
      'Velikosti S-XL',
      'Kovová dlaha',
      'Nastavitelné pásky'
    ]
  }
];
