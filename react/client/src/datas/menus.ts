import type { Highlight, Menu, MenuId } from '../types'

// Cartes de MIYU : sections, quelques références par section et lien du menu complet (PDF).
// Extrait automatiquement de l'ancien site ; à mettre à jour ici quand la carte change.
export const menus: Menu[] = [
  {
    id: 'resto',
    label: 'Restaurant',
    kicker: 'Cuisine pan-asiatique',
    title: 'Menu du restaurant',
    intro: 'Sushis, makis et sashimis, cuisine thaïe et sichuanaise, grillades signature et desserts.',
    cover: '/images/cover-resto.jpg',
    pdf: 'https://drive.google.com/file/d/1xbgtYN97lkoP_aj9wT9NAZNdvsuSKZJa/view?usp=sharing',
    sections: [
      {
        title: 'Entrées signature',
        total: 10,
        unit: 'plat',
        items: [
          { name: 'Edamame à la truffe & parmesan', price: '12 000' },
          { name: 'Chicken popcorn à la coréenne', price: '14 000' },
          { name: 'Crabe carapace molle, épices cajun', price: '16 000' },
        ],
      },
      {
        title: 'Tataki, tartare & carpaccio',
        total: 6,
        unit: 'plat',
        items: [
          { name: 'Tataki de saumon champagne-goma', price: '15 000' },
          { name: 'Tartare de thon', price: '23 000' },
          { name: 'Carpaccio de bœuf wagyu', price: '23 000' },
        ],
      },
      {
        title: 'Nigiri & sashimi',
        total: 13,
        unit: 'plat',
        items: [
          { name: 'Nigiri thon au foie gras (2 pcs)', price: '10 000' },
          { name: 'Nigiri wagyu, œuf de caille (2 pcs)', price: '10 000' },
          { name: 'Sashimi saumon (4 tranches)', price: '12 000' },
        ],
      },
      {
        title: 'Maki',
        total: 11,
        unit: 'plat',
        items: [
          { name: 'California maki (8 pcs)', price: '15 000' },
          { name: 'Rouleau volcan de homard épicé', price: '22 000' },
          { name: 'Rouleau croustillant du chef Myo', price: '22 000' },
        ],
      },
      {
        title: 'Temaki & gunkan',
        total: 6,
        unit: 'plat',
        items: [
          { name: 'Temaki crevettes tempura (2 pcs)', price: '13 000' },
          { name: 'Uni gunkan, oursin (2 pcs)', price: '10 000' },
          { name: 'Ikura gunkan (2 pcs)', price: '9 000' },
        ],
      },
      {
        title: 'Plateaux MIYU',
        total: 2,
        unit: 'plat',
        items: [
          { name: 'Plateau arc-en-ciel (30 pcs)', price: '65 000' },
          { name: 'Plateau sashimi océan (18 pcs)', price: '52 000' },
        ],
      },
      {
        title: 'Salades & soupes',
        total: 6,
        unit: 'plat',
        items: [
          { name: 'Salade de crabe', price: '17 500' },
          { name: 'Soupe miso au crabe royal d\'Alaska', price: '13 500' },
          { name: 'Soupe Tom Yum', price: '12 000' },
        ],
      },
      {
        title: 'Cuisine thaïe, curry & riz',
        total: 4,
        unit: 'plat',
        items: [
          { name: 'Curry vert ou rouge thaï', price: 'dès 15 000' },
          { name: 'Pad thaï aux nouilles', price: 'dès 15 000' },
          { name: 'Poulet pad krapow', price: '15 000' },
        ],
      },
      {
        title: 'Sichuan, nouilles & wok',
        total: 7,
        unit: 'plat',
        items: [
          { name: 'Nouilles sautées', price: 'dès 14 000' },
          { name: 'Crevettes à la singapourienne', price: '18 500' },
          { name: 'Poulet kung pao', price: '15 000' },
        ],
      },
      {
        title: 'Dim sum & bao',
        total: 6,
        unit: 'plat',
        items: [
          { name: 'Bao ouvert spécial MIYU (2 pcs)', price: '8 000' },
          { name: 'Har gow aux crevettes (4 pcs)', price: '7 000' },
          { name: 'Ravioli edamame à la truffe (4 pcs)', price: '7 000' },
        ],
      },
      {
        title: 'Signatures du chef',
        total: 4,
        unit: 'plat',
        items: [
          { name: 'Tulipe de saumon, uni & caviar béluga', price: '18 000' },
          { name: 'Pizza thon truffe nouvelle style', price: '25 000' },
          { name: 'Duo de nigiri tataki (4 pcs)', price: '16 000' },
        ],
      },
      {
        title: 'Grillé signature',
        total: 7,
        unit: 'plat',
        items: [
          { name: 'Wagyu teriyaki 200 g (marbre 8-9)', price: '42 000' },
          { name: 'Boom Boom Kamo-Kimchee (canard)', price: '24 000' },
          { name: 'Côtelettes d\'agneau (3 pcs)', price: '23 000' },
        ],
      },
      {
        title: 'Desserts',
        total: 10,
        unit: 'plat',
        items: [
          { name: 'Plateau dessert spécial MIYU', price: '16 000' },
          { name: 'Bombe au chocolat chaud', price: '13 000' },
          { name: 'Crème brûlée pandan', price: '7 000' },
        ],
      },
      {
        title: 'Accompagnements',
        total: 4,
        unit: 'plat',
        items: [
          { name: 'Riz vapeur', price: '3 500' },
          { name: 'Frites', price: '3 500' },
          { name: 'Sauce crémeuse aux champignons', price: '3 500' },
        ],
      },
    ],
  },
  {
    id: 'lounge',
    label: 'Lounge',
    kicker: 'Menu lounge',
    title: 'Bouchées & cigares',
    intro: 'Bouchées à partager, cigares de luxe et grandes bouteilles, servis au lounge et sur le rooftop.',
    cover: '/images/cover-lounge-bar.jpg', // 1re page du PDF /menus/lounge.pdf
    pdf: '/menus/lounge.pdf', // fichier dédié à l'onglet Lounge (fourni par MIYU le 04/12/2026)
    sections: [
      {
        title: 'Bouchées lounge',
        total: 6,
        unit: 'plat',
        items: [
          { name: 'Wagyu sando', price: '18 000' },
          { name: 'Hibachi kushiyaki (5 brochettes)', price: '13 000' },
          { name: 'Cheese platter', price: '13 000' },
        ],
      },
      {
        title: 'Cigares de luxe',
        total: 3,
        unit: 'réf.',
        items: [
          { name: 'Davidoff', price: '' },
          { name: 'Olive Cigar', price: '' },
          { name: 'Gran Robusto Gold Edition', price: '' },
        ],
        moreText: 'Prix auprès de notre équipe',
      },
      // {
      //   title: 'Bouteilles au lounge',
      //   total: 65,
      //   unit: 'réf.',
      //   items: [
      //     { name: 'Champagnes, de Gobillard à Armand de Brignac', price: 'dès 60 000' },
      //     { name: 'Cognacs, de Hennessy VS à Louis XIII', price: 'dès 60 000' },
      //     { name: 'Whiskies, gins, vodkas, tequilas, liqueurs', price: 'dès 35 000' },
      //   ],
      // },
    ],
  },
  {
    id: 'vins',
    label: 'Vins',
    kicker: 'Collection des vins',
    title: 'Carte des vins',
    intro: 'Grandes appellations et découvertes du monde entier, choisies pour accompagner la cuisine pan-asiatique.',
    cover: '/images/cover-vin.jpg',
    pdf: 'https://drive.google.com/file/d/1G5O3rnC1Wm9KhxlswtnO6mSHJ8gfxfp-/view?usp=sharing',
    sections: [
      {
        title: 'Vins rouges',
        total: 21,
        unit: 'réf.',
        items: [
          { name: 'Château Prieuré-Lichine, Margaux', price: '130 000' },
          { name: 'Le Clos du Beau-Père, Pomerol', price: '105 000' },
          { name: 'Les Charmes de Grand Corbin, St-Émilion', price: '45 000' },
        ],
      },
      {
        title: 'Vins blancs',
        total: 20,
        unit: 'réf.',
        items: [
          { name: 'Baudouin Millet, Chablis 1er Cru Beauroy', price: '100 000' },
          { name: 'Bertrand Bachelet, Chassagne-Montrachet', price: '80 000' },
          { name: 'Bottega Soave Classico', price: '30 000' },
        ],
      },
      {
        title: 'Vins rosés',
        total: 6,
        unit: 'réf.',
        items: [
          { name: 'Émotion de Provence', price: '30 000' },
          { name: 'Clarendelle Rosé', price: '30 000' },
          { name: 'Rosé d\'Anjou', price: '20 000' },
        ],
      },
      {
        title: 'Champagnes',
        total: 12,
        unit: 'réf.',
        items: [
          { name: 'Armand de Brignac Brut', price: '680 000' },
          { name: 'Dom Pérignon Brut', price: '430 000' },
          { name: 'Ruinart Blanc de Blancs', price: '200 000' },
        ],
      },
    ],
  },
  {
    id: 'boissons',
    label: 'Bar & boissons',
    kicker: 'Carte des boissons',
    title: 'Cocktails & spiritueux',
    intro: 'Cocktails signature et classiques, mocktails, spiritueux, bières, softs et boissons chaudes.',
    cover: '/images/cocktail.jpg',
    pdf: '/menus/bar-boissons.pdf',
    sections: []
    // sections: [
    //   {
    //     title: 'Signature mixology',
    //     total: 12,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'The Miyu Berry', price: '15 000' },
    //       { name: 'Smoky Negroni', price: '11 000' },
    //       { name: 'Smoky House', price: '14 000' },
    //     ],
    //   },
    //   {
    //     title: 'Classic cocktails',
    //     total: 11,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Pornstar Martini', price: '11 000' },
    //       { name: 'Mai Tai', price: '10 000' },
    //       { name: 'Espresso Martini', price: '9 000' },
    //     ],
    //   },
    //   {
    //     title: 'Mocktails',
    //     total: 6,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Virgin Mojito', price: '7 000' },
    //       { name: 'Elderflower Spritzer', price: '7 000' },
    //       { name: 'Amber Glow', price: '7 000' },
    //     ],
    //   },
    //   {
    //     title: 'Cognac & Armagnac',
    //     total: 9,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Rémy Martin Louis XIII', price: '4 500 000' },
    //       { name: 'Hennessy XO', price: '310 000' },
    //       { name: 'Hennessy VSOP', price: '100 000' },
    //     ],
    //   },
    //   {
    //     title: 'Whiskies',
    //     total: 27,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Johnnie Walker King George V', price: '850 000' },
    //       { name: 'Hibiki', price: '300 000' },
    //       { name: 'Macallan 12 ans', price: '150 000' },
    //     ],
    //   },
    //   {
    //     title: 'Tequila & mezcal',
    //     total: 9,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Clase Azul Durango Mezcal', price: '1 250 000' },
    //       { name: 'Don Julio 1942 Reposado', price: '375 000' },
    //       { name: 'Patrón Silver', price: '75 000' },
    //     ],
    //   },
    //   {
    //     title: 'Vodka, gin & rhum',
    //     total: 14,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Beluga Gold', price: '90 000' },
    //       { name: 'Hendrick\'s', price: '55 000' },
    //       { name: 'Havana Club Añejo', price: '32 000' },
    //     ],
    //   },
    //   {
    //     title: 'Bières, shots & softs',
    //     total: 34,
    //     unit: 'réf.',
    //     items: [
    //       { name: 'Corona', price: '3 000' },
    //       { name: 'Shots (Woo Woo, Blue Kamikaze…)', price: '5 000' },
    //       { name: 'Jus frais (verre)', price: '10 000' },
    //     ],
    //   },
    // ],
  },
]

export const menuById = (id: MenuId) => menus.find((m) => m.id === id)!

// Sélection affichée sur l'accueil (« Le restaurant & les grands vins »).
export const highlights: Record<'resto' | 'vins', Highlight[]> = {
  resto: [
    {
      name: 'Edamame à la truffe & parmesan',
      description: 'Soja bouilli, truffe, parmesan et sel casher.',
      price: '12 000',
    },
    {
      name: 'Tataki de saumon champagne-goma',
      description: 'Saumon saisi, furikake, crème de sésame, edamame (6 pcs).',
      price: '15 000',
    },
    {
      name: 'Rouleau croustillant du chef Myo',
      description: 'Crevette tempura, mayo truffe, avocat, tobiko, feuille d’or 24 k (8 pcs).',
      price: '22 000',
    },
    {
      name: 'Plateau arc-en-ciel',
      description: '30 pièces de sushis, sashimis et makis, pour 2 à 4 personnes.',
      price: '65 000',
    },
    {
      name: 'Pad thaï aux nouilles',
      description: 'Nouilles de riz sautées, sauce tamarin, poulet, bœuf ou crevettes.',
      price: 'dès 15 000',
    },
    {
      name: 'Wagyu teriyaki (200 g)',
      description: 'Bœuf wagyu marbre 8-9, légumes et sauce teriyaki.',
      price: '42 000',
    },
  ],
  vins: [
    {
      name: 'Château Prieuré-Lichine, Margaux',
      description: 'Grand Cru Classé 1855 · rouge structuré et élégant.',
      price: '130 000',
    },
    {
      name: 'Le Clos du Beau-Père, Pomerol',
      description: 'Rouge rond et velouté, cerise noire et épices.',
      price: '105 000',
    },
    {
      name: 'Domaine Baudouin Millet, Chablis 1er Cru',
      description: 'Blanc frais, minéral et précis.',
      price: '100 000',
    },
    {
      name: 'Les Charmes de Grand Corbin, Saint-Émilion',
      description: 'Rouge rond et harmonieux.',
      price: '45 000',
      glass: '12 000',
    },
    {
      name: 'Bottega Soave Classico',
      description: 'Blanc frais, léger et minéral.',
      price: '30 000',
      glass: '8 000',
    },
    {
      name: 'Émotion de Provence',
      description: 'Rosé élégant, frais et délicat.',
      price: '30 000',
    },
  ],
}
