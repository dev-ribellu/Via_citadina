// Textes de l'interface. Pour ajouter le corse, créer co.ts avec les mêmes clés
// (à faire relire par un locuteur) et l'exposer dans index.ts.
//   = espace insécable (typographie française avant : ; ! ? et dans « »).

export const fr = {
  meta: {
    titre: 'Via Citadina – Un projet de société pour la Corse',
    description:
      'Après le rejet du processus d’autonomie par le Sénat, Via Citadina appelle à construire ensemble un projet de société pour la Corse. Partagez vos propositions.',
  },
  nav: {
    manifeste: 'Manifeste',
    contribuer: 'Contribuer',
    accueil: 'Retour à l’accueil',
  },
  hero: {
    surtitre: 'Culletivu citadinu', // en corse (lang="co" dans Hero.astro)
    // Titre en langue corse (lang="co" dans Hero.astro), une ligne par entrée.
    titre: ['A Corsica di dumane', 'Si custruisci inseme'],
    accroche:
      'Pas de résignation, mais une réappropriation démocratique. Le rejet du processus d’autonomie par le Sénat ne referme rien : il nous engage à bâtir, ici et maintenant, un véritable projet de société.',
    ctaContribuer: 'Je contribue',
    ctaManifeste: 'Lire le manifeste',
  },
  manifeste: {
    titre: 'Manifeste',
    vide: 'Le texte du manifeste sera publié très prochainement.',
  },
  form: {
    titre: 'Je contribue',
    intro:
      'Que voudriez-vous pour la Corse de demain ? Quelles propositions ? Comment les concrétiser ? Chaque contribution compte, et vous pouvez rester anonyme.',
    sectionContribution: 'Votre contribution',
    theme: 'Thématique',
    themeChoisir: 'Choisir une thématique',
    themes: [
      'Langue & culture',
      'Économie',
      'Logement & foncier',
      'Environnement',
      'Éducation',
      'Santé',
      'Jeunesse',
      'Démocratie & institutions',
      'Autre',
    ],
    proposition: 'Votre proposition',
    propositionAide: 'Décrivez votre idée pour la Corse de demain.',
    concretisation: 'Comment la concrétiser ?',
    concretisationAide: 'Facultatif : étapes, acteurs, moyens, exemples…',
    requis: 'obligatoire',
    sectionCoordonnees: 'Je rejoins la démarche',
    coordonneesIntro:
      'Facultatif. Laissez vos coordonnées si vous souhaitez être recontacté(e) ou participer à nos rencontres. Sans coordonnées, votre contribution reste anonyme.',
    prenom: 'Prénom',
    nom: 'Nom',
    email: 'Adresse e-mail',
    telephone: 'Téléphone',
    commune: 'Commune',
    recontact: 'Je souhaite être recontacté(e)',
    rencontres: 'Je souhaite participer à des rencontres',
    consentement:
      'J’accepte que Via Citadina conserve mes coordonnées et mes opinions exprimées pour me recontacter dans le cadre de sa démarche. Ces données, qui peuvent révéler des opinions politiques, ne seront jamais cédées. Je peux retirer mon consentement à tout moment.',
    consentementLien: 'Politique de confidentialité',
    envoyer: 'Envoyer ma contribution',
    envoi: 'Envoi en cours…',
    succes: 'Merci ! Votre contribution a bien été reçue. Ensemble, nous construisons la Corse de demain.',
    erreurs: {
      proposition: 'Merci de rédiger votre proposition (au moins 5 caractères).',
      email: 'L’adresse e-mail ne semble pas valide.',
      consentement: 'Pour enregistrer vos coordonnées, merci de cocher la case de consentement.',
      contactRequis: 'Pour être recontacté(e), merci d’indiquer une adresse e-mail ou un téléphone.',
      cooldown: 'Merci de patienter quelques secondes avant un nouvel envoi.',
      reseau: 'L’envoi a échoué. Vérifiez votre connexion et réessayez.',
      configuration: 'Le formulaire n’est pas encore relié à notre base. Merci de réessayer plus tard.',
    },
  },
  adhesion: {
    meta: {
      titre: 'Prendre part à la démarche – Via Citadina',
      description:
        'Rejoignez le mouvement politique commun qui se construit en Corse : à gauche, écologiste, solidaire et démocratique. Laissez-nous vos coordonnées.',
    },
    bouton: 'J’adhère',
    nav: 'Adhérer',
    titre: 'Pour prendre part à la démarche',
    // En corse (lang="co" dans adherer.astro).
    devise: 'A Corsica di dumane si custruisci inseme.',
    paragraphes: [
      'Un mouvement politique commun est en train de se construire en Corse. Des citoyennes et citoyens, des collectifs et des mouvements choisissent de mettre leurs forces en commun pour faire émerger une nouvelle dynamique politique, à gauche, écologiste, solidaire et démocratique.',
      'Notre ambition : construire une Corse qui puisse décider davantage pour elle-même, où chacun puisse vivre dignement, où nos terres, nos ressources, notre culture et notre langue soient préservées, et où l’intérêt collectif prime sur les intérêts particuliers.',
      'Cette démarche repose sur une conviction : la Corse dispose de toutes les ressources pour maîtriser son avenir. À nous de nous donner les moyens de le construire ensemble.',
    ],
    question:
      'Vous souhaitez suivre cette démarche, participer à la construction du mouvement ou simplement être informé·e de ses prochaines initiatives ?',
    invitation:
      'Laissez-nous vos coordonnées à travers ce formulaire. Elles nous permettront de vous tenir informé·e et, si vous le souhaitez, de vous associer aux prochaines étapes de cette construction collective.',
    formTitre: 'Vos coordonnées',
    nom: 'Nom',
    prenom: 'Prénom',
    email: 'Adresse e-mail',
    telephone: 'Numéro de téléphone',
    commentaires: 'Commentaires',
    commentairesAide: 'Facultatif : vos attentes, vos compétences, la façon dont vous souhaitez participer…',
    requis: 'obligatoire',
    facultatif: 'facultatif',
    consentement:
      'J’accepte que Via Citadina conserve mes coordonnées pour me tenir informé·e de la démarche et, si je le souhaite, m’associer à ses prochaines étapes. Ces données, qui peuvent révéler des opinions politiques, ne seront jamais cédées. Je peux retirer mon consentement à tout moment.',
    consentementLien: 'Politique de confidentialité',
    envoyer: 'Je prends part à la démarche',
    envoi: 'Envoi en cours…',
    succes:
      'Merci ! Votre demande a bien été reçue. Nous reviendrons vers vous pour les prochaines étapes de cette construction collective.',
    erreurs: {
      nom: 'Merci d’indiquer votre nom.',
      prenom: 'Merci d’indiquer votre prénom.',
      email: 'Merci d’indiquer une adresse e-mail valide.',
      consentement: 'Pour enregistrer vos coordonnées, merci de cocher la case de consentement.',
      cooldown: 'Merci de patienter quelques secondes avant un nouvel envoi.',
      reseau: 'L’envoi a échoué. Vérifiez votre connexion et réessayez.',
      configuration: 'Le formulaire n’est pas encore relié à notre base. Merci de réessayer plus tard.',
    },
  },
  footer: {
    slogan: 'Pas de résignation, mais une réappropriation démocratique.',
    mentions: 'Mentions légales',
    confidentialite: 'Politique de confidentialité',
    droits: 'Via Citadina',
  },
} as const;
