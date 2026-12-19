const nef = new Scene("La Nef", 3200);
const crypte = new Scene("La Crypte", 800);
const sousSol = new Scene("Le Sous-sol", 60);

const programme = [
  new Concert(1, "Whole Lotta Red", "samedi", "23:00", 90, nef, "Playboi Carti",
    "La tête d'affiche : une heure et demie de rage, toute la salle dans le noir."),
  new Concert(2, "Homixide Lifestyle", "vendredi", "19:00", 45, crypte, "Homixide Gang",
    "Le duo ouvre le festival dans la petite salle, collé au public."),
  new Concert(3, "If Looks Could Kill", "vendredi", "20:30", 60, crypte, "Destroy Lonely",
    "Guitares, autotune et lumières rouges pour faire monter la soirée."),
  new Concert(4, "A Great Chaos", "vendredi", "22:30", 75, nef, "Ken Carson",
    "Synthés agressifs et 808 poussées dans le rouge. Le premier vrai pogo du week-end."),
  new Atelier(5, "Produire une instru rage", "samedi", "14:00", 120, sousSol, "Korvus 9",
    "Du synthé vide à la boucle finie : choisir un son, le saturer, poser la 808 et la batterie. Viens avec un ordinateur et un casque, les logiciels gratuits suffisent.", 20),
  new Atelier(6, "Customiser une veste en cuir", "samedi", "16:30", 90, sousSol, "Atelier Ronce",
    "Clous, chaînes et peinture blanche. Apporte ta pièce, les outils sont sur place.", 15),
  new Concert(7, "Trip at Knight", "samedi", "19:30", 45, crypte, "Trippie Redd",
    "Mélodies criées et synthés rage pour lancer le samedi soir."),
  new Concert(8, "2 Alivë", "samedi", "21:00", 60, nef, "Yeat",
    "Cloches, basses et ad-libs : la grande salle se remplit avant la tête d'affiche."),
  new Atelier(9, "Dessiner un logo gothique", "dimanche", "14:00", 90, sousSol, "Plume Noire",
    "Les bases de la lettre gothique à la plume plate, puis ton nom de scène en version finale.", 25),
  new Concert(10, "Eternal Atake", "dimanche", "18:30", 60, crypte, "Lil Uzi Vert",
    "Un set spatial et mélodique pour commencer la dernière soirée."),
  new Concert(11, "Utopia", "dimanche", "20:30", 90, nef, "Travis Scott",
    "Le concert de clôture, une heure et demie sur la grande scène."),
];
