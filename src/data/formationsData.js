
export const formationsData = [
  {
    id: 1,
    title: 'Arrêt cardiaque et RCP',
    category: 'Urgences vitales',
    duration: '20 minutes',
    level: 'Débutant',
    image: '/images/rcp.jpg',
    introduction:
      'Apprenez à reconnaître un arrêt cardiaque, à alerter les secours et à découvrir les gestes de réanimation cardiopulmonaire.',
    objectives: [
      'Reconnaître les signes d’un arrêt cardiaque.',
      'Comprendre comment alerter les secours.',
      'Découvrir les principes de la réanimation cardiopulmonaire.',
      'Comprendre le rôle du défibrillateur automatisé externe.'
    ],
    lessons: [
      {
        title: 'Reconnaître un arrêt cardiaque',
        content:
          'Une personne inconsciente qui ne respire pas normalement nécessite une réaction immédiate.'
      },
      {
        title: 'Alerter les secours',
        content:
          'Demandez de l’aide et contactez les services d’urgence. En Tunisie, le SAMU est joignable au 190.'
      },
      {
        title: 'Comprendre la RCP',
        content:
          'La réanimation cardiopulmonaire associe des compressions thoraciques et, lorsque cela est possible et adapté, des insufflations.'
      },
      {
        title: 'Découvrir le défibrillateur',
        content:
          'Le défibrillateur automatisé externe guide l’utilisateur avec des instructions vocales.'
      }
    ]
  },

  {
    id: 2,
    title: 'Étouffement',
    category: 'Urgences respiratoires',
    duration: '15 minutes',
    level: 'Débutant',
    image: '/images/etouffement.jpg',
    introduction:
      'Apprenez à reconnaître une obstruction des voies aériennes et à comprendre les gestes de premiers secours.',
    objectives: [
      'Reconnaître une obstruction partielle ou complète.',
      'Identifier les signes de gravité.',
      'Comprendre les gestes adaptés selon la situation.',
      'Savoir quand alerter les secours.'
    ],
    lessons: [
      {
        title: 'Reconnaître l’étouffement',
        content:
          'Une obstruction grave peut empêcher la personne de parler, de tousser efficacement ou de respirer.'
      },
      {
        title: 'Évaluer la situation',
        content:
          'Il faut distinguer une obstruction partielle avec toux efficace d’une obstruction complète ou grave.'
      },
      {
        title: 'Comprendre les gestes adaptés',
        content:
          'Les gestes de secours dépendent de l’âge de la victime et de la gravité de l’obstruction.'
      }
    ]
  },

  {
    id: 3,
    title: 'Hémorragies et blessures',
    category: 'Traumatismes',
    duration: '15 minutes',
    level: 'Débutant',
    image: '/images/hemorragie.jpg',
    introduction:
      'Découvrez comment reconnaître un saignement important et protéger une victime.',
    objectives: [
      'Identifier une hémorragie externe.',
      'Comprendre l’importance de l’alerte.',
      'Découvrir le principe de la compression directe.',
      'Surveiller la victime en attendant les secours.'
    ],
    lessons: [
      {
        title: 'Reconnaître une hémorragie',
        content:
          'Une perte de sang abondante ou persistante peut constituer une urgence vitale.'
      },
      {
        title: 'Protéger la victime',
        content:
          'Assurez votre sécurité et celle de la victime avant toute intervention.'
      },
      {
        title: 'Comprendre la compression',
        content:
          'La compression directe d’une plaie qui saigne abondamment est un geste essentiel de premiers secours.'
      }
    ]
  },

  {
    id: 4,
    title: 'Brûlures',
    category: 'Accidents domestiques',
    duration: '10 minutes',
    level: 'Débutant',
    image: '/images/brulures.jpg',
    introduction:
      'Apprenez à reconnaître une brûlure et à comprendre les premiers gestes de protection.',
    objectives: [
      'Identifier les différents types de brûlures.',
      'Reconnaître les situations nécessitant une aide urgente.',
      'Comprendre le refroidissement adapté.',
      'Connaître les gestes à éviter.'
    ],
    lessons: [
      {
        title: 'Reconnaître une brûlure',
        content:
          'Une brûlure peut être provoquée par la chaleur, un produit chimique ou l’électricité.'
      },
      {
        title: 'Comprendre les premiers gestes',
        content:
          'Le refroidissement à l’eau tempérée, selon les recommandations de premiers secours, est généralement indiqué pour une brûlure thermique récente.'
      },
      {
        title: 'Les gestes à éviter',
        content:
          'Ne percez pas les cloques et n’appliquez pas de produits domestiques sur la brûlure.'
      }
    ]
  }
];
