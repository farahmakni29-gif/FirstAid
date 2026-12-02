require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");
const Question = require("./models/Question");

const courses = [
  {
    title: "Hémorragie : arrêter un saignement",
    category: "Urgences",
    level: "débutant",
    order: 1,
    intro:
      "Un saignement abondant peut mettre la vie en danger en quelques minutes. Savoir comprimer la plaie est le geste le plus important.",
    steps: [
      { text: "Protégez-vous : enfilez des gants ou, à défaut, un sac plastique sur la main." },
      { text: "Allongez la victime pour éviter un malaise et rassurez-la." },
      { text: "Comprimez directement la plaie avec un tissu propre ou la paume de la main, fermement et sans relâcher." },
      { text: "Appelez les secours sans attendre et suivez leurs instructions." },
      { text: "Si le tissu se remplit de sang, ne le retirez pas : ajoutez-en un autre par-dessus et continuez à appuyer." },
      { text: "Surveillez la victime (pâleur, sueurs, somnolence) et couvrez-la pour éviter qu'elle ait froid." },
    ],
    warnings: [
      "Ne retirez jamais un objet planté dans la plaie : comprimez autour.",
      "Ne donnez ni à boire ni à manger à la victime.",
      "Ne relâchez pas la compression pour regarder si le saignement a cessé.",
    ],
    emergencyNumber: "190",
    sources: ["Croix-Rouge : gestes de premiers secours", "Recommandations de la Protection civile"],
  },
  {
    title: "Étouffement : désobstruer les voies aériennes",
    category: "Urgences",
    level: "débutant",
    order: 2,
    intro:
      "Un corps étranger qui bloque la gorge empêche de respirer. Le geste dépend de la capacité de la victime à tousser.",
    steps: [
      { text: "Si la personne tousse fortement, encouragez-la à continuer de tousser et restez près d'elle." },
      { text: "Si elle ne peut plus tousser, parler ni respirer, penchez-la en avant et donnez jusqu'à 5 claques vigoureuses dans le dos, entre les omoplates." },
      { text: "Si l'objet n'est pas sorti, placez-vous derrière elle et faites jusqu'à 5 compressions abdominales (manœuvre de Heimlich), au-dessus du nombril." },
      { text: "Alternez 5 claques dans le dos et 5 compressions abdominales jusqu'à ce que l'objet sorte ou que la personne perde connaissance." },
      { text: "Appelez les secours dès que possible." },
      { text: "Si la victime perd connaissance, allongez-la et commencez la réanimation cardio-pulmonaire." },
    ],
    warnings: [
      "Ne tapez pas dans le dos d'une personne qui tousse efficacement : laissez-la tousser.",
      "Ne mettez pas les doigts dans la bouche à l'aveugle, vous risquez d'enfoncer l'objet.",
      "Cette fiche concerne l'adulte : les gestes diffèrent pour un nourrisson.",
    ],
    emergencyNumber: "190",
    sources: ["Croix-Rouge : gestes de premiers secours", "Recommandations du Conseil européen de réanimation"],
  },
  {
    title: "Arrêt cardiaque : le massage cardiaque",
    category: "Urgences",
    level: "intermédiaire",
    order: 3,
    intro:
      "En cas d'arrêt cardiaque, chaque minute sans massage réduit les chances de survie. Commencer vite est plus important que d'être parfait.",
    steps: [
      { text: "Vérifiez que la zone est sûre pour vous et pour la victime." },
      { text: "Secouez doucement les épaules et parlez fort : si elle ne répond pas, passez à la suite." },
      { text: "Basculez sa tête en arrière et regardez le ventre et la poitrine pendant 10 secondes au maximum : si elle ne respire pas normalement, c'est un arrêt cardiaque." },
      { text: "Appelez les secours, mettez le téléphone sur haut-parleur et demandez un défibrillateur (DAE)." },
      { text: "Commencez le massage : mains superposées au centre de la poitrine, bras tendus, enfoncez d'environ 5 à 6 cm à un rythme de 100 à 120 par minute." },
      { text: "Si vous êtes formé, alternez 30 compressions et 2 insufflations. Sinon, faites des compressions continues." },
      { text: "Dès que le défibrillateur arrive, allumez-le et suivez ses instructions vocales. Continuez jusqu'à l'arrivée des secours." },
    ],
    warnings: [
      "N'arrêtez pas le massage tant que les secours ne sont pas là, que la victime ne reprend pas conscience ou que vous n'êtes pas épuisé.",
      "Des côtes peuvent se fracturer : c'est fréquent et ce n'est pas une raison d'arrêter.",
      "Ne perdez pas de temps à chercher le pouls : respirez-vous normalement ? C'est la bonne question.",
    ],
    emergencyNumber: "190",
    sources: ["Croix-Rouge : gestes de premiers secours", "Recommandations du Conseil européen de réanimation"],
  },
];

const questionsByOrder = {
  1: [
    {
      statement: "Quel est le premier geste pour arrêter un saignement abondant ?",
      options: ["Faire un point de compression à distance", "Comprimer directement la plaie", "Laver la plaie à l'eau", "Retirer les vêtements autour de la plaie"],
      correctIndex: 1,
      explanation: "La compression directe de la plaie est le geste le plus efficace et le plus rapide pour arrêter un saignement.",
    },
    {
      statement: "Le tissu posé sur la plaie est imbibé de sang. Que faites-vous ?",
      options: ["Vous le retirez et en mettez un neuf", "Vous ajoutez un autre tissu par-dessus sans retirer le premier", "Vous arrêtez la compression", "Vous versez de l'eau dessus"],
      correctIndex: 1,
      explanation: "Retirer le tissu arracherait le caillot qui commence à se former. On ajoute des couches et on continue d'appuyer.",
    },
    {
      statement: "Un objet est planté dans la plaie. Que faites-vous ?",
      options: ["Vous le retirez rapidement", "Vous le laissez en place et comprimez autour", "Vous le tournez pour le dégager", "Vous le coupez"],
      correctIndex: 1,
      explanation: "Retirer l'objet peut aggraver le saignement. On le laisse en place et on appuie autour.",
    },
  ],
  2: [
    {
      statement: "Une personne s'étouffe mais tousse fortement. Que faites-vous ?",
      options: ["Vous lui donnez des claques dans le dos", "Vous l'encouragez à tousser et restez près d'elle", "Vous lui donnez à boire", "Vous faites la manœuvre de Heimlich"],
      correctIndex: 1,
      explanation: "Tant que la personne tousse efficacement, la toux est le meilleur moyen d'expulser l'objet. On la surveille sans intervenir.",
    },
    {
      statement: "La victime ne peut plus ni tousser ni respirer. Quel est le premier geste ?",
      options: ["5 claques dans le dos entre les omoplates", "Lui faire boire de l'eau", "Attendre quelques minutes", "Lui faire un massage cardiaque"],
      correctIndex: 0,
      explanation: "On commence par jusqu'à 5 claques dans le dos, puis jusqu'à 5 compressions abdominales si l'objet n'est pas sorti.",
    },
    {
      statement: "La victime d'un étouffement perd connaissance. Que faites-vous ?",
      options: ["Vous continuez les claques dans le dos", "Vous l'allongez et commencez la réanimation cardio-pulmonaire", "Vous attendez les secours sans rien faire", "Vous lui mettez les doigts dans la gorge"],
      correctIndex: 1,
      explanation: "Une personne inconsciente qui ne respire pas doit bénéficier d'un massage cardiaque, tout en faisant appeler les secours.",
    },
  ],
  3: [
    {
      statement: "Où placez-vous les mains pour un massage cardiaque chez l'adulte ?",
      options: ["Sur le ventre", "Au centre de la poitrine", "Sur le côté gauche de la poitrine", "Sur le haut du cou"],
      correctIndex: 1,
      explanation: "Les mains sont superposées au centre de la poitrine, sur la moitié inférieure du sternum.",
    },
    {
      statement: "Quel est le rythme recommandé des compressions ?",
      options: ["30 à 40 par minute", "60 à 80 par minute", "100 à 120 par minute", "150 à 200 par minute"],
      correctIndex: 2,
      explanation: "Un rythme de 100 à 120 compressions par minute permet de faire circuler le sang efficacement.",
    },
    {
      statement: "Combien de temps peut-on observer la respiration d'une victime inconsciente ?",
      options: ["Une minute", "10 secondes au maximum", "5 minutes", "Jusqu'à l'arrivée des secours"],
      correctIndex: 1,
      explanation: "On ne perd pas de temps : au bout de 10 secondes, si la respiration n'est pas normale, on appelle les secours et on commence le massage.",
    },
  ],
};

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");

    await Question.deleteMany({});
    await Course.deleteMany({});

    for (const data of courses) {
      const course = await Course.create(data);
      const questions = questionsByOrder[data.order].map((q) => ({ ...q, course: course._id }));
      await Question.insertMany(questions);
      console.log(`Cours créé : ${course.title} (${questions.length} questions)`);
    }

    console.log("Seed terminé");
  } catch (err) {
    console.error("Erreur seed :", err.message);
  } finally {
    await mongoose.disconnect();
  }
};

run();