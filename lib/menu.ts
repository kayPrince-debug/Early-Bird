import type { Locale } from "@/lib/i18n";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

const categoriesEn: MenuCategory[] = [
  {
    id: "core",
    title: "Core Academics",
    items: [
      {
        name: "Morning Mastery Studio",
        description:
          "Targeted literacy and numeracy sprints with daily exit tickets families can read in under a minute.",
        price: "$425 / month",
      },
      {
        name: "Integrated Math Lab",
        description:
          "Concrete modeling through algebra readiness with collaborative whiteboard relays and error analysis.",
        price: "$310 / month",
      },
      {
        name: "Literacy Workshop",
        description:
          "Small-group decoding, fluency, and seminar discussions with a print-rich studio wall.",
        price: "$280 / month",
      },
      {
        name: "Inquiry Science Block",
        description:
          "Phenomenon-first labs with field notes, measurement rituals, and public hypothesis revisions.",
        price: "$340 / month",
      },
      {
        name: "World Languages Studio",
        description:
          "Conversational Spanish with storytelling, theater prompts, and peer-led vocabulary games.",
        price: "$295 / month",
      },
    ],
  },
  {
    id: "enrichment",
    title: "Enrichment and Arts",
    items: [
      {
        name: "Choir and Stagecraft",
        description:
          "Vocal technique, microphone etiquette, and set builds for two major performances each year.",
        price: "$265 / month",
      },
      {
        name: "Contemporary Movement",
        description:
          "Choreography that builds spatial awareness, strength, and ensemble timing without competition pressure.",
        price: "$240 / month",
      },
      {
        name: "Visual Arts Intensive",
        description:
          "Printmaking, ceramics, and digital composition with quarterly gallery nights for families.",
        price: "$255 / month",
      },
      {
        name: "Robotics Circuits",
        description:
          "Sensors, motors, and iterative CAD sketches with peer code reviews every sprint.",
        price: "$330 / month",
      },
      {
        name: "Outdoor Leadership",
        description:
          "Trail stewardship, orienteering, and weather-ready planning for overnight class trips.",
        price: "$275 / month",
      },
    ],
  },
  {
    id: "care",
    title: "Extended Care and Transport",
    items: [
      {
        name: "Sunrise Study Hall",
        description:
          "Quiet arrival between 7:00 and 8:00 with mentor check-ins and goal cards for the day.",
        price: "$190 / month",
      },
      {
        name: "After School Workshop",
        description:
          "Structured homework, studio access, and snack rituals until 5:30 on full school days.",
        price: "$360 / month",
      },
      {
        name: "Neighborhood Shuttle North",
        description:
          "Morning loop with three predictable stops and live driver messaging for caregivers.",
        price: "$220 / month",
      },
      {
        name: "Neighborhood Shuttle South",
        description:
          "Afternoon return with staggered pickup windows and car line choreography coaching.",
        price: "$220 / month",
      },
      {
        name: "Holiday Bridge Camps",
        description:
          "Full-day thematic camps on select breaks with guest artists and maker challenges.",
        price: "$475 / week",
      },
    ],
  },
  {
    id: "admissions",
    title: "Admissions and Enrollment Services",
    items: [
      {
        name: "Family Intake Session",
        description:
          "A guided conversation about learning style, goals, and fit with a dedicated admissions specialist.",
        price: "$95 one-time",
      },
      {
        name: "Shadow Morning",
        description:
          "Half-day visit paired with a student host, including lunch and a faculty hallway hello.",
        price: "$50 one-time",
      },
      {
        name: "Application Processing",
        description:
          "Covers file review, transcript requests, and teacher recommendation coordination.",
        price: "$125 one-time",
      },
      {
        name: "Enrollment Deposit",
        description:
          "Secures seat and triggers course selection; credited toward first tuition invoice.",
        price: "$1,200",
      },
      {
        name: "Sibling Enrollment Bundle",
        description:
          "Coordinated interviews, shared materials, and streamlined billing for two or more children.",
        price: "$175 one-time",
      },
    ],
  },
];

const categoriesFr: MenuCategory[] = [
  {
    id: "core",
    title: "Académiques fondamentaux",
    items: [
      {
        name: "Atelier Maîtrise du matin",
        description:
          "Sprints ciblés en littératie et numératie avec bilans quotidiens lisibles en moins d’une minute.",
        price: "425 $ / mois",
      },
      {
        name: "Labo de mathématiques intégrées",
        description:
          "Modélisation concrète jusqu’à la pré-algèbre avec relais au tableau et analyse d’erreurs.",
        price: "310 $ / mois",
      },
      {
        name: "Atelier de littératie",
        description:
          "Petits groupes pour décodage, fluidité et séminaires avec un mur d’atelier riche en textes.",
        price: "280 $ / mois",
      },
      {
        name: "Bloc sciences par l’enquête",
        description:
          "Laboratoires phénomène d’abord, notes de terrain et révisions publiques d’hypothèses.",
        price: "340 $ / mois",
      },
      {
        name: "Studio de langues vivantes",
        description:
          "Espagnol conversationnel avec récits, théâtre et jeux de vocabulaire menés par les pairs.",
        price: "295 $ / mois",
      },
    ],
  },
  {
    id: "enrichment",
    title: "Enrichissement et arts",
    items: [
      {
        name: "Chœur et mise en scène",
        description:
          "Technique vocale, usage du micro et construction de décors pour deux grandes représentations par année.",
        price: "265 $ / mois",
      },
      {
        name: "Mouvement contemporain",
        description:
          "Chorégraphies qui développent l’espace, la force et le timing d’ensemble sans pression compétitive.",
        price: "240 $ / mois",
      },
      {
        name: "Arts visuels intensifs",
        description:
          "Gravure, céramique et composition numérique avec soirées galerie trimestrielles.",
        price: "255 $ / mois",
      },
      {
        name: "Circuits robotiques",
        description:
          "Capteurs, moteurs et esquisses CAO itératives avec revue de code entre pairs à chaque sprint.",
        price: "330 $ / mois",
      },
      {
        name: "Leadership plein air",
        description:
          "Stewardship de sentiers, orientation et planification météo pour sorties de classe avec nuitée.",
        price: "275 $ / mois",
      },
    ],
  },
  {
    id: "care",
    title: "Garde prolongée et transport",
    items: [
      {
        name: "Étude silencieuse à l’aube",
        description:
          "Arrivée calme entre 7 h et 8 h avec mentorat rapide et fiches d’objectifs pour la journée.",
        price: "190 $ / mois",
      },
      {
        name: "Atelier après l’école",
        description:
          "Devoirs encadrés, accès aux studios et collations rituelles jusqu’à 17 h 30 les jours complets.",
        price: "360 $ / mois",
      },
      {
        name: "Navette quartier nord",
        description:
          "Boucle matinale avec trois arrêts fiables et messages conducteur en direct pour les familles.",
        price: "220 $ / mois",
      },
      {
        name: "Navette quartier sud",
        description:
          "Retour après-midi avec fenêtres décalées et coaching pour une file d’attente fluide.",
        price: "220 $ / mois",
      },
      {
        name: "Camps ponts vacances",
        description:
          "Journées thématiques lors de certaines pauses avec artistes invités et défis maker.",
        price: "475 $ / semaine",
      },
    ],
  },
  {
    id: "admissions",
    title: "Admissions et inscription",
    items: [
      {
        name: "Rencontre d’accueil famille",
        description:
          "Conversation guidée sur le style d’apprentissage, les objectifs et l’adéquation avec un spécialiste.",
        price: "95 $ unique",
      },
      {
        name: "Matinée d’immersion",
        description:
          "Demi-journée avec élève hôte, dîner inclus et salutations en corridor avec l’équipe.",
        price: "50 $ unique",
      },
      {
        name: "Traitement de candidature",
        description:
          "Couvre l’analyse du dossier, les relevés et la coordination des recommandations.",
        price: "125 $ unique",
      },
      {
        name: "Dépôt d’inscription",
        description:
          "Réserve la place et lance le choix de cours ; crédité sur la première facture.",
        price: "1 200 $",
      },
      {
        name: "Forfait fratrie",
        description:
          "Entretiens coordonnés, documents partagés et facturation simplifiée pour deux enfants ou plus.",
        price: "175 $ unique",
      },
    ],
  },
];

export function getMenuCategories(locale: Locale): MenuCategory[] {
  return locale === "fr" ? categoriesFr : categoriesEn;
}
