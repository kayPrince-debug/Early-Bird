export type Locale = "en" | "fr";

const messages = {
  en: {
    "brand.name": "Early Bird School",
    "brand.tagline":
      "Empowering students through academic excellence, character development, and a lifelong passion for learning.",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "nav.apply": "Apply",
    "nav.menuOpen": "Open menu",
    "nav.menuClose": "Close menu",
    "skip.content": "Skip to main content",
    "hero.kicker": "Admissions open for fall",
    "hero.title": "Where curiosity wakes up before the bell.",
    "hero.subtitle":
      "A vibrant K–8 program built on structured mornings, joyful discovery, and families who want a school that feels personal, not predictable.",
    "hero.primaryCta": "Start an application",
    "hero.secondaryCta": "Explore programs",
    "featured.title": "Programs parents notice first",
    "featured.lede":
      "We pair strong fundamentals with studio-style projects so students learn to think in public, not just fill in blanks.",
    "featured.card1.title": "Morning Mastery Studio",
    "featured.card1.body":
      "Short, high-focus blocks that build fluency in literacy and numeracy without turning mornings into a sprint.",
    "featured.card2.title": "Design & Making Lab",
    "featured.card2.body":
      "Hands-on builds, simple machines, and iterative sketches that reward experimentation over perfection.",
    "featured.card3.title": "Community Circles",
    "featured.card3.body":
      "Weekly dialogues on empathy, leadership, and listening skills that carry into classrooms and car lines.",
    "about.title": "A school day with shape, not noise",
    "about.body1":
      "Early Bird School began as a small cohort of families who wanted mornings to feel calm, rigorous, and human. Today we are a growing community with a clear rhythm: arrive, settle, learn deeply, play boldly, reflect honestly.",
    "about.body2":
      "Our faculty collaborate across grades, share lesson plans weekly, and keep families in the loop with concise narratives, not jargon. You will always know what your child practiced and why it matters.",
    "about.stat1.label": "Average class size",
    "about.stat2.label": "Parent satisfaction",
    "about.stat3.label": "Co-curricular blocks",
    "about.stat4.label": "Scholarship funds",
    "testimonials.title": "Families on the record",
    "testimonials.lede":
      "Prospective parents tell us they are looking for clarity, warmth, and a school that respects their time. Here is what current families say.",
    "cta.title": "Ready to see the campus on a real school day?",
    "cta.body":
      "Book a shadow morning, meet the leadership team, and walk through a schedule that matches what you read online.",
    "cta.primary": "Begin application",
    "cta.secondary": "Talk with admissions",
    "stats.kicker": "By the numbers",
    "stats.title": "Small enough to know you. Large enough to stretch you.",
    "footer.tagline":
      "A playful, rigorous K–8 experience rooted in respect, craft, and community.",
    "footer.visit": "Visit",
    "footer.hours": "Monday to Friday, 7:30 a.m. to 5:30 p.m.",
    "footer.email": "hello@earlybird.school",
    "footer.phone": "+1 (503) 555-0148",
    "footer.address": "1847 Harbor Row, Portland, OR",
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy",
    "footer.terms": "Terms",
    "social.whatsapp": "WhatsApp",
    "social.instagram": "Instagram",
    "social.tiktok": "TikTok",
    "social.snapchat": "Snapchat",
    "cookie.title": "Cookies and analytics",
    "cookie.body":
      "We use essential cookies to run this site and optional analytics to understand how families use our pages. You can accept or decline optional analytics.",
    "cookie.accept": "Accept",
    "cookie.decline": "Decline optional",
    "cookie.learn": "Learn more",
    "language.en": "English",
    "language.fr": "French",
    "modal.apply.title": "Begin your application",
    "modal.apply.body":
      "We will ask for basic family information, your child’s current school, and preferred entry date. You can save progress and return later.",
    "modal.apply.primary": "Continue to full form",
    "modal.apply.secondary": "Close",
    "modal.apply.note":
      "This preview keeps you on the site. The full application opens the admissions portal in a new tab.",
    "aboutPage.title": "Our story, told plainly",
    "aboutPage.lede":
      "We are a community school with an editorial mindset: clear language, thoughtful rituals, and classrooms that feel alive without feeling chaotic.",
    "aboutPage.mission.title": "Mission",
    "aboutPage.mission.body":
      "We cultivate confident learners who ask better questions, take care of one another, and build work they are proud to show at home.",
    "aboutPage.vision.title": "Vision",
    "aboutPage.vision.body":
      "A neighborhood school that families recommend because the experience is coherent from the first tour to the last performance.",
    "aboutPage.values.title": "Values that show up daily",
    "aboutPage.values.v1.title": "Clarity",
    "aboutPage.values.v1.body":
      "Families deserve schedules, outcomes, and feedback they can understand without a glossary.",
    "aboutPage.values.v2.title": "Craft",
    "aboutPage.values.v2.body":
      "We celebrate careful work, neat notebooks, and projects that take more than one try to get right.",
    "aboutPage.values.v3.title": "Courage",
    "aboutPage.values.v3.body":
      "We make space for new ideas, respectful disagreement, and brave apologies when we miss the mark.",
    "aboutPage.team.title": "Leadership you will actually meet",
    "aboutPage.team.p1.name": "Amelia Hart",
    "aboutPage.team.p1.role": "Head of School",
    "aboutPage.team.p1.bio":
      "Former curriculum lead at a statewide literacy initiative; obsessed with schedules that protect teacher thinking time.",
    "aboutPage.team.p2.name": "Marcus Delgado",
    "aboutPage.team.p2.role": "Director of Student Life",
    "aboutPage.team.p2.bio":
      "Designs rituals for arrival, lunch, and dismissal so every student feels seen before instruction begins.",
    "aboutPage.team.p3.name": "Priya Nandakumar",
    "aboutPage.team.p3.role": "Director of Admissions",
    "aboutPage.team.p3.bio":
      "Keeps tours candid, timelines honest, and financial aid conversations respectful and thorough.",
    "servicesPage.title": "Services, schedules, and tuition clarity",
    "servicesPage.lede":
      "Below is a sample fee menu for bundled programs. Final tuition is confirmed after a family conversation and any aid considerations.",
    "servicesPage.note.title": "How to read this menu",
    "servicesPage.note.body":
      "Prices reflect monthly program fees for the current academic year. Bundles can be combined; sibling adjustments are applied at enrollment.",
    "contactPage.title": "Contact admissions",
    "contactPage.lede":
      "Tell us about your child, your timeline, and the best way to reach you. We reply within one business day.",
    "contactPage.form.name": "Full name",
    "contactPage.form.email": "Email",
    "contactPage.form.phone": "Phone",
    "contactPage.form.child": "Child’s name and grade interest",
    "contactPage.form.message": "What should we know?",
    "contactPage.form.submit": "Send message",
    "contactPage.form.success": "Thank you. Your message is ready to send.",
    "contactPage.form.openMail": "Open email draft",
    "contactPage.faq.title": "Quick answers",
    "contactPage.faq.q1": "Do you offer shadow days?",
    "contactPage.faq.a1":
      "Yes. We schedule shadow mornings after an initial call so we can match your child with a peer host.",
    "contactPage.faq.q2": "Is financial aid available?",
    "contactPage.faq.a2":
      "We meet families where they are. Aid decisions are need-based and reviewed on a rolling timeline.",
    "contactPage.faq.q3": "What about transportation?",
    "contactPage.faq.a3":
      "We operate a limited morning route and help families coordinate carpools by neighborhood.",
    "notFound.title": "Page not found",
    "notFound.body": "The page you wanted is not here. Try the navigation or return home.",
    "notFound.home": "Back to home",
    "scrollTop.label": "Scroll to top",
  },
  fr: {
    "brand.name": "Early Bird School",
    "brand.tagline":
      "Donner aux élèves les moyens d’exceller sur le plan académique, de développer leur caractère et d’aimer apprendre toute la vie.",
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "nav.apply": "Postuler",
    "nav.menuOpen": "Ouvrir le menu",
    "nav.menuClose": "Fermer le menu",
    "skip.content": "Aller au contenu principal",
    "hero.kicker": "Inscriptions ouvertes pour l’automne",
    "hero.title": "Là où la curiosité se lève avant la cloche.",
    "hero.subtitle":
      "Un programme dynamique de la maternelle à la 8e année, fondé sur des matinées structurées, la joie de découvrir et des familles qui cherchent une école personnelle, jamais banale.",
    "hero.primaryCta": "Commencer une candidature",
    "hero.secondaryCta": "Découvrir les programmes",
    "featured.title": "Les programmes que les parents remarquent d’abord",
    "featured.lede":
      "Nous associons des bases solides à des projets de type atelier pour apprendre à penser devant les autres, pas seulement à remplir des cases.",
    "featured.card1.title": "Atelier Maîtrise du matin",
    "featured.card1.body":
      "De courts blocs très concentrés qui renforcent littératie et numératie sans transformer les matinées en course contre la montre.",
    "featured.card2.title": "Labo design et fabrication",
    "featured.card2.body":
      "Constructions concrètes, machines simples et esquisses itératives qui valorisent l’expérimentation plutôt que la perfection.",
    "featured.card3.title": "Cercles de communauté",
    "featured.card3.body":
      "Dialogues hebdomadaires sur l’empathie, le leadership et l’écoute, utiles en classe et à la sortie.",
    "about.title": "Une journée d’école avec une forme, pas le bruit",
    "about.body1":
      "Early Bird School est née d’un petit groupe de familles qui voulaient des matinées calmes, exigeantes et humaines. Aujourd’hui nous sommes une communauté qui grandit avec un rythme clair : arriver, s’installer, apprendre en profondeur, jouer avec audace, réfléchir avec honnêteté.",
    "about.body2":
      "Notre équipe collabore entre les niveaux, partage des plans de leçon chaque semaine et informe les familles avec des récits concis, sans jargon. Vous saurez toujours ce que votre enfant a pratiqué et pourquoi c’est important.",
    "about.stat1.label": "Taille moyenne des classes",
    "about.stat2.label": "Satisfaction des parents",
    "about.stat3.label": "Blocs parascolaires",
    "about.stat4.label": "Fonds de bourses",
    "testimonials.title": "Des familles qui en parlent",
    "testimonials.lede":
      "Les parents souhaitent de la clarté, de la chaleur et une école qui respecte leur temps. Voici ce que disent les familles actuelles.",
    "cta.title": "Prêt à visiter le campus un vrai jour d’école ?",
    "cta.body":
      "Réservez une matinée d’immersion, rencontrez la direction et parcourez un horaire qui correspond à ce que vous lisez en ligne.",
    "cta.primary": "Commencer la candidature",
    "cta.secondary": "Parler aux admissions",
    "stats.kicker": "En chiffres",
    "stats.title": "Assez petit pour vous connaître. Assez grand pour vous challenger.",
    "footer.tagline":
      "Une expérience ludique et rigoureuse de la maternelle à la 8e année, ancrée dans le respect, le soin du travail et la communauté.",
    "footer.visit": "Visite",
    "footer.hours": "Du lundi au vendredi, 7 h 30 à 17 h 30",
    "footer.email": "hello@earlybird.school",
    "footer.phone": "+1 (503) 555-0148",
    "footer.address": "1847 Harbor Row, Portland, OR",
    "footer.rights": "Tous droits réservés.",
    "footer.privacy": "Confidentialité",
    "footer.terms": "Conditions",
    "social.whatsapp": "WhatsApp",
    "social.instagram": "Instagram",
    "social.tiktok": "TikTok",
    "social.snapchat": "Snapchat",
    "cookie.title": "Cookies et analyses",
    "cookie.body":
      "Nous utilisons des cookies essentiels pour faire fonctionner ce site et des analyses facultatives pour comprendre comment les familles utilisent nos pages. Vous pouvez accepter ou refuser les analyses facultatives.",
    "cookie.accept": "Accepter",
    "cookie.decline": "Refuser le facultatif",
    "cookie.learn": "En savoir plus",
    "language.en": "Anglais",
    "language.fr": "Français",
    "modal.apply.title": "Commencer votre candidature",
    "modal.apply.body":
      "Nous demanderons des informations familiales de base, l’école actuelle de votre enfant et la date d’entrée souhaitée. Vous pourrez enregistrer et revenir plus tard.",
    "modal.apply.primary": "Continuer vers le formulaire complet",
    "modal.apply.secondary": "Fermer",
    "modal.apply.note":
      "Cette prévisualisation vous garde sur le site. Le formulaire complet ouvre le portail des admissions dans un nouvel onglet.",
    "aboutPage.title": "Notre histoire, dite simplement",
    "aboutPage.lede":
      "Nous sommes une école de quartier avec un esprit éditorial : langage clair, rituels réfléchis et salles de classe vivantes sans chaos.",
    "aboutPage.mission.title": "Mission",
    "aboutPage.mission.body":
      "Nous formons des apprenants confiants qui posent de meilleures questions, prennent soin les uns des autres et construisent un travail qu’ils sont fiers de montrer à la maison.",
    "aboutPage.vision.title": "Vision",
    "aboutPage.vision.body":
      "Une école de quartier que les familles recommandent parce que l’expérience est cohérente de la première visite au dernier spectacle.",
    "aboutPage.values.title": "Des valeurs visibles chaque jour",
    "aboutPage.values.v1.title": "Clarté",
    "aboutPage.values.v1.body":
      "Les familles méritent des horaires, des résultats et des retours compréhensibles sans glossaire.",
    "aboutPage.values.v2.title": "Artisanat",
    "aboutPage.values.v2.body":
      "Nous célébrons le travail soigné, les cahiers ordonnés et les projets qui demandent plusieurs essais.",
    "aboutPage.values.v3.title": "Courage",
    "aboutPage.values.v3.body":
      "Nous faisons place aux nouvelles idées, au désaccord respectueux et aux excuses courageuses lorsque nous nous trompons.",
    "aboutPage.team.title": "Une direction que vous croiserez vraiment",
    "aboutPage.team.p1.name": "Amelia Hart",
    "aboutPage.team.p1.role": "Directrice",
    "aboutPage.team.p1.bio":
      "Ancienne responsable de programmes littéraires à l’échelle d’un État ; obsédée par les horaires qui protègent le temps de réflexion des enseignants.",
    "aboutPage.team.p2.name": "Marcus Delgado",
    "aboutPage.team.p2.role": "Directeur de la vie scolaire",
    "aboutPage.team.p2.bio":
      "Conçoit les rituels d’arrivée, du déjeuner et de la sortie pour que chaque élève se sente vu avant les cours.",
    "aboutPage.team.p3.name": "Priya Nandakumar",
    "aboutPage.team.p3.role": "Directrice des admissions",
    "aboutPage.team.p3.bio":
      "Garde les visites sincères, les échéances claires et les conversations sur l’aide financière respectueuses et complètes.",
    "servicesPage.title": "Services, horaires et clarté des frais",
    "servicesPage.lede":
      "Voici un exemple de menu de frais pour des programmes groupés. La scolarité finale est confirmée après un échange familial et toute aide envisagée.",
    "servicesPage.note.title": "Comment lire ce menu",
    "servicesPage.note.body":
      "Les prix indiquent des frais mensuels pour l’année en cours. Les forfaits peuvent se combiner ; les réductions pour fratrie s’appliquent à l’inscription.",
    "contactPage.title": "Contacter les admissions",
    "contactPage.lede":
      "Parlez-nous de votre enfant, de votre calendrier et de la meilleure façon de vous joindre. Nous répondons sous un jour ouvrable.",
    "contactPage.form.name": "Nom complet",
    "contactPage.form.email": "Courriel",
    "contactPage.form.phone": "Téléphone",
    "contactPage.form.child": "Nom de l’enfant et niveau souhaité",
    "contactPage.form.message": "Que devrions-nous savoir ?",
    "contactPage.form.submit": "Envoyer",
    "contactPage.form.success": "Merci. Votre message est prêt à être envoyé.",
    "contactPage.form.openMail": "Ouvrir le brouillon de courriel",
    "contactPage.faq.title": "Réponses rapides",
    "contactPage.faq.q1": "Proposez-vous des journées d’immersion ?",
    "contactPage.faq.a1":
      "Oui. Nous planifions des matinées d’immersion après un premier appel pour jumeler votre enfant avec un pair hôte.",
    "contactPage.faq.q2": "Y a-t-il de l’aide financière ?",
    "contactPage.faq.a2":
      "Nous adaptons l’accompagnement aux familles. Les décisions sont basées sur les besoins et examinées en continu.",
    "contactPage.faq.q3": "Et le transport ?",
    "contactPage.faq.a3":
      "Nous assurons une ligne matinale limitée et aidons à organiser le covoiturage par quartier.",
    "notFound.title": "Page introuvable",
    "notFound.body": "La page demandée n’existe pas. Utilisez la navigation ou revenez à l’accueil.",
    "notFound.home": "Retour à l’accueil",
    "scrollTop.label": "Haut de page",
  },
} as const;

export type MessageKey = keyof typeof messages.en;

export function translate(locale: Locale, key: MessageKey): string {
  const table = messages[locale] as Record<string, string>;
  const fallback = messages.en[key];
  return table[key as string] ?? fallback ?? String(key);
}

export { messages };
