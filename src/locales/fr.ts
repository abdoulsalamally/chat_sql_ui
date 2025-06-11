export default {
  navbar: {
    title: 'Agentic SQL',
    features: 'Fonctionnalités',
    product: 'Produit',
    contact: 'Contact',
    launchApp: 'Lancer l\'App',
    settings: 'Paramètres',
    connection: {
      status: 'Connecté à {{database}}',
      configure: 'Veuillez configurer les paramètres de votre base de données pour commencer'
    },
    theme: {
      system: 'Thème Système',
      dark: 'Thème Sombre',
      light: 'Thème Clair'
    }
  },
  chat: {
    placeholder: {
      default: "Entrez votre requête ou question...",
      noDb: "Configurez d'abord les paramètres de la base de données"
    },
    messages: {
      configureDb: "Veuillez configurer les paramètres de votre base de données",
      startPrompt: "Commencez par saisir une requête ou une question",
      errorDb: "Veuillez configurer les paramètres de votre base de données avant d'exécuter des requêtes.",
      errorGeneric: "Désolé, une erreur s'est produite lors de l'exécution de votre requête.",
      welcomeResponse:"Voici les résultats de votre requête :"
    },
    buttons: {
      send: "Envoyer",
      running: "En cours...",
      suggestions: "Afficher les suggestions"
    },
    errors: {
      dbNotConfigured: "Base de données non configurée",
      unknown: "Erreur inconnue"
    },
    message: {
      roles: {
        user: 'Vous',
        assistant: 'Assistant'
      },
      audio: {
        listen: 'Écouter',
        stop: 'Arrêter',
        loading: 'Chargement...'
      },
      query: {
        naturalReply: 'Réponse Naturelle',
        querySteps: 'Étapes de la Requête',
        optimizationNotes: 'Notes d\'Optimisation',
        queryDescription: 'Description de la Requête',
        sqlQuery: 'Requête SQL',
        copy: {
          button: 'Copier SQL',
          copied: 'Copié !'
        },
        metadata: {
          tablesUsed: 'Tables Utilisées',
          columnsUsed: 'Colonnes Utilisées'
        },
        download: 'Télécharger CSV',
        error: 'Erreur: {{message}}'
      }
    }
  },
  landing: {
    hero: {
      title: "Interrogez Votre Base de Données",
      subtitle: "Comme un Humain",
      description: "Transformez vos interactions avec la base de données grâce aux requêtes en langage naturel. Obtenez des insights plus rapidement, plus facilement et plus intuitivement.",
      tryNow: "Essayer Maintenant",
      learnMore: "En Savoir Plus"
    },
    features: {
      title: "Pourquoi Choisir Agentic SQL ?",
      naturalLanguage: {
        title: "Requêtes en Langage Naturel",
        description: "Posez des questions en français et obtenez vos réponses instantanément. Aucune connaissance en SQL requise."
      },
      smartAnalysis: {
        title: "Analyse Intelligente",
        description: "Obtenez automatiquement des insights et des visualisations de vos données."
      },
      teamFriendly: {
        title: "Adapté aux Équipes",
        description: "Parfait pour les équipes de tous niveaux techniques. Démocratisez l'accès aux données dans votre organisation."
      }
    },
    product: {
      title: "Fonctionnalités Puissantes pour l'Analyse de Données",
      visualInsights: {
        title: "Insights Visuels Instantanés",
        description: "Générez automatiquement des graphiques à partir de vos résultats de requêtes."
      },
      optimization: {
        title: "Optimisation des Requêtes",
        description: "Optimisation des requêtes alimentée par l'IA pour des résultats plus rapides."
      },
      export: {
        title: "Export et Partage",
        description: "Exportez les résultats dans plusieurs formats et partagez les insights avec votre équipe."
      },
      demo: "Vidéo de Démonstration"
    },
    contact: {
      title: "Contactez-nous",
      description: "Vous avez des questions sur Agentic SQL ? Nous sommes là pour vous aider ! Contactez notre équipe."
    },
    footer: {
      copyright: "© {{year}} AgenticSQL. Tous droits réservés."
    }
  },
  database: {
    explorer: {
      title: "Explorateur de Base de Données",
      connection: {
        postgresql: "Connexion PostgreSQL",
        mysql: "Connexion MySQL"
      },
      tables: {
        title: "Tables DB",
        loading: "Chargement des tables...",
        empty: "Aucune table trouvée",
        count: "({{count}})"
      }
    }
  },
  visualization: {
    errors: {
      noData: "Désolé, aucune donnée pertinente trouvée pour la visualisation",
      invalidFormat: "Impossible de visualiser les données : Format invalide ou non pris en charge"
    },
    messages: {
      noNumericData: "Aucune donnée numérique disponible pour la visualisation"
    },
    analysis: {
      title: "Analyse {{field}}"
    }
  },
  loading: {
    status: "Assistant • En cours",
    message: "Veuillez patienter quelques secondes"
  },
  settings: {
    title: "Paramètres",
    database: {
      defaultDb: {
        label: "Utiliser la Base de Données PostgreSQL par Défaut",
        name: "Nom de la Base de Données",
        uri: "URI de Connexion"
      },
      mysql: {
        label: "Détails de Connexion MySQL",
        username: "Nom d'utilisateur",
        password: "Mot de passe",
        host: "Hôte",
        port: "Port",
        database: "Nom de la Base de Données"
      },
      connection: {
        test: "Tester la Connexion",
        testing: "Test en cours...",
        success: "Connexion réussie !",
        error: "Échec de la connexion : {{message}}"
      }
    },
    actions: {
      cancel: "Annuler",
      save: "Enregistrer"
    }
  },
  sampleQueries: {
    error: "Échec du chargement des requêtes d'exemple : {{message}}",
    loading: "Chargement des requêtes d'exemple...",
    title: "Exemples de requêtes pour commencer :",
  }
};