/* ==========================================================================
   data.js — TON CONTENU
   --------------------------------------------------------------------------
   C'EST LE SEUL FICHIER QUE TU AURAS BESOIN DE MODIFIER AU QUOTIDIEN.

   Comment ça marche : ce fichier ne contient que des données, pas de code
   compliqué. Tu remplaces le texte entre les guillemets, tu enregistres,
   tu rafraîchis la page dans le navigateur. C'est tout.

   TROIS RÈGLES À NE JAMAIS OUBLIER :
     1. Ne supprime jamais les guillemets " " autour d'un texte.
     2. Chaque ligne se termine par une virgule , sauf la dernière du bloc.
     3. On utilise des guillemets doubles " " partout, donc les apostrophes
        dans tes textes ne posent aucun problème.

   ASTUCE : si tu écris "TODO: quelque chose", ce texte est traité comme un
   rappel : voir l'interrupteur juste en dessous.
   ========================================================================== */


/* ==========================================================================
   0. INTERRUPTEUR DES RAPPELS « TODO »
   --------------------------------------------------------------------------
   false → les rappels sont CACHÉS aux visiteurs : une ligne pas encore
           remplie disparaît, au lieu d'afficher une consigne de brouillon
           comme « remplace cette ligne par... ». C'est le réglage à garder
           sur le site publié.
   true  → ils s'affichent en orange, pour que tu voies ce qu'il reste à
           écrire. À utiliser quand tu travailles sur le site en local.
   ========================================================================== */

const AFFICHER_RAPPELS = false;


/* ==========================================================================
   1. QUI TU ES — en-tête du site, balises SEO, pied de page
   ========================================================================== */

const IDENTITE = {

  prenom: "Style",
  nom: "Garraway",

  // Le poste que tu VISES, pas celui que tu as.
  posteVise: "Administrateur réseau",

  // Affiché juste sous ton nom. Court.
  statut: "BTS SIO option SISR — 2e année",
  etablissement: "LGT Baimbridge, Les Abymes (Guadeloupe)",

  // L'ACCROCHE — la phrase la plus importante du site.
  // Elle doit dire ce que tu SAIS FAIRE, avec des noms de technos.
  // Interdit : "passionné", "dynamique", "rigoureux", "depuis tout petit".
  accroche: "Je déploie et documente des infrastructures : Active Directory, DHCP, DNS, serveurs web et de fichiers, sur Windows Server (2022, 2025) et Debian 12.",

  // L'ANGLE — ce qui te distingue des autres candidats SISR.
  // Affiché en évidence sous l'accroche.
  angle: "Pendant que le BTS avance, je valide des certifications en parallèle : 5 certifications Cisco Networking Academy obtenues, AWS Cloud Practitioner en préparation.",

  // Description courte pour Google et les aperçus de lien (150-160 caractères).
  metaDescription: "Style Garraway, étudiant en BTS SIO SISR à Baimbridge. Active Directory, DHCP, DNS, Debian : infrastructures documentées, certifications vérifiables.",

  // TA PHOTO. Laisse "" et le portrait disparaît proprement de l'accueil.
  // Le fichier est dans assets/img/. Format portrait ou carré, moins de 150 Ko.
  photo: "assets/img/portrait-style-garraway.jpg",
  photoAlt: "Portrait de Style Garraway",

  // L'EMAIL EST DÉCOUPÉ EN DEUX POUR ÉCHAPPER AUX ROBOTS SPAMMEURS.
  // Le site le recolle en JavaScript. Ne le remets jamais en un seul morceau.
  emailAvantArobase: "stylegarraway97",
  emailApresArobase: "gmail.com",

  // TÉLÉPHONE : volontairement absent du site. Ton adresse e-mail est le seul
  // contact direct.

  linkedin: "https://www.linkedin.com/in/style-garraway-1413b0350/",

  // CREDLY — ton porte-badges officiel Cisco.
  // C'est la preuve la plus forte du site : n'importe qui peut y vérifier tes
  // badges lui-même, sans avoir à te croire sur parole. Laisse "" si un jour
  // tu n'en veux plus, le bouton disparaîtra partout.
  credly: "https://www.credly.com/users/style-garraway",

  // GOOGLE SKILLS — ton second porte-badges vérifiable.
  // Ce lien n'est valable que tant que ton profil est réglé sur "public"
  // dans les paramètres de skills.google. Si tu le repasses en privé,
  // vide cette ligne, sinon les visiteurs tomberont sur une page d'erreur.
  googleSkills: "https://www.skills.google/public_profiles/92348b2c-c3c6-48b8-985e-c905e840d7e4",

  // MICROSOFT LEARN — ton profil public. C'est de là que viennent les badges
  // officiels et les dates exactes des modules.
  microsoftLearn: "https://learn.microsoft.com/fr-fr/users/stylegarraway-1927/",

  // OPENAI ACADEMY — ton portefeuille public de titres (badges et certificat
  // de parcours). Chaque titre y affiche sa date de délivrance et sa date de
  // fin de validité. Laisse "" pour retirer le bouton.
  openaiAcademy: "https://oaiacademy.credential.net/profile/stylegarraway388070/wallet",

  // GITHUB — tu n'en as pas encore.
  // Laisse la chaîne vide "" et le bouton n'apparaîtra pas du tout.
  // Le jour où tu crées ton compte, colle l'adresse ici et il s'affichera.
  github: "",

  // LE CV — dépose ton fichier PDF dans assets/cv/ puis mets son chemin ici.
  // Laisse "" tant que tu ne l'as pas : le bouton disparaîtra proprement
  // plutôt que d'afficher un lien mort.
  // Exemple : "assets/cv/CV-Style-Garraway.pdf"
  cvFichier: "assets/cv/CV-Style-Garraway.pdf",
  cvPoids: "60 Ko"

};


/* ==========================================================================
   1 bis. LES PAGES DU SITE
   --------------------------------------------------------------------------
   Le site est découpé en plusieurs pages. Cette liste est la SEULE source du
   menu : il est reconstruit à l'identique sur chacune des pages à partir d'ici.

   Si tu ajoutes une entrée, le menu se met à jour partout d'un coup. Tu n'as
   jamais à modifier 10 fichiers à la main.

   Pour chaque page :
     cle      → doit correspondre à l'attribut data-page="..." du fichier HTML
     fichier  → le nom du fichier
     menu     → le texte affiché dans le menu (court !)
     titre    → le grand titre en haut de la page
     chapo    → la phrase d'introduction sous le titre (facultatif : "")
     resume   → la phrase affichée sur la carte de la page d'accueil
   ========================================================================== */

const PAGES = [
  {
    cle: "a-propos",
    fichier: "a-propos.html",
    menu: "À propos",
    titre: "À propos",
    chapo: "",
    resume: "Qui je suis, en cinq lignes et sans adjectif."
  },
  {
    cle: "competences",
    fichier: "competences.html",
    menu: "Compétences",
    titre: "Compétences",
    chapo: "Pour chaque compétence, l'endroit exact où je l'ai acquise : un TP, un stage, ou une certification vérifiable.",
    // Le nombre affiché sur l'accueil est calculé tout seul par le site.
    resume: "Mes compétences réparties par domaine, chacune sourcée."
  },
  {
    cle: "projets",
    fichier: "projets.html",
    menu: "Projets",
    titre: "Projets",
    chapo: "Chaque projet suit la même trame : contexte, problème, solution technique, outils, résultat, et ce que j'en ai appris.",
    resume: "Les infrastructures que j'ai montées et documentées."
  },
  {
    cle: "certifications",
    fichier: "certifications.html",
    menu: "Certifications",
    titre: "Certifications et badges",
    chapo: "Toutes mes certifications, avec leurs badges officiels et les certificats téléchargeables. Rien n'est affiché ici sans preuve.",
    resume: "5 certifications Cisco, leurs badges et les certificats à télécharger."
  },
  {
    cle: "parcours",
    fichier: "parcours.html",
    menu: "Parcours",
    titre: "Parcours",
    chapo: "Ma formation et mes stages, dans l'ordre.",
    resume: "Formation et stages, en frise chronologique."
  },
  {
    cle: "veille",
    fichier: "veille.html",
    menu: "Veille",
    titre: "Veille technologique",
    chapo: "L'actualité que je suis en cybersécurité, réseaux, systèmes, cloud et IA. Chaque sujet renvoie à sa source et aux titres que j'ai obtenus sur le même thème.",
    resume: "L'actualité que je suis, avec les sources et mes titres liés."
  },
  {
    cle: "contact",
    fichier: "contact.html",
    menu: "Contact",
    titre: "Contact",
    chapo: "E-mail ou formulaire : deux façons de me joindre. Ce site n'enregistre rien de ce que vous écrivez.",
    resume: "E-mail, formulaire et mes profils vérifiables."
  }
];


/* ==========================================================================
   1 ter. LES CHIFFRES CLÉS — la bande sous ton nom, sur l'accueil
   --------------------------------------------------------------------------
   Un chiffre n'a de valeur que si quelqu'un peut le vérifier. Chacun de ceux
   ci-dessous renvoie à une pièce consultable sur le site.

   Deux façons de donner la valeur :
     valeur: 21           → tu écris le nombre toi-même
     depuis: "pages"      → le site le calcule tout seul et ne peut donc pas
                            se tromper quand tu ajoutes un projet ou une
                            certification. Les valeurs possibles :
                              "pages"          total des pages des documentations
                              "certifications" certifications obtenues (Cisco)
                              "competences"    compétences de la page Compétences

   Un chiffre à zéro n'est pas affiché. Pour retirer toute la bande, vide la
   liste : const CHIFFRES = [];
   ========================================================================== */

const CHIFFRES = [
  { depuis: "pages",          libelle: "pages de documentation technique" },
  { depuis: "certifications", libelle: "certifications Cisco obtenues" },
  { depuis: "competences",    libelle: "compétences, chacune avec sa source" }
];


/* ==========================================================================
   1 quater. LE TERMINAL ANIMÉ (accueil)
   --------------------------------------------------------------------------
   Des commandes qui se tapent toutes seules. Chaque ligne vient d'une commande
   de tes documentations : n'en ajoute pas qui ne soient pas tirées
   d'un de tes TP. Champs : invite ("PS>" Windows, "$" Linux), commande,
   sortie (le résultat attendu et obtenu), source (le TP).
   Pour retirer le terminal : const TERMINAL = [];
   ========================================================================== */

const TERMINAL = [
  { invite: "PS>", commande: "nslookup srvad.ville-abymes.fr",  sortie: "192.168.60.2",          source: "TP n°1 — DNS" },
  { invite: "PS>", commande: "Get-DhcpServerInDC",              sortie: "srvad.ville-abymes.fr", source: "TP n°1 — DHCP" },
  { invite: "$",   commande: "ping 192.168.60.4",               sortie: "0 % de perte",          source: "TP n°3 — Heartbeat" },
  { invite: "$",   commande: "systemctl status haproxy",        sortie: "active (running)",      source: "TP n°4 — HAProxy" },
  { invite: "$",   commande: "ping srvweb2",                    sortie: "4/4 réponses",          source: "TP n°4 — HAProxy" }
];


/* ==========================================================================
   2. À PROPOS — 4 à 6 lignes maximum, à la première personne
   ========================================================================== */

const A_PROPOS = [
  "J'entre en deuxième année de BTS SIO option SISR à Baimbridge, aux Abymes.",
  "Cette année j'ai monté, cassé et remonté des infrastructures complètes en machines virtuelles : contrôleur de domaine Active Directory, serveurs DHCP et DNS, serveur web Apache, serveur FTP, et une plateforme de tickets GLPI couplée à un inventaire OCS.",
  "Je travaille autant sur Windows Server — 2022, puis 2025 — que sur Debian 12, et j'ai câblé du vrai matériel — un switch Cisco SG 300-10 — pas seulement des cartes réseau virtuelles.",
  "En juin et juillet 2026, j'ai passé deux mois à la mairie de Morne-à-l'Eau comme stagiaire administrateur réseau : une infrastructure en production, et des agents qui en dépendent tous les jours.",
  "Ce qui m'intéresse, c'est le moment où l'infrastructure devient invisible pour les gens qui s'en servent."
];


/* ==========================================================================
   3. COMPÉTENCES
   --------------------------------------------------------------------------
   Pas de barres de pourcentage : c'est invérifiable et ça fait amateur.
   À la place, le nom de la compétence, et surtout OÙ tu l'as pratiquée.

   Deux champs par ligne :
     nom → l'outil ou la notion, écrit avec son vrai nom (version comprise)
     ou  → l'endroit exact où tu l'as mise en oeuvre : "TP n°5", "stage à
           la mairie de Morne-à-l'Eau", "certification Cisco CCNA 1"...

   Le champ "ou" est OBLIGATOIRE. C'est lui qui transforme une affirmation
   en preuve. C'est exactement ce que le jury E5 cherche.

   REMARQUE : tu verras un champ "etat" sur chaque ligne. Il ne s'affiche
   plus nulle part sur le site — il est resté là au cas où tu voudrais un
   jour réafficher les trois niveaux (en service / en rodage / repéré).
   Tu peux l'ignorer complètement, il ne gêne rien.
   ========================================================================== */

const COMPETENCES = [

  {
    domaine: "Systèmes",
    items: [
      { nom: "Windows Server 2025 Datacenter", ou: "TP n°1 Bloc 2 — contrôleur de domaine de la mairie des Abymes" },
      { nom: "Windows Server 2022 Datacenter", etat: "service", ou: "TP n°5 — infrastructure de la mairie des Abymes" },
      { nom: "Windows 10 / 11 Professionnel",  etat: "service", ou: "TP n°2 — installation et administration complètes" },
      { nom: "Debian 12 Bookworm",             etat: "service", ou: "TP n°3, 6, 7 et Bloc 2 — installation et administration" },
      { nom: "Debian 13 Trixie",               ou: "TP n°3, n°4 et n°6 (septembre 2026) — serveurs web et répartiteur de charge" },
      { nom: "Serveur web Apache 2 — hôtes virtuels, ports, journaux", ou: "TP n°6 Bloc 1 — site des Jardins de Saint-Eloi, passage au port 8080" },
      { nom: "Stratégies de groupe (GPO)",     etat: "service", ou: "TP n°2 (GPO locales), TP n°5 et TP n°1 Bloc 2 (GPO de domaine, ciblage par groupe)" },
      { nom: "Profils itinérants", ou: "TP n°1 Bloc 2 — partage caché, droits NTFS et partage, dépannage des profils temporaires" },
      { nom: "Déploiement de logiciels par GPO", ou: "TP n°1 Bloc 2 — Firefox et Notepad++ en MSI, sans intervention sur les postes" },
      { nom: "Base de registre, console MMC",  etat: "rodage",  ou: "TP n°2 — console personnalisée, déplacement des profils" },
      { nom: "Partitionnement MBR / GPT",      etat: "rodage",  ou: "TP n°2 — création, conversion et redimensionnement" }
    ]
  },

  {
    domaine: "Réseau",
    items: [
      { nom: "DHCP",                            etat: "service", ou: "TP n°5 — étendue, baux et réservations" },
      { nom: "DNS (rôle Windows Server)",       etat: "service", ou: "TP n°5 — zones directe et inversée" },
      { nom: "DNS (Bind9 sous Debian)",         etat: "service", ou: "TP n°7 — zones, résolution et tests" },
      { nom: "Adressage IPv4 et sous-réseaux",  etat: "service", ou: "TP n°5 à n°7 — plans d'adressage complets" },
      { nom: "Analyse de trafic — Wireshark 4.4.9", ou: "TP n°7 Bloc 3 — HTTP lisible en clair, HTTPS chiffré, filtres d'affichage" },
      { nom: "Switch Cisco SG 300-10",          etat: "rodage",  ou: "TP n°6 et n°7 — câblage RJ45, mise en réseau physique" },
      { nom: "Cisco Packet Tracer",             etat: "rodage",  ou: "Certifications Cisco Networking Academy" },
      { nom: "Haute disponibilité — cluster actif/passif avec Heartbeat", ou: "TP n°3 Bloc 3 — adresse IP virtuelle, bascule et retour automatiques" },
      { nom: "Répartition de charge — HAProxy (round robin, check)", ou: "TP n°4 Bloc 3 — 244 requêtes sur chaque serveur, panne détectée en quelques secondes" },
      { nom: "Notions de base sur les réseaux", ou: "Certification Cisco Networking Basics — octobre 2026" },
      { nom: "Conception de topologies réseau", ou: "Certifications Cisco Exploring Networking et Introduction to Packet Tracer" },
      { nom: "Objets connectés (IoT) en réseau simulé", ou: "Certification Cisco Exploring IoT with Packet Tracer — novembre 2025" }
    ]
  },

  {
    domaine: "Virtualisation",
    items: [
      { nom: "VirtualBox 7.2 + Extension Pack", etat: "service", ou: "Tous les TP de l'année — création, clonage, réseau" },
      { nom: "Modes réseau virtuels",           etat: "service", ou: "TP n°5 à n°7 — accès par pont, réseau interne, NAT" },
      { nom: "VMware Workstation Pro",          ou: "TP n°1 Bloc 2, n°3, n°4 et n°6 — maquettes sur segments LAN isolés" }
    ]
  },

  {
    domaine: "Sécurité",
    items: [
      { nom: "Droits NTFS et comptes Windows",  etat: "service", ou: "TP n°2 — comptes administrateur, standard, cloisonnement" },
      { nom: "Droits Unix (chmod)",             etat: "service", ou: "TP n°3 bis — notation symbolique et octale" },
      { nom: "Authentification FTP",            etat: "service", ou: "Projet SHARE — accès nominatif au serveur de fichiers" },
      { nom: "Restrictions par GPO",            etat: "service", ou: "TP n°2 — blocage du panneau de configuration et de cmd.exe" },
      { nom: "Confidentialité, intégrité, disponibilité", etat: "rodage", ou: "Projet SHARE — étude de la solution cloud" },
      { nom: "Menaces, vulnérabilités et protection des données", ou: "Certification Cisco Introduction to Cybersecurity — mars 2026" },
      { nom: "Authentification d'un site web (basic, mots de passe bcrypt)", ou: "TP n°6 Bloc 1 — accès réservé à trois comptes" },
      { nom: "Unités d'organisation et groupes de sécurité", ou: "TP n°1 Bloc 2 — organigramme de la mairie reproduit dans l'annuaire" },
      { nom: "Chiffrement des échanges web — SSL/TLS, certificat x509 auto-signé (OpenSSL)", ou: "TP n°7 Bloc 3 — HTTPS sur Apache 2, clé privée en droits 600, TLS 1.3 constaté en capture" },
      { nom: "Sécurisation d'un agent de supervision — pare-feu Windows, mot de passe", ou: "TP n°8 Bloc 2 — NSClient++ limité à l'adresse du serveur de supervision" }
    ]
  },

  {
    domaine: "Support & ITSM",
    items: [
      { nom: "GLPI 10.0.17",                    etat: "service", ou: "TP n°2 Bloc 2 — installation, profils, cycle de vie des tickets" },
      { nom: "OCS Inventory NG 2.12.1",         etat: "service", ou: "TP n°3 Bloc 2 — inventaire automatique et remontée vers GLPI" },
      { nom: "ITIL — gestion des configurations", etat: "rodage", ou: "TP n°3 Bloc 2 — CMDB et éléments de configuration" },
      { nom: "Documentation technique", etat: "service", ou: "TP n°6, n°7 et TP n°1 Bloc 2 — documentation de 96 pages" },
      { nom: "Supervision — Nagios Core 4.5.11, NSClient++, sonde check_nt", ou: "TP n°8 Bloc 2 — hôte SRVAD et 4 services surveillés avec seuils, alerte validée par l'arrêt de l'agent" },
      { nom: "Supervision d'un serveur Linux — NRPE 4.1.0, plugins Nagios, scripts de contrôle", ou: "TP n°8 Bis Bloc 2 — hôte SRVWEB et 7 services (utilisateurs, disque, uptime, CPU, mémoire, Apache2, HTTP) tous en OK" }
    ]
  },

  {
    domaine: "Scripting & automatisation",
    items: [
      { nom: "Shell Linux (bash)", etat: "rodage", ou: "TP n°3 bis — navigation, redirections, filtres, droits" },
      { nom: "PowerShell",         etat: "repere", ou: "TP n°2 — lecture des variables d'environnement" },
      { nom: "C# — bases du langage", ou: "Modules Microsoft Learn — premières lignes de code (22 mars) et variables (24 mars 2026)" },
      { nom: "Claude Code en ligne de commande", ou: "Badge Claude Code 101, Anthropic" },
      { nom: "Automatisation de flux de travail — n8n (API, filtres, JavaScript, alertes d'erreur)", ou: "Certification n8n Quickstart (QS101) — notifications Discord, premier agent IA utilisant des outils, 8 décembre 2026" }
    ]
  },

  /* Ce domaine ne vient pas des TP mais des formations que tu as suivies en
     autonomie. Chaque ligne nomme le module ou la formation exacte : un
     recruteur peut aller la vérifier sur la page Certifications. */
  {
    domaine: "Cloud",
    items: [
      { nom: "Concepts du cloud (IaaS, PaaS, SaaS)", ou: "Parcours Microsoft Learn « Infrastructure cloud » — trophée obtenu, mars 2026" },
      { nom: "Architecture Azure — régions, zones de disponibilité, groupes de ressources", ou: "Module Microsoft Learn — composants architecturaux d'Azure, mars 2026" },
      { nom: "FinOps — maîtrise des coûts cloud", ou: "Module Microsoft Learn — prise en main de FinOps, mars 2026" },
      { nom: "Socle AWS Cloud Practitioner (CLF-C02)", ou: "Deux formations officielles AWS terminées en mars 2026 — examen non encore passé" }
    ]
  },

  {
    domaine: "IA et usages numériques",
    items: [
      { nom: "Fondamentaux de l'IA — capacités et limites", ou: "AI Foundations, OpenAI Academy — et module Microsoft Learn sur les concepts de l'IA" },
      { nom: "IA générative", ou: "Google Skills et Microsoft Learn — IA et agents génératifs, mai 2026" },
      { nom: "IA responsable", ou: "Google Skills — Introduction à l'IA responsable, mai 2026" },
      { nom: "Usage raisonné des assistants IA", ou: "AI Fluency: Framework & Foundations, Claude Academy — et AI Fluency for Students, Anthropic" },
      { nom: "Méthodes de travail assistées par IA — découpage en étapes, points de contrôle", ou: "Applied AI Foundations, OpenAI Academy — novembre 2026" },
      { nom: "Agents IA — cadrage de la tâche et vérification du résultat", ou: "Agents and Workflows, OpenAI Academy — parcours Apply AI at Work terminé, novembre 2026" },
      { nom: "Collaboration entre personnes et agents IA", ou: "Claude Academy — Building effective human-agent teams (bêta), 21 novembre 2026" },
      { nom: "Délégation de tâches à un agent IA — Grok Bot (outils connectés, approbations, protection des secrets)", ou: "Introduction to Grok Bot, SpaceXSI - Grok University — test réussi à 80 % au moins, 18 décembre 2026" },
      { nom: "Orchestration de plusieurs agents IA — découpage en tâches parallèles, serveurs MCP, relecture avant intégration", ou: "Directing Agents, SpaceXSI - Grok University — test réussi à 80 % au moins, 18 décembre 2026" },
      { nom: "Analyse de texte avec Azure Language", ou: "Deux modules Microsoft Learn — analyse de texte et agent relié à un serveur MCP, novembre 2026" }
    ]
  }

];


/* ==========================================================================
   4. PROJETS — le coeur du site
   --------------------------------------------------------------------------
   Structure imposée, ne la change pas : c'est elle qui parle au jury E5.
     contexte  → l'organisation, sa taille, son activité
     probleme  → ce qui ne marchait pas AVANT
     solution  → ce que TU as mis en place, techniquement
     outils    → la liste des technos
     resultats → DES CHIFFRES. C'est le point le plus important.
     appris    → ce que tu retiens, y compris ce qui a coincé
   ========================================================================== */

/* UN PROJET = un bloc ci-dessous + un fichier projet-<id>.html à la racine
   (copie d'une page projet existante, avec son attribut data-projet changé).
   Ordre : du plus ancien au plus récent. L'accueil affiche les trois derniers. */
const PROJETS = [

  {
    id: "mairie-abymes",
    titre: "Infrastructure Active Directory pour la mairie des Abymes",
    sousTitre: "TP n°1 — Bloc 2, Administration des systèmes",
    periode: "Septembre 2026",
    tags: ["Windows Server 2025", "Active Directory", "DNS", "DHCP",
           "Stratégies de groupe", "Profils itinérants"],

    contexte: "La mairie des Abymes gère un parc d'environ 450 postes répartis entre huit services. Chaque machine fonctionne de façon autonome : les comptes sont créés localement, poste par poste, les documents restent sur les disques individuels et aucun réglage commun ne peut être imposé au parc. M. LAURENT, responsable du projet côté mairie, demande une infrastructure centralisée autour d'un serveur unique. La réalisation s'est faite sur une maquette de trois machines virtuelles — un serveur et deux postes clients — sur un réseau isolé.",

    probleme: "Un agent qui change de bureau perd son environnement de travail. Chaque arrivée ou départ oblige à intervenir sur toutes les machines une par une. Rien ne garantit que deux postes disposent des mêmes logiciels, et aucun contrôle n'existe sur ce que les utilisateurs peuvent modifier.",

    solution: "Installation du serveur srvad sous Windows Server 2025 Datacenter, promu contrôleur du domaine ville-abymes.fr. Quatre rôles déployés : Active Directory pour l'annuaire, DNS avec zones directe et inversée, DHCP sur une étendue de 192.168.60.10 à .20 avec un bail de 8 jours, et services de fichiers. L'organigramme de la mairie est reproduit en unités d'organisation et en groupes de sécurité, sous une convention de nommage écrite qui distingue les stratégies destinées aux machines de celles destinées aux personnes. Les stratégies de groupe imposent un fond d'écran par service, bloquent le panneau de configuration et la commande Exécuter, montent un lecteur réseau ciblé par groupe et installent Firefox et Notepad++ à distance en paquets MSI. Les profils itinérants sont hébergés sur un partage caché du serveur.",

    outils: ["Windows Server 2025 Datacenter", "Windows 11 Professionnel",
             "Active Directory (AD DS)", "DNS", "DHCP",
             "Stratégies de groupe", "Profils itinérants",
             "VMware Workstation Pro", "PowerShell", "Paquets MSI"],

    resultats: [
      "Un agent ouvre sa session sur n'importe lequel des deux postes et retrouve son fond d'écran, son lecteur réseau et ses documents.",
      "Firefox 156 et Notepad++ 8.9 installés sur les postes sans aucune intervention sur les machines.",
      "Cloisonnement vérifié : la Direction monte le lecteur W:, la comptabilité le lecteur X:, et aucun des deux ne voit l'autre.",
      "L'unique test en échec, la désactivation du pare-feu, est corrigé et documenté : le profil public n'était pas configuré dans la stratégie, les trois profils sont maintenant désactivés sur le poste testé.",
      "8 préconisations chiffrées remises au commanditaire, dont l'ajout d'un second contrôleur de domaine et la mise en place d'une sauvegarde de l'état système."
    ],

    appris: "Dans une infrastructure Windows, la quasi-totalité des pannes que j'ai rencontrées ne venaient pas d'une mauvaise commande mais d'un mauvais emplacement : une stratégie liée à la mauvaise branche, un groupe créé dans la mauvaise unité d'organisation, un droit posé sur une seule des deux couches de sécurité d'un partage. La manipulation était juste, l'endroit ne l'était pas. J'ai aussi appris à lire les messages d'erreur au mot près : « accès refusé » et « chemin introuvable » désignent deux problèmes différents, et les confondre fait perdre une séance entière.",

    /* Ce que ce TP mobilise du référentiel — repris de la section 2.2 de ta
       documentation, donc rien d'inventé. Le jury E5 lit par CODES : si tu
       les as, écris-les devant chaque ligne, par exemple
       "B2.2 — Installer, tester et déployer une solution d'infrastructure".
       Vérifie-les dans ton référentiel avant de les publier. */
    referentiel: [
      "Installer et configurer un système d'exploitation serveur",
      "Déployer et paramétrer des services réseau",
      "Gérer des comptes, des groupes et des droits d'accès",
      "Automatiser la configuration d'un parc par stratégies",
      "Documenter la solution livrée"
    ],

    /* Le document est la piece maitresse de ce projet : il prouve, captures
       a l'appui, ce que les lignes ci-dessus affirment.
       Laisse ce bloc absent pour un projet sans document a telecharger. */
    /* L'image affichee tout en haut de la page du projet.
         fichier  → le schema complet, ouvert en grand au clic
         vignette → sa version reduite (720 x 450), montree sur la carte du
                    projet. Facultatif : sans elle, la carte affiche le schema
                    complet, simplement plus lourd a charger.
         largeur, hauteur → les dimensions du schema complet, en pixels.
                    Facultatif : elles reservent la place de l'image pendant
                    son chargement, pour que le texte ne saute pas. */
    illustration: {
      fichier: "assets/img/schema-tp1-infrastructure.png",
      vignette: "assets/img/vignette-tp1.jpg",
      largeur: 924, hauteur: 683,
      alt: "Schéma de l'infrastructure : deux postes clients, Poste0 virtuel et Poste1 physique sous Windows 10 Pro, reliés par un switch au serveur srvad qui assure DNS ville-abymes.fr, Active Directory, contrôleur de domaine, DHCP et GPO, sur le réseau 192.168.X.0/24.",
      legende: "Architecture demandée par l'énoncé. Le serveur a été réalisé sous Windows Server 2025 : l'écart est détaillé dans la documentation (section 3.4)."
    },

    /* L'enonce du TP (document de l'enseignant), propose a cote de la
       documentation pour que le lecteur voie ce qui etait demande. */
    enonce: {
      fichier: "assets/docs/enonce-tp1-bloc2.pdf",
      poids: "1,1 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp1-mairie-abymes.pdf",
      pages: 96,
      poids: "3,6 Mo",
      resume: "Chaque étape est reproductible : chemins de menus complets, valeurs exactes, commandes à recopier, 84 captures commentées, difficultés rencontrées, limites et glossaire."
    }
  },

  /* ======================================================================
     TP n°6 — Apache 2 (Bloc 1). Contenu tire de la documentation, section
     par section : rien n'est ajoute qui n'y figure pas.
     ====================================================================== */
  {
    id: "apache2-jardins",
    titre: "Serveur web Apache 2 pour Les Jardins de Saint-Eloi",
    sousTitre: "TP n°6 — Bloc 1, Support et mise à disposition de services",
    periode: "Septembre 2026",
    tags: ["Debian 13", "Apache 2", "Hôtes virtuels", "Authentification", "SSH", "VMware"],

    contexte: "Les Jardins de Saint-Eloi, une entreprise guadeloupéenne de fleurs exotiques et de produits locaux, veut vendre dans toute la France grâce à une application web de commerce électronique. Son prestataire, IPEOS I Solutions, a besoin d'un serveur web Linux pour héberger l'application. La réalisation s'est faite sur une maquette de deux machines virtuelles sous VMware Workstation : un serveur et un poste client, sur un segment réseau isolé.",

    probleme: "Il faut mettre à disposition un serveur web Linux entièrement configuré : le site doit être publié sous son propre nom de domaine, joignable sur un port précis, et son accès doit pouvoir être réservé à des utilisateurs identifiés.",

    solution: "Sur le serveur srvlinux (Debian 13, sans interface graphique, adresse fixe 192.168.60.4), mise à jour des dépôts puis installation d'Apache 2. Analyse des fichiers de configuration, création de la page d'accueil du site et d'un hôte virtuel dédié avec ses propres journaux, activation du site, puis contrôle des processus et des ports d'écoute. Le port d'écoute passe de 80 à 8080. L'accès est ensuite protégé par une authentification basic : trois comptes, dont les mots de passe sont hachés en bcrypt. Le serveur est administré à distance par SSH depuis le poste hôte.",

    outils: ["Debian 13 Trixie", "Apache 2.4", "VMware Workstation", "SSH", "htpasswd (bcrypt)", "systemctl", "netstat / ss", "curl", "Firefox"],

    resultats: [
      "Le site des Jardins de Saint-Eloi est publié par un hôte virtuel dédié, sur le port 8080, avec ses propres journaux.",
      "Accès réservé à trois comptes, dont les mots de passe sont protégés par bcrypt.",
      "Fonctionnement vérifié depuis un poste client Debian situé sur un réseau isolé, puis à distance par SSH.",
      "Une méthode de diagnostic documentée, couche par couche : lien physique, adressage, connectivité, service, configuration chargée, réponse du serveur."
    ],

    appris: "Un énoncé s'adapte à l'environnement réel : les noms des cartes réseau, la version de Debian et certaines directives obsolètes ne correspondaient pas à ce qui était prévu. Ce qui m'a fait gagner du temps, c'est de vérifier chaque couche avant de passer à la suivante plutôt que de modifier la configuration au hasard. Le client Windows prévu par l'énoncé est facultatif : le service web se teste aussi bien depuis un client Linux, comme je l'ai fait."

    ,    referentiel: [
      "Installer et configurer des éléments d'infrastructure",
      "Déployer une solution d'infrastructure",
      "Administrer un système",
      "Administrer sur site et à distance des éléments d'une infrastructure",
      "Automatiser des tâches d'administration",
      "Tester l'intégration et l'acceptation d'une solution d'infrastructure",
      "Rédiger ou mettre à jour la documentation technique d'une solution d'infrastructure"
    ],

    illustration: {
      fichier: "assets/img/schema-tp6-infrastructure.png",
      vignette: "assets/img/vignette-tp6.jpg",
      largeur: 1190, hauteur: 693,
      alt: "Schéma de l'infrastructure : un routeur-passerelle relié à Internet, un switch qui relie un poste 1 Windows 10/11 Pro, un poste 2 Linux Debian 12 et le serveur Linux Debian nommé srvlinux, sur le réseau 192.168.X.0/24, qui héberge Apache 2 pour le domaine jardinsainteloi.com.",
      legende: "Architecture demandée par l'énoncé. Le poste Windows est facultatif : les tests ont été menés depuis le poste Linux. Les écarts avec l'énoncé (Debian 13, VMware) sont détaillés dans la documentation, section 3.1."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp6-bloc1.pdf",
      poids: "1 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp6-apache2.pdf",
      pages: 68,
      poids: "2,0 Mo",
      resume: "Rapport de réalisation et guide pas à pas : chaque étape est reproductible, avec les commandes, les captures commentées, les difficultés rencontrées et leurs solutions."
    }
  },

  /* ======================================================================
     TP n°3 — Heartbeat (Bloc 3).
     ====================================================================== */
  {
    id: "heartbeat-jardins",
    titre: "Tolérance aux pannes d'un serveur web avec Heartbeat",
    sousTitre: "TP n°3 — Bloc 3, Sécurisation des serveurs et des systèmes",
    periode: "Septembre 2026",
    tags: ["Debian 13", "Apache 2", "Heartbeat", "Cluster actif/passif", "Adresse IP virtuelle"],

    contexte: "Les Jardins de Saint-Eloi, dirigée par Mme Bourgeois, vend des fleurs exotiques et des produits locaux. Son site web, migré vers Linux au TP n°6, repose sur un seul serveur Debian équipé d'Apache 2.",

    probleme: "Avec un seul serveur, la moindre panne (coupure, plantage, maintenance) rend le site inaccessible aux clients. Mme Bourgeois veut un serveur de secours capable de prendre le relais automatiquement.",

    solution: "Création de deux serveurs web, SRVWEB1 et SRVWEB2 (Debian 13, Apache 2), clonés puis renommés, chacun avec sa propre adresse IP. Ils sont regroupés en un cluster actif/passif géré par Heartbeat : un seul serveur répond, l'autre attend. Le site est servi par une adresse IP virtuelle unique, 192.168.60.4, qui se déplace automatiquement vers le serveur actif. La configuration repose sur les fichiers ha.cf, haresources et authkeys. Le tout est validé par des scénarios de panne.",

    outils: ["Debian 13 Trixie", "Apache 2", "Heartbeat", "VMware Workstation", "ping / arp", "systemctl", "Firefox"],

    resultats: [
      "Panne simulée de SRVWEB1 (arrêt de Heartbeat) : SRVWEB2 reprend l'adresse 192.168.60.4 en perdant une seule requête ; la bascule est prouvée par le changement d'adresse MAC.",
      "Au retour de SRVWEB1, il récupère automatiquement la main.",
      "Limites identifiées et documentées : Heartbeat surveille les machines, pas Apache ; il n'est plus maintenu depuis 2014, Pacemaker/Corosync ou Keepalived sont les solutions actuelles."
    ],

    appris: "Un cluster actif/passif protège d'une panne de machine, pas d'une panne de service : si Apache plante alors que Heartbeat tourne, aucune bascule n'a lieu. J'ai aussi retenu qu'il faut régénérer le Machine ID et les clés SSH d'hôte après chaque clonage de machine virtuelle, et que deux serveurs censés servir le même site doivent être synchronisés."
    ,    referentiel: [
      "Installer et configurer des éléments d'infrastructure",
      "Déployer une solution d'infrastructure",
      "Administrer un système",
      "Automatiser des tâches d'administration",
      "Tester l'intégration et l'acceptation d'une solution d'infrastructure",
      "Rédiger ou mettre à jour la documentation technique d'une solution d'infrastructure"
    ],

    illustration: {
      fichier: "assets/img/schema-tp3-infrastructure.png",
      vignette: "assets/img/vignette-tp3.jpg",
      largeur: 1267, hauteur: 728,
      alt: "Schéma de l'infrastructure : deux postes clients, poste0 virtuel et poste1 physique, reliés par un switch réseau interne LAN à deux serveurs web srvweb1 et srvweb2 réunis en cluster actif/passif, qui partagent une adresse IP virtuelle 192.168.X.4.",
      legende: "Architecture demandée par l'énoncé (Debian 12 prévu, Debian 13 utilisé). Les écarts sont détaillés dans la documentation, section 3.1."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp3-bloc3.pdf",
      poids: "0,9 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp3-heartbeat.pdf",
      pages: 34,
      poids: "1,3 Mo",
      resume: "Rapport de réalisation et guide technique : étapes pas à pas, difficultés rencontrées, limites et perspectives, aide-mémoire des commandes."
    }
  },

  /* ======================================================================
     TP n°4 — HAProxy (Bloc 3).
     ====================================================================== */
  {
    id: "haproxy-jardins",
    titre: "Haute disponibilité et répartition de charge avec HAProxy",
    sousTitre: "TP n°4 — Bloc 3, Sécurisation des serveurs et des systèmes",
    periode: "Septembre 2026",
    tags: ["Debian 13", "HAProxy", "Répartition de charge", "Actif/actif", "Apache 2"],

    contexte: "Suite du TP n°3. Les Jardins de Saint-Eloi disposent de deux serveurs web Debian équipés d'Apache 2, mais un seul travaille : l'autre attend la panne.",

    probleme: "Mme Bourgeois veut que chaque serveur soit utilisé de façon optimale : pas de serveur surchargé pendant que l'autre est sous-utilisé, et un site toujours disponible si l'un des deux tombe.",

    solution: "Un serveur SRVHAPROXY (Debian 13, HAProxy 3.0) est placé devant les deux serveurs web. Il est relié au réseau des clients (192.168.60.4) et à un réseau privé HA (10.0.0.0/24) où SRVWEB1 (10.0.0.2) et SRVWEB2 (10.0.0.3) sont isolés. HAProxy répartit les requêtes HTTP entre eux en round robin, les deux serveurs fonctionnant désormais en actif/actif, et vérifie leur état avec le paramètre check. Une page de statistiques protégée par mot de passe permet de superviser le tout.",

    outils: ["Debian 13 Trixie", "HAProxy 3.0", "Apache 2", "VMware Workstation", "curl", "systemctl", "Page de statistiques HAProxy"],

    resultats: [
      "Répartition parfaitement égale : 244 requêtes pour chacun des deux serveurs, sur 488.",
      "Arrêt d'Apache sur SRVWEB1 détecté en quelques secondes ; le site reste servi par SRVWEB2.",
      "Comparaison documentée avec le TP n°3 : HAProxy utilise les deux serveurs et vérifie le service web lui-même, pas seulement la machine."
    ],

    appris: "La répartition de charge règle un problème que le cluster actif/passif laissait entier : le serveur de secours inutilisé. Mais elle déplace le point de défaillance : SRVHAPROXY est lui-même unique, et s'il tombe tout s'arrête. La suite logique est de le doubler avec Keepalived."
    ,    referentiel: [
      "Installer et configurer des éléments d'infrastructure",
      "Déployer une solution d'infrastructure",
      "Administrer un système",
      "Automatiser des tâches d'administration",
      "Tester l'intégration et l'acceptation d'une solution d'infrastructure",
      "Rédiger ou mettre à jour la documentation technique d'une solution d'infrastructure"
    ],

    illustration: {
      fichier: "assets/img/schema-tp4-infrastructure.png",
      vignette: "assets/img/vignette-tp4.jpg",
      largeur: 1267, hauteur: 742,
      alt: "Schéma de l'infrastructure : deux postes clients reliés par un switch LAN au serveur srvhaproxy, lui-même relié par un second switch, le réseau HA, à deux serveurs web srvweb1 et srvweb2 en cluster actif/actif, avec leurs adresses IP.",
      legende: "Architecture demandée par l'énoncé (Debian 12 prévu, Debian 13 utilisé). Les écarts sont détaillés dans la documentation, section 3.1."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp4-bloc3.pdf",
      poids: "1 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp4-haproxy.pdf",
      pages: 33,
      poids: "1,3 Mo",
      resume: "Rapport de réalisation et guide technique : étapes pas à pas, difficultés rencontrées, limites et perspectives, aide-mémoire des commandes."
    }
  }
  ,
  /* ======================================================================
     TP n°2 — TrueNAS (Bloc 3). Contenu tire de la documentation, section
     par section : rien n'est ajoute qui n'y figure pas.
     ====================================================================== */
  {
    id: "truenas-sauvegarde",
    titre: "Sauvegarde et RAID avec TrueNAS pour la mairie des Abymes",
    sousTitre: "TP n°2 — Bloc 3, Cybersécurité des services informatiques",
    periode: "Octobre 2026",
    tags: ["TrueNAS CORE", "RAID 1 et RAID 5", "rsync", "SSH", "cron", "SMB 3", "VMware"],

    contexte: "La mairie des Abymes dispose de cinq serveurs physiques de virtualisation, qui hébergent chacun deux à quatre serveurs virtuels (données, DNS, messagerie, FTP, DHCP, contrôleur de domaine Active Directory). M. Laurent, responsable de l'équipe technique, veut mettre en place une solution de sauvegarde des données sans investir dans un équipement matériel.",

    probleme: "Les données des services doivent être sauvegardées régulièrement, avec un logiciel libre, sur un stockage qui supporte la panne d'un disque, et rester accessibles aux seuls comptes autorisés.",

    solution: "Un serveur de stockage TrueNAS CORE 13.0-U5.3, nommé srvnas, est installé sur une machine virtuelle sous VMware. Il héberge un pool RAID 1 (miroir) et un pool RAID 5 (RAIDZ1), avec un dataset Sauvegardes partagé en SMB 3 et réservé à un compte dédié, truenas_admin. Depuis le contrôleur de domaine srvad (Windows Server 2025), un script shell planifié par cron copie les dossiers des services vers srvnas toutes les cinq minutes avec rsync, par une liaison SSH authentifiée par clé, sans mot de passe. Les deux dispositifs RAID sont éprouvés par des pannes simulées : retrait d'un disque, accès aux données, remplacement, reconstruction.",

    outils: ["TrueNAS CORE 13.0-U5.3", "ZFS (RAID 1, RAIDZ1)", "SMB 3", "rsync", "SSH", "cron", "Cygwin", "Windows Server 2025", "VMware Workstation"],

    resultats: [
      "Sauvegarde automatique toutes les cinq minutes depuis srvad, par SSH avec clé, sans mot de passe ; chaque partage de sauvegarde n'est accessible qu'à un compte dédié.",
      "RAID 1 et RAID 5 testés par la panne simulée d'un disque : aucune perte de données ni coupure d'accès, et le disque remplacé est reconstruit sans erreur.",
      "Hors énoncé : srvnas intégré à l'Active Directory de la mairie, puis site web sauvegardé et restauré après la disparition de sa page d'accueil.",
      "Limites relevées dans le rapport : un RAID ne remplace pas une copie externalisée, et SMART n'est pas exploitable sur des disques virtuels."
    ],

    appris: "Un RAID protège d'une panne de disque, pas d'un sinistre : les sauvegardes restent dans la même infrastructure que les données d'origine, et rsync sans historique remplace une version saine par une version corrompue à la sauvegarde suivante. Les pistes que j'ai notées sont les instantanés ZFS, la réplication vers un second NAS et la supervision. J'ai aussi retenu que les blocages venaient souvent d'un détail : une zone DNS inversée mal nommée, des disques virtuels sans numéro de série, ou un chemin source erroné.",

    referentiel: [
      "Installer et configurer des éléments d'infrastructure",
      "Déployer une solution d'infrastructure",
      "Administrer un système",
      "Administrer sur site et à distance des éléments d'une infrastructure",
      "Automatiser des tâches d'administration",
      "Tester l'intégration et l'acceptation d'une solution d'infrastructure",
      "Rédiger ou mettre à jour la documentation technique d'une solution d'infrastructure"
    ],

    illustration: {
      fichier: "assets/img/schema-tp2-infrastructure.png",
      vignette: "assets/img/vignette-tp2.jpg",
      largeur: 2800, hauteur: 1920,
      alt: "Schéma de l'infrastructure : Internet est relié à une passerelle par défaut 192.168.60.1, elle-même reliée à un commutateur virtuel VMware (segment LAN TP2, réseau 192.168.60.0/24, domaine DNS ville-abymes.fr). Ce commutateur relie poste0 sous Windows 11 (adresse en DHCP), srvad sous Windows Server 2025 (192.168.60.2, AD DS, DNS, DHCP, GPO, Cygwin avec ssh, rsync et cron), srvnas sous TrueNAS CORE 13.0-U5.3 (192.168.60.3, pools RAID 1 et RAID 5, SMB v3 et SSH) et srvweb sous Debian avec Apache 2.4.69 (192.168.60.4). srvad et srvweb sauvegardent vers srvnas par SSH et rsync sur TCP 22 ; poste0 accède à srvnas en SMB (TCP 445) et par l'interface web (TCP 80/443). srvnagios (192.168.60.5) figure en pointillés : prévu au Document 2, hors périmètre du TP.",
      legende: "Schéma du rapport (figure 1). Les écarts avec l'énoncé (noms de disques, systèmes, mémoire) sont détaillés dans la documentation, section 3.2."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp2-bloc3.pdf",
      poids: "1,4 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp2-truenas.pdf",
      pages: 113,
      poids: "6,7 Mo",
      resume: "Rapport de réalisation et guide pas à pas en 14 étapes : captures commentées, difficultés rencontrées, exploitation et maintenance, aide-mémoire des commandes, glossaire et annexe des fichiers de configuration."
    }
  },

  /* ======================================================================
     TP n°7 — SSL/TLS sur Apache 2 (Bloc 3). Contenu tire de la documentation,
     section par section : rien n'est ajoute qui n'y figure pas.
     ====================================================================== */
  {
    id: "ssl-tls-apache",
    titre: "Sécurisation d'un site web Apache avec SSL/TLS",
    sousTitre: "TP n°7 — Bloc 3, Sécurité des serveurs et des systèmes",
    periode: "Novembre 2026",
    tags: ["Debian 13", "Apache 2", "SSL/TLS", "OpenSSL", "Wireshark", "BIND9", "VMware"],

    contexte: "L'entreprise Les Jardins de Saint-Eloi veut sécuriser les échanges entre son site web et ses clients internautes. Elle a confié le projet à l'ESN C2I Caraïbes, implantée en Guadeloupe et en Martinique, et je suis stagiaire auprès du développeur chargé de la mission. La réalisation s'est faite sur une maquette entièrement virtuelle : un serveur Debian 13 (SRVWEB1) et un poste client Windows 11, reliés par un segment réseau isolé, avec une carte NAT pour l'accès à Internet.",

    probleme: "En HTTP, les pages circulent en clair entre le navigateur et le serveur : quiconque capte le trafic peut les lire. Le site doit être servi en HTTPS, avec un certificat, et le chiffrement doit être prouvé par une capture du trafic, pas seulement affirmé.",

    solution: "Sur le serveur, deux cartes réseau (ens33 en DHCP sur le réseau NAT, ens37 en adresse fixe 192.168.60.14/24 sur le segment LAN) et un serveur DNS BIND9 qui résout srvlinux et www dans la zone jardinssteloi.fr. Avec Wireshark 4.4.9 sur le poste client, je capture d'abord le trafic HTTP, où la requête et la réponse se lisent en clair. Je génère ensuite avec OpenSSL une clé privée et un certificat x509 auto-signé valable 365 jours, puis je configure Apache 2 : module ssl, site HTTPS sur le port 443, clé en droits 600. Une seconde capture, sur le port 443, montre le même échange chiffré.",

    outils: ["Debian 13 Trixie", "Apache 2", "OpenSSL 3.5", "BIND9", "Wireshark 4.4.9", "Windows 11", "VMware Workstation", "SSH"],

    resultats: [
      "Trafic HTTP prouvé lisible en clair : la requête (paquet 1246) et la réponse (paquet 1248) se lisent dans Wireshark.",
      "Certificat x509 auto-signé (365 jours) et clé privée en droits 600 ; Apache 2 sert le site en HTTPS sur le port 443.",
      "Capture sur le port 443 : TLS 1.3, contenu affiché « Encrypted Application Data », et aucun paquet HTTP parmi les 130 capturés.",
      "Recette de 17 tests : 16 conformes, 1 non prouvé (la mise à jour des paquets, faute de capture). Le navigateur signale le certificat comme non fiable (NET::ERR_CERT_AUTHORITY_INVALID), ce qui est le comportement attendu d'un certificat auto-signé.",
      "Limites relevées dans le rapport : un certificat auto-signé ne garantit pas l'identité du serveur, et le port 80 reste ouvert sans redirection."
    ],

    appris: "Chiffrer ne suffit pas à prouver qui est le serveur : un certificat auto-signé protège la lecture des échanges, pas l'identité du site, et un site public demande un certificat délivré par une autorité reconnue. J'ai aussi appris qu'en TLS 1.3 le certificat est lui-même chiffré, donc invisible dans Wireshark : il faut l'afficher depuis le navigateur ou avec openssl x509. Enfin, l'énoncé contenait des écarts avec la réalité (Debian Bookworm et Trixie mélangés, un site recopié d'un autre TP, des tirets typographiques qui cassent la commande openssl) : l'environnement réel fait foi, et je l'ai documenté. Les pistes que je n'ai pas appliquées sont un certificat d'autorité reconnue, l'extension subjectAltName, et la redirection du port 80 vers le 443 avec HSTS.",

    referentiel: [
      "Installer et configurer des éléments d'infrastructure",
      "Déployer une solution d'infrastructure",
      "Administrer un système",
      "Tester l'intégration et l'acceptation d'une solution d'infrastructure",
      "Rédiger ou mettre à jour la documentation technique et utilisateur d'une solution d'infrastructure"
    ],

    illustration: {
      fichier: "assets/img/schema-tp7-infrastructure.png",
      vignette: "assets/img/vignette-tp7.jpg",
      largeur: 2800, hauteur: 1660,
      alt: "Schéma de la maquette : le poste client Windows 11 (Wireshark 4.4.9, carte Ethernet1, 192.168.60.50) est relié par le segment LAN VMware 192.168.60.0/24 au serveur SRVWEB1 sous Debian 13 (carte ens37 en 192.168.60.14, Apache 2 sur les ports 80 et 443, BIND 9 sur le port 53, SSH sur le port 22). La carte ens33 du serveur, en DHCP (192.168.223.164), mène au réseau NAT de VMware et à Internet. Un encadré rappelle les flux : HTTP sur le port 80, lisible en clair ; HTTPS sur le port 443, chiffré en TLS 1.3 ; DNS sur le port 53 ; SSH sur le port 22 pour l'administration.",
      legende: "Schéma de la figure 1 du rapport (plan d'adressage et matrice de flux, sections 3.2 et 3.3). Les écarts avec l'énoncé (maquette entièrement virtuelle, Debian 13, nom d'hôte SRVWEB1) sont détaillés dans la documentation, section 3.1."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp7-bloc3.pdf",
      poids: "0,9 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp7-ssl-tls.pdf",
      pages: 68,
      poids: "2,9 Mo",
      resume: "Rapport de réalisation et guide pas à pas : captures Wireshark commentées, tableau de recette de 17 tests, difficultés rencontrées, exploitation et maintenance, aide-mémoire des commandes, glossaire et annexe des fichiers de configuration."
    }
  },

  /* ======================================================================
     TP n°8 — Supervision avec Nagios (Bloc 2). Contenu tire de la
     documentation, section par section : rien n'est ajoute qui n'y figure pas.
     ====================================================================== */
  {
    id: "nagios-supervision",
    titre: "Supervision de serveurs avec Nagios pour la mairie des Abymes",
    sousTitre: "TP n°8 — Bloc 2, Administration des systèmes",
    periode: "Novembre 2026",
    tags: ["Nagios Core 4.5.11", "NSClient++", "check_nt", "Debian 13", "Apache 2", "Windows Server", "VMware"],

    contexte: "M. Laurent, responsable du service informatique de la ville des Abymes, veut une solution de supervision pour être alerté en cas d'incident. Un serveur de supervision, SRVNAGIOS, est installé puis configuré pour surveiller SRVAD, le contrôleur de domaine Active Directory et serveur DNS de la ville. La réalisation s'est faite sur une maquette de deux machines virtuelles, SRVNAGIOS sous Debian et SRVAD sous Windows Server, sur le réseau 192.168.60.0/24.",

    probleme: "Le service informatique veut connaître en continu l'état de ses serveurs et être prévenu quand quelque chose ne va plus. Il faut un serveur qui interroge automatiquement SRVAD, sans autre intervention sur le serveur surveillé que l'installation d'un agent, et qui signale un état anormal selon des seuils d'alerte.",

    solution: "Sur SRVNAGIOS (Debian Trixie 13, 192.168.60.5), j'installe Nagios Core 4.5.11 et ses plugins depuis les sources, avec son interface web servie par Apache 2 et protégée par mot de passe. Sur SRVAD, je déploie l'agent NSClient++ 0.5.2.41, protégé par un mot de passe et par une règle de pare-feu Windows qui n'accepte que l'adresse de SRVNAGIOS. SRVNAGIOS l'interroge avec la sonde check_nt sur le port 12489. Je déclare ensuite l'hôte srvad et quatre services : temps de fonctionnement, charge CPU, mémoire vive et espace disque de C:, avec des seuils d'alerte à 80 ou 85 % (warning) et 90 % (critical).",

    outils: ["Nagios Core 4.5.11", "Nagios Plugins 2.4.12", "NSClient++ 0.5.2.41", "check_nt", "Debian 13 Trixie", "Apache 2", "Windows Server", "Pare-feu Windows", "VMware Workstation Pro"],

    resultats: [
      "L'hôte srvad est UP et les 12 services supervisés sont OK : 8 pour le serveur de supervision lui-même et 4 pour SRVAD.",
      "Test d'alerte : l'arrêt de l'agent (net stop nscp) fait passer les 4 services de SRVAD en CRITICAL, avec « connexion refusée » ; après redémarrage de l'agent, ils reviennent tous à OK.",
      "Agent sécurisé : il n'accepte que l'adresse de SRVNAGIOS et exige un mot de passe ; l'interface web de Nagios est elle aussi protégée par mot de passe.",
      "Une difficulté diagnostiquée et corrigée : les services restaient en UNKNOWN « Invalid password » parce que l'option -s manquait dans la commande check_nt de commands.cfg ; après correction, la vérification nagios -v affiche 0 erreur.",
      "Limites relevées dans le rapport : seul SRVAD est supervisé (SRVWEB ne l'est pas) et les notifications par courriel ne sont pas encore configurées."
    ],

    appris: "La supervision tient à un accord entre les deux côtés : le mot de passe doit être identique dans nsclient.ini et dans commands.cfg, le module CheckDisk doit être activé pour que le disque remonte une valeur, et un oubli de make install suffit à rendre la sonde introuvable. J'ai aussi retenu qu'un test d'alerte vaut mieux qu'un écran tout vert : c'est l'arrêt volontaire de l'agent qui prouve que la panne est détectée, puis que le retour à la normale l'est aussi. L'énoncé contenait des valeurs génériques (192.168.X.2) et des coquilles (/etc/apche2, CheckSytem) que j'ai corrigées et signalées. La suite logique est de superviser SRVWEB par NRPE, de configurer les notifications par courriel et de suivre des services applicatifs.",

    referentiel: [
      "Installer et configurer une solution de disponibilité d'un serveur",
      "Administrer un système",
      "Contrôler et améliorer les performances d'un système",
      "Mettre à disposition un service informatique (supervision)",
      "Sécuriser un serveur et une solution d'accès (pare-feu, authentification)",
      "Valider et documenter une solution"
    ],

    illustration: {
      fichier: "assets/img/schema-tp8-infrastructure.png",
      vignette: "assets/img/vignette-tp8.jpg",
      largeur: 2800, hauteur: 1760,
      alt: "Schéma de la maquette : le serveur de supervision SRVNAGIOS (Debian Trixie 13, 192.168.60.5, Nagios Core 4.5.11, Nagios Plugins 2.4.12 et interface web Apache 2) et le serveur supervisé SRVAD (Windows Server avec Active Directory et DNS, 192.168.60.2, NSClient++ 0.5.2.41, pare-feu limité à SRVNAGIOS, mot de passe exigé) sont reliés par le segment LAN 192.168.60.0/24, de passerelle 192.168.60.1. Trois flux partent de SRVNAGIOS vers SRVAD : la sonde check_nt sur le port TCP 12489, un ping ICMP qui donne l'état UP, et NRPE sur le port 5666, activé mais non utilisé. Un poste d'administration ouvre l'interface web de SRVNAGIOS sur le port 80. Chaque machine a une carte NAT pour l'accès à Internet. Un encadré liste les quatre services supervisés et leurs seuils : temps de fonctionnement sans seuil, charge CPU et mémoire vive à 80 et 90 %, disque C: à 85 et 90 %.",
      legende: "Schéma de la figure 1 du rapport (plan d'adressage, matrice de flux et services supervisés, sections 3.3, 3.4 et 4.5). Le périmètre se limite à SRVAD : le serveur SRVWEB cité dans l'énoncé n'est pas supervisé. Les écarts avec l'énoncé sont détaillés dans la documentation, section 3.1."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp8-bloc2.pdf",
      poids: "0,9 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp8-nagios.pdf",
      pages: 42,
      poids: "1,8 Mo",
      resume: "Rapport de réalisation et guide pas à pas : captures commentées, tableau des services et seuils, test d'alerte, difficultés rencontrées, exploitation et maintenance, aide-mémoire des commandes et glossaire."
    }
  },

  /* ======================================================================
     TP n°8 Bis — Supervision d'un serveur web avec Nagios et NRPE (Bloc 2).
     Contenu tire de la documentation (version 1.0 du 10/12/2026), section
     par section : rien n'est ajoute qui n'y figure pas.
     ====================================================================== */
  {
    id: "nagios-nrpe-srvweb",
    titre: "Supervision d'un serveur web Apache 2 avec Nagios et NRPE",
    sousTitre: "TP n°8 Bis — Bloc 2, Administration des systèmes",
    periode: "Décembre 2026",
    tags: ["Nagios Core 4.5.11", "NRPE 4.1.0", "check_nrpe", "Plugins Nagios 2.4.12", "Debian 13", "Apache 2", "VMware"],

    contexte: "Suite du TP n°8 pour la mairie des Abymes : le serveur de supervision SRVNAGIOS (Nagios Core) doit maintenant surveiller un serveur Linux, SRVWEB, qui héberge le site web de la ville sous Apache 2. La réalisation s'est faite sur une maquette de deux machines virtuelles Debian 13 sur le réseau 192.168.60.0/24 (SRVWEB en 192.168.60.4, SRVNAGIOS en 192.168.60.5), consultée depuis un poste Windows 11.",

    probleme: "Contrairement à Windows Server, qui se supervise avec NSClient++, un serveur Linux demande un autre agent. Il faut un moyen d'exécuter à distance des contrôles sur SRVWEB (utilisateurs connectés, disque, charge CPU, mémoire, processus Apache2, service HTTP) et de régler leurs seuils depuis Nagios, sans retoucher la configuration du serveur à chaque changement.",

    solution: "Sur SRVWEB (192.168.60.4), je compile et installe depuis les sources l'agent NRPE 4.1.0, avec l'option --enable-command-args, et les plugins Nagios 2.4.12, puis je limite l'agent à 127.0.0.1 et à l'adresse de SRVNAGIOS (allowed_hosts). Sur SRVNAGIOS (192.168.60.5), j'installe NRPE pour disposer de check_nrpe et je vérifie la liaison TCP 5666. Je déclare ensuite la commande check_nrpe, l'hôte srvweb et le groupe d'hôtes. Les plugins de base ne fournissent ni check_mem ni la charge CPU en pourcentage : j'écris deux petits scripts, check_cpu.sh et check_mem.sh, et j'utilise check_uptime, check_procs et check_http pour le reste. Les seuils sont passés en arguments depuis srvweb.cfg.",

    outils: ["Nagios Core 4.5.11", "NRPE 4.1.0", "check_nrpe", "Plugins Nagios 2.4.12", "Scripts shell check_cpu.sh et check_mem.sh", "Debian 13 Trixie", "Apache 2", "systemd", "VMware Workstation Pro"],

    resultats: [
      "L'hôte srvweb est UP (ping sans perte) et ses 7 services sont OK : utilisateurs connectés, disque, uptime, charge CPU, mémoire, processus Apache2 et service HTTP sur le port 80 ; Nagios affiche 19 services au total.",
      "Liaison NRPE prouvée de bout en bout : check_nrpe renvoie « NRPE v4.1.0 » en local sur chaque serveur puis de SRVNAGIOS vers SRVWEB.",
      "Configuration validée avant chaque redémarrage : nagios -v affiche 0 warning et 0 error (19 services vérifiés).",
      "Quatre difficultés diagnostiquées et corrigées : disque en UNKNOWN car commande non définie, disque /dev/hda1 introuvable (le disque de SRVWEB est sda), commande renommée par erreur en check_sda1 par un sed trop large, et paramètre -a envoyé vide, corrigé en passant les seuils en arguments (check_hda1!20%!10%).",
      "Limites relevées dans le rapport : les notifications par courriel ne sont pas configurées, l'hôte srvad défini dans Nagios est hors périmètre et reste en erreur, et seul le port 80 est supervisé (le port 8080 de l'énoncé n'est pas en écoute)."
    ],

    appris: "NRPE doit être compilé avec --enable-command-args et dont_blame_nrpe doit valoir 1 pour que Nagios puisse transmettre des seuils ; la contrepartie est de garder allowed_hosts limité aux machines de confiance. J'ai aussi retenu qu'avec la commande check_nrpe de l'énoncé, chaque contrôle doit recevoir au moins un argument, sinon le paramètre -a vide fait passer le service en UNKNOWN. Enfin, tester chaque contrôle à la main avec check_nrpe, puis lancer nagios -v avant tout redémarrage, évite de chercher la panne dans l'interface. Les pistes suivantes sont les notifications par courriel, la supervision de SRVAD et de nouveaux contrôles (swap, charge moyenne, services réseau).",

    referentiel: [
      "Installer et configurer une solution de disponibilité d'un serveur",
      "Administrer un système",
      "Contrôler et améliorer les performances d'un système",
      "Mettre à disposition un service informatique (supervision)",
      "Valider et documenter une solution"
    ],

    illustration: {
      fichier: "assets/img/schema-tp8bis-infrastructure.png",
      vignette: "assets/img/vignette-tp8bis.jpg",
      largeur: 2800, hauteur: 1840,
      alt: "Schéma réseau du TP n°8 Bis : deux réseaux, le réseau NAT VMware 192.168.189.0/24 relié à Internet pour les téléchargements, et le segment LAN VMware 192.168.60.0/24, réseau de supervision. SRVNAGIOS (Nagios Core 4.5.11 et NRPE 4.1.0, Debian 13) a les adresses 192.168.189.128 sur ens33 et 192.168.60.5 sur ens37. SRVWEB (Apache 2 et agent NRPE 4.1.0, Debian 13) a les adresses 192.168.189.129 sur ens33 et 192.168.60.4 sur ens37. Trois flux partent de SRVNAGIOS vers SRVWEB : NRPE sur TCP 5666 (flèche rouge), ping ICMP pour l'état UP (flèche bleue) et HTTP sur TCP 80 pour le service HTTP (flèche grise). Le client Windows 11 (192.168.60.50, navigateur Edge) ouvre l'interface web de SRVNAGIOS en HTTP 80. SRVAD (192.168.60.2) est figuré en pointillés : hors TP, non joignable. Un encadré liste les sept services supervisés de SRVWEB et leurs seuils : utilisateurs (warning à 2, critical à 3), disque (20 % et 10 % d'espace libre), uptime (5 et 1 minutes), charge CPU et mémoire (80 et 90 %), processus Apache2 (critical si aucun) et service HTTP sans seuil.",
      legende: "Schéma d'après le rapport (plan d'adressage, matrice de flux et services supervisés, sections 3.2 à 3.4 et 4.5). Le périmètre se limite à SRVWEB : SRVAD figure en pointillés car il est hors du TP."
    },

    enonce: {
      fichier: "assets/docs/enonce-tp8bis-bloc2.pdf",
      poids: "1,1 Mo"
    },

    document: {
      fichier: "assets/docs/documentation-technique-tp8bis-nagios-nrpe.pdf",
      pages: 70,
      poids: "3,7 Mo",
      resume: "Rapport de réalisation et guide pas à pas : 54 figures commentées, tableaux des flux et des services supervisés, tests et validation, difficultés rencontrées, exploitation et maintenance, aide-mémoire des commandes, glossaire et annexes (srvweb.cfg, commands.cfg, nrpe.cfg, scripts check_cpu.sh et check_mem.sh)."
    }
  }

];

// --------------------------------------------------------------------------
// POUR AJOUTER UN QUATRIÈME PROJET
// --------------------------------------------------------------------------
// 1. Dans la liste PROJETS ci-dessus, ajoute une virgule après la dernière
//    accolade fermante  }  (celle juste avant le crochet  ]  ).
// 2. Copie-colle le bloc ci-dessous en enlevant les  //  de chaque ligne.
// 3. Enregistre, rafraîchis la page. C'est fini.
//
// Ce projet-là est déjà prêt si tu veux l'activer un jour : c'est ton TP n°6
// et n°7, le seul où tu as manipulé du vrai matériel réseau.
//
//   {
//     id: "saint-eloi",
//     titre: "Hébergement web et DNS — Les Jardins de Saint-Éloi",
//     sousTitre: "TP n°6 et n°7, Bloc 1",
//     periode: "2026",
//     tags: ["Apache 2", "Bind9", "Switch Cisco"],
//     contexte: "Une entreprise guadeloupéenne de vente de fleurs exotiques et de produits locaux, qui veut vendre en ligne dans toute la France via une ESN locale.",
//     probleme: "L'application web existait, mais rien pour l'héberger ni pour la rendre accessible par un nom de domaine.",
//     solution: "J'ai déployé un serveur web Apache 2 sur Debian 12 sans interface graphique, puis un serveur DNS Bind9 avec ses zones directe et inversée pour que le site réponde à un nom plutôt qu'à une adresse IP. L'ensemble tourne sur une infrastructure physique réelle : deux postes reliés par un switch Cisco SG 300-10 et du câblage RJ45.",
//     outils: ["Debian 12 Bookworm", "Apache 2", "Bind9", "Switch Cisco SG 300-10", "VirtualBox"],
//     resultats: ["TODO: à chiffrer"],
//     appris: "TODO: à compléter"
//   }


/* ==========================================================================
   5. PARCOURS — frise chronologique
   --------------------------------------------------------------------------
   Ordre : du plus récent au plus ancien.
   type : "formation" | "stage" | "certification"
   ========================================================================== */

const PARCOURS = [
  {
    periode: "2026 — 2027",
    type: "formation",
    titre: "BTS SIO option SISR — 2e année",
    lieu: "LGT Baimbridge, Les Abymes",
    detail: "Solutions d'infrastructure, systèmes et réseaux."
  },
  {
    periode: "Juin — juillet 2026",
    type: "stage",
    titre: "Administrateur de réseau informatique — stage",
    lieu: "Mairie de Morne-à-l'Eau",
    /* À ENRICHIR : ajoute ce que tu as fait précisément, avec au moins un
       chiffre (postes du parc, comptes gérés, interventions traitées). Une
       phrase concrète vaut mieux que trois générales. La phrase ci-dessous
       reprend uniquement ce que ta page « À propos » dit déjà. */
    detail: "Deux mois sur site : administration du réseau et des serveurs de la collectivité, sur une infrastructure en production dont dépendent les agents au quotidien."
  },
  {
    periode: "2025 — 2026",
    type: "formation",
    titre: "BTS SIO option SISR — 1re année",
    lieu: "LGT Baimbridge, Les Abymes",
    detail: "Support système des accès utilisateurs, mise à disposition de services, administration des systèmes."
  },
  {
    periode: "Avril — mai 2024",
    type: "stage",
    titre: "Technicien en systèmes d'alarme et de sécurité — stage",
    lieu: "Câblage Système, Baie-Mahault",
    detail: "Deux mois sur site : installation, configuration et maintenance d'équipements SSIHT, câblage et raccordement de systèmes électroniques."
  },
  {
    periode: "2025",
    type: "formation",
    titre: "Baccalauréat professionnel Systèmes numériques — mention Bien",
    lieu: "Lycée Gerty Archimède",
    detail: "Option A : sûreté et sécurité des infrastructures, de l'habitat et du tertiaire. Session 2025, académie de Guadeloupe."
  }
];

/* NOTE — pourquoi l'attestation du bac n'est PAS publiée sur le site :
   le PDF Cyclades contient ta date et ta commune de naissance. Ce sont des
   données personnelles qui servent régulièrement à l'usurpation d'identité,
   et elles n'apportent rien à un recruteur. La mention et la spécialité en
   texte suffisent ; l'attestation, tu la montres en entretien. */


/* ==========================================================================
   6. CERTIFICATIONS
   --------------------------------------------------------------------------
   IMPORTANT — HONNÊTETÉ : les modules Microsoft Learn ne sont PAS des
   certifications, ce sont des modules de formation. Ils sont donc dans une
   catégorie séparée. Si un recruteur ou le jury creuse, tu es couvert.
   ========================================================================== */

/* Chaque entrée peut avoir :
     nom        → le titre exact, tel qu'il est écrit sur le certificat
     organisme  → qui l'a délivré
     date       → la date de délivrance, telle qu'inscrite sur le document
     badge      → une image CARRÉE (le badge officiel), ou "" s'il n'y en a pas
     apercu     → une image du certificat lui-même, ou ""
     fichier    → le PDF officiel à ouvrir, ou ""
     poids      → le poids du PDF, affiché sur le lien (facultatif, sois honnête)
     verif      → l'adresse publique de vérification chez l'organisme, ou ""
                  C'est la preuve la plus forte : elle vaut mieux qu'un PDF,
                  parce que le visiteur la contrôle directement à la source.
     couvre     → une ligne sur ce que le certificat atteste (facultatif)

   Toutes les images et tous les PDF sont dans assets/certifs/ */

const CERTIFICATIONS = [

  {
    categorie: "Certifications obtenues",
    intro: "Cinq certifications Cisco Networking Academy, passées en dehors des heures de cours. Chaque certificat est téléchargeable ici et porte un code de vérification Cisco.",
    items: [
      {
        nom: "Networking Basics (Notions de base sur les réseaux)",
        organisme: "Cisco Networking Academy",
        date: "4 octobre 2026",
        badge: "assets/certifs/badge-cisco-networking-basics.png",
        apercu: "",
        fichier: "assets/certifs/certificat-cisco-networking-basics.pdf",
        poids: "219 Ko",
        couvre: "Les bases des réseaux informatiques."
      },
      {
        nom: "Introduction to Cybersecurity",
        organisme: "Cisco Networking Academy",
        date: "27 mars 2026",
        badge: "assets/certifs/badge-cisco-introduction-cybersecurity.png",
        apercu: "",
        fichier: "assets/certifs/certificat-cisco-introduction-cybersecurity.pdf",
        poids: "215 Ko",
        couvre: "Menaces, vulnérabilités et bonnes pratiques de protection des données."
      },
      {
        nom: "Introduction to Packet Tracer",
        organisme: "Cisco Networking Academy",
        date: "22 décembre 2025",
        badge: "assets/certifs/badge-cisco-introduction-packet-tracer.png",
        apercu: "assets/certifs/apercu-cisco-introduction-packet-tracer.png",
        fichier: "assets/certifs/certificat-cisco-introduction-packet-tracer.pdf",
        poids: "226 Ko",
        couvre: "Construction et modification de réseaux simulés, contrôleurs réseau, objets connectés."
      },
      {
        nom: "Exploring Internet of Things with Cisco Packet Tracer",
        organisme: "Cisco Networking Academy",
        date: "28 novembre 2025",
        badge: "",
        apercu: "assets/certifs/apercu-cisco-exploring-iot.png",
        fichier: "assets/certifs/certificat-cisco-exploring-iot.pdf",
        poids: "227 Ko",
        couvre: "Simulation d'objets connectés et de réseaux domestiques intelligents."
      },
      {
        nom: "Exploring Networking with Cisco Packet Tracer",
        organisme: "Cisco Networking Academy",
        date: "29 octobre 2025",
        badge: "",
        apercu: "assets/certifs/apercu-cisco-exploring-networking.png",
        fichier: "assets/certifs/certificat-cisco-exploring-networking.pdf",
        poids: "227 Ko",
        couvre: "Conception et test de topologies réseau en environnement simulé."
      }
    ]
  },

  {
    categorie: "Intelligence artificielle : badges et certificats",
    intro: "Des parcours suivis en autonomie, hors référentiel du BTS. Les quatre titres OpenAI Academy se vérifient en ligne : chaque évaluation a été réussie avec au moins 80 %, et chaque titre est valable six mois.",
    items: [
      /* GROK — deux badges Accredible délivrés par SpaceXSI - Grok University
         (« SpaceX Super Intelligence » sur LinkedIn). Le lien de vérification
         (grokcredentials.com) fait foi. Chacun est délivré après le cours et
         un test de connaissances réussi à 80 % au moins ; ils n'expirent pas. */
      {
        nom: "Directing Agents",
        organisme: "SpaceXSI - Grok University",
        date: "18 décembre 2026",
        badge: "assets/certifs/badge-grok-directing-agents.png",
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://grokcredentials.com/3f42d451-cdd6-49c4-92c4-c848f3375eee",
        couvre: "Diriger plusieurs agents IA (Grok Build) dans un même dépôt de code : donner à chacun le contexte utile, transformer les consignes répétées en règles partagées, connecter des serveurs MCP choisis, répartir une tâche entre agents en parallèle et relire le résultat avant de l'intégrer. Test de connaissances réussi à 80 % au moins."
      },
      {
        nom: "Introduction to Grok Bot",
        organisme: "SpaceXSI - Grok University",
        date: "18 décembre 2026",
        badge: "assets/certifs/badge-grok-introduction-grok-bot.png",
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://grokcredentials.com/d23e8b82-e489-4f7f-9312-9bb10de78487",
        couvre: "Confier à un agent IA (Grok Bot) un vrai travail en plusieurs étapes : le cadrer, connecter des outils, mener la tâche jusqu'à un livrable relu, la rendre réutilisable, avec de bonnes pratiques d'approbation et de protection des secrets. Test de connaissances réussi à 80 % au moins."
      },
      /* N8N — certificat vu sur ton profil LinkedIn (Licences et
         certifications). Pas de badge officiel ni de PDF : l'adresse de
         vérification chez n8n fait foi. */
      {
        nom: "n8n Quickstart (QS101)",
        organisme: "n8n Academy",
        date: "8 décembre 2026",
        badge: "",
        apercu: "assets/certifs/apercu-n8n-quickstart.jpg",
        fichier: "",
        poids: "",
        verif: "https://learn.n8n.io/certificates/22ad6c648b7e42e081e32443b495539d",
        couvre: "Automatiser des tâches avec des flux de travail (API, filtres, calculs en JavaScript, notifications Discord), fusionner et transformer des données, gérer les erreurs avec des alertes, construire un premier agent IA qui utilise des outils."
      },
      /* ANTHROPIC — cinq titres vus sur ton profil LinkedIn (rubrique
         Licences et certifications), chacun avec son lien de verification.
         Les deux badges du 22 décembre ont leur PDF et leur image d'origine.
         Les autres visuels sont faits maison (officiel:false). */
      {
        nom: "Introduction to Claude Cowork",
        organisme: "Claude Academy (Anthropic)",
        date: "22 décembre 2026",
        badge: "",
        apercu: "assets/certifs/apercu-claude-academy-introduction-claude-cowork.png",
        fichier: "assets/certifs/certificat-claude-academy-introduction-claude-cowork.pdf",
        poids: "189 Ko",
        verif: "https://academy.claude.com/verify/e39ae59ccce6aa11bfbce7204e30f4cc",
        couvre: "Badge de réussite du cours sur Claude Cowork : confier à l'assistant un travail en plusieurs étapes sur de vrais fichiers, utiliser des extensions et des compétences, et garder le contrôle du résultat."
      },
      {
        nom: "AI Fluency for nonprofits",
        organisme: "Claude Academy (Anthropic)",
        date: "22 décembre 2026",
        badge: "",
        apercu: "assets/certifs/apercu-claude-academy-ai-fluency-nonprofits.png",
        fichier: "assets/certifs/certificat-claude-academy-ai-fluency-nonprofits.pdf",
        poids: "178 Ko",
        verif: "https://academy.claude.com/verify/0ea3fe09515439e332f145596a13dde0",
        couvre: "Badge de réussite du cours sur l'usage raisonné de l'IA dans une association : bien déléguer une tâche, vérifier les réponses, protéger les données."
      },
      {
        nom: "Claude Code 101 (badge Claude Academy)",
        organisme: "Claude Academy (Anthropic)",
        date: "21 novembre 2026",
        badge: "assets/certifs/vignette-claude-academy-claude-code-101.svg",
        officiel: false,
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://academy.claude.com/verify/8fdb129820dd28ea5824899af4e060e5",
        couvre: "Badge de réussite du cours Claude Code 101. Le même intitulé figure plus bas avec l'attestation PDF."
      },
      {
        nom: "Building effective human-agent teams (beta)",
        organisme: "Claude Academy (Anthropic)",
        date: "21 novembre 2026",
        badge: "assets/certifs/vignette-claude-academy-human-agent-teams.svg",
        officiel: false,
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://academy.claude.com/verify/aa9e328e4a51b77d3a3899125614bba0",
        couvre: "Badge de réussite du cours sur la constitution d'équipes efficaces entre personnes et agents IA, en version bêta."
      },
      {
        nom: "Claude 101",
        organisme: "Anthropic",
        date: "novembre 2026",
        badge: "assets/certifs/vignette-anthropic-claude-101.svg",
        officiel: false,
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://verify.skilljar.com/c/hkutdmzs6ehc",
        couvre: "Certificat de réussite du cours Claude 101, délivré via Skilljar."
      },
      /* OPENAI ACADEMY — le parcours « Apply AI at Work » : trois cours, chacun
         avec son badge, puis un certificat de fin de parcours. Les quatre
         titres viennent de ton portefeuille public (champ openaiAcademy, en
         haut de ce fichier). ATTENTION : ils expirent six mois après leur
         délivrance. La date de fin est écrite sur chaque carte : passé cette
         date, repasse l'évaluation ou retire la carte. */
      {
        nom: "Apply AI at Work Pathway Completion",
        organisme: "OpenAI Academy",
        date: "20 novembre 2026",
        badge: "",
        apercu: "assets/certifs/apercu-openai-apply-ai-at-work.png",
        fichier: "",
        poids: "",
        verif: "https://oaiacademy.credential.net/81be200d-8fbf-4c5c-8c3a-594b3d5fb4fc",
        couvre: "Certificat de fin de parcours : les trois cours AI Foundations, Applied AI Foundations et Agents and Workflows terminés. Identifiant 201095564, valable jusqu'au 20 mai 2027."
      },
      {
        nom: "Agents and Workflows",
        organisme: "OpenAI Academy",
        date: "20 novembre 2026",
        badge: "assets/certifs/badge-openai-agents-and-workflows.png",
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://oaiacademy.credential.net/3e929eb8-a895-4d2e-aec0-c44f51b49601",
        couvre: "Diriger un agent IA sur un travail structuré : cadrer la tâche, fournir le contexte, vérifier le résultat, améliorer la méthode. Valable jusqu'au 20 mai 2027."
      },
      {
        nom: "Applied AI Foundations",
        organisme: "OpenAI Academy",
        date: "19 novembre 2026",
        badge: "assets/certifs/badge-openai-applied-ai-foundations.png",
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://oaiacademy.credential.net/f8904035-e83d-4bca-acac-20889eaf4828",
        couvre: "Transformer une tâche récurrente en méthode de travail réutilisable : découpage en étapes, choix des outils, points de contrôle. Valable jusqu'au 19 mai 2027."
      },
      {
        /* Deux preuves pour ce cours : le certificat en PDF (cours terminé le
           6 septembre) et le badge numérique vérifiable en ligne (délivré le
           16 septembre). Le PDF porte lui-même son adresse de vérification. */
        nom: "AI Foundations",
        organisme: "OpenAI Academy",
        date: "6 septembre 2026",
        badge: "assets/certifs/badge-openai-ai-foundations.png",
        apercu: "assets/certifs/apercu-openai-ai-foundations.png",
        fichier: "assets/certifs/certificat-openai-ai-foundations.pdf",
        poids: "697 Ko",
        verif: "https://oaiacademy.credential.net/b896b9f0-1a2b-4de2-9129-f42ef5f867bf",
        couvre: "Fondamentaux de l'IA et des grands modèles de langage : consignes claires, contexte, évaluation des réponses, usage responsable. Badge délivré le 16 septembre 2026, valable jusqu'au 16 mars 2027."
      },
      {
        /* Claude Academy ne propose aucun fichier à télécharger : le badge
           n'existe que sous forme de page web. L'adresse de vérification EST
           la preuve, et elle vaut mieux qu'un PDF — n'importe qui la contrôle
           directement chez Anthropic, sans avoir à me croire. */
        nom: "AI Fluency: Framework & Foundations",
        organisme: "Claude Academy (Anthropic)",
        date: "4 septembre 2026",
        badge: "assets/certifs/vignette-claude-academy-ai-fluency-framework.svg",
        /* Visuel maison, pas un badge d organisme : l organisme n en
           delivre aucun. officiel:false l exclut du compteur et change
           son texte alternatif. */
        officiel: false,
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://academy.claude.com/verify/960cf75705ecc347c5616a5af7dc03fa",
        couvre: "Cadre et fondamentaux d'un usage raisonné de l'intelligence artificielle. Cours de 14 leçons et un quiz."
      },
      {
        nom: "Introduction à l'IA responsable",
        organisme: "Google Skills",
        date: "3 mai 2026",
        badge: "assets/certifs/badge-google-introduction-responsible-ai.png",
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://www.skills.google/public_profiles/92348b2c-c3c6-48b8-985e-c905e840d7e4",
        couvre: "Principes d'usage responsable de l'intelligence artificielle."
      },
      {
        nom: "Présentation de l'IA générative",
        organisme: "Google Skills",
        date: "7 mai 2026",
        badge: "assets/certifs/badge-google-presentation-ia-generative.png",
        apercu: "",
        fichier: "",
        poids: "",
        verif: "https://www.skills.google/public_profiles/92348b2c-c3c6-48b8-985e-c905e840d7e4",
        couvre: "Parcours Google Skills sur les fondamentaux de l'IA générative."
      },
      {
        nom: "AI Fluency for Students",
        organisme: "Anthropic",
        date: "2026",
        badge: "assets/certifs/vignette-anthropic-ai-fluency-students.svg",
        /* Visuel maison, pas un badge d organisme : l organisme n en
           delivre aucun. officiel:false l exclut du compteur et change
           son texte alternatif. */
        officiel: false,
        apercu: "",
        fichier: "assets/certifs/attestation-anthropic-1.pdf",
        poids: "148 Ko",
        couvre: "Usage raisonné des assistants d'intelligence artificielle dans le travail d'étudiant."
      },
      {
        nom: "Claude Code 101",
        organisme: "Anthropic",
        date: "2026",
        badge: "assets/certifs/vignette-anthropic-claude-code-101.svg",
        /* Visuel maison, pas un badge d organisme : l organisme n en
           delivre aucun. officiel:false l exclut du compteur et change
           son texte alternatif. */
        officiel: false,
        apercu: "",
        fichier: "assets/certifs/attestation-anthropic-2.pdf",
        poids: "96 Ko",
        couvre: "Prise en main de l'assistant de développement Claude Code en ligne de commande."
      }
    ]
  },

  {
    categorie: "Modules Microsoft Learn",
    /* IMPORTANT — HONNÊTETÉ : ce ne sont PAS des certifications, ce sont des
       modules de formation terminés. Ils ont leur propre catégorie pour que
       la distinction soit évidente. Ne les mélange jamais avec les Cisco.

       Les badges et les dates viennent de ton profil public Microsoft Learn :
       https://learn.microsoft.com/fr-fr/users/stylegarraway-1927/
       Ce sont donc les images officielles, pas des visuels refaits. */
    intro: "Douze modules de formation terminés sur Microsoft Learn, dont un trophée de parcours. Ce ne sont pas des certifications : ils attestent d'un parcours suivi et, pour dix d'entre eux, d'une évaluation de module réussie, pas d'un examen surveillé. Ils sont affichés à part pour que la distinction soit nette.",
    items: [
      { nom: "Présentation de l'infrastructure cloud : décrire les concepts cloud",
        organisme: "Microsoft Learn", date: "8 mars 2026",
        badge: "assets/certifs/badge-microsoft-infrastructure-cloud.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-infrastructure-cloud.pdf", poids: "434 Ko",
        couvre: "Trophée de parcours : tous les modules du parcours validés." },

      { nom: "Décrire le cloud computing",
        organisme: "Microsoft Learn", date: "8 mars 2026",
        badge: "assets/certifs/badge-microsoft-decrire-le-cloud-computing.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-decrire-le-cloud-computing.pdf", poids: "397 Ko",
        couvre: "Évaluation du module réussie." },

      { nom: "Décrire les avantages de l'utilisation des services cloud",
        organisme: "Microsoft Learn", date: "8 mars 2026",
        badge: "assets/certifs/badge-microsoft-avantages-services-cloud.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-avantages-services-cloud.pdf", poids: "395 Ko",
        couvre: "Évaluation du module réussie." },

      { nom: "Décrire les types de services cloud",
        organisme: "Microsoft Learn", date: "8 mars 2026",
        badge: "assets/certifs/badge-microsoft-types-services-cloud.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-types-services-cloud.pdf", poids: "401 Ko",
        couvre: "Évaluation du module réussie." },

      { nom: "Prise en main de FinOps",
        organisme: "Microsoft Learn", date: "8 mars 2026",
        badge: "assets/certifs/badge-microsoft-finops.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-finops.pdf", poids: "427 Ko",
        couvre: "Évaluation du module réussie." },

      { nom: "Décrire les principaux composants architecturaux d'Azure",
        organisme: "Microsoft Learn", date: "9 mars 2026",
        badge: "assets/certifs/badge-microsoft-composants-architecturaux.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-composants-architecturaux.pdf", poids: "1 Mo",
        couvre: "Évaluation du module réussie." },

      { nom: "Écrire vos premières lignes de code en C#",
        organisme: "Microsoft Learn", date: "22 mars 2026",
        badge: "assets/certifs/badge-microsoft-premieres-lignes-csharp.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-premieres-lignes-csharp.pdf", poids: "404 Ko",
        couvre: "Évaluation du module réussie." },

      { nom: "Présentation des concepts de l'IA",
        organisme: "Microsoft Learn", date: "23 mars 2026",
        badge: "assets/certifs/badge-microsoft-concepts-ia.svg",
        apercu: "", fichier: "assets/certifs/module-microsoft-concepts-ia.pdf", poids: "432 Ko",
        couvre: "Évaluation du module réussie." },

      { nom: "Stocker et récupérer des données avec des valeurs littérales et variables en C#",
        organisme: "Microsoft Learn", date: "24 mars 2026",
        badge: "assets/certifs/badge-microsoft-csharp-variables.svg",
        apercu: "", fichier: "", poids: "", verif: "https://learn.microsoft.com/fr-fr/users/stylegarraway-1927/",
        couvre: "Évaluation du module réussie." },

      { nom: "Présentation de l'IA et des agents génératifs",
        organisme: "Microsoft Learn", date: "2 mai 2026",
        badge: "assets/certifs/badge-microsoft-ia-agents-generatifs.svg",
        apercu: "", fichier: "", poids: "", verif: "https://learn.microsoft.com/fr-fr/users/stylegarraway-1927/",
        /* Ton profil n'affiche PAS « Évaluation du module réussie » pour ce
           module (ni pour le dernier de la liste) : on écrit donc seulement
           qu'il est terminé. N'écris la mention que si le profil la porte. */
        couvre: "Module terminé." },

      /* Les deux titres ci-dessous sont recopiés tels que Microsoft les
         affiche en français sur ton profil (« la langue Azure » y désigne le
         service Azure Language) : un recruteur doit retrouver le même intitulé. */
      { nom: "Analyser du texte avec la langue Azure dans Les outils Foundry",
        organisme: "Microsoft Learn", date: "15 novembre 2026",
        badge: "assets/certifs/badge-microsoft-analyser-texte-azure-language.svg",
        apercu: "", fichier: "", poids: "", verif: "https://learn.microsoft.com/fr-fr/users/stylegarraway-1927/",
        couvre: "Analyse de texte avec le service Azure Language (Foundry Tools). Évaluation du module réussie." },

      { nom: "Développer un agent d'analyse de texte avec le serveur MCP du langage Azure",
        organisme: "Microsoft Learn", date: "17 novembre 2026",
        badge: "assets/certifs/badge-microsoft-agent-analyse-texte-mcp.svg",
        apercu: "", fichier: "", poids: "", verif: "https://learn.microsoft.com/fr-fr/users/stylegarraway-1927/",
        couvre: "Agent IA relié au serveur MCP d'Azure Language : détection de langue, reconnaissance d'entités, masquage des données personnelles. Module terminé." }
    ]
  },

  {
    categorie: "Prévention et sécurité au travail",
    /* PRAP IBC — vu sur ton profil LinkedIn (Licences et certifications).
       Pas de badge ni de PDF publié : seule la formation est déclarée. */
    intro: "Une formation suivie pendant le bac professionnel, en dehors du numérique, mais utile sur tout chantier ou en salle serveur.",
    items: [
      {
        nom: "Formation PRAP IBC (Prévention des risques liés à l'activité physique)",
        organisme: "Lycée Gerty Archimède",
        date: "mai 2024",
        badge: "",
        apercu: "",
        fichier: "",
        poids: "",
        couvre: "Repérer les situations de travail à risque (manutention, postures, gestes répétés), comprendre comment le corps s'abîme et proposer des améliorations du poste. Secteur industrie, BTP et commerce."
      }
    ]
  },

  {
    categorie: "Formations AWS suivies",
    /* Ce sont de vrais certificats de fin de formation, délivrés par AWS
       Training & Certification et signés par sa directrice. Ils ne valent
       PAS l'examen CLF-C02, qui reste à passer : c'est pourquoi ils ont leur
       propre catégorie, distincte de « En préparation » juste en dessous. */
    intro: "Deux formations officielles AWS terminées en préparation de l'examen Cloud Practitioner. Ce sont des certificats de formation, pas la certification elle-même.",
    items: [
      {
        nom: "Official Practice Question Set : AWS Certified Cloud Practitioner (CLF-C02)",
        organisme: "AWS Training & Certification",
        date: "31 mars 2026",
        badge: "assets/certifs/vignette-aws-practice-question-set.svg",
        officiel: false,
        apercu: "",
        fichier: "assets/certifs/certificat-aws-practice-question-set.pdf",
        poids: "91 Ko",
        couvre: "Jeu de questions officielles d'entraînement, version française."
      },
      {
        nom: "Exam Prep Plan Overview : AWS Certified Cloud Practitioner (CLF-C02)",
        organisme: "AWS Training & Certification",
        date: "30 mars 2026",
        badge: "assets/certifs/vignette-aws-exam-prep-plan.svg",
        officiel: false,
        apercu: "",
        fichier: "assets/certifs/certificat-aws-exam-prep-plan.pdf",
        poids: "91 Ko",
        couvre: "Plan de préparation officiel à l'examen, version française."
      }
    ]
  },

  {
    categorie: "En préparation",
    intro: "L'examen lui-même n'est pas encore passé. Les deux formations préparatoires ci-dessus sont terminées, mais elles ne valent pas la certification.",
    items: [
      {
        nom: "AWS Certified Cloud Practitioner",
        organisme: "Amazon Web Services",
        date: "Révisions en cours",
        badge: "",
        apercu: "",
        fichier: "",
        poids: "",
        couvre: "Plan de révision officiel suivi et jeu de questions d'entraînement en cours."
      }
    ]
  }

];


/* ==========================================================================
   7. VEILLE TECHNOLOGIQUE
   --------------------------------------------------------------------------
   Attendue explicitement au BTS SIO, et un vrai différenciateur à l'oral.

   Pour chaque sujet :
     sujet    → le titre de la carte
     actus    → les actualités et les notions suivies. Pour chacune : titre,
                date, texte (une ou deux phrases), source (le nom du site) et
                url (la page d'origine). Pas d'actualité sans source.
     metier   → ce que le sujet change pour un technicien systèmes et réseaux
     certifs  → les titres liés au sujet, écrits EXACTEMENT comme dans
                CERTIFICATIONS. Un titre inconnu n'est pas affiché.
     sources  → les autres sites que tu consultes vraiment
     retiens  → tes mots à toi. Tant que la ligne commence par « TODO: »,
                elle reste invisible sur le site.
   ========================================================================== */

const VEILLE = [
  {
    sujet: "Cybersécurité",
    actus: [
      {
        titre: "Gemini Titanium, une IA réservée à la cyberdéfense",
        date: "16 décembre 2026",
        texte: "Google présente un modèle conçu pour trouver des failles et aider à les corriger. L'accès est limité à des partenaires vérifiés, car le même outil pourrait servir à attaquer.",
        source: "Blog Google",
        url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
      },
      {
        titre: "AWS donne une identité propre aux agents IA",
        date: "1er décembre 2026",
        texte: "Annoncé pendant re:Invent, en préversion : chaque agent ou programme reçoit sa propre identité, utilisable dans les règles d'accès IAM et visible dans les journaux.",
        source: "AWS",
        url: "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/"
      },
      {
        titre: "Zero Trust : ne plus faire confiance par défaut",
        date: "Guide de juin 2025",
        texte: "Être sur le réseau interne ne suffit plus : chaque accès est contrôlé. Pour l'ANSSI, ce modèle complète la défense en profondeur, il ne la remplace pas.",
        source: "ANSSI (PDF)",
        url: "https://cyber.gouv.fr/sites/default/files/document/anssi-fondamentaux-zero-trust-v1.0.pdf"
      },
      {
        titre: "CyberEDAntilles : former à la cybersécurité aux Antilles",
        date: "Projet régional",
        texte: "Porté par l'Université des Antilles, le projet développe les compétences en cybersécurité en Guadeloupe et en Martinique.",
        source: "Université des Antilles",
        url: "https://uapod.univ-antilles.fr/cyberedantilles/"
      }
    ],
    metier: "Appliquer vite les correctifs, donner le minimum de droits et garder les journaux : ces réflexes comptent d'autant plus que l'IA accélère la recherche de failles.",
    certifs: ["Introduction to Cybersecurity"],
    sources: ["Bulletins d'actualité du CERT-FR (cert.ssi.gouv.fr)"],
    retiens: "TODO: en deux phrases, une chose concrète apprise récemment grâce à cette veille — par exemple une faille qui t'a fait changer ta façon de configurer quelque chose."
  },
  {
    sujet: "Réseaux",
    actus: [
      {
        titre: "Ethernet à l'échelle des grands centres d'IA",
        date: "Octobre 2026",
        texte: "NVIDIA décrit un réseau Ethernet découpé en plusieurs plans parallèles : si un lien tombe, le matériel bascule le trafic sur les autres. Ce sont les résultats du constructeur lui-même.",
        source: "arXiv (article de NVIDIA)",
        url: "https://arxiv.org/abs/2605.21187"
      },
      {
        titre: "TCP : un transport fiable",
        date: "Norme RFC 9293",
        texte: "TCP établit une connexion, numérote les données et renvoie ce qui s'est perdu. Il sert au web, au courrier électronique et à SSH.",
        source: "RFC Editor",
        url: "https://www.rfc-editor.org/rfc/rfc9293"
      },
      {
        titre: "UDP : un transport rapide",
        date: "Norme RFC 768",
        texte: "UDP envoie sans connexion ni accusé de réception. Il sert aux requêtes DNS, au DHCP et à la voix, où attendre un renvoi coûterait plus cher qu'une perte.",
        source: "RFC Editor",
        url: "https://www.rfc-editor.org/rfc/rfc768"
      }
    ],
    metier: "La taille change, les principes restent : redondance, bascule automatique et choix du bon protocole se retrouvent dans un réseau d'entreprise comme dans un centre de données.",
    certifs: [
      "Networking Basics (Notions de base sur les réseaux)",
      "Introduction to Packet Tracer",
      "Exploring Networking with Cisco Packet Tracer",
      "Exploring Internet of Things with Cisco Packet Tracer"
    ],
    sources: [],
    retiens: "TODO: ce que tu en retires, avec tes mots."
  },
  {
    sujet: "Systèmes et cloud",
    actus: [
      {
        titre: "Windows Server bientôt géré dans Intune",
        date: "Novembre 2026",
        texte: "Microsoft teste la gestion des serveurs Windows dans le même outil que les postes de travail. C'est une préversion, à ne pas utiliser en production.",
        source: "Microsoft Tech Community",
        url: "https://techcommunity.microsoft.com/blog/intunecustomersuccess/manage-windows-servers-alongside-pcs-with-microsoft-intune/4572643"
      },
      {
        titre: "Data centers d'Orange et souveraineté",
        date: "Juillet 2026",
        texte: "Orange et Morrison projettent une coentreprise autour de cinq data centers en France. Orange y voit un gain de souveraineté ; le syndicat CFE-CGC Orange le conteste.",
        source: "Orange",
        url: "https://www.orange.com/en/press-release/orange-et-morrison-annoncent-un-projet-de-creation-de-coentreprise-de-data-centers-pour-renforcer-la-souverainete-numerique-de-leurope-486247-486247"
      },
      {
        titre: "Ubuntu 26.04 LTS disponible dans le cloud",
        date: "23 avril 2026",
        texte: "La nouvelle version à support long d'Ubuntu est proposée en images prêtes à l'emploi chez AWS, Microsoft Azure et Google Cloud.",
        source: "Canonical",
        url: "https://canonical.com/blog/canonical-releases-ubuntu-26-04-lts-resolute-raccoon"
      },
      {
        titre: "Kubernetes : choisir où tournent les pods",
        date: "Documentation officielle",
        texte: "Des étiquettes et des règles d'affinité placent chaque application sur le bon serveur, ou répartissent ses copies pour résister à une panne.",
        source: "Kubernetes",
        url: "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/"
      }
    ],
    metier: "Serveurs locaux et cloud se gèrent de plus en plus avec les mêmes outils. Il faut savoir où sont les données, qui les administre et combien de temps le système reçoit des correctifs.",
    certifs: [
      "Présentation de l'infrastructure cloud : décrire les concepts cloud",
      "Décrire le cloud computing",
      "Décrire les avantages de l'utilisation des services cloud",
      "Décrire les types de services cloud",
      "Décrire les principaux composants architecturaux d'Azure",
      "Prise en main de FinOps",
      "Official Practice Question Set : AWS Certified Cloud Practitioner (CLF-C02)",
      "Exam Prep Plan Overview : AWS Certified Cloud Practitioner (CLF-C02)"
    ],
    sources: [
      "AWS Skill Builder — parcours Cloud Practitioner",
      "Microsoft Learn — parcours infrastructure cloud"
    ],
    retiens: "TODO: pourquoi tu suis ce sujet, et ce que ça change concrètement pour un administrateur réseau aujourd'hui."
  },
  {
    sujet: "Intelligence artificielle",
    actus: [
      {
        titre: "GPT-6.3 Astra et GPT-Ada chez Microsoft",
        date: "21 décembre 2026",
        texte: "GPT-6.3 Astra est ouvert à tous les clients de Microsoft Foundry. GPT-Ada reste en préversion privée, sur demande.",
        source: "Blog Microsoft Azure",
        url: "https://azure.microsoft.com/en-us/blog/gpt-ada-joins-6-3-astra-in-microsoft-foundry-frontier-intelligence-for-the-worlds-hardest-problems-from-the-cloud-customers-trust/"
      },
      {
        titre: "Claude Fable 5.2 et Mythos 5.2",
        date: "9 novembre 2026",
        texte: "Anthropic ouvre Fable 5.2 au public et réserve Mythos 5.2 à des organisations vérifiées, notamment en cybersécurité.",
        source: "CNBC",
        url: "https://www.cnbc.com/2026/11/09/anthropic-claude-fable-5-2-mythos-5-2.html"
      },
      {
        titre: "Gemini 4 Argon accessible au public",
        date: "13 octobre 2026",
        texte: "D'abord réservé à des équipes de cyberdéfense, le modèle de Google arrive dans l'application Gemini pour les abonnés payants.",
        source: "Blog Google",
        url: "https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/"
      }
    ],
    metier: "Un point commun : les modèles les plus puissants en cybersécurité sont d'abord réservés à des utilisateurs contrôlés. Dans une entreprise aussi, il faut décider qui utilise l'IA, avec quelles données et avec quelle relecture.",
    certifs: [
      "Directing Agents",
      "Introduction to Grok Bot",
      "n8n Quickstart (QS101)",
      "Apply AI at Work Pathway Completion",
      "Agents and Workflows",
      "Applied AI Foundations",
      "AI Foundations",
      "Introduction to Claude Cowork",
      "AI Fluency for nonprofits",
      "Building effective human-agent teams (beta)",
      "Claude Code 101 (badge Claude Academy)",
      "Claude 101",
      "AI Fluency: Framework & Foundations",
      "AI Fluency for Students",
      "Introduction à l'IA responsable",
      "Présentation de l'IA générative",
      "Présentation des concepts de l'IA",
      "Présentation de l'IA et des agents génératifs",
      "Analyser du texte avec la langue Azure dans Les outils Foundry",
      "Développer un agent d'analyse de texte avec le serveur MCP du langage Azure"
    ],
    sources: [],
    retiens: "TODO: ce que tu en retires, avec tes mots."
  }
];
