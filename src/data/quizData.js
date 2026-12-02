
export const quizData = [
  {
    formationId: 1,
    title: "Quiz - Arrêt cardiaque et RCP",
    questions: [
      {
        id: 1,
        question: "Quel signe doit faire suspecter un arrêt cardiaque chez une personne ?",
        options: [
          "Une personne inconsciente qui ne respire pas normalement",
          "Une personne qui tousse",
          "Une personne qui a mal à la tête",
          "Une personne qui transpire"
        ],
        correctAnswer: 0,
        explanation: "Une personne inconsciente qui ne respire pas normalement doit être considérée comme étant en arrêt cardiaque jusqu'à évaluation."
      },
      {
        id: 2,
        question: "Quelle est la première chose à vérifier avant d'approcher une victime ?",
        options: [
          "Son âge",
          "La sécurité de la zone",
          "Son poids",
          "Sa température"
        ],
        correctAnswer: 1,
        explanation: "Il faut vérifier que la zone est sans danger pour soi, la victime et les témoins."
      },
      {
        id: 3,
        question: "Que faut-il faire lorsqu'une personne est inconsciente et ne respire pas normalement ?",
        options: [
          "Attendre quelques minutes",
          "Lui donner de l'eau",
          "Alerter immédiatement les secours",
          "La laisser seule"
        ],
        correctAnswer: 2,
        explanation: "Il faut alerter immédiatement les services d'urgence, de préférence avec le téléphone en haut-parleur, et suivre leurs instructions."
      },
      {
        id: 4,
        question: "Quel est le rythme recommandé des compressions thoraciques chez l'adulte ?",
        options: [
          "40 à 60 par minute",
          "60 à 80 par minute",
          "100 à 120 par minute",
          "140 à 160 par minute"
        ],
        correctAnswer: 2,
        explanation: "Les recommandations ERC 2025 indiquent un rythme de 100 à 120 compressions par minute."
      },
      {
        id: 5,
        question: "Quelle profondeur de compression est recommandée chez l'adulte ?",
        options: [
          "Environ 1 à 2 cm",
          "Au moins 5 cm, sans dépasser 6 cm",
          "Environ 8 à 10 cm",
          "La profondeur n'a pas d'importance"
        ],
        correctAnswer: 1,
        explanation: "Chez l'adulte, les compressions doivent atteindre au moins 5 cm sans dépasser 6 cm."
      },
      {
        id: 6,
        question: "Quel est le rapport compressions/insufflations recommandé pour un sauveteur formé à la RCP ?",
        options: [
          "15 compressions et 1 insufflation",
          "30 compressions et 2 insufflations",
          "10 compressions et 5 insufflations",
          "50 compressions et 5 insufflations"
        ],
        correctAnswer: 1,
        explanation: "Pour la RCP adulte avec insufflations, le rapport recommandé est de 30 compressions pour 2 insufflations."
      },
      {
        id: 7,
        question: "Que doit faire un sauveteur qui n'est pas formé aux insufflations ?",
        options: [
          "Ne rien faire",
          "Effectuer uniquement des compressions thoraciques continues",
          "Donner uniquement des insufflations",
          "Attendre l'arrivée d'un professionnel"
        ],
        correctAnswer: 1,
        explanation: "Pour un adulte en arrêt cardiaque, un sauveteur non formé aux insufflations doit effectuer des compressions thoraciques continues et suivre les instructions du régulateur."
      },
      {
        id: 8,
        question: "Qui peut utiliser un défibrillateur automatisé externe (DAE) ?",
        options: [
          "Uniquement un médecin",
          "Uniquement un infirmier",
          "Toute personne présente, en suivant les instructions de l'appareil",
          "Uniquement un ambulancier"
        ],
        correctAnswer: 2,
        explanation: "Le DAE est conçu pour guider son utilisateur. Toute personne présente peut l'utiliser en suivant ses instructions."
      },
      {
        id: 9,
        question: "Que faut-il faire pendant l'analyse du rythme cardiaque par le DAE ?",
        options: [
          "Continuer à toucher la victime",
          "Faire des compressions pendant l'analyse",
          "S'assurer que personne ne touche la victime",
          "Retirer les électrodes"
        ],
        correctAnswer: 2,
        explanation: "Personne ne doit toucher la victime pendant l'analyse afin que le DAE puisse évaluer correctement le rythme cardiaque."
      },
      {
        id: 10,
        question: "Que faut-il faire immédiatement après un choc délivré par le DAE ?",
        options: [
          "Arrêter définitivement la RCP",
          "Reprendre immédiatement les compressions thoraciques",
          "Retirer les électrodes",
          "Attendre dix minutes"
        ],
        correctAnswer: 1,
        explanation: "Après le choc, il faut reprendre immédiatement la RCP et continuer à suivre les instructions du DAE."
      }
    ]
  }

  ,
  {
    formationId: 2,
    title: "Quiz - Étouffement",
    questions: [
      {
        id: 1,
        question: "Quel signe peut indiquer un étouffement grave chez un adulte ?",
        options: [
          "La personne ne peut plus parler ni respirer correctement",
          "La personne éternue",
          "La personne a simplement le nez bouché",
          "La personne a les yeux qui pleurent"
        ],
        correctAnswer: 0,
        explanation: "Une personne qui ne peut plus parler, respirer ou tousser efficacement peut présenter une obstruction grave des voies aériennes."
      },
      {
        id: 2,
        question: "Que faire si la personne tousse efficacement ?",
        options: [
          "Lui donner immédiatement de l'eau",
          "L'encourager à continuer de tousser et la surveiller",
          "Lui faire des compressions thoraciques",
          "Lui mettre les doigts dans la bouche"
        ],
        correctAnswer: 1,
        explanation: "En cas d'obstruction légère, il faut encourager la toux et surveiller l'apparition de signes d'aggravation."
      },
      {
        id: 3,
        question: "Que faut-il faire en présence d'un étouffement grave chez un adulte conscient ?",
        options: [
          "Attendre quelques minutes",
          "Lui demander de s'allonger",
          "Agir immédiatement et demander de l'aide",
          "Lui donner à boire"
        ],
        correctAnswer: 2,
        explanation: "Un étouffement grave est une urgence. Il faut demander de l'aide et commencer les gestes adaptés sans attendre."
      },
      {
        id: 4,
        question: "Quel est le premier geste recommandé si la toux devient inefficace chez un adulte conscient ?",
        options: [
          "Donner jusqu'à 5 claques dans le dos",
          "Faire immédiatement 30 compressions thoraciques",
          "Donner un verre d'eau",
          "Effectuer un balayage des doigts dans la bouche"
        ],
        correctAnswer: 0,
        explanation: "Les recommandations 2025 préconisent jusqu'à 5 claques dans le dos, entre les omoplates."
      },
      {
        id: 5,
        question: "Si les claques dans le dos ne permettent pas de libérer les voies aériennes, que faire ?",
        options: [
          "Arrêter toute intervention",
          "Donner jusqu'à 5 compressions abdominales",
          "Faire boire la personne",
          "La laisser seule"
        ],
        correctAnswer: 1,
        explanation: "Chez l'adulte conscient, si les claques dans le dos sont inefficaces, on réalise jusqu'à 5 compressions abdominales."
      },
      {
        id: 6,
        question: "Quelle séquence faut-il répéter si l'obstruction persiste ?",
        options: [
          "10 claques dans le dos uniquement",
          "30 compressions puis 2 insufflations",
          "5 claques dans le dos puis 5 compressions abdominales",
          "5 insufflations puis 5 compressions"
        ],
        correctAnswer: 2,
        explanation: "Il faut alterner des séries de 5 claques dans le dos et de 5 compressions abdominales jusqu'à la résolution ou la perte de conscience."
      },
      {
        id: 7,
        question: "Que faut-il faire si la personne devient inconsciente ?",
        options: [
          "Lui donner de l'eau",
          "Commencer immédiatement la réanimation cardio-pulmonaire (RCP)",
          "Continuer les compressions abdominales",
          "La laisser assise"
        ],
        correctAnswer: 1,
        explanation: "Si la personne devient inconsciente, il faut commencer la RCP et demander l'intervention des secours si cela n'a pas déjà été fait."
      },
      {
        id: 8,
        question: "Que faut-il faire si un objet est visible dans la bouche de la victime inconsciente ?",
        options: [
          "Retirer uniquement l'objet s'il est clairement visible et accessible",
          "Introduire les doigts profondément sans regarder",
          "Ignorer systématiquement l'objet",
          "Faire boire la victime"
        ],
        correctAnswer: 0,
        explanation: "On peut retirer un objet clairement visible. Il ne faut jamais effectuer de balayage aveugle avec les doigts."
      },
      {
        id: 9,
        question: "Quelle technique est recommandée chez une adulte enceinte à un stade avancé de grossesse en cas d'étouffement grave ?",
        options: [
          "Des compressions abdominales classiques",
          "Des compressions thoraciques à la place des compressions abdominales",
          "Aucune intervention",
          "Uniquement lui demander de tousser"
        ],
        correctAnswer: 1,
        explanation: "En cas de grossesse avancée, les recommandations préconisent des compressions thoraciques à la place des compressions abdominales."
      },
      {
        id: 10,
        question: "Après un étouffement grave traité par des compressions abdominales, que faut-il faire ?",
        options: [
          "Considérer que tout est terminé si l'objet est sorti",
          "Faire reprendre immédiatement un repas",
          "Faire évaluer la personne par un professionnel de santé",
          "Lui demander de courir"
        ],
        correctAnswer: 2,
        explanation: "Une évaluation médicale est recommandée après des compressions abdominales, car des complications ou des blessures peuvent survenir."
      }
    ]
  }

  ,
  {
    formationId: 3,
    title: "Quiz - Hémorragies et blessures",
    questions: [
      {
        id: 1,
        question: "Quel signe peut indiquer une hémorragie externe grave ?",
        options: [
          "Un petit bleu sur le bras",
          "Un saignement abondant qui ne s'arrête pas",
          "Une légère rougeur",
          "Une petite égratignure"
        ],
        correctAnswer: 1,
        explanation: "Un saignement abondant, rapide ou persistant malgré une pression directe peut être une hémorragie grave."
      },
      {
        id: 2,
        question: "Quel est le premier geste à effectuer face à une hémorragie externe grave ?",
        options: [
          "Appliquer une pression directe sur la plaie",
          "Donner de l'eau à la victime",
          "Nettoyer longuement la plaie",
          "Faire marcher la victime"
        ],
        correctAnswer: 0,
        explanation: "La pression manuelle directe et ferme sur la zone qui saigne est le geste de base pour contrôler une hémorragie externe."
      },
      {
        id: 3,
        question: "Que faut-il faire avant de porter secours à une personne blessée ?",
        options: [
          "Déplacer immédiatement la victime",
          "Vérifier la sécurité de la zone",
          "Retirer ses vêtements",
          "Chercher ses papiers"
        ],
        correctAnswer: 1,
        explanation: "Il faut d'abord vérifier qu'il n'existe aucun danger pour soi, la victime ou les autres personnes."
      },
      {
        id: 4,
        question: "Pourquoi faut-il appeler les services d'urgence face à une hémorragie grave ?",
        options: [
          "Pour demander un conseil non urgent",
          "Parce qu'une perte importante de sang peut mettre la vie en danger",
          "Uniquement pour obtenir un pansement",
          "Parce que toutes les petites coupures nécessitent une ambulance"
        ],
        correctAnswer: 1,
        explanation: "Une hémorragie grave peut entraîner un état de choc et nécessite une prise en charge urgente."
      },
      {
        id: 5,
        question: "Quel équipement de protection est utile lorsqu'on intervient sur une plaie qui saigne ?",
        options: [
          "Des gants à usage unique si disponibles",
          "Des lunettes de soleil uniquement",
          "Aucun équipement dans tous les cas",
          "Un masque de plongée"
        ],
        correctAnswer: 0,
        explanation: "Les gants à usage unique permettent de réduire le risque de contact avec le sang. Il faut également respecter les précautions d'hygiène."
      },
      {
        id: 6,
        question: "Que faut-il faire si une hémorragie d'un membre reste incontrôlée malgré la pression directe ?",
        options: [
          "Relâcher la pression et attendre",
          "Appliquer un garrot adapté si disponible et si l'on sait l'utiliser",
          "Mettre de la glace directement dans la plaie",
          "Faire boire la victime"
        ],
        correctAnswer: 1,
        explanation: "Pour une hémorragie potentiellement mortelle d'un membre qui n'est pas contrôlée par pression directe, un garrot adapté peut être nécessaire. Son utilisation doit suivre une formation ou les instructions des secours."
      },
      {
        id: 7,
        question: "Que faut-il faire après la pose d'un garrot ?",
        options: [
          "Le desserrer toutes les cinq minutes",
          "Noter l'heure de pose et ne pas le retirer soi-même",
          "Le retirer dès que la douleur apparaît",
          "Le cacher sous les vêtements"
        ],
        correctAnswer: 1,
        explanation: "Il faut noter l'heure de pose et laisser le garrot en place jusqu'à la prise en charge par les professionnels de santé."
      },
      {
        id: 8,
        question: "Que faut-il éviter face à une plaie contenant un objet profondément planté ?",
        options: [
          "Protéger la zone autour de l'objet",
          "Appeler les secours si la blessure est grave",
          "Retirer soi-même l'objet planté",
          "Surveiller l'état de la victime"
        ],
        correctAnswer: 2,
        explanation: "Il ne faut pas retirer un objet profondément planté : cela pourrait aggraver le saignement ou les lésions."
      },
      {
        id: 9,
        question: "Une victime présente un saignement important et devient pâle et étourdie. Que peut-on suspecter ?",
        options: [
          "Une simple fatigue sans gravité",
          "Un état de choc lié à la perte de sang",
          "Une allergie alimentaire dans tous les cas",
          "Une simple courbature"
        ],
        correctAnswer: 1,
        explanation: "La pâleur et les étourdissements peuvent être des signes d'un état de choc. Il faut alerter les secours et poursuivre les gestes de contrôle du saignement."
      },
      {
        id: 10,
        question: "Après le contrôle d'une petite plaie superficielle, que peut-on faire ?",
        options: [
          "La rincer avec de l'eau potable et la protéger avec un pansement propre",
          "Appliquer de la terre sur la plaie",
          "La laisser systématiquement ouverte et sale",
          "Frotter fortement avec un objet"
        ],
        correctAnswer: 0,
        explanation: "Une plaie superficielle peut être rincée avec de l'eau potable pour retirer les saletés, puis protégée avec un pansement propre."
      }
    ]
  }

  ,
  {
    formationId: 3,
    title: "Quiz - Hémorragies et blessures",
    questions: [
      {
        id: 1,
        question: "Quel signe peut indiquer une hémorragie externe grave ?",
        options: [
          "Un petit bleu sur le bras",
          "Un saignement abondant qui ne s'arrête pas",
          "Une légère rougeur",
          "Une petite égratignure"
        ],
        correctAnswer: 1,
        explanation: "Un saignement abondant, rapide ou persistant malgré une pression directe peut être une hémorragie grave."
      },
      {
        id: 2,
        question: "Quel est le premier geste à effectuer face à une hémorragie externe grave ?",
        options: [
          "Appliquer une pression directe sur la plaie",
          "Donner de l'eau à la victime",
          "Nettoyer longuement la plaie",
          "Faire marcher la victime"
        ],
        correctAnswer: 0,
        explanation: "La pression manuelle directe et ferme sur la zone qui saigne est le geste de base pour contrôler une hémorragie externe."
      },
      {
        id: 3,
        question: "Que faut-il faire avant de porter secours à une personne blessée ?",
        options: [
          "Déplacer immédiatement la victime",
          "Vérifier la sécurité de la zone",
          "Retirer ses vêtements",
          "Chercher ses papiers"
        ],
        correctAnswer: 1,
        explanation: "Il faut d'abord vérifier qu'il n'existe aucun danger pour soi, la victime ou les autres personnes."
      },
      {
        id: 4,
        question: "Pourquoi faut-il appeler les services d'urgence face à une hémorragie grave ?",
        options: [
          "Pour demander un conseil non urgent",
          "Parce qu'une perte importante de sang peut mettre la vie en danger",
          "Uniquement pour obtenir un pansement",
          "Parce que toutes les petites coupures nécessitent une ambulance"
        ],
        correctAnswer: 1,
        explanation: "Une hémorragie grave peut entraîner un état de choc et nécessite une prise en charge urgente."
      },
      {
        id: 5,
        question: "Quel équipement de protection est utile lorsqu'on intervient sur une plaie qui saigne ?",
        options: [
          "Des gants à usage unique si disponibles",
          "Des lunettes de soleil uniquement",
          "Aucun équipement dans tous les cas",
          "Un masque de plongée"
        ],
        correctAnswer: 0,
        explanation: "Les gants à usage unique permettent de réduire le risque de contact avec le sang. Il faut également respecter les précautions d'hygiène."
      },
      {
        id: 6,
        question: "Que faut-il faire si une hémorragie d'un membre reste incontrôlée malgré la pression directe ?",
        options: [
          "Relâcher la pression et attendre",
          "Appliquer un garrot adapté si disponible et si l'on sait l'utiliser",
          "Mettre de la glace directement dans la plaie",
          "Faire boire la victime"
        ],
        correctAnswer: 1,
        explanation: "Pour une hémorragie potentiellement mortelle d'un membre qui n'est pas contrôlée par pression directe, un garrot adapté peut être nécessaire. Son utilisation doit suivre une formation ou les instructions des secours."
      },
      {
        id: 7,
        question: "Que faut-il faire après la pose d'un garrot ?",
        options: [
          "Le desserrer toutes les cinq minutes",
          "Noter l'heure de pose et ne pas le retirer soi-même",
          "Le retirer dès que la douleur apparaît",
          "Le cacher sous les vêtements"
        ],
        correctAnswer: 1,
        explanation: "Il faut noter l'heure de pose et laisser le garrot en place jusqu'à la prise en charge par les professionnels de santé."
      },
      {
        id: 8,
        question: "Que faut-il éviter face à une plaie contenant un objet profondément planté ?",
        options: [
          "Protéger la zone autour de l'objet",
          "Appeler les secours si la blessure est grave",
          "Retirer soi-même l'objet planté",
          "Surveiller l'état de la victime"
        ],
        correctAnswer: 2,
        explanation: "Il ne faut pas retirer un objet profondément planté : cela pourrait aggraver le saignement ou les lésions."
      },
      {
        id: 9,
        question: "Une victime présente un saignement important et devient pâle et étourdie. Que peut-on suspecter ?",
        options: [
          "Une simple fatigue sans gravité",
          "Un état de choc lié à la perte de sang",
          "Une allergie alimentaire dans tous les cas",
          "Une simple courbature"
        ],
        correctAnswer: 1,
        explanation: "La pâleur et les étourdissements peuvent être des signes d'un état de choc. Il faut alerter les secours et poursuivre les gestes de contrôle du saignement."
      },
      {
        id: 10,
        question: "Après le contrôle d'une petite plaie superficielle, que peut-on faire ?",
        options: [
          "La rincer avec de l'eau potable et la protéger avec un pansement propre",
          "Appliquer de la terre sur la plaie",
          "La laisser systématiquement ouverte et sale",
          "Frotter fortement avec un objet"
        ],
        correctAnswer: 0,
        explanation: "Une plaie superficielle peut être rincée avec de l'eau potable pour retirer les saletés, puis protégée avec un pansement propre."
      }
    ]
  }

  ,
  {
    formationId: 3,
    title: "Quiz - Hémorragies et blessures",
    questions: [
      {
        id: 1,
        question: "Quel signe peut indiquer une hémorragie externe grave ?",
        options: [
          "Un petit bleu sur le bras",
          "Un saignement abondant qui ne s'arrête pas",
          "Une légère rougeur",
          "Une petite égratignure"
        ],
        correctAnswer: 1,
        explanation: "Un saignement abondant, rapide ou persistant malgré une pression directe peut être une hémorragie grave."
      },
      {
        id: 2,
        question: "Quel est le premier geste à effectuer face à une hémorragie externe grave ?",
        options: [
          "Appliquer une pression directe sur la plaie",
          "Donner de l'eau à la victime",
          "Nettoyer longuement la plaie",
          "Faire marcher la victime"
        ],
        correctAnswer: 0,
        explanation: "La pression manuelle directe et ferme sur la zone qui saigne est le geste de base pour contrôler une hémorragie externe."
      },
      {
        id: 3,
        question: "Que faut-il faire avant de porter secours à une personne blessée ?",
        options: [
          "Déplacer immédiatement la victime",
          "Vérifier la sécurité de la zone",
          "Retirer ses vêtements",
          "Chercher ses papiers"
        ],
        correctAnswer: 1,
        explanation: "Il faut d'abord vérifier qu'il n'existe aucun danger pour soi, la victime ou les autres personnes."
      },
      {
        id: 4,
        question: "Pourquoi faut-il appeler les services d'urgence face à une hémorragie grave ?",
        options: [
          "Pour demander un conseil non urgent",
          "Parce qu'une perte importante de sang peut mettre la vie en danger",
          "Uniquement pour obtenir un pansement",
          "Parce que toutes les petites coupures nécessitent une ambulance"
        ],
        correctAnswer: 1,
        explanation: "Une hémorragie grave peut entraîner un état de choc et nécessite une prise en charge urgente."
      },
      {
        id: 5,
        question: "Quel équipement de protection est utile lorsqu'on intervient sur une plaie qui saigne ?",
        options: [
          "Des gants à usage unique si disponibles",
          "Des lunettes de soleil uniquement",
          "Aucun équipement dans tous les cas",
          "Un masque de plongée"
        ],
        correctAnswer: 0,
        explanation: "Les gants à usage unique permettent de réduire le risque de contact avec le sang. Il faut également respecter les précautions d'hygiène."
      },
      {
        id: 6,
        question: "Que faut-il faire si une hémorragie d'un membre reste incontrôlée malgré la pression directe ?",
        options: [
          "Relâcher la pression et attendre",
          "Appliquer un garrot adapté si disponible et si l'on sait l'utiliser",
          "Mettre de la glace directement dans la plaie",
          "Faire boire la victime"
        ],
        correctAnswer: 1,
        explanation: "Pour une hémorragie potentiellement mortelle d'un membre qui n'est pas contrôlée par pression directe, un garrot adapté peut être nécessaire. Son utilisation doit suivre une formation ou les instructions des secours."
      },
      {
        id: 7,
        question: "Que faut-il faire après la pose d'un garrot ?",
        options: [
          "Le desserrer toutes les cinq minutes",
          "Noter l'heure de pose et ne pas le retirer soi-même",
          "Le retirer dès que la douleur apparaît",
          "Le cacher sous les vêtements"
        ],
        correctAnswer: 1,
        explanation: "Il faut noter l'heure de pose et laisser le garrot en place jusqu'à la prise en charge par les professionnels de santé."
      },
      {
        id: 8,
        question: "Que faut-il éviter face à une plaie contenant un objet profondément planté ?",
        options: [
          "Protéger la zone autour de l'objet",
          "Appeler les secours si la blessure est grave",
          "Retirer soi-même l'objet planté",
          "Surveiller l'état de la victime"
        ],
        correctAnswer: 2,
        explanation: "Il ne faut pas retirer un objet profondément planté : cela pourrait aggraver le saignement ou les lésions."
      },
      {
        id: 9,
        question: "Une victime présente un saignement important et devient pâle et étourdie. Que peut-on suspecter ?",
        options: [
          "Une simple fatigue sans gravité",
          "Un état de choc lié à la perte de sang",
          "Une allergie alimentaire dans tous les cas",
          "Une simple courbature"
        ],
        correctAnswer: 1,
        explanation: "La pâleur et les étourdissements peuvent être des signes d'un état de choc. Il faut alerter les secours et poursuivre les gestes de contrôle du saignement."
      },
      {
        id: 10,
        question: "Après le contrôle d'une petite plaie superficielle, que peut-on faire ?",
        options: [
          "La rincer avec de l'eau potable et la protéger avec un pansement propre",
          "Appliquer de la terre sur la plaie",
          "La laisser systématiquement ouverte et sale",
          "Frotter fortement avec un objet"
        ],
        correctAnswer: 0,
        explanation: "Une plaie superficielle peut être rincée avec de l'eau potable pour retirer les saletés, puis protégée avec un pansement propre."
      }
    ]
  }

  ,
  {
    formationId: 4,
    title: "Quiz - Brûlures",
    questions: [
      {
        id: 1,
        question: "Quel est le premier geste à effectuer face à une brûlure thermique ?",
        options: [
          "Appliquer du beurre",
          "Refroidir rapidement la brûlure avec de l'eau fraîche ou tempérée",
          "Percer les cloques",
          "Frotter la peau"
        ],
        correctAnswer: 1,
        explanation: "Il faut commencer rapidement le refroidissement avec de l'eau fraîche ou tempérée, sans utiliser de glace."
      },
      {
        id: 2,
        question: "Pendant combien de temps recommande-t-on généralement de refroidir une brûlure thermique ?",
        options: [
          "1 minute",
          "5 minutes",
          "20 minutes",
          "1 heure"
        ],
        correctAnswer: 2,
        explanation: "Un refroidissement prolongé, généralement pendant 20 minutes, est recommandé dans plusieurs protocoles de premiers secours."
      },
      {
        id: 3,
        question: "Quel signe caractérise souvent une brûlure superficielle du premier degré ?",
        options: [
          "Une peau rouge et douloureuse",
          "Une plaie profonde avec os visible",
          "Une peau carbonisée",
          "Une absence systématique de douleur"
        ],
        correctAnswer: 0,
        explanation: "Une brûlure superficielle provoque généralement une rougeur et une douleur sans destruction profonde de la peau."
      },
      {
        id: 4,
        question: "Que faut-il faire avec les cloques d'une brûlure ?",
        options: [
          "Les percer avec une aiguille",
          "Les arracher",
          "Les laisser intactes",
          "Les frotter avec une serviette"
        ],
        correctAnswer: 2,
        explanation: "Il ne faut pas percer les cloques : elles constituent une protection naturelle contre les infections."
      },
      {
        id: 5,
        question: "Quel produit faut-il éviter d'appliquer sur une brûlure récente ?",
        options: [
          "De l'eau fraîche pour le refroidissement",
          "Du beurre ou de l'huile",
          "Une protection propre après refroidissement",
          "Un pansement adapté"
        ],
        correctAnswer: 1,
        explanation: "Le beurre, l'huile, le dentifrice et les autres remèdes domestiques peuvent aggraver la situation ou gêner les soins."
      },
      {
        id: 6,
        question: "Que faut-il faire avec les bagues ou bracelets situés près d'une brûlure ?",
        options: [
          "Les retirer rapidement si cela est possible sans arracher la peau",
          "Les enfoncer dans la peau",
          "Les laisser systématiquement en place",
          "Les refroidir avec de la glace"
        ],
        correctAnswer: 0,
        explanation: "Il faut retirer les bijoux et objets serrés avant que le gonflement ne s'installe, à condition qu'ils ne soient pas collés à la peau."
      },
      {
        id: 7,
        question: "Quel type de brûlure nécessite une évaluation médicale urgente ?",
        options: [
          "Une petite rougeur sans autre symptôme",
          "Une brûlure profonde, étendue ou touchant le visage",
          "Une irritation légère et passagère",
          "Une peau légèrement sèche"
        ],
        correctAnswer: 1,
        explanation: "Les brûlures profondes, étendues ou touchant des zones sensibles comme le visage, les mains ou les organes génitaux nécessitent une évaluation urgente."
      },
      {
        id: 8,
        question: "Que faut-il faire si les vêtements sont collés à la brûlure ?",
        options: [
          "Les arracher rapidement",
          "Les découper directement sur la peau",
          "Ne pas les retirer et demander une aide médicale",
          "Frotter pour les décoller"
        ],
        correctAnswer: 2,
        explanation: "Il ne faut jamais arracher les vêtements collés à la peau brûlée."
      },
      {
        id: 9,
        question: "Quel danger peut être associé à une brûlure électrique ?",
        options: [
          "Aucun danger si la peau semble normale",
          "Des lésions internes et des troubles cardiaques",
          "Uniquement une rougeur superficielle",
          "Une simple démangeaison"
        ],
        correctAnswer: 1,
        explanation: "Une brûlure électrique peut provoquer des lésions internes invisibles et des troubles du rythme cardiaque. Une évaluation médicale est nécessaire."
      },
      {
        id: 10,
        question: "Que faut-il faire face à une personne victime d'une brûlure grave ?",
        options: [
          "La laisser seule",
          "Appliquer de la glace directement",
          "Alerter les secours, protéger la victime et surveiller son état",
          "Lui demander de reprendre ses activités"
        ],
        correctAnswer: 2,
        explanation: "Une brûlure grave nécessite une prise en charge urgente. Il faut alerter les secours, protéger la victime et surveiller sa respiration et son état général."
      }
    ]
  }



];
