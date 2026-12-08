// Automatisch erzeugt aus dem deutschen Fragekatalog. Positionen von clues/answers/why entsprechen dem Original.
import type { QText } from "./types";

export const FR: Record<string, QText> = {
 "enduser-chat-001": {
  "product": "Copilot Chat",
  "question": "Qui suis-je ?",
  "clues": [
   "Je réponds aux questions à partir d'informations publiques du web.",
   "Avec la licence adaptée, je comprends aussi tes données professionnelles.",
   "Je suis particulièrement doué pour la recherche, les résumés et les premiers jets.",
   "Tu me trouves dans l'application Microsoft Copilot, dans le navigateur et dans Edge."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans Word",
   "Copilot Cowork",
   "Copilot Studio"
  ],
  "explanation": "Copilot Chat est le point d'entrée pour les questions, la recherche et les premiers jets. Contrairement à Copilot dans Word, il ne travaille pas dans un seul document, mais dans le chat, toutes applications confondues. Sans licence premium, il s'appuie sur le web ; tu dois alors charger toi-même tes contenus professionnels.",
  "why": [
   "Copilot Chat est l'expérience de chat centrale : basée sur le web et, avec une licence premium, également ancrée dans tes données professionnelles.",
   "Copilot Chat travaille exclusivement avec des données professionnelles et n'a jamais accès au web.",
   "Copilot Chat est avant tout un outil pour créer ses propres agents."
  ],
  "reviewReason": null
 },
 "enduser-word-001": {
  "product": "Copilot dans Word",
  "question": "Qui suis-je ?",
  "clues": [
   "Je t'aide directement là où ton document prend forme.",
   "Je peux réviser, résumer et restructurer du texte.",
   "Sur demande, je rédige un premier jet – même à partir d'autres fichiers.",
   "Mon résultat : un texte modifiable, avec des titres et des paragraphes."
  ],
  "answers": [
   "Copilot dans Word",
   "Copilot dans OneNote",
   "Copilot Chat",
   "Copilot dans Outlook"
  ],
  "explanation": "Copilot dans Word rédige, révise et résume des documents – directement dans le document. Copilot Chat peut aussi produire du texte, mais pour continuer à travailler dans le document avec structure et mise en forme, Word est plus efficace.",
  "why": [
   "La tâche se déroule dans le document lui-même – le Copilot de l'app a directement accès au contexte du document.",
   "Word est la seule app dans laquelle Copilot peut générer du texte.",
   "Copilot dans Word travaille uniquement avec des données web, jamais avec des fichiers."
  ],
  "reviewReason": null
 },
 "enduser-teams-001": {
  "product": "Copilot dans Teams",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis là quand vous échangez ensemble.",
   "Je peux transcrire et résumer des réunions.",
   "Je note les tâches et les points en suspens.",
   "Si tu arrives en retard, je te résume ce qui a déjà été dit."
  ],
  "answers": [
   "Copilot dans Teams",
   "Copilot dans Outlook",
   "Copilot dans OneNote",
   "Copilot Cowork"
  ],
  "explanation": "Copilot dans Teams résume et transcrit les réunions, et note les tâches à effectuer. Copilot dans Outlook aide plutôt à communiquer avant et après la réunion – pas pendant la discussion.",
  "why": [
   "Copilot dans Teams dispose du contexte de la réunion, transcription comprise, et peut donc la résumer en direct comme après coup.",
   "Copilot dans Teams lit automatiquement tous les e-mails des participants.",
   "Seul Copilot Cowork peut résumer des réunions."
  ],
  "reviewReason": null
 },
 "enduser-outlook-001": {
  "product": "Copilot dans Outlook",
  "question": "Qui suis-je ?",
  "clues": [
   "J'habite dans ta boîte de réception.",
   "Je résume les longs fils de discussion.",
   "Je rédige des réponses sur le ton qui convient.",
   "Grâce à mes conseils de coaching, j'améliore la clarté et l'impact de ton message."
  ],
  "answers": [
   "Copilot dans Outlook",
   "Copilot dans Teams",
   "Copilot Chat",
   "Copilot dans Word"
  ],
  "explanation": "Copilot dans Outlook rédige des e-mails, résume des fils de discussion et donne des conseils de coaching sur la clarté, le sentiment et le ton. Copilot Chat pourrait écrire un brouillon, mais il ne connaît pas automatiquement le fil auquel tu es en train de répondre.",
  "why": [
   "Le Copilot de l'app connaît le fil ouvert et peut travailler directement dans la fenêtre de réponse.",
   "Seul Outlook a le droit de lire les e-mails ; tous les autres Copilot en sont exclus.",
   "Les conseils de coaching n'existent que dans Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-excel-001": {
  "product": "Copilot dans Excel",
  "question": "Qui suis-je ?",
  "clues": [
   "J'aime travailler avec les chiffres dans des tableaux.",
   "J'explique les tendances et les anomalies dans tes données.",
   "Je propose des formules et je les explique.",
   "Je crée des graphiques et des visualisations."
  ],
  "answers": [
   "Copilot dans Excel",
   "Copilot dans PowerPoint",
   "Copilot Chat",
   "Copilot Studio"
  ],
  "explanation": "Copilot dans Excel analyse les données, fait ressortir des enseignements, propose des formules et crée des visualisations. PowerPoint peut afficher des graphiques, mais l'analyse proprement dite se fait dans le tableau.",
  "why": [
   "L'analyse a besoin de la structure du tableau – c'est précisément là que travaille Copilot dans Excel.",
   "Copilot dans Excel ne fonctionne qu'avec des données provenant d'Internet.",
   "Copilot ne peut pas expliquer les formules, seulement les calculer."
  ],
  "reviewReason": null
 },
 "enduser-ppt-001": {
  "product": "Copilot dans PowerPoint",
  "question": "Qui suis-je ?",
  "clues": [
   "Je pense en diapositives.",
   "Je crée une présentation à partir d'une invite ou d'un document existant.",
   "Je résume les longues présentations.",
   "Je modifie la mise en forme de toutes les diapositives d'un seul coup."
  ],
  "answers": [
   "Copilot dans PowerPoint",
   "Copilot dans Word",
   "Copilot Cowork",
   "Copilot dans OneNote"
  ],
  "explanation": "Copilot dans PowerPoint crée des présentations à partir d'invites ou de contenus existants, les résume et modifie la mise en forme sur l'ensemble de la présentation. Cowork ne vaut la peine que si plusieurs étapes d'analyse et de recherche sont nécessaires avant la présentation.",
  "why": [
   "Pour une présentation basée sur un document source clair, le Copilot de l'app suffit – Cowork serait un détour.",
   "Seul Copilot Cowork peut générer des présentations.",
   "Copilot dans PowerPoint ne peut pas s'appuyer sur des documents existants."
  ],
  "reviewReason": null
 },
 "enduser-onenote-001": {
  "product": "Copilot dans OneNote",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis chez moi dans ton bloc-notes numérique.",
   "Je rédige des plans, des idées et des listes.",
   "Je résume tes notes.",
   "J'aide à organiser les idées éparses de tes pages et sections."
  ],
  "answers": [
   "Copilot dans OneNote",
   "Copilot dans Word",
   "Copilot dans Teams",
   "Copilot dans Loop"
  ],
  "explanation": "Copilot dans OneNote aide à rédiger des plans, des idées et des listes, et à résumer des notes. Word est plus adapté si le tout doit devenir un document formel.",
  "why": [
   "Le contenu existe sous forme de notes – Copilot dans OneNote travaille directement sur ces pages.",
   "Les notes OneNote sont par principe invisibles pour Copilot.",
   "Copilot dans OneNote n'est disponible que pour les administrateurs."
  ],
  "reviewReason": null
 },
 "enduser-cowork-001": {
  "product": "Copilot Cowork",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne me contente pas de répondre à une question : je prends en charge toute une mission.",
   "Je planifie plusieurs étapes et je les traite l'une après l'autre.",
   "Je peux utiliser des projets, des conversations précédentes et des tâches comme contexte.",
   "Avant de modifier quoi que ce soit, je te demande ton accord."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Copilot Cowork est conçu pour les tâches en plusieurs étapes : il planifie, enchaîne les étapes et aboutit à un résultat finalisé. Copilot Chat répond à des questions ponctuelles ; Agent Builder crée des agents réutilisables.",
  "why": [
   "Cowork prend en charge des missions entières, sur plusieurs étapes et plusieurs sources – pas seulement des réponses ponctuelles.",
   "Cowork est un outil low-code pour créer des agents.",
   "Cowork remplace les apps Microsoft 365 et n'a besoin d'aucune validation."
  ],
  "reviewReason": null
 },
 "enduser-workiq-001": {
  "product": "Work IQ",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne suis pas un programme que tu ouvres, mais une couche d'intelligence.",
   "J'apporte le contexte de tes e-mails, fichiers, réunions et conversations dans les réponses de Copilot.",
   "On peut m'activer et me désactiver.",
   "Je respecte tes autorisations : je n'utilise que ce à quoi tu as accès."
  ],
  "answers": [
   "Work IQ",
   "Ancrage web",
   "Copilot Search",
   "Copilot Studio"
  ],
  "explanation": "Work IQ enrichit les réponses de Copilot avec ton contexte professionnel – e-mails, fichiers, réunions, calendrier et relations. L'ancrage web fournit au contraire des informations publiques issues d'Internet.",
  "why": [
   "Work IQ est la couche qui ancre Copilot dans ton contexte professionnel – dans les limites de tes autorisations.",
   "Work IQ parcourt exclusivement des pages web publiques.",
   "Work IQ est une app distincte que tu ouvres à la place de Copilot."
  ],
  "reviewReason": null
 },
 "enduser-search-001": {
  "product": "Copilot Search",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis la recherche – mais avec l'IA.",
   "Je trouve du contenu dans toutes les applications Microsoft 365.",
   "Je peux aussi inclure des sources de données connectées en dehors de Microsoft.",
   "Depuis mes résultats, tu passes sans transition au chat."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Work IQ",
   "SharePoint Advanced Management"
  ],
  "explanation": "Copilot Search est la recherche universelle optimisée par l'IA dans Microsoft 365 et les sources connectées. Pour aller plus loin une fois l'information trouvée, tu passes à Copilot Chat.",
  "why": [
   "Copilot Search trouve d'abord, le chat approfondit ensuite. Les deux se complètent.",
   "Copilot Search ne peut trouver que des fichiers sur le PC local.",
   "Copilot Search est un outil d'administration pour faire le ménage dans les sites."
  ],
  "reviewReason": null
 },
 "enduser-web-001": {
  "product": "Ancrage web",
  "question": "Qui suis-je ?",
  "clues": [
   "Je relie Copilot aux informations actuelles de l'Internet public.",
   "Pour cela, Copilot formule en arrière-plan une requête de recherche à Bing.",
   "Je suis idéal pour les études de marché, l'actualité et les faits publics.",
   "Les administrateurs peuvent m'autoriser ou me désactiver au moyen d'une stratégie."
  ],
  "answers": [
   "Ancrage web",
   "Work IQ",
   "Copilot Search",
   "Connecteurs Microsoft Graph"
  ],
  "explanation": "Avec l'ancrage web, Copilot génère une requête de recherche à Bing pour enrichir ses réponses avec des informations publiques. Work IQ fournit au contraire le contexte professionnel de ton organisation.",
  "why": [
   "L'ancrage web ajoute des connaissances publiques – pour les faits internes, il faut l'ancrage dans les données professionnelles.",
   "L'ancrage web envoie tes fichiers à des sites web publics.",
   "L'ancrage web n'est disponible que dans Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-loop-001": {
  "product": "Copilot dans Loop",
  "question": "Qui suis-je ?",
  "clues": [
   "Je travaille dans un espace de travail partagé.",
   "Plusieurs personnes peuvent continuer à modifier mes résultats en même temps.",
   "J'aide au brainstorming et à la structuration sur des pages partagées.",
   "Mon contenu peut être partagé sous forme de composants dans Teams ou Outlook."
  ],
  "answers": [
   "Copilot dans Loop",
   "Copilot dans OneNote",
   "Copilot dans Word",
   "Copilot dans Teams"
  ],
  "explanation": "Copilot dans Loop facilite le brainstorming et la structuration en commun dans des pages et des composants Loop, partagés dans Teams et Outlook. OneNote est plutôt le bloc-notes personnel ou d'équipe.",
  "why": [
   "Loop est conçu pour la collaboration simultanée sur des composants partageables.",
   "Le contenu Loop ne peut pas être partagé.",
   "Copilot dans Loop remplace les réunions Teams."
  ],
  "reviewReason": null
 },
 "enduser-usecase-001": {
  "product": "Copilot Cowork",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "J'ai cinq longs fils d'e-mails, trois comptes rendus de réunion et plusieurs fichiers concernant un client.",
   "Je veux en tirer un état d'avancement consolidé du projet, avec les risques, les décisions et les prochaines étapes."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans Outlook",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "La tâche implique plusieurs sources d'information, des étapes d'analyse et un résultat final défini. Pour un simple résumé, Copilot Chat suffirait. Pour la mission dans son ensemble, Cowork est plus adapté.",
  "why": [
   "Plusieurs sources, plusieurs étapes et un livrable finalisé : tout plaide pour Cowork.",
   "Comme il y a des e-mails, ce doit forcément être Copilot dans Outlook.",
   "Il faut d'abord créer un agent dédié pour chaque client."
  ],
  "reviewReason": null
 },
 "enduser-usecase-002": {
  "product": "Copilot Chat",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Tu veux savoir quelles décisions de projet ont été prises dans des e-mails, des réunions et des fichiers."
  ],
  "answers": [
   "Copilot Chat avec ancrage dans les données professionnelles",
   "Copilot Chat avec les données web uniquement",
   "Copilot dans Excel",
   "Copilot Studio"
  ],
  "explanation": "La réponse se trouve dans tes données professionnelles. Copilot Chat avec ancrage dans les données professionnelles (Microsoft Graph et Work IQ) la retrouve à travers tes e-mails, réunions et fichiers. Les données web seules ne connaissent pas tes décisions de projet.",
  "why": [
   "L'information recherchée se trouve dans les données professionnelles – il faut donc l'ancrage dans ces données.",
   "Les données web contiennent toutes les décisions internes dès qu'elles sont prises.",
   "Seul un agent créé soi-même permet de retrouver des décisions."
  ],
  "reviewReason": null
 },
 "enduser-decide-001": {
  "product": "Copilot Cowork",
  "question": "À toi de choisir : quelle solution convient le mieux ?",
  "clues": [
   "Tu veux créer, à partir de plusieurs sources, une présentation complète pour la direction, avec analyse et recommandations."
  ],
  "answers": [
   "Copilot dans PowerPoint",
   "Copilot Cowork"
  ],
  "explanation": "Copilot dans PowerPoint excelle quand le contenu existe déjà. Ici, il faut d'abord analyser plusieurs sources et en tirer des recommandations : c'est une mission en plusieurs étapes pour Cowork, qui crée aussi la présentation à la fin.",
  "why": [
   "Une analyse de plusieurs sources plus une présentation finalisée, c'est une mission en plusieurs étapes.",
   "PowerPoint est par principe incapable de créer des présentations.",
   "Il est interdit de créer des présentations pour la direction avec Copilot."
  ],
  "reviewReason": null
 },
 "enduser-myth-001": {
  "product": "Utilisation responsable",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Si une réponse de Copilot semble convaincante, il n'est plus nécessaire de la vérifier. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Les réponses de l'IA générative ne sont pas garanties exactes à 100 %. Microsoft recommande expressément de vérifier les résultats avant de les transmettre – les citations de sources y aident. Un ton convaincant ne remplace pas la vérification des faits.",
  "why": [
   "L'IA générative peut se montrer convaincante tout en se trompant – la vérification reste indispensable.",
   "Copilot vérifie lui-même chaque réponse sur Internet, elle est donc toujours exacte.",
   "Seules les réponses de Word doivent être vérifiées."
  ],
  "reviewReason": null
 },
 "enduser-usecase-003": {
  "product": "Copilot Cowork",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Je compare trois fichiers Excel, j'identifie les écarts et je rédige un texte explicatif pour la direction."
  ],
  "answers": [
   "Copilot dans Excel",
   "Copilot Cowork",
   "Copilot dans Word",
   "Agent RH existant"
  ],
  "explanation": "Un cas d'usage d'analyse et de rapport en plusieurs étapes : comparer des fichiers, repérer des écarts, rédiger un texte. Pour un seul tableau, Copilot dans Excel serait idéal – mais pour trois fichiers plus un texte destiné à la direction, Cowork est le meilleur choix.",
  "why": [
   "Plusieurs fichiers plus un second livrable en font une mission en plusieurs étapes.",
   "Seul Copilot dans Word peut lire des fichiers Excel.",
   "Seul un agent RH sait repérer des écarts."
  ],
  "reviewReason": null
 },
 "enduser-prompt-001": {
  "product": "Rédaction d'invites",
  "question": "Quelle invite corrige le mieux l'invite trop vague ?",
  "clues": [
   "Invite trop vague : « Fais-moi un résumé. »"
  ],
  "answers": [
   "Résume en cinq points le fil d'e-mails « Offre Brunner AG » des deux dernières semaines : décisions, questions ouvertes, prochaines étapes avec responsables.",
   "Fais-moi s'il te plaît un très bon résumé.",
   "Résumé. Vite. Tout.",
   "Résume tout ce que tu trouves sur Internet à propos des offres."
  ],
  "explanation": "Une bonne invite précise l'objectif, la source, la période et le format souhaité. La politesse ou l'urgence ne suffisent pas à améliorer le résultat.",
  "why": [
   "Elle précise la source, la période, la structure et l'étendue – Copilot sait ce que « terminé » veut dire.",
   "C'est la plus courte, et les invites courtes donnent toujours les meilleurs résultats.",
   "Elle utilise Internet et est donc plus complète."
  ],
  "reviewReason": null
 },
 "enduser-myth-002": {
  "product": "Autorisations",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Copilot ne me montre que les contenus de mon organisation pour lesquels j'ai au moins des droits de lecture. »"
  ],
  "answers": [
   "Fait",
   "Mythe"
  ],
  "explanation": "Copilot n'affiche que les données de l'organisation pour lesquelles la personne concernée dispose au moins de droits de lecture. C'est pourquoi des autorisations bien gérées sont si importantes : un contenu partagé trop largement devient aussi trouvable par Copilot. En revanche, Copilot n'a aucun accès spécial au-delà de tes propres droits.",
  "why": [
   "Copilot utilise les mêmes modèles d'autorisation que les autres services Microsoft 365.",
   "Copilot dispose de droits d'administrateur et voit tout.",
   "Copilot ne voit que les contenus marqués comme « autorisés pour Copilot »."
  ],
  "reviewReason": null
 },
 "enduser-odd-001": {
  "product": "Copilot dans Outlook",
  "question": "L'intrus : quelle tâche ne correspond PAS à Copilot dans Outlook ?",
  "clues": [
   "Trois tâches relèvent typiquement de Copilot dans Outlook, une seule non."
  ],
  "answers": [
   "Résumer un long fil de discussion",
   "Rédiger un brouillon de réponse sur le ton approprié",
   "Recevoir des conseils de coaching sur la clarté d'un message",
   "Concevoir un masque des diapositives pour une présentation"
  ],
  "explanation": "Résumer, rédiger et coacher sont des tâches typiques d'Outlook. Les diapositives et la mise en forme de toute une présentation relèvent de Copilot dans PowerPoint.",
  "why": [
   "Concevoir des diapositives est une tâche PowerPoint – Outlook est fait pour la communication par e-mail.",
   "Outlook ne peut pas résumer de fils de discussion.",
   "Les conseils de coaching n'existent que dans Teams."
  ],
  "reviewReason": null
 },
 "enduser-nba-001": {
  "product": "Utilisation responsable",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Copilot a résumé un projet de contrat. Tu veux envoyer ce résumé à la direction."
  ],
  "answers": [
   "Ouvrir les sources citées et vérifier les points clés par rapport à l'original",
   "L'envoyer immédiatement – Copilot a bien lu le document",
   "Répéter la même invite cinq fois jusqu'à ce que la réponse te plaise",
   "Transmettre le résumé sans contexte à un autre agent"
  ],
  "explanation": "Copilot fournit des brouillons et des résumés que tu vérifies avant de les transmettre. Les citations accélèrent la vérification ; la responsabilité du contenu reste la tienne. Se contenter de répéter l'invite ne remplace pas cette vérification.",
  "why": [
   "Pour des documents servant à prendre une décision, la responsabilité du contenu reste humaine.",
   "Les résumés de contrats ont une valeur juridique et n'ont pas besoin d'être vérifiés.",
   "Répéter remplace la vérification, car les erreurs finissent par se compenser."
  ],
  "reviewReason": null
 },
 "enduser-decide-002": {
  "product": "Copilot dans Outlook",
  "question": "À toi de choisir : quelle solution convient le mieux ?",
  "clues": [
   "Tu veux reformuler un long e-mail adressé à un client pour le rendre plus court et plus aimable."
  ],
  "answers": [
   "Copilot dans Outlook",
   "Copilot Cowork"
  ],
  "explanation": "Reformuler un seul e-mail est une tâche classique à faire dans l'app. Cowork vaut la peine pour des missions en plusieurs étapes – ici, ce serait un détour.",
  "why": [
   "Une étape, un livrable, directement dans l'app : le Copilot de l'app est le plus rapide.",
   "Cowork n'a pas le droit de rédiger des e-mails.",
   "Outlook ne peut pas modifier le ton d'un e-mail."
  ],
  "reviewReason": null
 },
 "enduser-tool-001": {
  "product": "Copilot Studio",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Un processus doit démarrer automatiquement à chaque nouvel élément d'une liste SharePoint, obtenir une approbation, puis envoyer un message Teams."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Ce n'est pas un cas d'usage classique pour le chat. Il faut ici un flux de travail déclenché par un événement, par exemple avec Copilot Studio ou Power Automate. Une invite ne démarre pas d'elle-même à chaque nouvel élément de liste.",
  "why": [
   "Déclencheur, approbation et notification forment un processus automatisé – pas une invite.",
   "Copilot Chat peut surveiller en permanence chaque modification de liste.",
   "Les approbations ne peuvent être obtenues que par e-mail."
  ],
  "reviewReason": null
 },
 "enduser-tool-002": {
  "product": "Copilot Chat",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu as besoin d'une explication rapide d'un terme technique tiré d'un article spécialisé."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Une question de connaissance rapide, avec un contexte public, est un cas typique pour le chat. Ni agent ni mission en plusieurs étapes ne sont nécessaires.",
  "why": [
   "Une seule question qui fait appel aux connaissances du web – c'est exactement le rôle de Copilot Chat.",
   "Pour des termes, il faut toujours un agent dédié.",
   "Il ne faut jamais clarifier des termes techniques avec Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-003": {
  "product": "Copilot dans Word",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu veux réécrire dans un langage plus simple le document Word que tu es en train de modifier."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Le document est ouvert et la tâche est clairement définie : Copilot dans Word réécrit directement dans le document. Passer par le chat ne ferait qu'ajouter des copier-coller.",
  "why": [
   "Le travail sur le document ouvert revient au Copilot de l'app.",
   "La réécriture n'est possible qu'avec Cowork.",
   "Il est interdit de modifier des documents Word avec Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-004": {
  "product": "Agents",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Ton entreprise a mis à disposition un agent d'assistance informatique. Tu veux savoir comment reconfigurer ton profil VPN."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Quand l'organisation met à disposition un agent adapté et approuvé, c'est le premier choix : il connaît les procédures internes. Créer ton propre agent ferait double emploi.",
  "why": [
   "Un agent approuvé regroupe exactement ces connaissances – mieux vaut l'utiliser que d'en recréer un.",
   "Les agents existants sont réservés aux administrateurs.",
   "Seul Copilot dans Excel répond aux questions sur le VPN."
  ],
  "reviewReason": null
 },
 "enduser-tool-005": {
  "product": "Limites de Copilot",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu dois valider de manière définitive la fiche de paie d'un collaborateur."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Les validations engageantes ayant un effet juridique ou financier relèvent des personnes responsables et des systèmes prévus à cet effet. Copilot peut préparer ou expliquer, mais la décision reste humaine. Un flux de travail dans Copilot Studio serait lui aussi inadapté ici, tant que la décision elle-même doit être assumée par une personne.",
  "why": [
   "La responsabilité des décisions engageantes ne peut pas être déléguée à l'IA.",
   "Copilot Cowork peut accorder n'importe quelle validation de manière autonome.",
   "Les fiches de paie sont invisibles pour Copilot, donc peu importe."
  ],
  "reviewReason": null
 },
 "enduser-tool-006": {
  "product": "Copilot Cowork",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu veux qu'une recherche sur un client, un brouillon d'offre et la préparation du rendez-vous de demain soient réalisés en une seule mission."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Trois étapes liées avec un objectif commun : c'est une mission typique pour Cowork. Avec Copilot Chat, tu devrais lancer chaque étape toi-même.",
  "why": [
   "Plusieurs étapes liées menant à un résultat : Cowork les planifie et les exécute.",
   "La recherche n'est possible qu'avec Copilot Studio.",
   "Il est interdit de créer des offres avec Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-007": {
  "product": "Agent Builder",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu veux un petit assistant qui réponde aux questions sur les règles de l'équipe à partir d'un dossier SharePoint – sans actions."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Agent Builder convient aux agents simples et ciblés qui s'appuient sur des sources de connaissances comme SharePoint. Pour les actions, les connecteurs ou les flux de travail, Microsoft renvoie vers Copilot Studio.",
  "why": [
   "Ciblé, basé sur les connaissances, sans actions : c'est le terrain de prédilection d'Agent Builder.",
   "Chaque agent doit être créé avec du code dans Copilot Studio.",
   "Les dossiers SharePoint ne peuvent pas servir de source de connaissances."
  ],
  "reviewReason": null
 },
 "enduser-tool-008": {
  "product": "Copilot dans Teams",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu veux extraire les tâches convenues lors de la réunion Teams d'hier."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Copilot dans Teams résume les réunions et note les tâches à effectuer – directement dans le contexte de la réunion. Ce n'est pas une mission en plusieurs étapes. Pour cette étape unique, Copilot Cowork serait un détour.",
  "why": [
   "Le contexte de la réunion et les tâches se trouvent directement dans Teams.",
   "Seul un agent dédié peut repérer les tâches issues des réunions.",
   "Les réunions ne sont pas accessibles à Copilot."
  ],
  "reviewReason": null
 },
 "maker-agentbuilder-001": {
  "product": "Agent Builder",
  "question": "Qui suis-je ?",
  "clues": [
   "Je crée un agent ciblé – sans aucune compétence en programmation.",
   "Je peux utiliser du contenu SharePoint comme source de connaissances.",
   "Je suis adapté aux agents simples et ciblés.",
   "Pour les actions, les connecteurs ou les flux de travail, je te renvoie vers Copilot Studio."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Agent Builder convient aux agents simples et ciblés. Pour les actions low-code, les connecteurs ou les flux de travail, Microsoft renvoie vers Copilot Studio.",
  "why": [
   "Agent Builder est le moyen rapide de créer des agents simples basés sur les connaissances.",
   "Agent Builder est conçu pour des processus d'entreprise complexes en plusieurs étapes.",
   "Agent Builder est un portail d'administration pour attribuer des licences."
  ],
  "reviewReason": null
 },
 "maker-studio-001": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un studio graphique low-code.",
   "C'est chez moi que naissent les agents, les flux de travail et les Agent Flows.",
   "Je relie les solutions aux systèmes de l'entreprise grâce à des connecteurs prédéfinis ou personnalisés.",
   "Je publie des agents sur des canaux comme Teams, Microsoft Copilot ou des sites web."
  ],
  "answers": [
   "Copilot Studio",
   "Agent Builder",
   "Power Automate",
   "Copilot Cowork"
  ],
  "explanation": "Copilot Studio est le studio low-code pour les agents, les flux de travail et les Agent Flows, connecteurs et publication compris. Agent Builder est le point d'entrée plus simple pour les agents ciblés.",
  "why": [
   "Agents, flux de travail, connecteurs et publication dans un seul studio : c'est Copilot Studio.",
   "Copilot Studio n'est utilisable que par des développeurs professionnels qui écrivent du code.",
   "Copilot Studio est un outil de rapports sur les licences."
  ],
  "reviewReason": null
 },
 "maker-knowledge-001": {
  "product": "Sources de connaissances",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis ce dont un agent tire ses connaissances.",
   "Je peux être un site SharePoint, un dossier ou un site web public.",
   "Plus je suis soigneusement sélectionnée, meilleures sont les réponses.",
   "Je ne détermine pas comment l'agent se comporte – seulement sur quoi il s'appuie."
  ],
  "answers": [
   "Sources de connaissances",
   "Instructions",
   "Outils",
   "Déclencheurs"
  ],
  "explanation": "Les sources de connaissances fournissent le contenu sur lequel s'appuie un agent. Les instructions, elles, pilotent son comportement, et les outils lui permettent d'agir.",
  "why": [
   "Connaissances = ce sur quoi l'agent s'appuie ; instructions = la façon dont il se comporte.",
   "Les sources de connaissances définissent le ton et le rôle de l'agent.",
   "Les sources de connaissances lancent des flux selon une planification."
  ],
  "reviewReason": null
 },
 "maker-instructions-001": {
  "product": "Instructions",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis du texte, pas du code.",
   "Je décris le rôle, le ton et les limites d'un agent.",
   "Je définis comment l'agent doit traiter les questions ambiguës.",
   "Sans moi, un agent ne sait pas comment se comporter."
  ],
  "answers": [
   "Instructions",
   "Sources de connaissances",
   "Outils",
   "Rubriques"
  ],
  "explanation": "Les instructions décrivent le rôle, le ton, les limites et la démarche d'un agent. Elles ne remplacent ni les connaissances ni les actions, mais déterminent la façon dont les deux sont utilisées.",
  "why": [
   "Les instructions pilotent le comportement – grâce à elles, connaissances et outils sont utilisés à bon escient.",
   "Les instructions sont des fichiers dont l'agent cite des faits.",
   "Les instructions sont des règles visibles uniquement par les administrateurs."
  ],
  "reviewReason": null
 },
 "maker-tools-001": {
  "product": "Outils",
  "question": "Qui suis-je ?",
  "clues": [
   "Je donne des mains à un agent, pas seulement des connaissances.",
   "Grâce à moi, un agent peut agir, par exemple créer un enregistrement.",
   "Je repose souvent sur un connecteur ou un flux.",
   "L'agent décide, selon le contexte et les instructions, quand m'utiliser."
  ],
  "answers": [
   "Outils",
   "Sources de connaissances",
   "Instructions",
   "Publication"
  ],
  "explanation": "Les outils permettent aux agents d'exécuter des actions – par exemple via des connecteurs ou des flux. Les sources de connaissances ne fournissent que du contenu.",
  "why": [
   "Des actions plutôt que des réponses : pour cela, un agent a besoin d'outils.",
   "« Outils » est un autre nom pour les sources de connaissances.",
   "Les outils ne sont nécessaires qu'au moment de la publication."
  ],
  "reviewReason": null
 },
 "maker-agentflows-001": {
  "product": "Agent Flows",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le format de flux éprouvé de Copilot Studio.",
   "Mon concepteur rappelle celui de Power Automate.",
   "Je fonctionne de manière autonome ou je renvoie des résultats à un agent en tant qu'outil.",
   "Je peux exécuter des invites, appeler des agents et inclure des étapes de vérification humaine."
  ],
  "answers": [
   "Agent Flows",
   "Rubriques",
   "Sources de connaissances",
   "Messages organisationnels"
  ],
  "explanation": "Les Agent Flows sont le format de flux éprouvé de Copilot Studio : autonomes ou utilisés comme outil d'un agent, avec invites, appels d'agents et vérification humaine. Les rubriques, elles, structurent les conversations.",
  "why": [
   "Les Agent Flows automatisent des processus et peuvent servir d'outil à un agent.",
   "Les Agent Flows sont des segments de conversation avec questions et réponses.",
   "Les Agent Flows sont des messages d'administration destinés aux utilisateurs inactifs."
  ],
  "reviewReason": null
 },
 "maker-connectors-001": {
  "product": "Connecteurs",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un pont typé vers une API.",
   "J'existe en version certifiée ou personnalisée.",
   "Les administrateurs peuvent m'autoriser ou me bloquer au moyen d'une stratégie de données.",
   "C'est par moi que Power Apps, Power Automate et Copilot Studio accèdent aux données."
  ],
  "answers": [
   "Connecteurs",
   "Sources de connaissances",
   "Instructions",
   "Environnements"
  ],
  "explanation": "Les connecteurs relient Power Apps, Power Automate et Copilot Studio à des services et à des données. Comme ils déplacent des données, ils sont soumis aux stratégies de données du Centre d'administration Power Platform.",
  "why": [
   "Les connecteurs déplacent des données entre systèmes – c'est pourquoi ils sont soumis à la gouvernance.",
   "Les connecteurs sont des instructions textuelles qui définissent le comportement d'un agent.",
   "Les connecteurs ne peuvent pas être restreints."
  ],
  "reviewReason": null
 },
 "maker-trigger-001": {
  "product": "Déclencheurs",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le coup d'envoi.",
   "Je peux être une planification, un événement ou un déclenchement manuel.",
   "Sans moi, un flux automatisé ne démarre jamais.",
   "Exemple : un nouvel élément dans une liste SharePoint."
  ],
  "answers": [
   "Déclencheurs",
   "Outils",
   "Instructions",
   "Sources de connaissances"
  ],
  "explanation": "Les déclencheurs lancent les flux – manuellement, sur événement ou selon une planification. Les outils, eux, sont des actions qu'un agent utilise pendant une tâche.",
  "why": [
   "Le déclencheur détermine quand un processus démarre.",
   "Les déclencheurs sont des sources de connaissances datées.",
   "Les déclencheurs n'existent que dans Copilot Chat."
  ],
  "reviewReason": null
 },
 "maker-publishing-001": {
  "product": "Publication",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le moment où un agent devient accessible aux autres.",
   "Avant moi, il faut tester.",
   "Je détermine sur quels canaux un agent apparaît.",
   "Les administrateurs peuvent contrôler quels agents sont autorisés dans l'organisation."
  ],
  "answers": [
   "Publication",
   "Déclencheurs",
   "Sources de connaissances",
   "Agent Flows"
  ],
  "explanation": "La publication rend un agent disponible sur des canaux comme Teams, Microsoft Copilot ou des sites web. Teste d'abord – et pense tôt à la gouvernance, car ce sont les administrateurs qui décident quels agents sont autorisés.",
  "why": [
   "Publier ouvre l'agent aux autres – c'est pourquoi les tests et la gouvernance doivent passer avant.",
   "La publication supprime toutes les données de test de l'agent.",
   "Après la publication, un agent ne peut plus être modifié."
  ],
  "reviewReason": null
 },
 "maker-powerautomate-001": {
  "product": "Power Automate",
  "question": "Qui suis-je ?",
  "clues": [
   "J'automatise des processus récurrents entre applications et services.",
   "Je fonctionne avec des déclencheurs et des actions.",
   "Je fais partie de Power Platform.",
   "Les stratégies de données de ma plateforme définissent quels connecteurs je peux combiner."
  ],
  "answers": [
   "Power Automate",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Cowork"
  ],
  "explanation": "Power Automate automatise des processus récurrents à l'aide de déclencheurs, d'actions et de connecteurs. Une invite de chat, en revanche, ne démarre pas d'elle-même à chaque événement.",
  "why": [
   "Récurrent et déclenché par des événements : c'est de l'automatisation de flux de travail.",
   "Power Automate est un chat pour la recherche sur le web.",
   "Power Automate remplace Copilot dans Word."
  ],
  "reviewReason": null
 },
 "maker-evaluations-001": {
  "product": "Évaluations dans Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je vérifie la qualité d'un agent à l'aide de jeux de tests.",
   "J'utilise une bibliothèque partagée d'évaluateurs.",
   "J'interviens avant et après la publication.",
   "Je montre si les réponses d'un agent sont bonnes de façon constante."
  ],
  "answers": [
   "Évaluations",
   "Analyse",
   "AI Adoption Score",
   "Purview Audit"
  ],
  "explanation": "Les évaluations dans Copilot Studio valident la qualité à l'aide de jeux de tests et d'une bibliothèque partagée d'évaluateurs. L'analyse montre en revanche comment un agent est utilisé en production.",
  "why": [
   "Mesurer la qualité avant le déploiement – et pas seulement l'utilisation après coup.",
   "Les évaluations mesurent combien de licences sont actives.",
   "Les évaluations remplacent les tests avant la publication."
  ],
  "reviewReason": null
 },
 "maker-topics-001": {
  "product": "Rubriques",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un segment de conversation conçu à l'avance.",
   "Je me compose d'étapes, de questions et de conditions reliées entre elles.",
   "Les agents qui utilisent l'orchestration standard m'attribuent les demandes.",
   "Je garantis des dialogues prévisibles et structurés."
  ],
  "answers": [
   "Rubriques",
   "Instructions",
   "Sources de connaissances",
   "Déclencheurs"
  ],
  "explanation": "Les rubriques sont des segments de conversation conçus avec des étapes, des questions et des conditions. Si une demande sort du cadre des rubriques, l'agent peut répondre à partir de ses sources de connaissances.",
  "why": [
   "Les rubriques donnent un déroulement fixe aux dialogues structurés.",
   "Les rubriques sont les stratégies de données des connecteurs.",
   "Les rubriques sont des rapports d'utilisation par thème."
  ],
  "reviewReason": null
 },
 "maker-build-001": {
  "product": "Agent Builder",
  "question": "Où devrais-je être créé ?",
  "clues": [
   "Je dois répondre à des questions sur une politique RH interne.",
   "Ma base de connaissances se compose de fichiers SharePoint sélectionnés.",
   "Je n'ai besoin ni d'actions externes ni d'un flux de travail complexe."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot dans Word"
  ],
  "explanation": "Un agent ciblé, basé sur les connaissances et sans actions : c'est le cas typique pour Agent Builder. Copilot Studio serait inutilement complexe pour ce périmètre.",
  "why": [
   "Uniquement des connaissances, pas d'actions, un objectif clair : Agent Builder suffit.",
   "Les sujets RH ne peuvent être créés que dans Copilot Studio.",
   "Les fichiers SharePoint ne peuvent être connectés qu'avec du code."
  ],
  "reviewReason": null
 },
 "maker-build-002": {
  "product": "Copilot Studio",
  "question": "Où devrais-je être créé ?",
  "clues": [
   "Je ne dois pas seulement expliquer une politique RH,",
   "mais aussi enregistrer une demande d'absence, demander l'approbation du supérieur hiérarchique et mettre à jour le statut."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot Chat"
  ],
  "explanation": "Dès que des actions, des approbations et des changements de statut entrent en jeu, il faut Copilot Studio ou un flux de travail connecté. Agent Builder est conçu pour des agents simples basés sur les connaissances.",
  "why": [
   "Actions, approbation et mise à jour du statut nécessitent des outils et des flux de travail.",
   "Comme il s'agit de RH, un agent basé sur les connaissances suffit.",
   "Les approbations ne peuvent être obtenues que via une conversation Teams."
  ],
  "reviewReason": null
 },
 "maker-decide-001": {
  "product": "Agent Builder",
  "question": "À toi de choisir : quelle solution convient le mieux ?",
  "clues": [
   "Une équipe veut obtenir des réponses à ses questions sur cinq manuels internes au format PDF. Seule l'équipe utilise l'agent, et aucune action n'est nécessaire."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Peu d'utilisateurs, uniquement des questions de connaissances, aucune action : Agent Builder est plus rapide à mettre en place et plus facile à maintenir. Copilot Studio ne deviendrait nécessaire qu'avec des actions ou des flux de travail.",
  "why": [
   "Pour de simples questions de connaissances sans actions, l'outil le plus simple suffit.",
   "Seul Copilot Studio peut lire des fichiers PDF.",
   "Agent Builder ne peut être utilisé que par des administrateurs."
  ],
  "reviewReason": null
 },
 "maker-odd-001": {
  "product": "Configuration d'un agent",
  "question": "L'intrus : qu'est-ce qui ne fait PAS partie de la configuration d'un agent ?",
  "clues": [
   "En tant que créateur, tu configures trois éléments directement dans l'agent, mais pas le quatrième."
  ],
  "answers": [
   "Instructions",
   "Sources de connaissances",
   "Outils",
   "Attribution de licences dans le Centre d'administration Microsoft 365"
  ],
  "explanation": "Les instructions, les connaissances et les outils sont les briques d'un agent. Les licences sont attribuées par les administrateurs dans le Centre d'administration Microsoft 365 – ce n'est pas une tâche de créateur.",
  "why": [
   "Les licences relèvent d'une décision d'administration, pas d'une propriété de l'agent.",
   "Les instructions sont facultatives et ne font pas partie de l'agent.",
   "Les outils ne sont configurés que par les administrateurs."
  ],
  "reviewReason": null
 },
 "maker-alarm-001": {
  "product": "Gouvernance des connecteurs",
  "question": "Alerte gouvernance : quel risque se cache derrière ?",
  "clues": [
   "Un créateur a conçu un agent qui envoie des données clients vers un système externe via un connecteur tiers non approuvé."
  ],
  "answers": [
   "Fuite de données via un connecteur non encadré – vérifier les stratégies de données",
   "L'agent répond trop lentement",
   "Les instructions sont trop courtes",
   "Aucun risque – les connecteurs sont toujours sûrs"
  ],
  "explanation": "Les stratégies de données du Centre d'administration Power Platform sont des garde-fous qui réduisent l'exposition involontaire des données de l'organisation via des connecteurs. Les créateurs devraient clarifier ces exigences dès le début.",
  "why": [
   "Les connecteurs déplacent des données – les combinaisons non encadrées présentent un risque de fuite.",
   "Le risque réside uniquement dans la vitesse de réponse.",
   "Les systèmes externes sont par principe dignes de confiance."
  ],
  "reviewReason": null
 },
 "maker-nba-001": {
  "product": "Sources de connaissances",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Ton agent donne des réponses obsolètes sur une politique interne."
  ],
  "answers": [
   "Vérifier la source de connaissances et supprimer ou mettre à jour les documents obsolètes",
   "Ajouter plus d'emojis dans les instructions",
   "Ajouter un deuxième déclencheur",
   "Publier immédiatement l'agent pour tous les collaborateurs"
  ],
  "explanation": "Un agent n'est jamais plus à jour que ses sources de connaissances. Des documents obsolètes donnent des réponses obsolètes : la curation fait partie de l'exploitation d'un agent.",
  "why": [
   "La qualité des réponses dépend directement de la qualité des sources de connaissances.",
   "Les déclencheurs déterminent quels documents sont à jour.",
   "Davantage d'utilisateurs rendent automatiquement les réponses plus actuelles."
  ],
  "reviewReason": null
 },
 "maker-buy-001": {
  "product": "Copilot dans Outlook",
  "question": "Créer ou réutiliser : fonctionnalité existante ou agent maison ?",
  "clues": [
   "Des collaborateurs veulent résumer plus rapidement les fils de discussion d'e-mails. Un créateur propose de développer son propre agent pour cela."
  ],
  "answers": [
   "Utiliser la fonctionnalité existante : Copilot dans Outlook",
   "Créer son propre agent dans Copilot Studio",
   "Agent Flow avec un déclencheur quotidien",
   "Créer son propre agent dans Agent Builder"
  ],
  "explanation": "Copilot dans Outlook résume déjà les fils de discussion. Créer un agent pour une fonctionnalité standard qui existe déjà génère de la maintenance sans valeur ajoutée.",
  "why": [
   "Inutile de reconstruire ce que la fonctionnalité standard sait déjà faire.",
   "Seuls les agents personnalisés peuvent lire les e-mails.",
   "Les résumés ne sont possibles qu'avec des Agent Flows."
  ],
  "reviewReason": null
 },
 "maker-prompt-001": {
  "product": "Instructions",
  "question": "Quelles instructions corrigent le mieux cette consigne trop vague ?",
  "clues": [
   "Instructions trop vagues pour un agent dédié à la politique de voyage : « Sois utile. »"
  ],
  "answers": [
   "Réponds aux questions sur la politique de voyage uniquement à partir des documents fournis, cite la source et indique clairement quand la réponse ne s'y trouve pas – renvoie alors vers le portail de services RH.",
   "Sois très, très utile et aimable.",
   "Réponds à toutes les questions sur tous les sujets du mieux que tu peux.",
   "Invente une réponse plausible si tu ne trouves rien."
  ],
  "explanation": "De bonnes instructions définissent l'objectif, la base de connaissances, la citation des sources et la conduite à tenir face aux lacunes. « Être utile » à lui seul n'oriente rien.",
  "why": [
   "Un périmètre clair, l'obligation de citer les sources et une solution de repli empêchent les réponses inventées.",
   "L'amabilité est la qualité la plus importante des instructions.",
   "Un périmètre large rend les agents plus fiables."
  ],
  "reviewReason": null
 },
 "maker-usecase-001": {
  "product": "Agent Flows",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Chaque lundi à 8 h, un résumé des nouvelles entrées d'une liste SharePoint doit être envoyé à une équipe via Teams."
  ],
  "answers": [
   "Agent Flow ou flux de travail dans Copilot Studio avec un déclencheur planifié",
   "Agent Builder avec SharePoint comme source de connaissances",
   "Copilot Chat avec un rappel dans le calendrier",
   "Copilot dans Teams"
  ],
  "explanation": "Planifié, récurrent, avec une action (message Teams) : c'est un flux avec un déclencheur planifié. Les Agent Flows peuvent en outre exécuter des prompts pour générer le résumé.",
  "why": [
   "Un déclencheur planifié lance le processus sans intervention humaine.",
   "Agent Builder envoie automatiquement des rapports hebdomadaires.",
   "Copilot dans Teams lit de lui-même les listes SharePoint chaque lundi."
  ],
  "reviewReason": null
 },
 "maker-myth-001": {
  "product": "Sources de connaissances",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Plus un agent a de sources de connaissances, meilleures sont automatiquement ses réponses. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "La quantité ne remplace pas la qualité : des sources contradictoires, obsolètes ou hors sujet dégradent les réponses. Des sources sélectionnées et ciblées correspondent à l'objectif de l'agent.",
  "why": [
   "La qualité des réponses dépend de la pertinence et de l'actualité des sources, pas de leur nombre.",
   "Chaque source supplémentaire augmente la précision de façon linéaire.",
   "De toute façon, les agents ignorent les sources."
  ],
  "reviewReason": null
 },
 "maker-tool-001": {
  "product": "Agent Builder",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un agent doit répondre aux questions sur la politique de notes de frais à partir d'une bibliothèque SharePoint. Aucune action n'est nécessaire."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Basé sur des connaissances, ciblé, sans actions : Agent Builder. Copilot Studio ne devient nécessaire que lorsque des actions, des connecteurs ou des flux de travail s'ajoutent.",
  "why": [
   "Uniquement des connaissances, aucun processus : le simple Agent Builder suffit.",
   "Les agents dédiés aux politiques internes doivent toujours être créés dans Copilot Studio.",
   "Mieux vaut répondre aux questions sur les politiques internes sans Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-002": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un agent doit créer des commandes dans le système ERP via un connecteur et renvoyer leur statut."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Les actions dans des systèmes tiers via des connecteurs relèvent de Copilot Studio. Agent Builder est conçu pour des agents simples, basés sur des connaissances.",
  "why": [
   "Les actions d'écriture via des connecteurs nécessitent des outils dans Copilot Studio.",
   "Copilot Chat peut créer des commandes directement dans l'ERP.",
   "Il est par principe impossible de connecter des systèmes ERP."
  ],
  "reviewReason": null
 },
 "maker-tool-003": {
  "product": "Copilot Chat",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Une équipe marketing souhaite, de façon ponctuelle, cinq variantes d'un texte produit pour les réseaux sociaux."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Un travail créatif ponctuel ne nécessite ni agent ni flux de travail. Un bon prompt dans Copilot Chat fournit les variantes immédiatement.",
  "why": [
   "Ponctuel et sans processus : un agent serait une solution surdimensionnée.",
   "Les textes pour les réseaux sociaux nécessitent un connecteur.",
   "Les textes créatifs ne sont possibles qu'avec des Agent Flows."
  ],
  "reviewReason": null
 },
 "maker-tool-004": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Chaque nouvelle facture arrivant dans la boîte aux lettres de groupe doit être classée automatiquement ; au-delà d'un montant défini, une approbation est nécessaire."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Déclencheur sur événement, classement et approbation avec intervention humaine : un flux de travail dans Copilot Studio (ou Power Automate). Aucun prompt ne s'exécute de lui-même à chaque nouvel e-mail.",
  "why": [
   "Processus récurrent, déclenché par un événement, avec une étape d'approbation = flux de travail.",
   "Les factures ne peuvent être classées que manuellement.",
   "Copilot dans Outlook classe automatiquement les factures selon leur montant."
  ],
  "reviewReason": null
 },
 "maker-tool-005": {
  "product": "Agents",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un agent d'assistance informatique approuvé existe déjà pour les questions IT. Une équipe veut créer son propre agent, quasiment identique."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Les agents en double entraînent une prolifération incontrôlée, des réponses contradictoires et de la maintenance. Mieux vaut utiliser l'agent existant et soumettre des améliorations à ses propriétaires. Un nouvel agent dans Agent Builder ne serait ici qu'une copie.",
  "why": [
   "La réutilisation évite la prolifération et la double maintenance.",
   "Pour des raisons de sécurité, chaque équipe a besoin de son propre agent.",
   "Les agents existants ne peuvent pas être utilisés par d'autres équipes."
  ],
  "reviewReason": null
 },
 "maker-tool-006": {
  "product": "Copilot Cowork",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un créateur doit, de façon ponctuelle, analyser trois dossiers de projet et en tirer un rapport d'avancement accompagné d'une présentation."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Une mission ponctuelle en plusieurs étapes : Cowork. Un agent ne devient rentable que lorsque le même processus est utilisé de façon récurrente par plusieurs personnes.",
  "why": [
   "Ponctuel mais en plusieurs étapes : c'est précisément le rôle de Cowork, pas celui d'un nouvel agent.",
   "Il faut d'abord créer un agent pour chaque analyse.",
   "Les présentations ne peuvent être créées que sans Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-007": {
  "product": "Copilot dans Excel",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Une cheffe de service souhaite nettoyer un tableau budgétaire et y ajouter des formules."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Le travail sur un tableau précis relève de Copilot dans Excel : proposer et expliquer des formules, analyser des données. Ni agent ni flux de travail ne sont nécessaires.",
  "why": [
   "Le tableau est l'objet de travail : le Copilot de l'app travaille directement dedans.",
   "Seul un agent dans Copilot Studio peut créer des formules.",
   "Les données budgétaires ne doivent jamais être modifiées dans Excel."
  ],
  "reviewReason": null
 },
 "maker-tool-008": {
  "product": "Limites de Copilot",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un agent doit évaluer la performance de chaque collaborateur à partir de l'historique des conversations et recommander des licenciements."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Évaluer et juger des collaborateurs à partir de leurs communications est considéré comme un préjudice au travail (Workplace Harms). Microsoft restreint ces usages : les décisions concernant le personnel reviennent aux humains et aux processus RH. Un agent dans Copilot Studio n'y change rien : ce serait le mauvais outil.",
  "why": [
   "Juger la performance de personnes à partir de leurs communications est un usage restreint.",
   "Avec suffisamment de sources de connaissances, c'est un agent idéal.",
   "Tant que l'agent formule les choses aimablement, cela ne pose aucun problème."
  ],
  "reviewReason": null
 },
 "admin-orgmessages-001": {
  "product": "Messages organisationnels",
  "question": "Qui suis-je ?",
  "clues": [
   "J'atteins les utilisateurs directement dans leur flux de travail.",
   "Je cible des groupes précis plutôt que l'ensemble des collaborateurs.",
   "Je suis souvent déclenché à partir des rapports d'utilisation.",
   "500 licences, dont beaucoup inutilisées au cours des 28 derniers jours : c'est exactement ce groupe que j'atteins."
  ],
  "answers": [
   "Messages organisationnels",
   "AI Adoption Score",
   "Microsoft Purview",
   "Inventaire des agents"
  ],
  "explanation": "Le rapport d'utilisation de Copilot permet d'identifier les utilisateurs inactifs et de les cibler via des messages organisationnels. L'Adoption Score mesure, il ne communique pas.",
  "why": [
   "Les messages organisationnels transforment les données d'utilisation en actions ciblées.",
   "Les messages organisationnels sont des alertes de sécurité de Purview.",
   "Techniquement, les messages organisationnels sont toujours envoyés à tous les collaborateurs."
  ],
  "reviewReason": null
 },
 "admin-adoptionscore-001": {
  "product": "AI Adoption Score",
  "question": "Qui suis-je ?",
  "clues": [
   "Je mesure à quel point l'usage de l'IA est ancré dans le quotidien.",
   "Peu m'importe que quelqu'un ait essayé Copilot une fois.",
   "Je considère une utilisation d'au moins trois jours par semaine en moyenne.",
   "À défaut, 12 des 28 derniers jours comptent aussi."
  ],
  "answers": [
   "AI Adoption Score",
   "Rapport d'utilisation de Copilot",
   "Purview Audit",
   "Centre d'administration Power Platform"
  ],
  "explanation": "L'AI Adoption Score regarde si les utilisateurs disposant d'une licence utilisent Copilot en moyenne au moins trois jours par semaine, ou 12 des 28 derniers jours. Le rapport d'utilisation montre, lui, des tendances détaillées et les utilisateurs inactifs.",
  "why": [
   "Le score mesure une utilisation régulière, pas une simple activation.",
   "Le score ne compte que les licences attribuées.",
   "Le score évalue la qualité de chaque prompt."
  ],
  "reviewReason": null
 },
 "admin-usagereport-001": {
  "product": "Rapport d'utilisation de Copilot",
  "question": "Qui suis-je ?",
  "clues": [
   "Je montre les tendances d'utilisation dans le temps.",
   "Je rends visibles les utilisateurs qui ont une licence mais restent inactifs.",
   "Je distingue l'utilisation dans des apps comme Teams, Outlook, Word, Excel et PowerPoint.",
   "À partir de moi, tu peux lancer des messages organisationnels."
  ],
  "answers": [
   "Rapport d'utilisation de Copilot",
   "AI Adoption Score",
   "DSPM pour l'IA",
   "Inventaire des agents"
  ],
  "explanation": "Le rapport d'utilisation de Copilot montre les tendances d'utilisation et les utilisateurs inactifs dans les apps Microsoft 365. Le rapport d'utilisation de Copilot Chat complète la vue sur l'usage du chat.",
  "why": [
   "Tendances et utilisateurs inactifs par app : c'est le rôle du rapport d'utilisation.",
   "Le rapport d'utilisation protège les données sensibles contre Copilot.",
   "Le rapport d'utilisation répertorie tous les agents du locataire."
  ],
  "reviewReason": null
 },
 "admin-controls-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un cadre, pas un portail unique.",
   "Je repose sur trois piliers.",
   "Sécurité et gouvernance, contrôles de gestion, mesure et rapports.",
   "Tu trouves mes paramètres dans le Centre d'administration Microsoft 365, le Centre d'administration Power Platform et Copilot Studio."
  ],
  "answers": [
   "Copilot Controls (Copilot Control System)",
   "Microsoft Purview",
   "Copilot Analytics",
   "Centre d'administration Power Platform"
  ],
  "explanation": "Les Copilot Controls forment le cadre intégré pour protéger les données, gérer Copilot et les agents, et mesurer l'adoption et l'impact. Purview et Copilot Analytics en sont des composants.",
  "why": [
   "Un cadre couvrant sécurité, gestion et mesure, pas un outil unique.",
   "Les Copilot Controls sont un simple interrupteur qui active ou désactive Copilot.",
   "Les Copilot Controls ne s'appliquent qu'à Copilot Studio."
  ],
  "reviewReason": null
 },
 "admin-analytics-001": {
  "product": "Copilot Analytics",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le pilier de la mesure et des rapports.",
   "J'aide à comprendre l'adoption et la valeur métier.",
   "J'examine le niveau de préparation, l'impact sur la productivité et le retour sur investissement.",
   "Je réunis les fonctions de mesure liées à Copilot."
  ],
  "answers": [
   "Copilot Analytics",
   "AI Adoption Score",
   "Rapport d'utilisation de Copilot",
   "Purview Audit"
  ],
  "explanation": "La mesure et les rapports des Copilot Controls se retrouvent principalement dans Copilot Analytics : préparation, adoption, impact sur la productivité et retour sur investissement. Le rapport d'utilisation n'en est qu'un rapport parmi d'autres.",
  "why": [
   "Copilot Analytics regroupe adoption, impact et valeur métier.",
   "Copilot Analytics classifie les fichiers confidentiels.",
   "Copilot Analytics n'est qu'un autre nom du rapport d'utilisation."
  ],
  "reviewReason": null
 },
 "admin-purview-001": {
  "product": "Microsoft Purview",
  "question": "Qui suis-je ?",
  "clues": [
   "Je classifie et étiquette les données selon leur sensibilité.",
   "J'aide à prévenir le surpartage et les fuites de données liés à l'IA.",
   "J'enregistre les prompts et les réponses pour l'audit, l'eDiscovery et la rétention.",
   "Mon point d'entrée pour l'IA s'appelle Data Security Posture Management (gestion de la posture de sécurité des données)."
  ],
  "answers": [
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Centre d'administration Power Platform",
   "Centre d'administration Microsoft 365"
  ],
  "explanation": "Microsoft Purview protège les données grâce aux étiquettes de confidentialité, à la protection contre la perte de données (DLP), à l'audit, à l'eDiscovery et à la rétention, y compris pour Copilot et les agents. DSPM est le point d'entrée pour les scénarios d'IA.",
  "why": [
   "Purview est la couche de sécurité des données et de conformité pour les interactions avec l'IA.",
   "Purview mesure l'Adoption Score.",
   "Purview crée des agents pour les équipes de conformité."
  ],
  "reviewReason": null
 },
 "admin-sam-001": {
  "product": "SharePoint Advanced Management",
  "question": "Qui suis-je ?",
  "clues": [
   "J'aide à réduire le surpartage dans SharePoint.",
   "Je fais le ménage dans les sites inactifs.",
   "Les sources de données de Copilot deviennent ainsi plus propres.",
   "Je peux restreindre la découvrabilité de certains sites pendant leur vérification."
  ],
  "answers": [
   "SharePoint Advanced Management",
   "Microsoft Purview",
   "Centre d'administration Power Platform",
   "Messages organisationnels"
  ],
  "explanation": "SharePoint Advanced Management réduit le surpartage et nettoie les sites inactifs ; la découverte de contenu restreinte (Restricted Content Discovery) limite la découvrabilité pendant les vérifications. Cela améliore la qualité des réponses de Copilot. Microsoft Purview, en revanche, classifie les contenus mais ne fait pas le ménage dans les sites.",
  "why": [
   "Des autorisations et des sites bien tenus constituent le socle de bonnes réponses de Copilot.",
   "SAM chiffre automatiquement tous les fichiers.",
   "SAM envoie des messages d'adoption aux utilisateurs."
  ],
  "reviewReason": null
 },
 "admin-ppac-001": {
  "product": "Centre d'administration Power Platform",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le centre d'administration de Power Apps, Power Automate et Copilot Studio.",
   "C'est ici que l'on gère les environnements.",
   "Je gère les stratégies de données pour les connecteurs.",
   "Les modifications de mes stratégies peuvent mettre jusqu'à 24 heures à s'appliquer partout."
  ],
  "answers": [
   "Centre d'administration Power Platform",
   "Centre d'administration Microsoft 365",
   "Microsoft Purview",
   "Copilot Studio"
  ],
  "explanation": "Dans le Centre d'administration Power Platform, les administrateurs gèrent les environnements et les stratégies de données pour les connecteurs. L'application complète prend jusqu'à 24 heures dans les cas extrêmes, généralement moins d'une heure. Les licences Copilot, elles, se gèrent dans le Centre d'administration Microsoft 365.",
  "why": [
   "Les environnements et les stratégies de connecteurs relèvent de la gouvernance Power Platform.",
   "Les licences Copilot ne s'attribuent que dans le Centre d'administration Power Platform.",
   "Le PPAC est un outil de création d'agents destiné aux créateurs."
  ],
  "reviewReason": null
 },
 "admin-dlp-001": {
  "product": "Stratégies de données (DLP) dans le PPAC",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un garde-fou pour les connecteurs.",
   "Un créateur ne peut pas enregistrer son flux s'il utilise un connecteur que je bloque.",
   "Les apps et flux existants qui ne me respectent pas sont suspendus.",
   "J'agis dans Power Apps, Power Automate et Copilot Studio."
  ],
  "answers": [
   "Stratégies de données (DLP) dans le PPAC",
   "Étiquettes de confidentialité",
   "Découverte de contenu restreinte",
   "Messages organisationnels"
  ],
  "explanation": "Les stratégies de données du Centre d'administration Power Platform contrôlent les connecteurs lors de la conception et de l'exécution. Les étiquettes de confidentialité, elles, protègent les contenus, pas les combinaisons de connecteurs.",
  "why": [
   "Elles déterminent quels connecteurs peuvent être utilisés et combinés.",
   "Elles chiffrent les documents Word.",
   "Elles agissent exclusivement dans Copilot Chat."
  ],
  "reviewReason": null
 },
 "admin-inventory-001": {
  "product": "Inventaire des agents",
  "question": "Qui suis-je ?",
  "clues": [
   "Je montre quels agents existent dans l'organisation.",
   "J'aide à distinguer la création d'agents de leur utilisation.",
   "Je fais partie de l'administration dans Copilot Studio.",
   "Avec moi, tu gardes un œil sur la prolifération avant qu'elle ne devienne un risque."
  ],
  "answers": [
   "Inventaire des agents",
   "Rapport d'utilisation de Copilot",
   "Purview Audit",
   "Applications intégrées"
  ],
  "explanation": "L'administration dans Copilot Studio permet d'inventorier, de sécuriser et de gérer les agents à l'échelle de l'organisation. Le rapport d'utilisation montre, lui, l'utilisation de Copilot par les utilisateurs.",
  "why": [
   "Inventaire = quels agents existent ; utilisation = qui s'en sert.",
   "L'inventaire des agents ne montre que les agents de Microsoft.",
   "L'inventaire des agents remplace les stratégies de données."
  ],
  "reviewReason": null
 },
 "admin-integratedapps-001": {
  "product": "Applications intégrées",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis une section du Centre d'administration Microsoft 365.",
   "Ici, tu vois de quelles autorisations et de quels accès aux données un agent a besoin.",
   "Ici, tu trouves les conditions d'utilisation et la déclaration de confidentialité d'un agent.",
   "Ici, tu décides quels agents sont autorisés dans l'organisation."
  ],
  "answers": [
   "Applications intégrées",
   "Inventaire des agents",
   "Centre d'administration Power Platform",
   "Microsoft Purview"
  ],
  "explanation": "Dans la section Applications intégrées du Centre d'administration Microsoft 365, les administrateurs vérifient les autorisations, les conditions d'utilisation et les déclarations de confidentialité des agents, et déterminent lesquels sont autorisés.",
  "why": [
   "C'est ici que l'on décide de l'autorisation et de l'attribution des agents aux utilisateurs.",
   "Applications intégrées est un connecteur Power Automate.",
   "Applications intégrées classifie les fichiers selon leur sensibilité."
  ],
  "reviewReason": null
 },
 "admin-airole-001": {
  "product": "Administrateur IA",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un rôle, pas un portail.",
   "Je gère les fonctionnalités de Copilot et d'IA.",
   "J'applique le principe du moindre privilège.",
   "Grâce à moi, personne n'a besoin des droits d'administrateur général juste pour gérer Copilot."
  ],
  "answers": [
   "Administrateur IA",
   "Administrateur général",
   "Créateur Copilot Studio",
   "Administrateur de conformité"
  ],
  "explanation": "Le rôle Administrateur IA permet de gérer les fonctionnalités de Copilot et d'IA selon le principe du moindre privilège, sans droits d'administrateur général. Le rôle Administrateur général serait trop étendu pour cette tâche.",
  "why": [
   "Moindre privilège : exactement les droits nécessaires pour gérer Copilot.",
   "Les paramètres de Copilot nécessitent toujours un administrateur général.",
   "Ce rôle est destiné aux créateurs qui publient des agents."
  ],
  "reviewReason": null
 },
 "admin-usecase-001": {
  "product": "Messages organisationnels",
  "question": "Quelle mesure convient le mieux ?",
  "clues": [
   "500 utilisateurs disposent d'une licence Copilot.",
   "Beaucoup d'entre eux n'ont pas utilisé Copilot au cours des 28 derniers jours.",
   "Je veux atteindre ce groupe de façon ciblée, sans écrire à tous les collaborateurs."
  ],
  "answers": [
   "Messages organisationnels depuis le rapport d'utilisation de Copilot",
   "E-mail groupé à tous les collaborateurs",
   "Retirer immédiatement les licences",
   "Lancer une recherche dans Purview Audit"
  ],
  "explanation": "Le rapport d'utilisation identifie les utilisateurs inactifs ; les messages organisationnels atteignent précisément ce groupe dans son flux de travail. Un e-mail groupé s'adresse à tout le monde sans distinction, et retirer des licences sans accompagnement gaspille du potentiel.",
  "why": [
   "Les données révèlent le public cible, les messages organisationnels l'atteignent de façon ciblée.",
   "Les licences inactives sont toujours un incident de sécurité.",
   "Purview Audit envoie des campagnes d'adoption."
  ],
  "reviewReason": null
 },
 "admin-alarm-001": {
  "product": "Surpartage",
  "question": "Alerte gouvernance : quel est le vrai problème ici ?",
  "clues": [
   "Pendant le pilote, Copilot trouve des listes de salaires confidentielles, car un site SharePoint est partagé avec tous les utilisateurs internes."
  ],
  "answers": [
   "Surpartage dû à des autorisations trop larges – nettoyer les partages, par exemple avec SharePoint Advanced Management",
   "Copilot contourne les autorisations et doit être désactivé",
   "Un bug de Copilot – ouvrir un ticket auprès de Microsoft",
   "Aucun problème, seuls les administrateurs voient ces résultats"
  ],
  "explanation": "Copilot n'affiche que les contenus sur lesquels l'utilisateur dispose de droits de lecture. Si Copilot trouve des contenus confidentiels, c'est que le fichier était déjà trop largement partagé : Copilot rend le surpartage visible. Désactiver Copilot ne ferait que masquer le symptôme.",
  "why": [
   "Copilot respecte les autorisations : la cause se trouve dans le partage.",
   "Copilot dispose de ses propres droits de super-utilisateur.",
   "Les listes de salaires sont par principe bloquées pour Copilot."
  ],
  "reviewReason": null
 },
 "admin-decide-001": {
  "product": "AI Adoption Score",
  "question": "À toi de choisir : quel indicateur convient le mieux ?",
  "clues": [
   "Tu veux savoir si Copilot est ancré dans le quotidien, et pas seulement s'il a été essayé."
  ],
  "answers": [
   "AI Adoption Score",
   "Nombre de licences attribuées"
  ],
  "explanation": "Les licences attribuées ne disent rien de l'utilisation. L'AI Adoption Score prend en compte une utilisation régulière d'au moins trois jours par semaine, ou de 12 jours sur 28.",
  "why": [
   "L'adoption, c'est une utilisation régulière, pas une simple disponibilité.",
   "Chaque licence attribuée signifie automatiquement une utilisation active.",
   "Le score ne mesure que le nombre d'agents."
  ],
  "reviewReason": null
 },
 "admin-myth-001": {
  "product": "Confidentialité des données",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Les prompts et les réponses de Microsoft Copilot servent à entraîner les modèles de fondation. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Les prompts, les réponses et les données récupérées via Microsoft Graph ne sont pas utilisés pour entraîner les LLM de fondation. Cette question revient dans presque chaque déploiement : mieux vaut que les administrateurs sachent y répondre avec assurance.",
  "why": [
   "Microsoft exclut l'entraînement des modèles de fondation à partir des prompts et des données Graph.",
   "Tous les prompts alimentent directement la prochaine mise à jour du modèle.",
   "Seuls les prompts de Teams servent à l'entraînement."
  ],
  "reviewReason": null
 },
 "admin-odd-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "L'intrus : qu'est-ce qui ne fait PAS partie des trois piliers des Copilot Controls ?",
  "clues": [
   "Trois piliers structurent les Copilot Controls ; une option est inventée."
  ],
  "answers": [
   "Sécurité et gouvernance",
   "Contrôles de gestion",
   "Mesure et rapports",
   "Gestion du code source des agents"
  ],
  "explanation": "Les Copilot Controls se composent de la sécurité et de la gouvernance, des contrôles de gestion, ainsi que de la mesure et des rapports. La gestion du code source relève du développement et n'en fait pas partie.",
  "why": [
   "Les trois piliers sont la protection, le pilotage et la mesure.",
   "La gestion du code source est le pilier le plus important.",
   "La mesure ne fait pas partie des Copilot Controls."
  ],
  "reviewReason": null
 },
 "admin-nba-001": {
  "product": "Mesures d'adoption",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "L'utilisation de Copilot est élevée dans l'équipe commerciale et quasi inexistante en comptabilité. Techniquement, tout est configuré de la même façon."
  ],
  "answers": [
   "Analyser l'utilisation par service, planifier un accompagnement pour la comptabilité et le soutenir par un message organisationnel",
   "Envoyer le même e-mail groupé à tous les services",
   "Retirer les licences de la comptabilité sans discussion",
   "Attendre : ça va s'arranger tout seul"
  ],
  "explanation": "Les mesures d'adoption doivent découler des données d'utilisation : identifier le public cible, montrer des cas d'usage adaptés, communiquer de façon ciblée. Une configuration identique signifie que le problème relève de l'accompagnement, pas de la technique. Un e-mail groupé à tout le monde serait en revanche trop peu ciblé.",
  "why": [
   "Des mesures fondées sur les données et adaptées au public cible sont plus efficaces qu'une approche uniforme.",
   "Une faible utilisation est toujours due à une erreur technique.",
   "Retirer les licences augmente l'adoption dans le service."
  ],
  "reviewReason": null
 },
 "admin-alarm-002": {
  "product": "Stratégie d'environnement",
  "question": "Alerte gouvernance : quel contrôle manque-t-il ?",
  "clues": [
   "Dans l'environnement par défaut, des dizaines d'agents utilisant différents connecteurs voient le jour sans que personne n'ait de vue d'ensemble."
  ],
  "answers": [
   "Stratégie d'environnement et gouvernance des connecteurs – utiliser les environnements, les stratégies de données et l'inventaire des agents",
   "Il n'y a pas assez d'agents",
   "Copilot Chat est mal configuré",
   "Aucun – la prolifération est un signe de bonne adoption"
  ],
  "explanation": "Sans stratégie d'environnement, stratégies de données ni inventaire, on aboutit à une prolifération porteuse de risques pour les données. La création d'agents a besoin de garde-fous ; interdire purement et simplement Copilot Studio serait en revanche excessif.",
  "why": [
   "La visibilité et les garde-fous font la différence entre une adoption saine et la prolifération.",
   "Davantage d'agents résoudraient le problème.",
   "Les connecteurs de l'environnement par défaut sont automatiquement bloqués."
  ],
  "reviewReason": null
 },
 "admin-decide-002": {
  "product": "Étiquettes de confidentialité",
  "question": "À toi de choisir : quelle solution convient le mieux ?",
  "clues": [
   "Un service métier veut mieux protéger des documents confidentiels du comité de direction, y compris dans les réponses de Copilot."
  ],
  "answers": [
   "Vérifier les autorisations et appliquer des étiquettes de confidentialité avec chiffrement",
   "Supprimer Copilot Chat pour tous les utilisateurs"
  ],
  "explanation": "Copilot respecte les autorisations et les droits d'utilisation des étiquettes avec chiffrement (VIEW et EXTRACT). Une protection ciblée des contenus est plus précise qu'une désactivation générale de Copilot Chat.",
  "why": [
   "La protection doit s'appliquer aux données : Copilot respecte les autorisations et les étiquettes.",
   "Copilot ignore les étiquettes.",
   "Seule la désactivation de Copilot protège les données de manière fiable."
  ],
  "reviewReason": null
 },
 "admin-usecase-002": {
  "product": "Microsoft Purview",
  "question": "Quel outil convient le mieux ?",
  "clues": [
   "Dans le cadre d'une affaire juridique, une équipe de conformité doit retracer les prompts saisis par un utilisateur."
  ],
  "answers": [
   "Microsoft Purview eDiscovery et Audit",
   "Rapport d'utilisation de Copilot",
   "Messages organisationnels",
   "Inventaire des agents"
  ],
  "explanation": "Les prompts et les réponses sont enregistrés dans le journal d'audit et peuvent être retrouvés via eDiscovery. Le rapport d'utilisation montre, lui, une utilisation agrégée, sans les contenus.",
  "why": [
   "Le contenu des interactions avec l'IA constitue des données de conformité : c'est le rôle de Purview.",
   "Le rapport d'utilisation affiche le texte exact de tous les prompts.",
   "Les prompts ne sont enregistrés nulle part."
  ],
  "reviewReason": null
 },
 "admin-usecase-003": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Quelle mesure convient le mieux ?",
  "clues": [
   "Copilot Chat ne doit plus utiliser la recherche web dans ton organisation ; les réponses doivent s'appuyer sur les données professionnelles."
  ],
  "answers": [
   "Ajuster la stratégie « Allow web search in Copilot » dans les Copilot Controls",
   "Stratégie de données pour les connecteurs dans le PPAC",
   "Étiquette de confidentialité sur tous les fichiers",
   "Message organisationnel demandant de s'en abstenir"
  ],
  "explanation": "L'ancrage web est contrôlé par la stratégie « Allow web search in Copilot » ; elle s'applique aux expériences Copilot Chat, toutes licences confondues. Une simple demande par message n'est pas un contrôle.",
  "why": [
   "Une stratégie technique impose la règle, la communication seule n'y suffit pas.",
   "La recherche web est liée aux étiquettes de confidentialité.",
   "La recherche web ne peut être désactivée que via des connecteurs."
  ],
  "reviewReason": null
 },
 "admin-tool-001": {
  "product": "Centre d'administration Microsoft 365",
  "question": "Où interviens-tu ?",
  "clues": [
   "Tu veux attribuer des licences Copilot de façon ciblée à un groupe pilote."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Les licences et le déploiement font partie des contrôles de gestion, situés principalement dans le Centre d'administration Microsoft 365. Purview et le Centre d'administration Power Platform sont, eux, responsables de la gouvernance des données et des connecteurs.",
  "why": [
   "Les licences et le déploiement relèvent de l'administration Microsoft 365.",
   "Les licences s'attribuent dans Purview.",
   "Les licences s'attribuent via des messages organisationnels."
  ],
  "reviewReason": null
 },
 "admin-tool-002": {
  "product": "Centre d'administration Power Platform",
  "question": "Où interviens-tu ?",
  "clues": [
   "Un connecteur de réseau social ne doit, dans aucun environnement, être combiné avec des connecteurs de données métier."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Les combinaisons de connecteurs sont régies par les stratégies de données du Centre d'administration Power Platform. Purview protège les contenus, pas les combinaisons de connecteurs.",
  "why": [
   "La gouvernance des connecteurs relève de la gouvernance Power Platform.",
   "Les connecteurs se pilotent dans SharePoint Advanced Management.",
   "Seul l'accompagnement permet de régler ce point."
  ],
  "reviewReason": null
 },
 "admin-tool-003": {
  "product": "Rapport d'utilisation de Copilot",
  "question": "Où interviens-tu ?",
  "clues": [
   "Tu dois montrer à la direction comment le nombre d'utilisateurs actifs de Copilot a évolué au cours des 90 derniers jours."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Les rapports d'utilisation proposent des vues sur 7, 30, 90 ou 180 jours avec les utilisateurs actifs et les tendances. Les attributions de licences ne montrent, elles, que la disponibilité, pas l'utilisation.",
  "why": [
   "Les tendances dans le temps relèvent des rapports, pas de la sécurité ni des licences.",
   "Les tendances d'utilisation ne se trouvent que dans Purview.",
   "Les tendances ne sont pas mesurables."
  ],
  "reviewReason": null
 },
 "admin-tool-004": {
  "product": "Microsoft Purview",
  "question": "Où interviens-tu ?",
  "clues": [
   "Les prompts et les réponses doivent être supprimés automatiquement après un délai défini."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Les stratégies de rétention de Purview Data Lifecycle Management (gestion du cycle de vie des données) conservent les prompts et les réponses ou les suppriment automatiquement.",
  "why": [
   "La rétention et la suppression sont des fonctions de conformité de Purview.",
   "Les prompts ne peuvent être supprimés que dans le PPAC.",
   "Seuls les utilisateurs eux-mêmes peuvent supprimer leurs prompts."
  ],
  "reviewReason": null
 },
 "admin-tool-005": {
  "product": "SharePoint Advanced Management",
  "question": "Où interviens-tu ?",
  "clues": [
   "De nombreux sites SharePoint sont obsolètes et trop largement partagés. Cela dégrade les réponses de Copilot."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "SharePoint Advanced Management réduit le surpartage et nettoie les sites inactifs, ce qui assainit la base de données de Copilot. Les étiquettes de confidentialité de Purview protègent les contenus, mais ne font pas le ménage dans les sites obsolètes.",
  "why": [
   "Des sites bien tenus améliorent directement l'ancrage (grounding) de Copilot.",
   "Le rapport d'utilisation supprime automatiquement les sites obsolètes.",
   "Le surpartage est une question qui relève uniquement de l'accompagnement."
  ],
  "reviewReason": null
 },
 "admin-tool-006": {
  "product": "Accompagnement",
  "question": "Où interviens-tu ?",
  "clues": [
   "Les utilisateurs connaissent Copilot, mais l'utilisent peu pour les réunions. Techniquement, tout est correctement configuré."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Adoption et utilisation réelle ne sont pas la même chose : si la technique est en place, les formations, les exemples de cas d'usage et les ambassadeurs (champions) aident davantage que des paramètres supplémentaires dans le centre d'administration.",
  "why": [
   "Tout problème d'adoption n'est pas un problème de configuration.",
   "Les réunions ne peuvent être activées que via le PPAC.",
   "Purview augmente l'utilisation dans les réunions."
  ],
  "reviewReason": null
 },
 "admin-tool-007": {
  "product": "Applications intégrées",
  "question": "Où interviens-tu ?",
  "clues": [
   "Tu veux définir quels agents les utilisateurs de l'organisation ont le droit d'utiliser."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Dans la section Applications intégrées du Centre d'administration Microsoft 365, les administrateurs choisissent quels agents sont autorisés et vérifient leurs autorisations.",
  "why": [
   "L'autorisation des agents pour les utilisateurs relève de l'administration Microsoft 365.",
   "Les agents sont autorisés exclusivement dans Purview.",
   "Tous les utilisateurs peuvent utiliser les agents sans aucun contrôle."
  ],
  "reviewReason": null
 },
 "admin-tool-008": {
  "product": "Microsoft Purview",
  "question": "Où interviens-tu ?",
  "clues": [
   "Tu veux empêcher les utilisateurs de coller des données sensibles dans des sites web d'IA tiers."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "La protection contre la perte de données de point de terminaison (Endpoint DLP) de Purview peut avertir ou bloquer les utilisateurs lorsqu'ils collent des informations sensibles dans des sites web d'IA générative. DSPM offre une vue d'ensemble de l'utilisation de l'IA. Les stratégies de données du Centre d'administration Power Platform régissent, elles, les connecteurs, pas les sites web ouverts dans le navigateur.",
  "why": [
   "La fuite de données vers des services d'IA externes relève de la DLP de Purview.",
   "Le PPAC contrôle tous les sites web ouverts dans le navigateur.",
   "Un message organisationnel bloque techniquement le collage."
  ],
  "reviewReason": null
 },
 "enduser-cowork-002": {
  "product": "Copilot Cowork",
  "question": "Qui suis-je ?",
  "clues": [
   "Je travaille avec des plug-ins et des connecteurs supplémentaires.",
   "Je prends en charge des tâches en plusieurs étapes.",
   "J'utilise les projets (Projects) comme contexte partagé.",
   "Je te demande confirmation avant de modifier quoi que ce soit."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Copilot Studio",
   "Agent Builder"
  ],
  "explanation": "Copilot Cowork prend en charge les travaux en plusieurs étapes, les projets (Projects) ainsi que des plug-ins et connecteurs supplémentaires.",
  "why": [
   "Cowork exécute des missions en plusieurs étapes avec un contexte supplémentaire.",
   "Cowork est un portail d'administration.",
   "Cowork crée des agents pour d'autres utilisateurs."
  ],
  "reviewReason": "Source mise à jour (fonctionnalités de Cowork après Ignite 2026) – vérifier les indices 3 et 4"
 },
 "maker-harness-001": {
  "product": "Harness dans Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le moteur qui fait tourner un agent ou un flux de travail.",
   "J'influence le degré de complexité qu'une tâche peut avoir.",
   "J'influence aussi la facturation.",
   "J'existe pour le raisonnement, pour les conversations avec les clients et en version standard."
  ],
  "answers": [
   "Harness",
   "Rubrique",
   "Connecteur",
   "Déclencheur"
  ],
  "explanation": "Le harness est le moteur sur lequel s'exécute un agent ou un flux de travail : il détermine le raisonnement, la complexité, les fonctionnalités et la facturation.",
  "why": [
   "Le choix du harness détermine les capacités et la facturation.",
   "Un harness est une source de connaissances.",
   "Un harness est un rapport d'administration."
  ],
  "reviewReason": "Nouveau brouillon généré – vérifier le public cible et la difficulté"
 },
 "enduser-chatapp-legacy-001": {
  "product": "Microsoft 365 Copilot Chat",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis l'app dédiée aux expériences de chat.",
   "Je m'appelle Microsoft 365 Copilot Chat.",
   "Je suis accessible sur copilot.cloud.microsoft.",
   "Je suis disponible dans Edge."
  ],
  "answers": [
   "Microsoft 365 Copilot Chat",
   "Copilot Studio",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "Obsolète : l'app a été renommée Microsoft Copilot Chat.",
  "why": [
   "Renommée Microsoft Copilot Chat.",
   "L'app a été abandonnée.",
   "L'app est un outil d'administration."
  ],
  "reviewReason": "Nom de produit modifié : l'app s'appelle désormais Microsoft Copilot Chat"
 },
 "maker-adaptivecard-001": {
  "product": "Cartes adaptatives",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Un agent doit renvoyer sa réponse sous forme de JSON de carte adaptative avec son propre schéma."
  ],
  "answers": [
   "Adapter le JSON de la carte adaptative dans le manifeste",
   "Agent Builder",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Sujet pour développeurs – ne fait pas partie du mode créateur.",
  "why": [
   "Sujet lié au code.",
   "Aucun code nécessaire.",
   "Réservé aux administrateurs."
  ],
  "reviewReason": "Contenu pour développeurs détecté (JSON de carte adaptative) – exclu par la liste d'autorisation des produits (Product Allowlist)"
 },
 "enduser-pages-101": {
  "product": "Copilot Pages",
  "question": "Qui suis-je ?",
  "clues": [
   "Je transforme quelque chose d'éphémère en quelque chose de durable.",
   "Je m'ouvre à côté du chat, et Copilot complète ou retravaille mon contenu dès que tu le lui demandes.",
   "Quand tu me partages, tes collègues peuvent contribuer sans voir ta session de chat.",
   "Sur demande, je deviens un document Word ou une présentation PowerPoint ; je suis enregistrée sous forme de fichier .page."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Copilot dans Loop",
   "Copilot dans Word"
  ],
  "explanation": "Copilot Pages est une page durable et modifiable à côté de Copilot Chat : tu y transfères une réponse, laisses Copilot continuer à la travailler et partages la page – les contributeurs ne voient pas ta session de chat. Copilot Notebooks, en revanche, rassemble des références à partir desquelles Copilot répond, et Copilot dans Word travaille dans un document existant plutôt qu'à partir d'une réponse du chat.",
  "why": [
   "Pages transforme les réponses du chat en une page partageable et coéditable, convertible en Word ou PowerPoint.",
   "Pages est un dossier de fichiers de référence à partir desquels Copilot répond exclusivement.",
   "Pages ne fonctionne qu'à l'intérieur d'un document Word ouvert."
  ],
  "reviewReason": null
 },
 "enduser-researcher-101": {
  "product": "Researcher",
  "question": "Qui suis-je ?",
  "clues": [
   "Je prends délibérément mon temps – la vitesse n'est pas mon objectif.",
   "Avant de commencer, je te pose parfois des questions de clarification pour que tu puisses orienter la direction.",
   "Je combine des sources web avec tes fichiers, e-mails, réunions et conversations – dans la limite de tes accès.",
   "À la fin, tu reçois un rapport structuré avec des sections, des visuels et des sources citées."
  ],
  "answers": [
   "Researcher",
   "Analyst",
   "Copilot Chat",
   "Copilot Search"
  ],
  "explanation": "Researcher est conçu pour des recherches complexes en plusieurs étapes : il prend plus de temps de traitement, pose des questions de clarification si nécessaire et livre un rapport structuré avec des sources issues du web et des données professionnelles. Le Copilot Chat standard est au contraire conçu pour la rapidité, avec des réponses courtes et un brainstorming léger, et Copilot Search trouve des contenus mais ne rédige pas de rapport.",
  "why": [
   "Une recherche approfondie en plusieurs étapes sur le web et les données professionnelles, avec sources et structure claire, c'est exactement le rôle de Researcher.",
   "Researcher calcule des statistiques avec du code et n'analyse que des tableaux.",
   "Researcher est une barre de recherche rapide qui ne renvoie que des liens vers des documents."
  ],
  "reviewReason": null
 },
 "enduser-ppt-101": {
  "product": "Copilot dans PowerPoint",
  "question": "Qui suis-je ?",
  "clues": [
   "Tu m'ouvres via l'icône en bas à droite de ton app.",
   "Avant de commencer, je te demande peut-être le public, la longueur et l'orientation graphique – mais tu peux aussi me laisser décider.",
   "Si ton organisation exige un kit de marque, j'applique ses logos, polices et couleurs.",
   "Je travaille au mieux à partir d'un document Word de moins de 24 Mo."
  ],
  "answers": [
   "Copilot dans PowerPoint",
   "Copilot dans Word",
   "Copilot Pages",
   "Researcher"
  ],
  "explanation": "Lors de la création d'une nouvelle présentation, Copilot dans PowerPoint pose des questions sur le public, la longueur et le design, applique le kit de marque de l'organisation si tu le sélectionnes et fonctionne au mieux avec des sources Word de moins de 24 Mo. Copilot dans Word produit en revanche du texte continu, et Researcher livre un rapport qu'il te faudrait encore transformer en diapositives.",
  "why": [
   "Créer des diapositives à partir d'une invite ou d'un fichier Word dans le design de l'entreprise est la mission principale de Copilot dans PowerPoint.",
   "Un kit de marque ne peut être appliqué que dans Word.",
   "Seul Researcher pose des questions sur le public et la longueur."
  ],
  "reviewReason": null
 },
 "enduser-search-101": {
  "product": "Copilot Search",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis plus loupe que plume.",
   "Tu peux me donner des mots-clés ou des questions entières en langage courant.",
   "Dans ma colonne de droite, tu limites les résultats à SharePoint, Teams, Outlook ou aux systèmes reliés par des connecteurs.",
   "Je n'existe que dans l'app Microsoft Copilot – et pas avec un simple droit d'accès à Copilot Chat."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Microsoft Search (recherche classique)",
   "Researcher"
  ],
  "explanation": "Copilot Search est la recherche d'entreprise assistée par l'IA dans l'app Microsoft Copilot : elle comprend les mots-clés et le langage courant et propose à droite un filtre de sources de données, y compris pour les systèmes tiers reliés par des connecteurs. Elle est incluse dans la licence Microsoft Copilot, mais pas dans Copilot Chat seul. La recherche classique Microsoft Search mise au contraire sur les mots-clés et ne renvoie qu'une liste de liens sans réponses IA.",
  "why": [
   "Trouver rapidement dans Microsoft 365 et via des connecteurs avec un filtre de sources, c'est exactement la raison d'être de Copilot Search.",
   "Copilot Search crée des rapports détaillés avec graphiques et recommandations.",
   "Copilot Search est intégré directement dans chaque app Microsoft 365 comme SharePoint."
  ],
  "reviewReason": null
 },
 "enduser-teams-101": {
  "product": "Copilot dans Teams",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un paramètre, pas une app à part entière.",
   "Les organisateurs me choisissent dans les options de réunion sous « Copilot et autres IA ».",
   "Avec moi, Copilot aide à prendre des notes et à lister les tâches, même si rien n'est enregistré ni transcrit.",
   "Après la réunion, Copilot n'apparaît dans l'onglet Récapitulatif que si quelqu'un a finalement lancé la transcription ou l'enregistrement."
  ],
  "answers": [
   "Option Copilot « Uniquement pendant la réunion »",
   "Option Copilot « Pendant et après la réunion »",
   "Transcription en direct",
   "Récapitulatif intelligent"
  ],
  "explanation": "Avec l'option « Uniquement pendant la réunion », Copilot travaille avec des données de reconnaissance vocale temporaires – pratique pour des réunions confidentielles sans enregistrement. Ensuite, Copilot n'est disponible dans l'onglet Récapitulatif qu'à partir du moment où une transcription a été lancée. Avec « Pendant et après la réunion », en revanche, la transcription est obligatoire. Attention : selon les stratégies de rétention Purview, les invites et les réponses peuvent tout de même être conservées.",
  "why": [
   "Cette option utilise des données vocales temporaires et ne nécessite pas de transcription.",
   "Cette option enregistre automatiquement la réunion pour le récapitulatif.",
   "Cette option désactive complètement Copilot pour la réunion."
  ],
  "reviewReason": null
 },
 "enduser-outlook-101": {
  "product": "Copilot dans Outlook",
  "question": "Qui suis-je ?",
  "clues": [
   "Je transforme des allers-retours en rendez-vous.",
   "Tu me lances directement depuis un fil d'e-mails dans le nouvel Outlook.",
   "Je propose un titre et un ordre du jour, joins le fil et ajoute toutes les personnes concernées comme participants.",
   "Si la discussion est classée confidentielle, tu n'obtiens de moi que l'objet d'origine – sans contenu généré."
  ],
  "answers": [
   "« Planifier avec Copilot » dans Outlook",
   "« Résumé par Copilot » dans Outlook",
   "Copilot dans Teams (récapitulatif de réunion)",
   "Copilot Pages"
  ],
  "explanation": "« Planifier avec Copilot » analyse un fil d'e-mails dans le nouvel Outlook, remplit le titre et l'ordre du jour d'une invitation, joint le fil et invite les personnes concernées. La fonction nécessite une licence Microsoft Copilot (professionnelle). Le « Résumé par Copilot », en revanche, se contente de résumer le fil sans créer d'invitation.",
  "why": [
   "La fonction transforme un fil d'e-mails en invitation prête à l'emploi avec ordre du jour et participants.",
   "La fonction se contente de résumer le fil et ne crée pas d'invitation.",
   "La fonction ne fonctionne qu'à partir d'une conversation Teams."
  ],
  "reviewReason": null
 },
 "enduser-excel-101": {
  "product": "Copilot dans Excel",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis l'une des trois façons dont Copilot travaille avec toi dans un tableur.",
   "Je ne me lance pas tout de suite : je te propose d'abord une démarche structurée.",
   "Ce n'est qu'une fois ma démarche vérifiée et confirmée par toi que le classeur est modifié.",
   "Sur iPad, je suis disponible avec le mode conversation, tandis que le mode modification y est encore en cours de déploiement."
  ],
  "answers": [
   "Mode planification de Copilot dans Excel",
   "Mode modification de Copilot dans Excel",
   "Mode conversation de Copilot dans Excel",
   "Analyst"
  ],
  "explanation": "En mode planification, Copilot dans Excel crée d'abord un plan structuré que tu vérifies et confirmes avant toute modification du classeur. Le mode modification est le mode par défaut et modifie directement le classeur ; le mode conversation fournit uniquement des analyses sans rien changer.",
  "why": [
   "Le mode planification sépare la planification de l'exécution : d'abord confirmer, ensuite modifier.",
   "Le mode planification est le réglage par défaut et modifie immédiatement les cellules.",
   "Le mode planification est un agent distinct en dehors d'Excel."
  ],
  "reviewReason": null
 },
 "enduser-word-101": {
  "product": "Copilot dans Word",
  "question": "Qui suis-je ?",
  "clues": [
   "Je t'accueille avant même que tu aies lu la première ligne.",
   "J'apparais en haut du document dès que tu ouvres un fichier assez long.",
   "Sous moi, tu trouves des suggestions qui t'emmènent directement dans une conversation sur le document.",
   "Je n'apparais de moi-même qu'avec une licence Microsoft Copilot (professionnelle), pour des fichiers dans OneDrive ou SharePoint et à partir de 200 mots."
  ],
  "answers": [
   "Résumé automatique dans Word",
   "« Résumé par Copilot » dans Outlook",
   "Résumé de fil dans Teams",
   "Aperçu audio dans Copilot Notebooks"
  ],
  "explanation": "Copilot dans Word peut afficher automatiquement un résumé en haut d'un document à son ouverture – à condition que tu aies une licence Microsoft Copilot (professionnelle), que le fichier soit stocké dans OneDrive ou SharePoint et qu'il compte au moins 200 mots. Sinon, tu génères le résumé manuellement via « Résumé ». Le résumé d'Outlook, en revanche, porte sur des fils d'e-mails, pas sur des documents.",
  "why": [
   "Le résumé apparaît en haut du document Word à l'ouverture et mène au chat via des suggestions.",
   "Le résumé n'apparaît que pour des fichiers stockés localement sur l'appareil.",
   "Le résumé ne fonctionne que pour les pièces jointes d'e-mails."
  ],
  "reviewReason": null
 },
 "enduser-onenote-101": {
  "product": "Copilot dans OneNote",
  "question": "Qui suis-je ?",
  "clues": [
   "Je vis là où tes idées atterrissent, sur des pages et dans des sections.",
   "Si tu me demandes un résumé, je prends par défaut toute la section.",
   "Tu accèdes à mes actions rapides via une icône directement sur la page ou par un clic droit.",
   "Si Windows Information Protection est actif sur ton appareil, je ne suis pas disponible."
  ],
  "answers": [
   "Copilot dans OneNote",
   "Copilot Notebooks",
   "Copilot dans Loop",
   "Copilot Pages"
  ],
  "explanation": "Copilot dans OneNote résume par défaut une section entière, crée des listes de tâches et est accessible via l'icône sur la page ou par un clic droit ; lorsque Windows Information Protection est activé, il n'est pas disponible. Copilot Notebooks, en revanche, rassemble des références choisies dans un espace de travail distinct et ne répond qu'à partir de celles-ci.",
  "why": [
   "Les résumés de sections entières et les actions rapides directement sur la page de notes sont typiques de Copilot dans OneNote.",
   "Copilot dans OneNote ne répond qu'à partir de fichiers que tu as ajoutés au préalable comme références.",
   "Copilot dans OneNote ne fonctionne que dans l'app Loop."
  ],
  "reviewReason": null
 },
 "enduser-teamschat-101": {
  "product": "Copilot dans Teams",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Tu rentres de trois semaines de vacances et tu veux savoir ce qui a été décidé dans la conversation de groupe du projet.",
   "Chaque affirmation doit renvoyer d'un clic au message d'origine dans la conversation."
  ],
  "answers": [
   "Ouvrir Copilot dans la conversation de groupe et indiquer la période dans l'invite",
   "« Résumer le fil » dans le menu de la conversation de groupe",
   "Researcher centré sur les données professionnelles",
   "Copilot Search filtré sur Teams"
  ],
  "explanation": "Copilot dans une conversation Teams résume les décisions et les tâches de précisément ce fil ; par défaut, il remonte 30 jours en arrière, et une période indiquée dans l'invite le rend plus ciblé. Via « Sources », la conversation défile directement jusqu'au message cité. « Résumer le fil » n'existe en revanche que pour les fils de canal (à partir de 1000 caractères), et Researcher est destiné à des rapports élaborés plutôt qu'à une mise à jour rapide.",
  "why": [
   "Copilot dans la conversation utilise exactement ce fil et relie ses sources aux messages individuels.",
   "« Résumer le fil » fonctionne dans chaque conversation individuelle ou de groupe.",
   "Seul Researcher peut lire les conversations Teams."
  ],
  "reviewReason": null
 },
 "enduser-workiq-101": {
  "product": "Copilot Chat",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Tu disposes d'une licence Microsoft Copilot et tu veux créer un aperçu du marché sur un concurrent.",
   "La réponse doit reposer uniquement sur le web public et un fichier joint – tes e-mails, conversations et documents ne doivent pas être utilisés."
  ],
  "answers": [
   "Copilot Chat avec le bouton Work IQ désactivé",
   "Copilot Chat avec le bouton Work IQ activé",
   "Copilot Search filtré sur SharePoint",
   "Copilot Notebook avec le fichier comme seule référence"
  ],
  "explanation": "Avec une licence Microsoft Copilot, le bouton Work IQ contrôle l'ancrage : désactivé, Copilot Chat ne s'appuie que sur les données web et les fichiers joints ; activé, il utilise en plus tes données professionnelles Microsoft 365. Copilot peut néanmoins continuer à utiliser la personnalisation et les informations que tu partages toi-même dans le chat. Un notebook, en revanche, n'utiliserait que les références ajoutées et pas le web.",
  "why": [
   "Work IQ désactivé, la réponse est ancrée uniquement dans les données web et les fichiers joints.",
   "Work IQ désactivé, toute utilisation du web est bloquée.",
   "Le bouton n'est visible que pour les personnes sans licence Copilot."
  ],
  "reviewReason": null
 },
 "enduser-decide-101": {
  "product": "Copilot Chat",
  "question": "À toi de choisir : quelle expérience convient ?",
  "clues": [
   "En deux minutes, il te faut cinq idées de titre pour une newsletter interne, que tu veux ensuite peaufiner par échanges successifs."
  ],
  "answers": [
   "Copilot Chat",
   "Researcher",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Pour des réponses courtes, un brainstorming léger et des échanges sans analyse lourde, Microsoft recommande le Copilot Chat standard – il est optimisé pour la rapidité. Researcher, en revanche, prend délibérément plus de temps pour des recherches en plusieurs étapes et des rapports avec sources ; pour cinq idées de titre, ce serait trop lourd.",
  "why": [
   "Un brainstorming rapide avec des allers-retours, c'est exactement l'usage prévu du chat standard.",
   "Researcher est plus rapide parce qu'il lit plus de sources en parallèle en arrière-plan.",
   "Le brainstorming n'est pas prévu dans Copilot Chat et n'est possible que via des agents."
  ],
  "reviewReason": null
 },
 "enduser-decide-102": {
  "product": "Copilot Notebooks",
  "question": "À toi de choisir : quelle expérience convient ?",
  "clues": [
   "Pour un appel d'offres, tu rassembles des offres, des présentations, des pages OneNote et deux liens web.",
   "Copilot doit répondre aux questions uniquement à partir de ce matériel précis – pas à partir de toute ta boîte aux lettres ou de ton OneDrive."
  ],
  "answers": [
   "Copilot Notebooks",
   "Copilot Pages",
   "Copilot Chat avec Work IQ",
   "Copilot Search"
  ],
  "explanation": "Un notebook Copilot est un espace de travail délimité : Copilot ne répond qu'à partir des références ajoutées – fichiers Office, PDF, pages OneNote ou URL web précises – et n'accède pas à tout ton OneDrive, à tes e-mails ou à tes conversations. Copilot Chat avec Work IQ chercherait au contraire largement dans tes données professionnelles, et Pages est une page de rédaction commune plutôt qu'un conteneur de sources.",
  "why": [
   "Les notebooks limitent volontairement l'ancrage aux références ajoutées.",
   "Les notebooks parcourent automatiquement toute ta boîte aux lettres.",
   "Les notebooks ne peuvent pas intégrer de contenu OneNote."
  ],
  "reviewReason": null
 },
 "enduser-odd-101": {
  "product": "Copilot Notebooks",
  "question": "L'intrus : qu'est-ce qu'un notebook Copilot ne sait PAS faire actuellement ?",
  "clues": [
   "Trois capacités appartiennent à Copilot Notebooks, une non."
  ],
  "answers": [
   "Répondre uniquement à partir des références ajoutées",
   "Créer un aperçu audio de tes contenus",
   "Respecter des instructions personnalisées de ton ou de format",
   "Créer des graphiques et des images directement dans le notebook"
  ],
  "explanation": "Copilot Notebooks répond uniquement à partir des références ajoutées, propose des aperçus audio à écouter et respecte des instructions personnalisées. Selon Microsoft, il n'est actuellement pas possible de créer des graphiques ou des images directement dans le notebook – Analyst, avec ses rapports incluant des graphiques, serait le meilleur choix pour cela. Autre limite : Copilot utilise au maximum 300 fichiers par notebook pour l'ancrage.",
  "why": [
   "La création d'images et de graphiques est une limitation actuelle documentée des notebooks.",
   "Les aperçus audio n'existent que dans Researcher.",
   "Les instructions personnalisées ne peuvent être définies que dans Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-odd-102": {
  "product": "Ancrage web",
  "question": "L'intrus : trois éléments ne sont PAS envoyés à Bing lors d'une recherche web – un l'est.",
  "clues": [
   "Copilot Chat enrichit une réponse avec des résultats web et génère pour cela une requête de recherche vers Bing."
  ],
  "answers": [
   "Ton invite complète et assez longue",
   "Des documents ou e-mails entiers de Microsoft 365",
   "Ton nom d'utilisateur, ton domaine ou ton ID de locataire",
   "Ton adresse IP client pour localiser les résultats"
  ],
  "explanation": "Copilot n'envoie à Bing qu'une courte requête dérivée de ton invite – pas l'invite entière (sauf si elle est très courte), pas de fichiers entiers ni d'informations Entra ID comme le nom d'utilisateur ou l'ID de locataire. L'adresse IP client est en revanche transmise afin que Bing puisse fournir des résultats adaptés, comme la météo locale.",
  "why": [
   "L'adresse IP est transmise pour la localisation – les trois autres éléments restent à l'écart.",
   "Copilot envoie toujours l'invite complète à Bing pour que la recherche soit précise.",
   "Copilot joint intégralement les documents référencés à la requête Bing."
  ],
  "reviewReason": null
 },
 "enduser-buy-101": {
  "product": "Analyst",
  "question": "Créer ou réutiliser : quelle est la meilleure voie ?",
  "clues": [
   "Un collègue veut créer son propre agent dans Copilot Studio pour fusionner plusieurs exports Excel et CSV, calculer des statistiques, repérer les valeurs aberrantes et produire des graphiques.",
   "Les données sont déjà dans OneDrive ; aucune action dans d'autres systèmes n'est nécessaire."
  ],
  "answers": [
   "Réutiliser l'existant : l'agent Analyst",
   "Créer son propre agent dans Copilot Studio",
   "Créer son propre agent avec Agent Builder",
   "Un flux Power Automate qui fusionne les fichiers"
  ],
  "explanation": "C'est précisément le rôle de l'agent Analyst de Microsoft : tu joins des fichiers Excel ou CSV, et il calcule des statistiques, repère tendances et valeurs aberrantes et livre un rapport avec graphiques et tableaux. Un agent personnalisé dans Copilot Studio ne ferait que reproduire la même valeur avec beaucoup plus d'efforts. Si Analyst n'apparaît pas dans ton app Copilot, ton administrateur ne l'a peut-être pas encore activé.",
  "why": [
   "Analyst couvre déjà plusieurs fichiers, les statistiques et les visualisations – le recréer n'apporte rien.",
   "Analyst ne peut lire qu'un seul fichier Excel de quelques lignes.",
   "L'analyse de données nécessite toujours un agent personnalisé avec connecteur."
  ],
  "reviewReason": null
 },
 "enduser-nba-101": {
  "product": "Copilot dans PowerPoint",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Tu demandes à Copilot dans PowerPoint de créer une présentation à partir d'un concept Word de 40 pages.",
   "Le résultat répartit les contenus de façon arbitraire sur les diapositives – dans le document Word, tout est simplement du texte en gras."
  ],
  "answers": [
   "Appliquer des styles de titre dans le document Word et faire recréer la présentation",
   "Exporter le document Word en PDF et réessayer",
   "Faire plutôt créer la présentation par Researcher",
   "Restructurer toutes les diapositives à la main et renoncer à Copilot"
  ],
  "explanation": "Microsoft recommande d'utiliser des styles dans le document Word : ils permettent à Copilot de reconnaître la structure et de la répartir judicieusement en diapositives. Il est aussi utile d'insérer des images pertinentes dans le document et de partir du modèle de l'organisation. Un export PDF ou le passage à Researcher ne règle en revanche pas le vrai problème – l'absence de plan.",
  "why": [
   "Les styles donnent à Copilot le plan à partir duquel naît la structure des diapositives.",
   "Copilot ne lit correctement les documents Word que sous forme de PDF.",
   "Researcher crée des présentations directement dans le design de l'entreprise."
  ],
  "reviewReason": null
 },
 "enduser-nba-102": {
  "product": "Copilot dans Teams",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Lors de la réunion de projet, Copilot était réglé sur « Uniquement pendant la réunion », et personne n'a lancé de transcription.",
   "Le lendemain, tu demandes à Copilot dans la conversation de réunion ce qui a été dit sur le budget – la réponse ne s'appuie que sur le chat écrit."
  ],
  "answers": [
   "Lancer la transcription en direct lors des prochaines réunions pour que Copilot connaisse aussi ensuite ce qui a été dit",
   "Ouvrir l'onglet Récapitulatif – ce qui a été dit y est enregistré de toute façon",
   "Demander à Copilot dans la conversation de réunion de recharger les données vocales après coup",
   "Demander à Researcher, car il a accès à tous les audios des réunions"
  ],
  "explanation": "Pour poser des questions sur ce qui a été dit après la réunion, il faut une transcription. Avec « Uniquement pendant la réunion » et sans transcription, Copilot dans la conversation de réunion n'utilise que le chat écrit, et les données vocales temporaires ne sont plus disponibles après la réunion. L'onglet Récapitulatif ne propose en revanche Copilot que si la réunion a été transcrite.",
  "why": [
   "Ce n'est qu'avec une transcription que Copilot peut accéder à ce qui a été dit après la réunion.",
   "L'onglet Récapitulatif enregistre ce qui a été dit même sans transcription.",
   "Copilot peut restaurer après coup des données vocales temporaires."
  ],
  "reviewReason": null
 },
 "enduser-myth-101": {
  "product": "Copilot Pages",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Tu peux utiliser Copilot Pages sans licence complémentaire Microsoft Copilot – une licence OneDrive avec un site OneDrive actif suffit. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Réalité. Selon Microsoft, Copilot Pages nécessite une licence OneDrive et un site OneDrive actif, mais aucune licence complémentaire Copilot. Beaucoup pensent que Pages est une fonction réservée au premium – c'est plutôt le cas de Copilot Notebooks, qui nécessite une licence Microsoft Copilot ou Copilot Chat.",
  "why": [
   "Pages dépend de OneDrive, pas de la licence complémentaire Copilot.",
   "Pages est une fonction premium visible uniquement avec une licence complémentaire Copilot.",
   "Pages nécessite en plus une licence Teams Premium."
  ],
  "reviewReason": null
 },
 "enduser-myth-102": {
  "product": "Copilot dans Excel",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Avec la formule =COPILOT(), tu classes aujourd'hui les commentaires clients directement dans les cellules – c'est la méthode recommandée. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Mythe. La fonction COPILOT était une fonction en préversion et n'est plus disponible depuis le 14 septembre 2026 ; lorsqu'une telle cellule est recalculée, elle affiche #NOM?, tandis que les résultats déjà calculés restent en tant que valeurs mises en cache. Microsoft recommande à la place le volet Copilot dans Excel, par exemple avec « Classe chacune des entrées de B2:B100 et ajoute le résultat dans une nouvelle colonne ».",
  "why": [
   "La fonction a été retirée ; le volet Copilot prend en charge ce type de tâches.",
   "La fonction est le seul moyen de classer du texte avec l'IA dans Excel.",
   "La fonction marche toujours, mais uniquement dans Excel pour le web."
  ],
  "reviewReason": null
 },
 "enduser-tool-101": {
  "product": "Copilot dans Teams",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu as tapé une réponse brève dans un canal Teams et tu veux la reformuler de façon plus professionnelle et plus courte avant de l'envoyer."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "La zone de rédaction de Teams propose « Réécrire avec Copilot » : tu peux reformuler le message ou ajuster sa longueur et son ton, par exemple concis ou professionnel – même après coup pour des messages déjà envoyés. Un détour par Copilot Chat ne ferait qu'ajouter du copier-coller.",
  "why": [
   "La réécriture et l'ajustement du ton sont intégrés directement dans la zone de rédaction de Teams.",
   "Copilot ne peut pas modifier les messages dans les canaux.",
   "Il faut pour cela un agent personnalisé créé avec Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-tool-102": {
  "product": "Researcher",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "D'ici demain, il te faut une analyse concurrentielle solide avec sources, qui combine des rapports web récents et vos documents de stratégie internes."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Avec Researcher, Microsoft fournit un agent prêt à l'emploi pour la recherche approfondie avec citation des sources ; tu le trouves dans Microsoft Copilot sous « Agents » – avec une licence Microsoft Copilot et à condition que ton administrateur l'ait activé. Un agent personnalisé serait un effort inutile, et un Copilot Chat rapide donne plutôt une réponse courte qu'un rapport structuré.",
  "why": [
   "Researcher est un agent fourni par Microsoft précisément pour la recherche approfondie avec sources.",
   "Pour combiner web et sources internes, il faut toujours créer son propre agent.",
   "Les analyses concurrentielles sont bloquées pour Copilot pour des raisons de conformité."
  ],
  "reviewReason": null
 },
 "enduser-tool-103": {
  "product": "Copilot dans Excel",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Dans ton classeur budgétaire ouvert, tu veux reprendre des chiffres d'un second classeur sur SharePoint et en tirer un tableau croisé dynamique avec graphique."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Copilot dans Excel peut récupérer des données d'autres classeurs dans OneDrive, SharePoint ou sur ton ordinateur et créer des tableaux croisés dynamiques et des graphiques liés aux données sources – directement dans ton fichier, qui reste modifiable. Copilot Cowork serait surdimensionné pour cette seule étape dans un fichier ouvert.",
  "why": [
   "L'import, les tableaux croisés dynamiques et les graphiques font partie des fonctions clés de Copilot dans Excel.",
   "Copilot dans Excel ne peut travailler qu'avec les données de la feuille active.",
   "Les tableaux croisés dynamiques ne peuvent être créés qu'avec un agent personnalisé."
  ],
  "reviewReason": null
 },
 "enduser-tool-104": {
  "product": "Copilot dans Teams",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu organises un entretien RH confidentiel dans Teams. La consigne : pas d'enregistrement, pas de transcription et aucune analyse de l'entretien par l'IA."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Ici, s'en passer est le bon choix : en tant qu'organisateur, tu règles Copilot sur « Désactivé » dans les options de réunion – personne ne peut alors utiliser Copilot, et l'enregistrement ainsi que la transcription sont également désactivés. « Uniquement pendant la réunion » permettrait au contraire encore une analyse par l'IA avec des données vocales temporaires.",
  "why": [
   "La consigne exclut toute analyse par l'IA – avec « Désactivé », Copilot, l'enregistrement et la transcription sont désactivés.",
   "Avec « Uniquement pendant la réunion », Copilot n'analyse absolument rien.",
   "Un agent personnalisé dans Copilot Studio peut tout de même analyser des entretiens confidentiels."
  ],
  "reviewReason": null
 },
 "enduser-tool-105": {
  "product": "Copilot Chat",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Lors d'une recherche web, tu veux voir exactement quels termes Copilot a utilisés sur le web afin d'améliorer ton invite."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Copilot n'affiche les requêtes de recherche web exactes que dans Microsoft Copilot Chat, dans la section des sources de la réponse – elles ne sont pas disponibles dans le volet Copilot de Word ou de PowerPoint. De plus, ces requêtes ne restent visibles dans le fil de conversation que pendant 24 heures.",
  "why": [
   "Seul Copilot Chat affiche dans ses citations les requêtes envoyées à Bing.",
   "Les termes de recherche ne sont visibles que dans le volet Copilot de Word.",
   "Les requêtes de recherche ne sont jamais visibles pour les utilisateurs, uniquement pour les administrateurs."
  ],
  "reviewReason": null
 },
 "enduser-tool-106": {
  "product": "Copilot dans OneNote",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tes notes OneNote de cinq ateliers se trouvent dans une même section ; tu veux en tirer la liste des tâches en suspens."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Copilot dans OneNote crée des listes de tâches à partir d'une page, d'une section ou d'un texte sélectionné – via le bouton Copilot du ruban ou par un clic droit. Un agent personnalisé ou Copilot Cowork ne serait qu'un détour pour cette tâche clairement définie dans tes propres notes.",
  "why": [
   "Les listes de tâches à partir de notes sont une fonction intégrée de Copilot dans OneNote.",
   "Copilot dans OneNote ne peut reformuler que des phrases isolées.",
   "Les listes de tâches à partir de notes nécessitent toujours un agent existant."
  ],
  "reviewReason": null
 },
 "enduser-cowork-plugin-201": {
  "product": "Copilot Cowork",
  "question": "Qui suis-je ?",
  "clues": [
   "Je rends un assistant numérique plus intelligent sans que tu doives le reconstruire.",
   "Je peux apporter des compétences (skills), des connecteurs, ou les deux.",
   "Tu me trouves dans le Microsoft 365 App Store – ou ton service informatique me déploie automatiquement.",
   "Si ton service informatique m'a déployé, tu ne peux pas me supprimer, mais tu peux m'activer ou me désactiver pour tes sessions."
  ],
  "answers": [
   "Plugin Cowork",
   "Compétence Cowork personnelle (SKILL.md)",
   "Agent Builder",
   "Connecteur Copilot (connecteur Graph)"
  ],
  "explanation": "Un plugin Cowork est un package du Microsoft 365 App Store qui ajoute à Cowork de nouvelles compétences (expertise métier) et des connecteurs (services externes). Les plugins déployés par le service informatique apparaissent automatiquement et ne peuvent pas être supprimés, mais tu peux les activer ou les désactiver dans le panneau Sources & Skills. Une compétence personnelle (SKILL.md) se trouve en revanche dans ton OneDrive et n'apporte aucun connecteur ; Agent Builder crée un agent séparé au lieu d'étendre Cowork.",
  "why": [
   "Les plugins regroupent compétences et connecteurs, viennent de l'App Store ou du service informatique et s'activent par session.",
   "On dépose toujours soi-même les plugins sous forme de fichier SKILL.md dans OneDrive.",
   "Les plugins sont des agents autonomes qu'on assemble dans Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-temporarychat-201": {
  "product": "Copilot Chat",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis une conversation qui n'emporte rien avec elle.",
   "Je n'accède à aucune information personnalisée et je n'en enregistre aucune.",
   "Ensuite, tu ne me retrouves pas dans ton historique de chat – et Copilot ne peut plus non plus faire référence à moi.",
   "Tu me lances en haut à droite de la page Copilot Chat."
  ],
  "answers": [
   "Chat temporaire",
   "Instructions personnalisées",
   "Copilot Memory",
   "Copilot Notebooks"
  ],
  "explanation": "Un chat temporaire n'utilise ni ne met à jour la mémoire ou la personnalisation et n'apparaît pas ensuite dans l'historique. Attention : les stratégies de rétention de ton organisation peuvent tout de même conserver ces chats. Copilot Memory fait l'inverse et retient tes préférences d'une conversation à l'autre ; les instructions personnalisées s'appliquent durablement aux futurs chats.",
  "why": [
   "Le chat temporaire laisse de côté la mémoire et l'historique – idéal pour une question ponctuelle sans personnalisation.",
   "Le chat temporaire efface en plus tous les souvenirs existants de Copilot.",
   "Le chat temporaire est protégé de toute stratégie de rétention de l'organisation."
  ],
  "reviewReason": null
 },
 "enduser-custominstructions-201": {
  "product": "Copilot Chat",
  "question": "Qui suis-je ?",
  "clues": [
   "J'agis en arrière-plan avant même que tu commences à taper.",
   "Je ne m'applique pas à une seule invite, mais aux conversations futures.",
   "Tu peux me dire que les résumés de réunion doivent toujours être présentés sous forme de puces.",
   "Tu me trouves dans les paramètres du chat, sous Personnalisation – avec mon propre bouton d'activation."
  ],
  "answers": [
   "Instructions personnalisées",
   "Copilot Memory",
   "Chat temporaire",
   "Prompt Coach"
  ],
  "explanation": "Tu définis toi-même les instructions personnalisées dans les paramètres du chat, sous Personnalisation, par exemple sur le format des réponses ou des informations sur toi ; Copilot en tient compte dans les conversations futures. Copilot Memory retient au contraire automatiquement des détails des chats précédents sans que tu les formules. Prompt Coach t'aide à rédiger des invites individuelles, mais n'enregistre aucune préférence.",
  "why": [
   "Tu rédiges toi-même les instructions, et Copilot les applique aux réponses futures.",
   "Copilot crée automatiquement les instructions à partir de tes e-mails.",
   "Les instructions ne s'appliquent qu'au chat actuellement ouvert."
  ],
  "reviewReason": null
 },
 "enduser-researcher-201": {
  "product": "Researcher",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne suis pas le plus rapide – et c'est voulu.",
   "Avant de commencer, je te pose parfois des questions de clarification ; tu peux aussi simplement dire « Vas-y ».",
   "Je combine des sources web avec des fichiers, e-mails, réunions et conversations auxquels tu as accès.",
   "À la fin, tu reçois un rapport structuré avec les sources citées."
  ],
  "answers": [
   "Researcher",
   "Copilot Chat",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Researcher est conçu pour des recherches approfondies en plusieurs étapes ; il prend volontairement plus de temps et livre un rapport structuré citant des sources web et professionnelles. Au travail, il nécessite une licence Microsoft 365 Copilot. Copilot Chat est au contraire optimisé pour des réponses rapides et de courts résumés, et Analyst se concentre sur l'analyse de données plutôt que sur la recherche.",
  "why": [
   "Après d'éventuelles questions de clarification, Researcher livre un rapport détaillé et sourcé à partir du web et des données professionnelles.",
   "Researcher est l'option la plus rapide pour des réponses courtes d'une phrase.",
   "Researcher analyse uniquement des tableaux Excel et calcule des statistiques."
  ],
  "reviewReason": null
 },
 "enduser-analyst-201": {
  "product": "Analyst",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis comme un expert disponible à la demande – sans pause café.",
   "Des milliers de lignes réparties dans plusieurs fichiers ne me font pas peur.",
   "Je calcule des statistiques, repère des tendances et montre les valeurs aberrantes – pas besoin d'être un pro des données.",
   "Tu m'ouvres sous Agents et tu joins tes fichiers Excel ou CSV via l'icône +."
  ],
  "answers": [
   "Analyst",
   "Copilot dans Excel",
   "Researcher",
   "Copilot Notebooks"
  ],
  "explanation": "Analyst est l'agent d'analyse de données : il regroupe les données de plusieurs fichiers comme Excel ou CSV, calcule des indicateurs, détecte tendances et valeurs aberrantes et livre un rapport lisible avec graphiques et tableaux. Copilot dans Excel travaille au contraire directement dans le classeur ouvert. Si Analyst n'apparaît pas chez toi, ton administrateur ne l'a peut-être pas activé.",
  "why": [
   "Analyst regroupe les données de plusieurs fichiers et fait ressortir tendances et valeurs aberrantes sans expertise.",
   "Analyst ne fonctionne que dans un seul classeur Excel ouvert.",
   "Analyst est un agent de recherche qui résume surtout des pages web."
  ],
  "reviewReason": null
 },
 "enduser-promptcoach-201": {
  "product": "Rédaction d'invites",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un agent créé par Microsoft lui-même.",
   "Je n'apparais dans ta navigation que si tu m'ajoutes depuis « Tous les agents ».",
   "Je t'apprends à mieux structurer tes demandes.",
   "Ma devise : mieux demander pour mieux obtenir."
  ],
  "answers": [
   "Prompt Coach",
   "Writing Coach",
   "Idea Coach",
   "Researcher"
  ],
  "explanation": "Prompt Coach est un agent conçu par Microsoft qui te montre comment structurer tes demandes à Copilot et à d'autres agents pour obtenir des réponses plus précises. Comme Writing Coach et Idea Coach, tu dois d'abord l'ajouter depuis « Tous les agents ». Writing Coach améliore au contraire le ton, la grammaire et le style de textes finis, et Idea Coach t'aide à développer des idées.",
  "why": [
   "Prompt Coach t'entraîne à mieux construire tes demandes à Copilot.",
   "Prompt Coach corrige la grammaire et le style des e-mails et des rapports.",
   "Prompt Coach est automatiquement épinglé dans la navigation de gauche."
  ],
  "reviewReason": null
 },
 "enduser-cowork-trigger-201": {
  "product": "Copilot Cowork",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne regarde pas l'heure, mais ce qui se passe.",
   "Je me déclenche quand un e-mail correspondant arrive ou quand tu es mentionné dans un canal Teams.",
   "Par défaut, je prépare seulement les réponses et je demande ton approbation avant l'envoi.",
   "Tu me trouves à côté des invites planifiées sur la page Automatisations."
  ],
  "answers": [
   "Tâche déclenchée par un événement dans Copilot Cowork",
   "Invite planifiée dans Copilot Cowork",
   "Règle Outlook",
   "Flux Power Automate"
  ],
  "explanation": "Les tâches déclenchées par un événement dans Cowork démarrent lorsqu'il se passe quelque chose – par exemple l'arrivée d'un e-mail correspondant ou un message Teams qui te mentionne. Par défaut, elles fonctionnent selon le principe « brouillon puis approbation » et s'exécutent uniquement avec tes autorisations. Une invite planifiée démarre au contraire à une heure fixe, et une règle Outlook trie ou déplace des e-mails sans rédiger de réponses par IA.",
  "why": [
   "Le déclencheur est un événement, et les actions sont préparées pour approbation par défaut.",
   "La tâche s'exécute toujours à une heure fixe, indépendamment des messages entrants.",
   "La tâche envoie les réponses immédiatement et sans demander, car elle s'exécute avec des droits d'administrateur."
  ],
  "reviewReason": null
 },
 "enduser-sensitivitylabel-201": {
  "product": "Microsoft Purview",
  "question": "Qui suis-je ?",
  "clues": [
   "Je reste attachée aux fichiers et aux e-mails et je révèle leur degré de sensibilité.",
   "Si une réponse de Copilot Chat s'appuie sur plusieurs sources, j'apparais à mon niveau le plus élevé.",
   "Quand Copilot crée un nouveau contenu à partir de sources étiquetées, je peux suivre.",
   "Si j'apporte un chiffrement, tu as besoin des droits d'utilisation VIEW et EXTRACT pour que Copilot puisse résumer."
  ],
  "answers": [
   "Étiquette de confidentialité",
   "Lien de partage",
   "Stratégie de rétention",
   "Stratégie DLP (protection contre la perte de données)"
  ],
  "explanation": "Copilot respecte les étiquettes de confidentialité de Microsoft Purview : Copilot Chat peut afficher l'étiquette des sources utilisées – celle de priorité la plus élevée s'il y en a plusieurs – et les nouveaux contenus peuvent en hériter. Si l'étiquette applique un chiffrement, il te faut VIEW et EXTRACT ; sinon Copilot renvoie au mieux un lien. Une stratégie DLP peut empêcher Copilot de résumer, mais elle n'est pas transmise aux nouveaux contenus comme étiquette visible.",
  "why": [
   "L'étiquette est affichée, héritée par les nouveaux contenus et, via le chiffrement, contrôle ce que Copilot peut résumer.",
   "L'étiquette permet à Copilot de résumer du contenu même sans tes droits de lecture.",
   "Copilot ignore l'étiquette dès que le fichier se trouve dans OneDrive."
  ],
  "reviewReason": null
 },
 "enduser-prompt-goal-201": {
  "product": "Rédaction d'invites",
  "question": "Quelle invite corrige le mieux l'invite trop vague ?",
  "clues": [
   "Invite trop vague : « Fais un support de formation sur la gestion du temps. »"
  ],
  "answers": [
   "Rédige le plan d'un manuel de formation sur la gestion du temps pour des professionnels en travail hybride, avec beaucoup de réunions virtuelles et des délais serrés. Ton : amical et encourageant.",
   "Fais un très bon support de formation professionnel sur la gestion du temps – détaillé, s'il te plaît !",
   "Gestion du temps, formation, hybride, réunions, délais.",
   "Tu es un expert. Fais un support de formation sur la gestion du temps, mais pas ennuyeux."
  ],
  "explanation": "Une bonne invite précise non seulement l'objectif, mais aussi le contexte (pour qui, pourquoi) et les attentes (forme, ton) – c'est exactement ce qu'ajoute la meilleure option. L'option B ne fait qu'ajouter des adjectifs, l'option C aligne des mots-clés sans objectif clair. L'option D attribue un rôle, mais ne dit pas pour qui ni sous quelle forme le support doit être créé.",
  "why": [
   "Objectif, contexte et attentes indiquent clairement ce qui doit être produit et pour qui.",
   "Plus d'insistance comme « très bon » et « détaillé » remplace le contexte manquant.",
   "Plus une invite est courte et réduite à des mots-clés, plus Copilot répond précisément."
  ],
  "reviewReason": null
 },
 "enduser-prompt-order-201": {
  "product": "Rédaction d'invites",
  "question": "Quelle invite corrige le mieux l'invite trop vague ?",
  "clues": [
   "Invite trop vague : « /Rapport-trimestriel-T3.docx – résume ça. Pas trop long et sans jargon. »"
  ],
  "answers": [
   "Résume les cinq résultats les plus importants pour l'équipe de direction, en langage simple et en 150 mots maximum. Utilise pour cela /Rapport-trimestriel-T3.docx.",
   "/Rapport-trimestriel-T3.docx – résume ça. Surtout pas trop long, surtout pas de jargon, pas de tableaux.",
   "Utilise /Rapport-trimestriel-T3.docx. Résume. N'écris pas trop long et n'utilise pas de jargon. Merci !",
   "Résume en langage simple tous les rapports trimestriels que tu trouves."
  ],
  "explanation": "Selon les conseils de Microsoft, les instructions positives (« en langage simple, 150 mots maximum ») fonctionnent mieux que les interdictions, et les dernières parties d'une invite ont plus de poids – les sources précises vont donc à la fin. L'option B ne fait que renforcer les interdictions, l'option C les conserve et place la source au début. L'option D renonce à la source précise et favorise des résultats imprécis.",
  "why": [
   "Des attentes formulées positivement, le public cible et la source à la fin donnent à Copilot la direction la plus claire.",
   "Plus une invite contient d'interdictions, plus Copilot les respecte précisément.",
   "La source doit toujours venir en premier, car Copilot accorde le plus de poids au début de l'invite."
  ],
  "reviewReason": null
 },
 "enduser-prompt-researcher-201": {
  "product": "Researcher",
  "question": "Quelle invite corrige le mieux l'invite trop vague ?",
  "clues": [
   "Invite trop vague pour Researcher : « Rédige un rapport pour mon entretien annuel. »"
  ],
  "answers": [
   "Rédige un rapport sur ma contribution au projet Contoso pour mon entretien annuel. Utilise uniquement des sources professionnelles comme les e-mails, réunions et fichiers, pas le web.",
   "Rédige un rapport très détaillé et professionnel pour mon entretien annuel, avec beaucoup de graphiques.",
   "Cherche sur le web des conseils pour les entretiens annuels et rédige mon rapport à partir de ça.",
   "Rédige un rapport pour mon entretien annuel et ne me pose aucune question."
  ],
  "explanation": "Pour Researcher, Microsoft recommande d'être précis (quel projet, quel objectif) et de définir le périmètre de recherche – sources professionnelles, web ou les deux. La meilleure option fait les deux. L'option web oriente la recherche vers l'extérieur alors qu'il s'agit de ta propre contribution, et l'option sans questions renonce à la phase où tu peux orienter le rapport.",
  "why": [
   "Un sujet précis et un périmètre de recherche clairement défini mènent à un rapport ciblé.",
   "Beaucoup de graphiques et de longueur rendent automatiquement un rapport plus pertinent.",
   "Les questions de Researcher ne font que ralentir et devraient toujours être évitées."
  ],
  "reviewReason": null
 },
 "enduser-myth-randomness-201": {
  "product": "Utilisation responsable",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Si je saisis deux fois la même invite, j'obtiens à coup sûr deux fois exactement la même réponse. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Mythe. Copilot repose sur de grands modèles de langage comportant une part d'aléatoire ; la même invite produit donc généralement des résultats légèrement différents. Si tu as besoin de résultats fiables, vérifie les réponses et compare-les avec des sources dignes de confiance au lieu de compter sur une réponse « fixe ».",
  "why": [
   "Les modèles de langage comportent de l'aléatoire – même entrée, résultat légèrement différent.",
   "Copilot enregistre chaque réponse et la restitue à l'identique pour la même invite.",
   "Les réponses ne varient qu'avec la recherche web activée ; sans le web, elles sont toujours identiques."
  ],
  "reviewReason": null
 },
 "enduser-myth-alwaysallow-201": {
  "product": "Copilot Cowork",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Si je choisis Toujours autoriser dans Cowork lors de l'envoi d'un e-mail, cela ne vaut que pour la conversation en cours – et je peux révoquer ce choix dans le panneau latéral. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Fait. Selon Microsoft, Toujours autoriser et les autres options « ne plus demander » ne s'appliquent qu'à la conversation en cours ; tu peux les vérifier et les révoquer dans la section Autorisations du panneau latéral. Une idée reçue courante veut que cela crée une autorisation permanente pour toutes les tâches futures – mais dans une nouvelle conversation, Cowork redemande, et tu restes responsable de chaque action.",
  "why": [
   "L'approbation sans confirmation se limite à la conversation en cours et peut être révoquée.",
   "Le paramètre s'applique durablement à toutes les tâches Cowork de ton compte et ne peut pas être annulé.",
   "Le paramètre s'applique à toute l'organisation, pour tous les collègues."
  ],
  "reviewReason": null
 },
 "enduser-myth-webquery-201": {
  "product": "Ancrage web",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Quand Copilot Chat cherche sur le web, il envoie à Bing toute mon invite, fichier joint compris, comme requête de recherche. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Mythe. Copilot génère, à partir de ton invite ou d'un fichier chargé, seulement une courte requête de quelques mots ; l'invite complète n'est utilisée que si elle est déjà très courte. Le bouton Sources sous la réponse te montre la requête exacte envoyée à Bing et les pages utilisées – pratique pour améliorer ton invite.",
  "why": [
   "Copilot ne déduit qu'une courte requête de recherche, visible sous Sources.",
   "Bing reçoit toujours l'invite complète pour une recherche plus précise.",
   "Les fichiers joints sont envoyés intégralement à Bing s'ils sont assez petits."
  ],
  "reviewReason": null
 },
 "enduser-nba-cowork-approval-201": {
  "product": "Copilot Cowork",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Cowork a créé un rapport d'avancement à partir de tes notes et affiche maintenant la boîte de dialogue d'approbation pour l'envoyer à 12 personnes. Tu ne connais pas l'une des adresses."
  ],
  "answers": [
   "Ne pas approuver : choisir Annuler, faire corriger la liste des destinataires et vérifier à nouveau le nouveau brouillon",
   "Choisir Toujours autoriser dans la liste déroulante pour que les étapes suivantes aillent plus vite",
   "Choisir Envoyer – Cowork a bien déduit les destinataires de tes propres données",
   "Choisir Envoyer puis rappeler dans Outlook l'e-mail envoyé à l'adresse inconnue"
  ],
  "explanation": "Tu es responsable des actions que Copilot effectue en ton nom. Microsoft recommande de vérifier destinataires, contenu et autres paramètres dans la boîte de dialogue d'approbation et de ne pas ignorer les approbations en cas de doute, car Copilot peut se tromper ou mal interpréter des instructions. Toujours autoriser supprimerait même le contrôle pour des actions similaires, et un rappel ultérieur n'est pas une protection fiable.",
  "why": [
   "La boîte de dialogue d'approbation est précisément le moment de vérifier destinataires et contenu, et d'annuler si nécessaire.",
   "Comme Cowork travaille avec tes données, ses listes de destinataires sont toujours correctes.",
   "Avec Toujours autoriser, Cowork vérifie ensuite lui-même les destinataires plus attentivement."
  ],
  "reviewReason": null
 },
 "enduser-decide-chatcowork-201": {
  "product": "Copilot Chat",
  "question": "À toi de choisir : quelle expérience Copilot convient ?",
  "clues": [
   "Avant le point quotidien, tu veux savoir en deux minutes ce qui s'est passé depuis hier dans le projet Alpha. Tu n'as aucune action à mener ni fichier à créer."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot Cowork",
   "Researcher",
   "Agent Builder"
  ],
  "explanation": "Selon Microsoft, Copilot Chat est idéal pour des étapes uniques, rapides et ciblées comme un point quotidien ou l'état d'un projet – les réponses arrivent en quelques secondes ou minutes (avec une licence Microsoft 365 Copilot, aussi à partir de tes données professionnelles). Copilot Cowork vaut la peine quand Copilot doit agir dans plusieurs applications, ce qui prend de quelques minutes à quelques heures. Researcher produit des rapports détaillés, ce qui est trop pour un aperçu de deux minutes.",
  "why": [
   "Un aperçu rapide sans action est une étape unique typique pour Copilot Chat.",
   "Cowork est toujours le meilleur choix dès qu'un projet est mentionné.",
   "L'état d'un projet nécessite obligatoirement un agent dédié."
  ],
  "reviewReason": null
 },
 "enduser-usecase-pages-201": {
  "product": "Copilot Pages",
  "question": "Quelle expérience Copilot convient le mieux ?",
  "clues": [
   "Researcher t'a fourni un rapport de marché pour la nouvelle stratégie produit.",
   "Ton équipe doit continuer à travailler ensemble sur le résultat, directement depuis la réponse de Copilot."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Dans le scénario marketing de la Microsoft Scenario Library, le résultat de Researcher est exporté vers Pages pour que l'équipe puisse y collaborer (scénario avec licence Microsoft 365 Copilot). Copilot Pages transforme une réponse de Copilot en page modifiable et partageable. Dans le même scénario, Analyst sert à analyser les tendances du marché, pas à la rédaction commune, et Copilot Search trouve du contenu au lieu de le rendre disponible pour la collaboration.",
  "why": [
   "Pages transforme la réponse en page partagée et modifiable pour l'équipe.",
   "Analyst est l'endroit où les équipes rédigent des textes ensemble.",
   "Copilot Search enregistre les réponses comme documents partagés."
  ],
  "reviewReason": null
 },
 "enduser-alarm-overshare-201": {
  "product": "Utilisation responsable",
  "question": "Alerte gouvernance : qu'est-ce qui se cache derrière ?",
  "clues": [
   "Tu demandes des chiffres budgétaires à Copilot. Dans la réponse apparaît une liste des salaires des RH qui ne t'est pas vraiment destinée."
  ],
  "answers": [
   "Copilot n'a rien contourné : le fichier est partagé avec toi (surpartage) – ne pas le réutiliser et informer le propriétaire ou l'informatique",
   "Copilot a contourné tes autorisations – c'est une erreur de Copilot",
   "La recherche web a trouvé la liste – il suffit de la désactiver",
   "Aucun problème : tout ce que Copilot affiche, tu peux automatiquement le réutiliser"
  ],
  "explanation": "Copilot ne résume que des contenus auxquels tu as déjà accès. Si quelque chose de confidentiel apparaît, c'est que le fichier est partagé trop largement – Copilot ne fait que rendre ce surpartage visible. La solution passe par les partages et le contrôle d'accès, que le propriétaire ou l'informatique doivent corriger ; désactiver la recherche web n'aide pas, car les fichiers internes ne viennent pas du web.",
  "why": [
   "Copilot respecte les autorisations ; le problème est un partage trop large du fichier.",
   "Copilot peut étendre de lui-même les droits de lecture si nécessaire.",
   "Les listes de salaires internes arrivent dans les réponses de Copilot via la recherche web Bing."
  ],
  "reviewReason": null
 },
 "enduser-odd-cowork-201": {
  "product": "Copilot Cowork",
  "question": "L'intrus : que ne peut PAS faire Copilot Cowork ?",
  "clues": [
   "D'après la documentation, Cowork peut accomplir trois de ces tâches ; l'une est volontairement exclue."
  ],
  "answers": [
   "Supprimer un dossier de projet avec ses fichiers dans SharePoint",
   "Modifier directement un fichier Excel existant dans SharePoint",
   "Créer automatiquement un rapport hebdomadaire chaque vendredi",
   "Utiliser un ancien chat Copilot comme contexte pour une nouvelle tâche"
  ],
  "explanation": "D'après les questions fréquentes, Cowork ne peut pas supprimer de fichiers ni de dossiers dans OneDrive ou SharePoint – c'est une limite voulue. En revanche, il modifie les fichiers Word, Excel et PowerPoint existants directement à leur emplacement, en conservant l'historique des versions. Tu peux aussi planifier des invites et ajouter d'anciens chats ou tâches comme contexte.",
  "why": [
   "La suppression de fichiers et de dossiers dans OneDrive ou SharePoint est exclue pour Cowork.",
   "Cowork peut seulement lire les fichiers Office existants, jamais les modifier.",
   "Les tâches récurrentes doivent toujours être créées avec Power Automate."
  ],
  "reviewReason": null
 },
 "enduser-usecase-webtoggle-201": {
  "product": "Ancrage web",
  "question": "Quel paramètre convient le mieux ?",
  "clues": [
   "Ton organisation autorise la recherche web. Tu veux toutefois que Copilot n'inclue plus de contenu web dans tes réponses – aussi lors des prochaines sessions et sur tes autres appareils."
  ],
  "answers": [
   "Désactiver le bouton « Recherche web » dans les paramètres, sous Personnalisation > Avancé",
   "Lancer un chat temporaire pour chaque question",
   "Demander à l'informatique de désactiver la stratégie « Allow web search in Copilot » pour toute l'entreprise",
   "Désactiver les expériences connectées facultatives dans Word et Teams"
  ],
  "explanation": "Si l'informatique autorise la recherche web, tu peux la désactiver toi-même avec le bouton sous Personnalisation > Avancé ; ta préférence est conservée d'une session à l'autre et s'applique aux clients Copilot pris en charge et à tes appareils. La stratégie d'administration toucherait tout le monde, alors que toi seul veux y renoncer. Selon Microsoft, les expériences connectées facultatives des applications Office n'ont aucun effet sur la recherche web, et un chat temporaire ne désactive que la mémoire.",
  "why": [
   "Le bouton personnel de recherche web agit durablement pour toi sans limiter les autres.",
   "Un chat temporaire désactive automatiquement aussi la recherche web.",
   "Désactiver les expériences connectées dans Word arrête aussi la recherche web dans Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-legalfiling-201": {
  "product": "Limites de Copilot",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Cowork doit rédiger seul un acte juridiquement contraignant destiné à un tribunal et le déposer directement – aucune vérification par un spécialiste humain n'est prévue."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Microsoft précise que Cowork n'est pas destiné aux cas d'usage exigeant une exactitude garantie sans vérification humaine – les actes juridiques, les décisions médicales ou les transactions financières contournant les processus d'approbation sont cités explicitement. Les résultats de l'IA sont des brouillons. Copilot peut aider à rédiger, mais le dépôt contraignant sans vérification ne relève ni de Cowork ni d'un flux de travail créé soi-même.",
  "why": [
   "Les étapes juridiquement contraignantes sans vérification humaine sortent de l'usage prévu.",
   "Cowork est conçu pour des tâches en plusieurs étapes et convient donc aussi aux dépôts judiciaires sans vérification.",
   "Avec un plugin adapté, Cowork peut déposer des actes juridiques sans contrôle."
  ],
  "reviewReason": null
 },
 "enduser-tool-analyst-201": {
  "product": "Analyst",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Tu as trois exports Excel et un fichier CSV avec des chiffres de vente et tu veux, sans connaître de formules, les tendances et valeurs aberrantes par région dans un rapport lisible avec graphiques."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "L'agent Analyst conçu par Microsoft regroupe les données de plusieurs fichiers comme Excel et CSV, calcule des statistiques, détecte tendances et valeurs aberrantes et livre un rapport avec visualisations – sans que tu sois un pro des données. Copilot dans Excel travaille au contraire dans un seul classeur, et créer ton propre agent serait un effort inutile. Analyst doit être activé dans ton organisation.",
  "why": [
   "Analyst est conçu précisément pour analyser plusieurs fichiers de données sans expertise.",
   "Pour des données issues de plusieurs fichiers, il faut toujours d'abord créer son propre agent dans Copilot Studio.",
   "Copilot Chat sans pièces jointes devine les chiffres de vente de la manière la plus fiable."
  ],
  "reviewReason": null
 },
 "enduser-tool-coworkplugin-201": {
  "product": "Copilot Cowork",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Ton service informatique a déployé un plugin Cowork avec un connecteur vers le système de notes de frais. Tu veux que Copilot joigne un justificatif de tes fichiers à la note de frais correspondante dans ce système externe."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Les plugins étendent Cowork avec des compétences et des connecteurs vers des services externes ; un connecteur peut aussi traiter des fichiers de ta session, par exemple joindre un justificatif à un enregistrement dans un autre système. Cowork te demande ton approbation avant l'exécution, et tu effectues toi-même la connexion unique au service. Créer un nouvel agent ou flux de travail dans Copilot Studio serait inutile, car la solution est déjà déployée.",
  "why": [
   "Cowork utilise le connecteur du plugin déployé et demande ton approbation avant d'agir.",
   "Les systèmes externes ne sont accessibles qu'avec un flux de travail créé soi-même.",
   "Copilot Chat peut écrire des fichiers directement dans n'importe quel système externe sans plugin."
  ],
  "reviewReason": null
 },
 "enduser-tool-quickideas-201": {
  "product": "Copilot Chat",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Pour un brainstorming, tu veux en cinq minutes quelques points clés sur une nouvelle tendance du secteur – pas de rapport détaillé, juste des pistes de réflexion."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Pour des réponses rapides, de courts résumés ou des idées, Microsoft recommande Copilot Chat, optimisé pour la rapidité. Researcher prend volontairement plus de temps pour des recherches approfondies et livre un rapport sourcé – c'est trop pour quelques pistes de réflexion. Cowork ne serait nécessaire que si Copilot devait aussi agir.",
  "why": [
   "Des points clés et des idées rapides sont la force de Copilot Chat.",
   "Chaque tendance du secteur exige obligatoirement un rapport Researcher.",
   "Le brainstorming ne fonctionne que dans Copilot Cowork, en plusieurs étapes."
  ],
  "reviewReason": null
 },
 "enduser-tool-weeklybriefing-201": {
  "product": "Copilot Cowork",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Chaque lundi matin, un briefing hebdomadaire personnel doit être créé automatiquement à partir de ton calendrier et de ta boîte de réception – juste pour toi, sans que personne ne construise de processus."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Dans Cowork, tu décris simplement ce qui doit se passer et quand – par exemple un briefing chaque matin à 9 h – et Cowork configure l'invite planifiée ; tu la gères sous Automatisations. Un flux de travail dans Copilot Studio serait surdimensionné pour une routine personnelle et devrait d'abord être créé ; Copilot Chat répond seulement à la question que tu poses sur le moment. Cowork doit être activé dans ton organisation et est facturé à l'usage.",
  "why": [
   "Cowork peut exécuter des invites personnelles selon un planning sans que personne n'ait à construire quoi que ce soit.",
   "Les processus récurrents exigent toujours un flux de travail dans Copilot Studio.",
   "Copilot Chat retient les jours de la semaine et lance des réponses de lui-même."
  ],
  "reviewReason": null
 },
 "enduser-tool-researcherdraft-201": {
  "product": "Researcher",
  "question": "Avec quoi faudrait-il traiter ce cas ?",
  "clues": [
   "Pour ta stratégie produit, il te faut un premier jet approfondi et étayé qui utilise /Modele-strategie.docx comme modèle et intègre deux présentations ainsi que l'analyse de marché. Tu n'as rien à envoyer ni à planifier."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Dans le scénario informatique de la Microsoft Scenario Library, c'est précisément cette étape qui est réalisée avec Researcher : l'agent utilise un document comme modèle, intègre d'autres fichiers et livre un brouillon réfléchi (scénario avec licence Microsoft 365 Copilot). Comme aucune action telle qu'un envoi ou une planification n'est nécessaire, Cowork n'est pas utile, et tu n'as pas besoin de créer ton propre agent pour cette tâche.",
  "why": [
   "Researcher crée des brouillons approfondis et étayés à partir de plusieurs sources – sans actions supplémentaires.",
   "Dès que plus d'un fichier est concerné, il faut créer son propre agent.",
   "Copilot n'a en principe pas le droit de rédiger des documents de stratégie."
  ],
  "reviewReason": null
 },
 "maker-starterprompts-001": {
  "product": "Agent Builder",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne suis ni une source de connaissances ni une instruction – plutôt une invitation.",
   "Je montre aux autres quels scénarios un agent couvre typiquement.",
   "Chacun de moi a un nom et une description – et il n'y a pas de nombre minimum.",
   "Dans la zone de test, un clic sur moi lance directement une conversation."
  ],
  "answers": [
   "Description de l'agent",
   "Prompts de démarrage",
   "Instructions",
   "Message de bienvenue"
  ],
  "explanation": "Les prompts de démarrage aident les autres à comprendre à quoi sert ton agent ; chacun a un nom et une description, et dans la zone de test un clic lance une conversation. La description de l'agent, elle, aide surtout le modèle de langage à reconnaître quand l'agent convient, et les instructions pilotent son comportement – aucun des deux ne se lance d'un clic.",
  "why": [
   "Les prompts de démarrage rendent visibles les scénarios typiques et lancent une conversation en un clic.",
   "Les prompts de démarrage définissent les fichiers à partir desquels l'agent peut répondre.",
   "Les prompts de démarrage sont obligatoires : sans au moins trois, impossible de créer un agent."
  ],
  "reviewReason": null
 },
 "maker-tryit-001": {
  "product": "Agent Builder",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un essai protégé avant que d'autres parlent à ton agent.",
   "Je ne suis débloqué qu'une fois le nom, la description et les instructions renseignés.",
   "Je me comporte comme l'agent final – seuls le partage de prompts, le feedback ou la mention @ d'autres agents ne fonctionnent pas chez moi.",
   "Avec « Nouvelle conversation », j'affiche à nouveau les prompts suggérés."
  ],
  "answers": [
   "Onglet « Configure »",
   "Évaluations dans Copilot Studio",
   "Zone de test « Try it »",
   "Agent Store"
  ],
  "explanation": "Dans la zone de test « Try it », tu vérifies ton agent pendant sa création ; il y suit les mêmes instructions que plus tard en production. Elle n'est disponible qu'avec un nom, une description et des instructions, et des fonctions comme le partage de prompts ou les mentions @ n'arrivent qu'après la création. L'onglet « Configure », lui, sert à modifier les champs, pas à discuter.",
  "why": [
   "Dans la zone de test, tu discutes à l'essai avec l'agent, qui suit déjà tes instructions.",
   "La zone de test est une mesure de qualité automatique avec des jeux de tests et des règles de notation.",
   "La zone de test est l'endroit où les autres trouvent et ajoutent l'agent."
  ],
  "reviewReason": null
 },
 "maker-codeinterpreter-001": {
  "product": "Agent Builder",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis une capacité de ton agent, pas une source de connaissances.",
   "Je résous des problèmes mathématiques complexes et j'analyse des données.",
   "Je transforme des chiffres en visualisations comme des graphiques en barres ou en secteurs.",
   "Dans Agent Builder, tu m'actives via « Créer des documents, des graphiques et du code »."
  ],
  "answers": [
   "Générateur d'images",
   "Analyst",
   "Copilot dans Excel",
   "Interpréteur de code"
  ],
  "explanation": "L'interpréteur de code est une capacité que tu ajoutes à ton agent dans Agent Builder : il calcule, analyse des données et crée des graphiques. Le générateur d'images, lui, crée des images à partir de prompts, et Analyst ou Copilot dans Excel sont des expériences Copilot autonomes, pas un interrupteur dans ton agent.",
  "why": [
   "L'interpréteur de code est la capacité d'agent pour les calculs, l'analyse de données et les graphiques.",
   "L'interpréteur de code est une source de connaissances qui lit les fichiers Excel de SharePoint.",
   "L'interpréteur de code génère surtout des images et des illustrations à partir de texte."
  ],
  "reviewReason": null
 },
 "maker-peopledata-001": {
  "product": "Sources de connaissances",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis une source de connaissances sur les personnes, pas sur les documents.",
   "Je connais les noms, les fonctions, les compétences et les liens hiérarchiques.",
   "Pour les agents créés par des personnes disposant d'une licence Microsoft 365 Copilot, je suis activée par défaut.",
   "Un interrupteur dédié dans la zone de configuration me désactive et me réactive."
  ],
  "answers": [
   "Conversations et réunions Teams",
   "Données sur les personnes",
   "Connecteurs Copilot",
   "E-mails Outlook"
  ],
  "explanation": "Les données sur les personnes fournissent des informations de profil publiques comme le nom, le poste, les compétences et les relations dans l'organisation ; pour les agents créés avec une licence Microsoft 365 Copilot, elles sont actives par défaut et se désactivent via un interrupteur. Les connecteurs Copilot, eux, apportent du contenu de systèmes externes comme des tickets ou des articles de connaissances et doivent d'abord être activés par l'administration. La disponibilité dépend de ta licence.",
  "why": [
   "Les données sur les personnes enrichissent les réponses d'infos de profil et d'organisation et sont actives par défaut avec une licence Copilot.",
   "Les données sur les personnes sont une source de connecteur que l'administration doit activer agent par agent.",
   "Les données sur les personnes donnent à l'agent l'accès aux calendriers et boîtes mail privés de tous les collaborateurs."
  ],
  "reviewReason": null
 },
 "maker-embeddedfiles-001": {
  "product": "Sources de connaissances",
  "question": "Qui suis-je ?",
  "clues": [
   "Je viens directement de ton appareil, pas d'une bibliothèque.",
   "J'accepte des fichiers individuels, mais pas de dossiers entiers – et au maximum 20 par agent.",
   "Je suis stocké dans la géographie par défaut du tenant, pas à l'emplacement de données préféré de la personne.",
   "Les fichiers protégés par mot de passe ou par Double Key Encryption ne peuvent pas servir de connaissances à travers moi."
  ],
  "answers": [
   "Fichiers SharePoint comme source de connaissances",
   "Fichiers incorporés (chargés)",
   "Fichiers OneDrive comme source de connaissances",
   "Connecteurs Copilot"
  ],
  "explanation": "Les fichiers que tu charges depuis ton appareil deviennent du contenu incorporé de l'agent : 20 fichiers individuels au maximum, stockés dans la géographie par défaut du tenant, sans prise en charge de la protection par mot de passe ni de Double Key Encryption. Les fichiers SharePoint (jusqu'à 100 par agent) et OneDrive (jusqu'à 50), eux, restent à leur place et sont seulement référencés, pas incorporés.",
  "why": [
   "Les fichiers chargés sont incorporés dans l'agent – avec leurs propres limites, comme 20 fichiers au maximum.",
   "Les fichiers chargés restent dans OneDrive et y sont seulement liés.",
   "Les fichiers chargés sont stockés à l'emplacement de données préféré de chaque personne qui utilise l'agent."
  ],
  "reviewReason": null
 },
 "maker-copilotconnectors-001": {
  "product": "Sources de connaissances",
  "question": "Qui suis-je ?",
  "clues": [
   "J'apporte dans ton agent des connaissances issues de systèmes en dehors de Microsoft 365.",
   "Typiquement : comptes clients, tickets d'incident ou articles de connaissances.",
   "Avant que tu puisses me sélectionner, l'administration doit m'activer dans le centre d'administration Microsoft 365.",
   "Pour certains d'entre nous, tu peux limiter les connaissances à un projet, un espace ou un dossier."
  ],
  "answers": [
   "Connecteurs Copilot",
   "Connecteurs Power Platform pour des actions",
   "Sites web comme source de connaissances",
   "Agent Flows"
  ],
  "explanation": "Les connecteurs Copilot rendent le contenu de systèmes externes comme ServiceNow, Jira ou Confluence utilisable comme connaissances pour les agents ; les admins doivent d'abord les configurer dans le centre d'administration Microsoft 365, et certains peuvent être limités à un attribut comme un projet ou un espace. Agent Builder ne propose pas de connecteurs Power Platform pour des actions – pour cela, tu copies l'agent dans Copilot Studio.",
  "why": [
   "Les connecteurs Copilot fournissent des connaissances de systèmes externes activés au préalable par l'administration.",
   "Les connecteurs Copilot permettent à l'agent de créer et modifier des enregistrements dans le système externe.",
   "Chaque créatrice peut relier des connecteurs Copilot à n'importe quel système sans validation de l'administration."
  ],
  "reviewReason": null
 },
 "maker-spagent-001": {
  "product": "SharePoint",
  "question": "Qui suis-je ?",
  "clues": [
   "Je nais là où se trouvent tes documents.",
   "Seules les personnes disposant de droits de modification sur le site peuvent me créer.",
   "Tu me lances depuis la barre de commandes d'une bibliothèque ou d'une liste, ou par clic droit sur des fichiers sélectionnés.",
   "Les fichiers ou dossiers choisis deviennent mon périmètre de connaissances initial – je suis ensuite étoffé dans Agent Builder."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Studio",
   "Agent dans SharePoint",
   "Copilot Pages"
  ],
  "explanation": "Avec des droits de modification, tu crées directement depuis une bibliothèque, une liste ou une sélection de fichiers ton propre agent dans SharePoint ; la sélection devient son périmètre initial, que tu étoffes dans Agent Builder de Microsoft 365 Copilot. Il ne répond qu'à partir des sources auxquelles la personne qui pose la question a accès ; il faut une licence Copilot ou la facturation à l'utilisation. Copilot Search ne ferait que trouver du contenu, sans créer d'agent adapté avec ses propres sources et son propre comportement.",
  "why": [
   "Un agent dans SharePoint naît d'un contenu de site sélectionné et nécessite des droits de modification.",
   "N'importe quel visiteur du site peut créer un agent dans SharePoint sans droits de modification.",
   "Un agent dans SharePoint répond aussi à partir de fichiers auxquels la personne n'a pas accès."
  ],
  "reviewReason": null
 },
 "maker-orgcatalog-001": {
  "product": "Agent Builder",
  "question": "Qui suis-je ?",
  "clues": [
   "Je rends un agent visible dans toute l'organisation.",
   "Avant que j'agisse, une administratrice examine l'agent dans le centre d'administration Microsoft 365.",
   "Après approbation, l'agent apparaît dans l'Agent Store sous « Built by your org ».",
   "Ensuite, l'administration gère ma version – tu continues de gérer la version partagée."
  ],
  "answers": [
   "Partage à l'échelle de l'organisation pour l'accès au chat",
   "Partage via un lien de chat",
   "Soumission au catalogue de l'organisation",
   "Copie dans Copilot Studio"
  ],
  "explanation": "Quand tu soumets ton agent au catalogue de l'organisation, l'administration l'examine dans le centre d'administration Microsoft 365 et, après approbation, le déploie dans l'Agent Store sous « Built by your org » ; elle gère ensuite cette version. Le partage à l'échelle de l'organisation pour l'accès au chat, lui, rend l'agent visible dans l'Agent Store sans examen par l'administration et reste entièrement entre tes mains – sauf si l'administration a restreint cette option.",
  "why": [
   "La soumission au catalogue passe par un examen de l'administration avant « Built by your org ».",
   "La soumission au catalogue publie immédiatement l'agent pour tous, sans examen.",
   "Après la soumission, tu ne peux plus modifier la version partagée de ton agent."
  ],
  "reviewReason": null
 },
 "maker-chatuser-001": {
  "product": "Agent Builder",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un rôle dans la boîte de dialogue de partage de ton agent.",
   "Je peux discuter avec l'agent, mais pas le modifier ni le repartager.",
   "Si tu ajoutes un groupe, il atterrit toujours chez moi – jamais comme propriétaire.",
   "Les agents partagés avec moi de cette façon n'apparaissent pas dans la liste « My agents »."
  ],
  "answers": [
   "Propriétaire (« Can edit »)",
   "Utilisateur de chat (« Can chat »)",
   "Membre du site avec droits de modification",
   "Visiteur du site"
  ],
  "explanation": "La boîte de dialogue de partage d'Agent Builder compte deux rôles : les utilisateurs de chat peuvent seulement interagir avec l'agent, les propriétaires (« Can edit ») peuvent le modifier, le partager et le gérer. Les groupes ne peuvent être ajoutés que comme utilisateurs de chat ; les droits de propriétaire s'attribuent à des personnes individuelles. Les rôles de site comme visiteur ou membre relèvent, eux, des autorisations SharePoint, pas du partage de l'agent.",
  "why": [
   "Les utilisateurs de chat peuvent utiliser l'agent sans le modifier – et les groupes n'existent que dans ce rôle.",
   "Les utilisateurs de chat ont les mêmes droits que les propriétaires, mais ne voient pas les instructions.",
   "Utilisateur de chat est un rôle SharePoint qui donne automatiquement accès à toutes les sources de connaissances."
  ],
  "reviewReason": null
 },
 "maker-template-reuse-001": {
  "product": "Agent Builder",
  "question": "Créer ou réutiliser : comment démarrer le plus vite ?",
  "clues": [
   "L'équipe RH veut que les collaborateurs obtiennent tout de suite des réponses sur leurs soldes de vacances et les règles de frais – directement à partir des documents internes."
  ],
  "answers": [
   "Créer un agent entièrement neuf avec des rubriques dans Copilot Studio",
   "Utiliser et adapter un modèle prédéfini comme « My Company Policy » dans Agent Builder",
   "Développer une Power App dédiée avec une table Dataverse pour les questions",
   "Utiliser Copilot Chat et recharger les règles à chaque fois"
  ],
  "explanation": "Microsoft recommande de partir d'un modèle prédéfini, prêt pour l'entreprise, et de l'adapter à ton organisation dans Agent Builder ; « My Company Policy » répond justement aux questions sur les vacances, les frais et les RH à partir de tes propres documents. Repartir de zéro dans Copilot Studio créerait du travail pour quelque chose qui existe déjà comme modèle, et Copilot Chat avec des chargements répétés ne serait pas réutilisable.",
  "why": [
   "Les modèles ont fait leurs preuves et s'adaptent rapidement à tes propres sources dans Agent Builder.",
   "Les modèles ne sont pas adaptables, donc pour tes propres règles il faut toujours repartir de zéro.",
   "Les questions RH exigent toujours Copilot Studio, car Agent Builder ne peut pas utiliser de documents."
  ],
  "reviewReason": null
 },
 "maker-sitecopilot-001": {
  "product": "SharePoint",
  "question": "Créer ou réutiliser : as-tu besoin de ton propre agent pour cela ?",
  "clues": [
   "Ton équipe veut simplement poser des questions sur le contenu de son site SharePoint et faire résumer des documents – sans ton particulier ni sites supplémentaires."
  ],
  "answers": [
   "Créer ton propre agent dans SharePoint avec toutes les bibliothèques comme sources",
   "Créer un agent dans Copilot Studio et le publier sur le site",
   "Créer un agent dans Agent Builder et y charger tous les fichiers du site",
   "Utiliser Copilot dans SharePoint, déjà disponible sur chaque site"
  ],
  "explanation": "Chaque site SharePoint est fourni avec Copilot dans SharePoint, qui résume le contenu du site et répond aux questions à son sujet – pour les personnes ayant une licence Copilot ou si la facturation à l'utilisation est activée. Créer ton propre agent ne vaut la peine que si tu veux adapter son périmètre de connaissances, son identité ou son comportement, par exemple avec d'autres sites ou un ton précis. Un projet Copilot Studio serait ici un effort inutile.",
  "why": [
   "Pour des questions générales sur ton propre site, Copilot dans SharePoint déjà présent suffit.",
   "Sans agent dédié, Copilot ne peut pas répondre aux questions sur le contenu d'un site SharePoint.",
   "Le contenu SharePoint exige toujours Copilot Studio, car c'est le seul endroit où des sites peuvent servir de source."
  ],
  "reviewReason": null
 },
 "maker-decide-onboarding-001": {
  "product": "Agent Builder",
  "question": "À toi de choisir : avec quoi construis-tu cet agent ?",
  "clues": [
   "Un agent d'intégration doit répondre aux nouveaux venus de cinq services à partir de documents d'intégration validés.",
   "Pas besoin d'actions, de flux de travail ni de canal externe."
  ],
  "answers": [
   "Copilot Studio – parce que plusieurs services sont concernés",
   "Copilot Studio avec des environnements de développement, de test et de production",
   "Agent Builder – le partager et, si besoin, le soumettre au catalogue de l'organisation",
   "Un agent distinct dans SharePoint pour chaque service"
  ],
  "explanation": "Selon Microsoft, on choisit en fonction des capacités nécessaires et du mode de fonctionnement, pas seulement de la taille du public : si les instructions et les sources de connaissances prises en charge suffisent, tu commences avec Agent Builder, qui permet aussi la diffusion par partage et via le catalogue de l'organisation. Copilot Studio serait indiqué pour des canaux externes, des actions avec des services externes, une logique de flux de travail ou des environnements séparés – rien de tout cela n'est demandé ici.",
  "why": [
   "Plusieurs services ne justifient pas à eux seuls Copilot Studio – connaissances et instructions suffisent.",
   "Dès que plus d'une équipe utilise un agent, Copilot Studio est obligatoire.",
   "Les agents Agent Builder ne peuvent être utilisés que par la personne qui les a créés."
  ],
  "reviewReason": null
 },
 "maker-decide-external-001": {
  "product": "Copilot Studio",
  "question": "À toi de choisir : quel outil convient ?",
  "clues": [
   "Un agent de service client doit fonctionner sur le site web public de l'entreprise, relier les cas de support au système de service et transmettre à un humain si nécessaire."
  ],
  "answers": [
   "Agent Builder avec partage à l'échelle de l'organisation",
   "Agent dans SharePoint sur la page d'accueil de l'intranet",
   "Copilot Chat avec recherche web",
   "Copilot Studio"
  ],
  "explanation": "Les canaux externes comme un site web destiné aux clients, l'intégration à des systèmes de service et l'escalade vers des humains sont exactement les cas pour lesquels Microsoft recommande Copilot Studio. Agent Builder s'adresse aux utilisateurs internes à l'organisation et ne prend pas en charge les actions avec des services externes ; même un partage à l'échelle de l'organisation n'en fait pas un agent de site web public.",
  "why": [
   "Un canal externe, une intégration système et une escalade plaident clairement pour Copilot Studio.",
   "Avec le partage à l'échelle de l'organisation, les agents Agent Builder peuvent aussi être intégrés à des sites web publics.",
   "Copilot Chat suffit pour le service client, car la recherche web trouve les cas de support."
  ],
  "reviewReason": null
 },
 "maker-odd-copystudio-001": {
  "product": "Copilot Studio",
  "question": "L'intrus : qu'est-ce qui n'est PAS repris automatiquement lors de la copie dans Copilot Studio ?",
  "clues": [
   "Dans Agent Builder, tu utilises la fonction « Copy to Copilot Studio ». Trois éléments arrivent automatiquement dans la copie, un doit être reconfiguré."
  ],
  "answers": [
   "Instructions et prompts suggérés",
   "Fichiers, dossiers et sites SharePoint comme connaissances",
   "Fichiers chargés depuis l'appareil (fichiers incorporés)",
   "Sites web ajoutés comme connaissances"
  ],
  "explanation": "Lors de la copie, Copilot Studio reprend le nom, la description, les instructions, les prompts suggérés, l'icône ainsi que les connaissances SharePoint et web. Les fichiers incorporés doivent être rechargés dans Copilot Studio ; les connecteurs Copilot et les connaissances Teams et e-mail s'y reconfigurent aussi. La copie est en outre un instantané : les modifications ultérieures de l'original ne la touchent pas.",
  "why": [
   "Les fichiers incorporés ne sont pas copiés et doivent être rechargés dans Copilot Studio.",
   "Les instructions se perdent lors de la copie et doivent être réécrites.",
   "La copie reste synchronisée avec l'original, donc tout est repris automatiquement."
  ],
  "reviewReason": null
 },
 "maker-prompt-instructions-001": {
  "product": "Instructions",
  "question": "Quelles instructions corrigent le mieux ce prompt trop faible ?",
  "clues": [
   "Instructions d'agent faibles : « Réponds aux questions sur les frais. Les autres règles se trouvent dans le fichier ‹ Regles-Agent.docx › sur SharePoint – respecte-les. »"
  ],
  "answers": [
   "« Réponds aux questions sur les frais. Avant chaque réponse, lis ‹ Regles-Agent.docx › et ‹ Regles-Agent-Partie2.docx ›, pour que la limite de caractères suffise. »",
   "« Évite les mauvaises réponses, ne sois pas trop long et n'invente rien. »",
   "« Objectif : réponds aux questions sur le règlement des frais 2026 à partir du document SharePoint du même nom. Règles : réponds aimablement en cinq puces au maximum, cite la section et dis clairement quand une info manque – oriente alors vers la comptabilité. »",
   "« Réponds aux questions sur les frais. Les règles sont dans ‹ Regles-Agent.docx › – le fichier est maintenant dans un dossier que moi seul peux modifier. »"
  ],
  "explanation": "Microsoft déconseille expressément de déporter les instructions dans des documents SharePoint ou d'autres sources de connaissances : ce contenu n'est pas traité comme des instructions fiables, peut être tronqué ou bloqué à l'exécution, et toute personne pouvant modifier le document change le comportement de l'agent. De bonnes instructions figurent directement dans le champ prévu, sont clairement structurées et fixent le ton, la longueur et la conduite à tenir en cas d'information manquante. La variante « Évite … » dit seulement ce que l'agent ne doit pas faire, au lieu de ce qu'il doit faire.",
  "why": [
   "Les instructions vont dans le champ d'instructions – structurées, avec ton, format et conduite en cas de lacune.",
   "Déporter les instructions dans des fichiers SharePoint est une bonne astuce contre la limite de caractères.",
   "Un agent est le plus fiable quand on lui dit surtout ce qu'il ne doit pas faire."
  ],
  "reviewReason": null
 },
 "maker-myth-onlysources-001": {
  "product": "Sources de connaissances",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Si j'active le paramètre ‹ Utiliser uniquement les sources spécifiées › pour mon agent, il ne répondra plus jamais, c'est garanti, à partir des connaissances générales de l'IA. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Mythe : le paramètre donne la priorité aux sources sélectionnées, mais ne bloque pas les connaissances générales. L'agent cherche d'abord dans tes sources, mais peut s'appuyer sur des connaissances plus larges pour donner des réponses complètes. Vérifie donc les réponses importantes et assure-toi que tous les utilisateurs ont accès aux sources – sinon, ce contenu leur manquera justement.",
  "why": [
   "Le paramètre fixe une priorité, mais ce n'est pas un blocage strict des connaissances générales.",
   "Le paramètre désactive complètement le modèle de langage et ne renvoie que des citations de documents.",
   "Le paramètre garantit que même les personnes sans accès voient le contenu des sources."
  ],
  "reviewReason": null
 },
 "maker-myth-siteshare-001": {
  "product": "Agent Builder",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Quand je partage mon agent avec des collègues et que l'une d'elles n'a pas accès à l'une de ses sources de connaissances SharePoint, le contenu de cette source n'apparaît pas dans ses réponses. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Fait : l'agent respecte les autorisations et les niveaux de confidentialité de la personne qui pose la question – s'il lui manque l'accès à une source, il laisse ce contenu de côté dans sa réponse. Une idée reçue courante veut que l'agent recherche au nom de la créatrice ou que le partage ouvre automatiquement tout le site ; seuls les fichiers et dossiers explicitement ajoutés peuvent être partagés automatiquement, et l'accès au site est accordé par l'administration du site.",
  "why": [
   "L'agent vérifie à chaque réponse les autorisations de la personne qui pose la question, pas celles de la créatrice.",
   "Toute personne autorisée à utiliser l'agent voit automatiquement tout le contenu de ses sources de connaissances.",
   "Lors du partage, tout le monde obtient automatiquement l'accès à l'ensemble du site SharePoint ajouté."
  ],
  "reviewReason": null
 },
 "maker-nba-preparing-001": {
  "product": "Sources de connaissances",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Tu viens de charger de nouvelles directives PDF dans la bibliothèque SharePoint de ton agent. Dans la zone de test, l'agent répond encore sans le nouveau contenu – dans la section des connaissances, les fichiers affichent « Preparing »."
  ],
  "answers": [
   "Supprimer l'agent et le recréer avec les mêmes sources",
   "Charger aussi les PDF depuis l'appareil pour qu'ils agissent tout de suite",
   "Attendre quelques minutes que la source soit prête, puis retester avec une question ciblée",
   "Copier l'agent dans Copilot Studio"
  ],
  "explanation": "Le contenu SharePoint et OneDrive fraîchement chargé a besoin de quelques minutes avant que l'agent puisse l'utiliser ; d'ici là, il affiche « Preparing ». Tu peux tester entre-temps, mais les nouveaux fichiers n'alimentent les réponses qu'ensuite – vérifie alors avec une question dont la réponse se trouve dans les nouveaux fichiers. Supprimer ou charger en double ne créerait que du travail en plus et des sources en double.",
  "why": [
   "« Preparing » indique que la source n'est pas encore prête – attendre puis retester de façon ciblée.",
   "« Preparing » signifie que les fichiers ont été refusés et que l'agent doit être recréé.",
   "Seuls les fichiers incorporés sont utilisés immédiatement, il faut donc tout charger en plus."
  ],
  "reviewReason": null
 },
 "maker-alarm-embedded-001": {
  "product": "Sources de connaissances",
  "question": "Alerte gouvernance : où est le risque ?",
  "clues": [
   "Un créateur charge directement depuis son ordinateur portable un fichier Excel contenant des données salariales comme connaissances dans son agent d'équipe et partage l'agent avec 40 personnes. Dans SharePoint, seules trois d'entre elles peuvent ouvrir le fichier d'origine."
  ],
  "answers": [
   "Aucun risque : pour les fichiers chargés aussi, l'agent vérifie les droits SharePoint de chaque personne",
   "Le seul problème : les fichiers Excel ne peuvent pas du tout être chargés comme connaissances",
   "Aucun risque, car les fichiers chargés restent visibles uniquement pour le créateur",
   "Quiconque peut utiliser l'agent obtient des réponses issues du fichier chargé – les droits d'origine du fichier ne protègent pas ici"
  ],
  "explanation": "Pour les fichiers chargés depuis un appareil : toute personne ayant accès à l'agent a aussi accès à leur contenu – les droits du fichier d'origine dans SharePoint ne jouent aucun rôle. Seule une étiquette de confidentialité peut protéger, car sans droits d'extraction pour l'étiquette, l'agent est inutilisable. Les fichiers SharePoint référencés respectent, eux, les autorisations de la personne qui pose la question ; les données sensibles n'ont donc pas leur place en chargement dans des agents largement partagés.",
  "why": [
   "Le contenu incorporé est ouvert à tous ceux qui peuvent utiliser l'agent – indépendamment des droits d'origine.",
   "Les fichiers chargés héritent automatiquement des autorisations de la copie SharePoint.",
   "Les fichiers Excel sont ignorés au chargement, donc il n'y a aucun risque pour les données."
  ],
  "reviewReason": null
 },
 "maker-usecase-splist-001": {
  "product": "Sources de connaissances",
  "question": "Quelle approche convient le mieux ?",
  "clues": [
   "Ton agent doit répondre aux questions sur les tâches ouvertes d'une liste SharePoint. Tu as ajouté tout le site comme source de connaissances – pourtant l'agent ne connaît pas les éléments de la liste."
  ],
  "answers": [
   "Ajouter d'autres sites pour que l'agent ait plus de contexte",
   "Marquer les pièces jointes des éléments de liste comme source de connaissances",
   "Activer « Rechercher sur tous les sites web »",
   "Ajouter la liste elle-même comme source de connaissances – via le sélecteur ou son lien direct, pas via un affichage filtré"
  ],
  "explanation": "Un site SharePoint utilisé comme source n'inclut pas ses listes ; tu dois sélectionner la liste spécifiquement – via le sélecteur ou son lien direct sans paramètres de requête, pas via un affichage filtré ou groupé. Une liste de jusqu'à 20 000 éléments est possible par agent. Les pièces jointes de liste ne sont pas indexées du tout, et la recherche web n'apporte pas de données de listes internes.",
  "why": [
   "Les listes ne font pas automatiquement partie de la source du site et doivent être ajoutées séparément.",
   "Plus l'agent connaît de sites, plus il a de chances de trouver aussi les éléments de liste.",
   "Le contenu des listes est indexé via les pièces jointes des éléments."
  ],
  "reviewReason": null
 },
 "maker-tool-personal-001": {
  "product": "Agent Builder",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Sans compétences en programmation, tu veux en quelques minutes ton propre agent qui t'aide régulièrement à établir un plan de développement selon ton rôle et tes objectifs."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Agent Builder dans Microsoft Copilot est fait exactement pour cela : sous « Agents », tu choisis « New Agent », tu décris en langage naturel ce que l'agent doit faire ou tu pars d'un modèle – sans aucun code. Copilot Chat t'aiderait une fois, mais ne créerait pas d'agent réutilisable et adapté ; Copilot Studio serait surdimensionné pour ce cas simple.",
  "why": [
   "Agent Builder crée en quelques minutes un agent réutilisable à partir d'une description, sans code.",
   "Tout agent personnalisé nécessite Copilot Studio et des compétences en programmation.",
   "Un agent personnel ne peut être créé qu'à partir d'un modèle, jamais à partir d'une description."
  ],
  "reviewReason": null
 },
 "maker-tool-alm-001": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Ton agent FAQ créé dans Agent Builder fonctionne bien. Désormais, l'IT exige le versioning, un environnement de test avant la production, des possibilités de retour arrière et des analyses d'utilisation détaillées."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Le versioning, les déploiements par étapes, le retour arrière, des environnements séparés de développement, de test et de production ainsi que des tableaux de bord d'analyse sont proposés par Copilot Studio, pas par Agent Builder. Avec « Copy to Copilot Studio », tu n'as pas à reconstruire l'agent (prérequis : une licence Copilot Studio ou Microsoft 365 Copilot). La copie est toutefois un instantané, à tester avant la publication.",
  "why": [
   "La gestion du cycle de vie, les environnements et les analyses sont des points forts de Copilot Studio.",
   "Agent Builder propose déjà ses propres environnements de développement, de test et de production.",
   "Pour le versioning, il faut reprogrammer entièrement l'agent."
  ],
  "reviewReason": null
 },
 "maker-tool-mainagent-001": {
  "product": "Agents",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "La propriétaire du site de ton projet a défini un agent de projet avec toutes les sources pertinentes comme agent principal du site. Tu veux savoir quel jalon est le prochain à échéance."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Les propriétaires de site peuvent définir un agent comme agent principal du site ; il s'ouvre quand on sélectionne l'icône d'agent dans l'en-tête. Cet agent est déjà adapté aux sources du projet – l'utiliser est plus rapide et plus cohérent que de créer toi-même un nouvel agent dans Agent Builder.",
  "why": [
   "Un agent adapté et déjà configuré est la solution la plus rapide et la plus cohérente.",
   "Il faudrait créer un agent dédié pour chaque question de projet afin d'obtenir des réponses plus personnelles.",
   "Seule la propriétaire du site peut utiliser l'agent principal du site."
  ],
  "reviewReason": null
 },
 "maker-tool-medical-001": {
  "product": "Utilisation responsable",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Une clinique veut un agent SharePoint qui communique aux patientes et patients des décisions thérapeutiques contraignantes sur la base de fiches internes."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Microsoft précise qu'il ne faut pas se fier aux agents dans SharePoint pour des conseils médicaux, juridiques ou financiers ni pour des décisions dans des environnements réglementés ou à fort enjeu ; le contenu généré par l'IA peut être incomplet, inexact ou obsolète. Les décisions thérapeutiques contraignantes relèvent donc de la responsabilité des professionnels. Un agent dans Copilot Studio n'y changerait rien – tout au plus pourrait-il aider des spécialistes à rechercher des informations, avec vérification avant toute action.",
  "why": [
   "Les décisions médicales contraignantes sont un cas à haut risque pour lequel les agents ne sont pas conçus.",
   "Avec assez de fiches comme source de connaissances, les réponses sont assez fiables pour des décisions thérapeutiques.",
   "Avec Copilot Studio au lieu de SharePoint, le cas d'usage ne poserait aucun problème."
  ],
  "reviewReason": null
 },
 "maker-tool-addedvalue-001": {
  "product": "Copilot Chat",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "En testant ton futur agent « Raccourcir des textes », tu constates qu'il donne les mêmes résultats que Microsoft 365 Copilot Chat sans agent – il n'y a ni sources, ni règles, ni déroulements particuliers."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Microsoft recommande de comparer les résultats d'un agent avec Microsoft 365 Copilot pendant les tests, pour s'assurer que l'agent apporte une vraie valeur ajoutée. S'il n'a ni sources de connaissances propres, ni instructions ou déroulements particuliers, un prompt direct dans Copilot Chat est la solution la plus légère. Ton propre agent dans Agent Builder ne créerait que de la maintenance, sans meilleures réponses.",
  "why": [
   "Sans valeur ajoutée par rapport à Copilot Chat, un agent dédié n'en vaut pas la peine.",
   "Chaque tâche récurrente devrait devenir un agent, même sans différence.",
   "Un agent donne toujours de meilleurs résultats que Copilot Chat, parce qu'il est spécialisé."
  ],
  "reviewReason": null
 },
 "maker-tool-sharedlink-001": {
  "product": "Agents",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Une collègue t'a envoyé le lien vers l'agent qu'elle a créé pour le site produit. Tu as besoin de réponses tirées précisément de ces documents produit."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Les agents personnalisés dans SharePoint peuvent être partagés par lien ; en sélectionnant le lien, on ouvre directement l'agent. Comme il est déjà adapté au site produit, tu l'utilises au lieu de créer le tien dans Agent Builder. Attention : tu n'obtiens des réponses qu'à partir de contenus pour lesquels tu as toi-même des autorisations.",
  "why": [
   "Un agent partagé et adapté est utilisable tout de suite – en recréer un serait du travail en double.",
   "Les agents partagés doivent d'abord être copiés dans Copilot Studio avant de pouvoir être utilisés.",
   "Via le lien, tu obtiens aussi des réponses issues de fichiers auxquels tu n'as pas accès."
  ],
  "reviewReason": null
 },
 "maker-orchestration-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je travaille en coulisses d'un agent et je décide comment il répond à une demande.",
   "Pour une seule question, je peux combiner successivement plusieurs rubriques, outils et sources de connaissances.",
   "Je choisis les rubriques d'après leur description – pas d'après des phrases déclencheuses.",
   "S'il manque des informations pour un outil, je formule moi-même la question de suivi aux utilisateurs."
  ],
  "answers": [
   "Orchestration classique",
   "Orchestration générative",
   "Flux d'agent",
   "Rubrique système Conversational boosting"
  ],
  "explanation": "Avec l'orchestration générative, l'agent choisit lui-même les rubriques, outils, sources de connaissances et autres agents adaptés – surtout d'après leurs descriptions. Il demande automatiquement les informations manquantes. L'orchestration classique, elle, lancerait seulement la rubrique dont les phrases déclencheuses sont les plus proches, et tu devrais construire toi-même les questions de suivi avec des nœuds de question.",
  "why": [
   "L'orchestration générative planifie d'après les descriptions et combine plusieurs éléments.",
   "L'orchestration classique combine elle aussi plusieurs rubriques par réponse.",
   "Un flux d'agent décide quelle rubrique répond à une question du chat."
  ],
  "reviewReason": null
 },
 "maker-agentacademy-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Avec moi, tu ne crées aucun agent – et pourtant tes agents s'améliorent.",
   "Tu me suis à ton propre rythme.",
   "Je m'adresse spécifiquement aux créateurs dans Copilot Studio.",
   "Tu me trouves sur la page d'adoption de Copilot Studio, parmi les ressources de formation."
  ],
  "answers": [
   "Microsoft Champions Community",
   "Agent Academy",
   "Service Adoption Specialist",
   "Copilot Studio Community"
  ],
  "explanation": "Selon la page Microsoft Adoption, l'Agent Academy est un programme de formation en autonomie destiné spécifiquement aux créateurs de Copilot Studio. La Champions Community, elle, met en réseau les personnes qui portent l'adoption dans l'entreprise, et Service Adoption Specialist valide des compétences en adoption – aucun des deux n'est une formation pratique à la création d'agents.",
  "why": [
   "Un programme de formation en autonomie pour les créateurs Copilot Studio.",
   "Un réseau où des champions font avancer l'adoption dans l'entreprise.",
   "Une certification pour les spécialistes de l'adoption de services."
  ],
  "reviewReason": null
 },
 "maker-escalate-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je fais partie des rubriques qu'un agent apporte d'office.",
   "J'entre en jeu quand quelqu'un veut parler à un humain en pleine conversation.",
   "Par défaut, j'affiche seulement un message simple – tu peux ajouter un lien vers un portail de support ou un système de tickets.",
   "Ce n'est qu'avec un nœud Transférer la conversation que je transmets l'échange, historique compris, à un hub d'engagement."
  ],
  "answers": [
   "Rubrique système Fallback",
   "Rubrique système Start over",
   "Rubrique système Escalate",
   "Rubrique système Conversational boosting"
  ],
  "explanation": "Escalate est la rubrique système pour les demandes de contact humain : par défaut, elle n'affiche qu'un message, que tu peux compléter par exemple d'un lien de support. Pour un vrai transfert vers des collaborateurs, par ex. dans Omnichannel for Customer Service, tu ajoutes un nœud Transférer la conversation. Conversational boosting, en revanche, ne ferait que chercher une réponse dans les sources de connaissances.",
  "why": [
   "Escalate intercepte la demande d'un humain et peut transférer vers un hub d'engagement.",
   "Fallback est la rubrique qui transfère les conversations à des collaborateurs en direct.",
   "Conversational boosting met automatiquement les utilisateurs en contact avec le support."
  ],
  "reviewReason": null
 },
 "maker-solutions-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un conteneur – on m'appelle aussi le « transporteur » de tes agents.",
   "Chaque nouvel agent atterrit automatiquement chez moi, d'abord dans une version par défaut.",
   "Pour faire passer un agent de l'environnement de test à celui de production, mieux vaut créer ta propre version de moi.",
   "J'accueille tes agents et leurs composants pour que tu puisses les exporter et les importer ailleurs."
  ],
  "answers": [
   "Environnement",
   "Solution",
   "Table Dataverse",
   "Modèle d'agent"
  ],
  "explanation": "Dans Copilot Studio, les agents sont toujours créés dans une solution Power Platform. Pour les exporter, les importer et les déplacer entre environnements, il te faut ta propre solution (personnalisée). Un environnement, en revanche, est l'endroit où se trouvent les solutions – il n'est pas lui-même transporté d'un environnement à l'autre.",
  "why": [
   "La solution transporte les agents entre environnements, y compris via des pipelines.",
   "L'environnement est exporté puis importé dans un autre environnement.",
   "Une table Dataverse regroupe tous les composants d'un agent pour le transport."
  ],
  "reviewReason": null
 },
 "maker-datapolicy-201": {
  "product": "Centre d'administration Power Platform",
  "question": "Qui suis-je ?",
  "clues": [
   "On me configure dans le centre d'administration Power Platform – mais en tant que créateur, tu me ressens directement dans Copilot Studio.",
   "Je classe les connecteurs dans des groupes comme Business, Non-business et Bloqué.",
   "Je peux empêcher qu'un agent soit publié sans authentification, avec des requêtes HTTP ou sur certains canaux.",
   "Si ton agent m'enfreint, une bannière d'erreur apparaît et Publier n'est plus disponible."
  ],
  "answers": [
   "Étiquette de confidentialité dans Microsoft Purview",
   "Modération du contenu de l'agent",
   "Rôle de sécurité dans l'environnement",
   "Stratégie de données (DLP) Power Platform"
  ],
  "explanation": "Les stratégies de données (DLP) Power Platform contrôlent les connecteurs et fonctions que les agents peuvent utiliser – par exemple les canaux, les requêtes HTTP, les déclencheurs d'événement ou le chat sans connexion Entra ID. Copilot Studio les applique en temps réel : les connecteurs bloqués apparaissent désactivés et, en cas d'infraction, Publier est bloqué. Un rôle de sécurité, en revanche, régit ce qu'une personne peut faire dans l'environnement, pas les connecteurs qu'un agent peut utiliser.",
  "why": [
   "Les stratégies de données classent les connecteurs et bloquent des fonctions d'agent jusqu'à la publication.",
   "Les étiquettes Purview bloquent la publication dans Teams.",
   "Les rôles de sécurité répartissent les connecteurs entre Business et Non-business."
  ],
  "reviewReason": null
 },
 "maker-monitor-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je te montre comment ton agent se comporte en conditions réelles.",
   "Ce que tu essaies dans le volet de test n'apparaît volontairement pas chez moi.",
   "Je ne compte les utilisateurs actifs quotidiens et mensuels que si l'agent exige une authentification.",
   "Je conserve les détails de session et les transcriptions pendant 28 jours ; pour les agents autonomes, j'affiche des exécutions plutôt que des conversations."
  ],
  "answers": [
   "Évaluations dans Copilot Studio",
   "Page Monitor dans Copilot Studio",
   "Copilot Analytics",
   "Carte d'activité du volet de test"
  ],
  "explanation": "La page Monitor résume les indicateurs de l'utilisation en production : utilisateurs actifs (uniquement avec authentification), résultats de session, thèmes et – pour les agents avec déclencheurs d'événement – exécutions. L'activité du volet de test n'est volontairement pas comptée. Les évaluations, elles, vérifient la qualité des réponses en amont avec des jeux de test et ne fournissent pas de données d'usage au quotidien.",
  "why": [
   "La page Monitor mesure l'utilisation réelle, exécutions autonomes comprises.",
   "Les évaluations comptent les utilisateurs actifs quotidiens d'un agent.",
   "La carte d'activité conserve les transcriptions pendant 28 jours."
  ],
  "reviewReason": null
 },
 "maker-approvaltemplates-201": {
  "product": "Power Automate",
  "question": "Qui suis-je ?",
  "clues": [
   "Je t'évite de ressaisir sans cesse les mêmes champs dans ton équipe.",
   "Tu me trouves dans le hub Approbations de Microsoft Teams, par exemple pour des demandes de remise ou des notes de frais.",
   "Les propriétaires d'équipe ne peuvent me créer qu'à l'échelle de l'équipe – les admins aussi pour toute l'organisation ou pour des personnes spécifiques.",
   "J'apporte une conception de formulaire et des paramètres de workflow comme l'ordre d'approbation et des réponses personnalisées ; mon original se trouve sur le site Forms."
  ],
  "answers": [
   "Formulaire Microsoft Forms",
   "Modèle dans l'app Approbations",
   "Modèle de liste dans Microsoft Lists",
   "Modèle de flux dans Power Automate"
  ],
  "explanation": "Les modèles dans Approbations regroupent des champs prédéfinis pour des approbations récurrentes comme les demandes de remise ou les frais, directement dans Teams. Les propriétaires d'équipe les créent à l'échelle de l'équipe, les admins aussi pour toute l'organisation ou pour des personnes spécifiques ; en plus du formulaire, tu définis l'ordre, les approbateurs et des réponses personnalisées. Un simple formulaire Forms, en revanche, ne ferait que collecter des réponses sans piloter d'approbation – l'original du modèle doit toutefois rester sur le site Forms.",
  "why": [
   "Les modèles Approbations combinent champs de formulaire et workflow d'approbation dans Teams.",
   "Les propriétaires d'équipe peuvent publier des modèles pour toute l'organisation.",
   "Un formulaire Forms définit l'ordre d'approbation et les approbateurs."
  ],
  "reviewReason": null
 },
 "maker-authmicrosoft-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Tu me trouves dans les paramètres de ton agent, sous Sécurité.",
   "Dans Teams, les utilisateurs ne remarquent généralement même pas qu'ils sont connectés.",
   "Je configure la connexion Entra ID pour Teams, SharePoint, Power Apps et Microsoft Copilot sans configuration manuelle.",
   "Je suis le premier choix pour le canal Teams + Microsoft 365 – mais tu n'obtiens pas de jeton d'accès (User.AccessToken) de ma part."
  ],
  "answers": [
   "Authenticate manually",
   "No authentication",
   "Require users to sign in",
   "Authenticate with Microsoft"
  ],
  "explanation": "Authenticate with Microsoft configure automatiquement la connexion Entra ID pour Teams, SharePoint, Power Apps et Microsoft Copilot et est prévu pour le canal Teams + Microsoft 365. Si tu as besoin d'un jeton d'accès ou d'une connexion sur d'autres canaux, il faudrait Authenticate manually ; No authentication, en revanche, laisserait discuter toute personne ayant le lien.",
  "why": [
   "Cette option configure automatiquement Entra ID pour les canaux Microsoft.",
   "No authentication est l'option recommandée pour Teams + Microsoft 365.",
   "Require users to sign in fournit un jeton d'accès pour les outils."
  ],
  "reviewReason": null
 },
 "maker-ungrounded-201": {
  "product": "Copilot Studio",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne suis qu'un interrupteur – mais je décide d'où les réponses peuvent provenir.",
   "Je n'agis que si l'orchestration générative est activée.",
   "Quand je suis désactivé, l'agent bloque toute réponse d'un tour où il n'a utilisé ni source de connaissances ni outil – et la rubrique Fallback se déclenche.",
   "Quand je suis activé, l'agent peut aussi répondre avec les connaissances générales du modèle."
  ],
  "answers": [
   "Use information from the web",
   "Allow ungrounded responses",
   "Official source",
   "Tenant graph grounding with semantic search"
  ],
  "explanation": "Allow ungrounded responses, dans les paramètres d'IA générative, détermine si l'agent peut répondre uniquement avec les connaissances générales du modèle. Désactivé, il bloque les réponses produites sans source de connaissances ni outil – y compris des questions de suivi auxquelles l'agent répondrait à partir de l'historique. Use information from the web, en revanche, chercherait en plus dans les sites publics indexés par Bing et n'a rien à voir avec ce blocage.",
  "why": [
   "Le paramètre détermine si des réponses non ancrées issues du modèle sont autorisées.",
   "Official source bloque toutes les réponses sans citation.",
   "Tenant graph grounding désactive les connaissances générales du modèle."
  ],
  "reviewReason": null
 },
 "maker-decide-201": {
  "product": "Agent Flows",
  "question": "À toi de choisir : rubrique ou flux d'agent ?",
  "clues": [
   "Après chaque commande confirmée, un processus fixe doit s'exécuter en arrière-plan – sans aucun dialogue : écrire les données dans l'ERP, archiver un PDF, envoyer une confirmation par e-mail. Les mêmes entrées doivent toujours produire le même résultat."
  ],
  "answers": [
   "Une rubrique avec des nœuds de question et de message",
   "Un flux d'agent",
   "Une source de connaissances avec réponses génératives",
   "La rubrique système Conversational boosting"
  ],
  "explanation": "Les rubriques et les flux d'agent sont tous deux déterministes, mais les rubriques sont optimisées pour les échanges conversationnels, les flux d'agent pour les processus métier non conversationnels avec une automatisation étendue. Une rubrique modéliserait ici un parcours de chat alors qu'aucune conversation n'a lieu ; les sources de connaissances fournissent des réponses mais n'exécutent pas d'actions.",
  "why": [
   "Les flux d'agent sont optimisés pour les processus métier non conversationnels.",
   "Les rubriques ne sont pas déterministes et donc inadaptées.",
   "Les sources de connaissances peuvent écrire des données dans l'ERP."
  ],
  "reviewReason": null
 },
 "maker-decide-202": {
  "product": "Power Automate",
  "question": "À toi de choisir : flux d'agent ou flux de cloud ?",
  "clues": [
   "Un processus d'approbation pour les commandes de matériel doit être géré conjointement par trois collègues en tant que copropriétaires. D'autres équipes doivent seulement pouvoir l'exécuter. Aucun agent n'est impliqué et des licences Power Automate sont disponibles."
  ],
  "answers": [
   "Flux d'agent dans Copilot Studio",
   "Agent autonome avec déclencheur d'événement",
   "Flux de cloud dans Power Automate",
   "Rubrique avec nœud d'outil"
  ],
  "explanation": "Dans Copilot Studio, les flux d'agent ne peuvent pas être copiés, partagés, dotés de copropriétaires ni assortis d'autorisations d'exécution seule – exactement ce dont ce cas a besoin. Un flux de cloud dans Power Automate couvre l'automatisation générale et fonctionne avec les licences Power Automate existantes ; un flux d'agent, lui, serait facturé à la consommation via Copilot Studio.",
  "why": [
   "La copropriété et les droits d'exécution seule existent pour les flux de cloud, pas pour les flux d'agent.",
   "Les flux d'agent peuvent être librement partagés et dotés de copropriétaires.",
   "Sans agent, les approbations ne peuvent démarrer que par un déclencheur d'événement."
  ],
  "reviewReason": null
 },
 "maker-buy-201": {
  "product": "Power Automate",
  "question": "Créer ou réutiliser : agent ou flux standard ?",
  "clues": [
   "Chaque réponse à un formulaire d'inscription Microsoft Forms doit arriver automatiquement comme nouvelle ligne dans un fichier Excel sur SharePoint. Un créateur prévoit pour cela un agent Copilot Studio autonome avec déclencheur d'événement."
  ],
  "answers": [
   "Créer un agent autonome avec déclencheur d'événement",
   "Utiliser un flux de cloud automatisé avec When a new response is submitted et Add a row into a table",
   "Faire résumer les réponses par un agent dans SharePoint",
   "Exporter manuellement les réponses de Forms chaque semaine"
  ],
  "explanation": "Pour ce processus fixe, un flux de cloud automatisé dans Power Automate suffit : déclencheur When a new response is submitted, puis Get response details et Add a row into a table dans Excel Online (Business). Important : les données doivent être mises en forme de tableau dans Excel. Un agent autonome, en revanche, mettrait de l'orchestration IA au service d'un transfert purement déterministe.",
  "why": [
   "Un flux standard transfère de façon fiable les réponses Forms dans un tableau Excel.",
   "Les réponses Forms ne peuvent être écrites dans Excel que via un agent.",
   "Power Automate ne peut ajouter des lignes Excel que dans OneDrive, jamais dans SharePoint."
  ],
  "reviewReason": null
 },
 "maker-buy-202": {
  "product": "SharePoint",
  "question": "Créer ou réutiliser : agent ou règle de liste ?",
  "clues": [
   "Si, dans une liste Microsoft Lists, le prix d'achat dépasse 5000 francs, la personne qui l'a saisi doit recevoir un e-mail. Un créateur prévoit pour cela un agent autonome avec déclencheur d'événement dans Copilot Studio."
  ],
  "answers": [
   "Créer un agent autonome avec déclencheur d'événement",
   "Créer une règle directement dans la liste",
   "Créer un flux d'agent avec déclencheur planifié",
   "Créer une Power App avec logique de formulaire"
  ],
  "explanation": "Les règles de Microsoft Lists gèrent exactement ce type de notification : tu choisis une condition (par ex. la valeur d'une colonne change et dépasse un montant) et tu définis qui est averti par e-mail – l'autorisation Collaborer suffit. Un agent autonome serait au contraire surdimensionné et nécessiterait de la capacité et une gouvernance supplémentaire.",
  "why": [
   "Les règles de liste notifient les changements de valeur sans effort supplémentaire.",
   "Les règles de liste ne se déclenchent que pour des éléments supprimés.",
   "Les notifications depuis des listes exigent toujours un agent."
  ],
  "reviewReason": null
 },
 "maker-nba-201": {
  "product": "Copilot Studio",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Ton agent utilise l'orchestration générative. Les rubriques « Météo actuelle » et « Prévisions de demain » ont des descriptions presque identiques – l'agent choisit tantôt l'une, tantôt l'autre, quelle que soit la question."
  ],
  "answers": [
   "Ajouter davantage de phrases déclencheuses aux deux rubriques",
   "Affiner les descriptions, bien les délimiter (y compris ce qu'une rubrique ne fait pas) et retester",
   "Activer la rubrique système Multiple Topics Matched pour que l'agent demande des précisions",
   "Revenir à l'orchestration classique"
  ],
  "explanation": "Avec l'orchestration générative, les descriptions sont le facteur le plus important pour la sélection ; des descriptions qui se recoupent la rendent imprévisible. Microsoft recommande des noms et descriptions uniques qui indiquent aussi ce qu'une rubrique ne fait pas, ainsi que des tests approfondis. Les phrases déclencheuses ne comptent qu'en orchestration classique, et Multiple Topics Matched n'est actuellement pas appelée en orchestration générative.",
  "why": [
   "Des descriptions claires pilotent la sélection en orchestration générative.",
   "Les phrases déclencheuses sont le critère de sélection principal en orchestration générative.",
   "Multiple Topics Matched résout immédiatement le problème en orchestration générative."
  ],
  "reviewReason": null
 },
 "maker-nba-202": {
  "product": "Power Automate",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Une collègue veut créer un flux pour une liste SharePoint, mais ne trouve aucune option sous Intégrer. Elle n'a que des droits de lecture sur le site."
  ],
  "answers": [
   "Demander une licence Power Automate premium",
   "Demander aux propriétaires du site le droit d'ajouter et de modifier des éléments",
   "Créer plutôt le flux dans OneDrive et le lier à la liste",
   "Créer un agent Copilot Studio avec déclencheur d'événement"
  ],
  "explanation": "Dans SharePoint, l'option de création de flux n'est disponible que pour les membres du site qui peuvent ajouter et modifier des éléments. Avec de simples droits de lecture, l'élément de menu est absent – quelle que soit la licence. Un agent avec déclencheur d'événement serait un grand détour et ne réglerait pas le problème d'autorisations.",
  "why": [
   "Seuls les membres autorisés à ajouter et modifier peuvent créer des flux pour des listes.",
   "L'option de flux n'apparaît qu'avec une licence premium.",
   "Il est impossible de créer des flux pour des listes SharePoint."
  ],
  "reviewReason": null
 },
 "maker-odd-201": {
  "product": "Centre d'administration Power Platform",
  "question": "L'intrus : qu'est-ce qu'une stratégie de données ne peut PAS bloquer pour les agents Copilot Studio ?",
  "clues": [
   "Tes admins vérifient quelles fonctions d'agent ils peuvent bloquer avec des stratégies de données dans le centre d'administration Power Platform."
  ],
  "answers": [
   "La publication sans authentification",
   "Les requêtes HTTP depuis des rubriques",
   "Les déclencheurs d'événement",
   "Le niveau de modération des réponses"
  ],
  "explanation": "Les stratégies de données bloquent des connecteurs et les fonctions associées : chat sans connexion Entra ID, connecteur HTTP, déclencheurs d'événement (via le connecteur Microsoft Copilot Studio), certains canaux ou connecteurs utilisés comme outils. Le niveau de modération, en revanche, est un paramètre que tu choisis en tant que créateur dans les paramètres d'IA générative de l'agent – ce n'est pas un connecteur d'une stratégie de données.",
  "why": [
   "Le niveau de modération est un paramètre de l'agent, pas un connecteur d'une stratégie de données.",
   "Les déclencheurs d'événement ne peuvent être bloqués que par des licences.",
   "Les requêtes HTTP ne se bloquent que rubrique par rubrique, jamais de façon centralisée."
  ],
  "reviewReason": null
 },
 "maker-alarm-201": {
  "product": "Copilot Studio",
  "question": "Alerte gouvernance : quel risque se cache derrière ?",
  "clues": [
   "Un créateur publie un agent autonome pour tout le service. Un déclencheur d'événement réagit aux nouveaux e-mails de sa boîte, et les actions sont connectées à son propre compte. Les collègues peuvent aussi confier des tâches à l'agent via le chat."
  ],
  "answers": [
   "Déclencheurs et actions s'exécutent avec les identifiants du créateur – les utilisateurs peuvent ainsi accéder à ses données et systèmes",
   "L'agent ne consomme pas de Copilot Credits pour les événements et échappe au contrôle des coûts",
   "Les déclencheurs d'événement ne fonctionnent qu'avec l'orchestration classique",
   "La page Monitor ne peut pas afficher les exécutions autonomes"
  ],
  "explanation": "Les déclencheurs d'événement ne peuvent actuellement s'authentifier qu'avec les identifiants du créateur. Si un tel agent est publié, les utilisateurs peuvent obtenir des informations ou déclencher des actions qui passent par son compte ; les charges utiles peuvent en outre contenir des contenus sensibles. Microsoft recommande de restreindre les déclencheurs et de tester les flux de données. Les coûts ne sont pas une échappatoire : chaque charge utile est facturée comme un message en Copilot Credits.",
  "why": [
   "Les déclencheurs d'événement utilisent l'identité du créateur, pas celle des utilisateurs.",
   "Les déclencheurs d'événement s'exécutent toujours avec le compte de la personne qui demande.",
   "Les agents autonomes n'apparaissent dans aucun suivi des coûts."
  ],
  "reviewReason": null
 },
 "maker-alarm-202": {
  "product": "Copilot Studio",
  "question": "Alerte gouvernance : quel est le vrai problème ici ?",
  "clues": [
   "Un créateur règle un agent pour les questions RH internes sur No authentication pour que personne n'ait à se connecter, et envoie le lien par e-mail à tout le personnel. En réalité, seule l'équipe RH doit utiliser l'agent."
  ],
  "answers": [
   "L'agent ne se trouve pas dans sa propre solution",
   "Sans authentification, toute personne ayant le lien peut discuter – impossible de contrôler qui a accès",
   "L'e-mail aurait dû passer par Teams",
   "L'agent a trop peu de sources de connaissances"
  ],
  "explanation": "Avec No authentication, toute personne qui a ou trouve le lien peut discuter avec l'agent, et tu ne peux pas contrôler qui dans l'organisation y a accès ; de plus, l'agent n'atteint alors que des informations publiques. Pour un cercle interne, Authenticate with Microsoft avec un partage ciblé à l'équipe RH est le bon choix. La solution dans laquelle se trouve l'agent ne change rien à ce problème d'accès.",
  "why": [
   "No authentication ouvre l'agent à toute personne ayant le lien et empêche un partage ciblé.",
   "Avec No authentication, seules les personnes qui reçoivent le lien via Teams peuvent discuter.",
   "Les solutions déterminent qui peut discuter avec un agent."
  ],
  "reviewReason": null
 },
 "maker-myth-201": {
  "product": "Agent Flows",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Si tous les employés ont une licence Microsoft 365 Copilot, les flux d'agent d'un agent autonome avec déclencheur d'événement ne consomment aucun Copilot Credit. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "L'inclusion ne s'applique que si une personne connectée disposant d'une licence Microsoft 365 Copilot interagit avec l'agent pendant qu'il démarre le flux. Si l'agent s'exécute de façon autonome – par exemple après un déclencheur d'événement –, ses exécutions de flux d'agent sont facturées et peuvent être bloquées si aucun Copilot Credit n'est disponible. Les exécutions de test dans le concepteur ou le chat de test, en revanche, ne consomment pas de capacité.",
  "why": [
   "Les exécutions autonomes de flux d'agent sont facturées malgré les licences.",
   "Les licences Microsoft 365 Copilot couvrent chaque exécution de flux d'agent.",
   "Les flux d'agent ne consomment jamais de Copilot Credits."
  ],
  "reviewReason": null
 },
 "maker-usecase-201": {
  "product": "Power Automate",
  "question": "Quel outil convient le mieux ?",
  "clues": [
   "Une équipe veut configurer en quelques clics un processus directement depuis un canal Teams standard – par exemple traiter automatiquement un message important du canal – sans quitter Teams."
  ],
  "answers": [
   "App Workflows dans Teams",
   "Agent Copilot Studio avec déclencheur d'événement",
   "Agent dans SharePoint",
   "App Approbations dans Teams"
  ],
  "explanation": "Tu ajoutes l'app Workflows directement dans Teams et tu l'ouvres depuis des conversations, des canaux, des messages individuels ou la zone de rédaction pour utiliser des modèles ou créer de nouveaux workflows. Attention : les canaux privés ne sont actuellement pas pris en charge. Un agent Copilot Studio serait surdimensionné pour ce processus simple.",
  "why": [
   "Les workflows démarrent directement depuis les conversations, canaux et messages dans Teams.",
   "Les workflows ne fonctionnent que dans les canaux privés.",
   "Un agent dans SharePoint traite automatiquement les messages Teams."
  ],
  "reviewReason": null
 },
 "maker-tool-201": {
  "product": "Power Apps",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Une liste de notes de frais dans SharePoint a besoin d'un formulaire de saisie personnalisé, avec sa propre mise en page et des champs obligatoires, qui s'affiche directement dans la liste."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "C'est un cas de formulaire, pas un cas d'IA : avec Power Apps > Personnaliser les formulaires, tu conçois le formulaire de la liste directement dans SharePoint ou Lists. Un agent ne ferait que collecter laborieusement des saisies obligatoires structurées dans le chat – une Power App se connecte à tes données et gère la saisie de façon fiable.",
  "why": [
   "Un formulaire de liste personnalisé avec Power Apps règle cela sans IA.",
   "Agent Builder remplace les formulaires de liste par un chat.",
   "Copilot Chat peut remodeler durablement les formulaires de liste."
  ],
  "reviewReason": null
 },
 "maker-tool-202": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "À chaque nouvelle ligne dans une table Dataverse, un agent doit vérifier automatiquement si le nom du compte existe déjà et, en cas de doublon, créer une tâche To Do avec les détails – sans que personne ne discute avec lui."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Un agent qui réagit à un événement sans chat a besoin d'un déclencheur d'événement dans Copilot Studio (uniquement avec l'orchestration générative). La charge utile fournit les données de la ligne, et les instructions pilotent la vérification et la tâche. Agent Builder, en revanche, ne réagit pas de lui-même aux événements ; note que chaque charge utile est facturée comme un message en Copilot Credits.",
  "why": [
   "Les déclencheurs d'événement permettent aux agents Copilot Studio d'agir de façon autonome sans chat.",
   "Agent Builder réagit automatiquement aux nouvelles lignes Dataverse.",
   "Copilot Chat surveille les tables en arrière-plan."
  ],
  "reviewReason": null
 },
 "maker-tool-203": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un flux Power Automate éprouvé consulte l'état de livraison dans l'ERP. Ton agent Copilot Studio doit l'appeler comme outil pendant la conversation et récupérer le résultat."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Un flux peut être ajouté comme outil à un agent Copilot Studio s'il se trouve dans une solution et contient le déclencheur When an agent calls the flow ainsi que l'action Respond to the agent. Les flux créés dans Power Automate n'apparaissent pas automatiquement sur la page Flux de Copilot Studio – tu ne les y gères qu'après les avoir convertis en flux d'agent. Une rubrique seule ne suffirait pas : les rubriques sont optimisées pour la conversation, la logique métier se trouve dans le flux.",
  "why": [
   "Les agents Copilot Studio appellent comme outils des flux de solution avec déclencheur d'agent.",
   "Agent Builder appelle n'importe quel flux Power Automate comme outil.",
   "Le flux doit obligatoirement se trouver hors d'une solution."
  ],
  "reviewReason": null
 },
 "maker-tool-204": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Un agent interne doit répondre aux questions sur des données produit issues de plusieurs tables Dataverse – en ne montrant à chacun que le contenu auquel il a lui-même accès."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Dans Copilot Studio, tu ajoutes Dataverse comme source de connaissances ; elle utilise l'authentification Microsoft Entra ID des utilisateurs de l'agent, si bien que chacun ne voit que le contenu auquel il a droit. En orchestration générative, le nombre de sources Dataverse n'est pas limité ; en orchestration classique, il est de deux sources avec jusqu'à 15 tables chacune. Volontairement sans Copilot serait inutile ici – les autorisations sont préservées.",
  "why": [
   "Les connaissances Dataverse dans Copilot Studio respectent les autorisations des utilisateurs.",
   "Les connaissances Dataverse montrent à tous les données avec les droits du créateur.",
   "Dataverse ne peut jamais être connecté comme source de connaissances."
  ],
  "reviewReason": null
 },
 "maker-tool-205": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "Pour les réclamations complexes, un agent de service client doit passer la main à des conseillers humains dans Omnichannel for Customer Service – avec l'historique de la conversation et les variables collectées pour le routage."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Copilot Studio transfère les conversations vers un hub d'engagement via la rubrique système Escalate ou un nœud Transférer la conversation ; l'historique et des variables de contexte comme va_LastTopic suivent pour un routage correct. Sans hub d'engagement connecté, Escalate n'afficherait en revanche qu'un message. Ces sessions apparaissent comme escaladées dans les analyses.",
  "why": [
   "Copilot Studio transfère les conversations avec leur contexte vers un hub d'engagement.",
   "Agent Builder transfère les conversations directement vers Omnichannel.",
   "Copilot Chat passe automatiquement la main au service client."
  ],
  "reviewReason": null
 },
 "maker-tool-206": {
  "product": "Copilot Studio",
  "question": "Avec quoi faut-il traiter ce cas ?",
  "clues": [
   "L'équipe commerciale veut utiliser un agent dans son propre canal Teams via une @mention. Un agent adapté a déjà été approuvé par l'équipe d'administration dans la section Built for your org, et son créateur a activé Users can add this agent to a team."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot dans une app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agent ou flux de travail)",
   "Agent existant",
   "Volontairement sans Copilot"
  ],
  "explanation": "Si l'ajout à une équipe est autorisé pour un agent approuvé, l'équipe l'installe depuis le Teams App Store et l'ajoute au canal ; ensuite, tous les membres peuvent le mentionner avec @ et voient ses réponses. Un nouvel agent dans Copilot Studio dupliquerait la même fonction et nécessiterait une nouvelle approbation de l'admin. Important : l'agent doit rester partagé avec toute l'organisation, sinon des erreurs d'autorisation peuvent survenir.",
  "why": [
   "L'agent approuvé peut être ajouté directement à une équipe.",
   "Chaque canal Teams a besoin de son propre agent.",
   "Les agents de Built for your org ne peuvent pas être utilisés dans les canaux."
  ],
  "reviewReason": null
 },
 "admin-rcd-001": {
  "product": "SharePoint Advanced Management",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un paramètre au niveau du site et je ne modifie aucune autorisation.",
   "Pendant que les propriétaires de sites vérifient leurs partages, je tiens le contenu à l'écart de la recherche à l'échelle de l'organisation et des réponses de Copilot.",
   "Les personnes qui ont déjà accès ouvrent toujours les fichiers directement – mais le bouton Copilot et les actions d'IA disparaissent du site.",
   "Sur les sites de plus de 500 000 éléments, il peut falloir plus d'une semaine avant que je sois pleinement effectif."
  ],
  "answers": [
   "Restricted Content Discovery",
   "Restricted SharePoint Search",
   "Restricted Access Control",
   "Site Access Review"
  ],
  "explanation": "Restricted Content Discovery est un paramètre de site de SharePoint Advanced Management conçu comme mesure temporaire : le contenu du site n'apparaît plus dans la recherche à l'échelle de l'organisation ni dans Copilot, mais les autorisations restent inchangées. Restricted Access Control limiterait au contraire l'accès lui-même aux membres de groupes précis. Restricted SharePoint Search fonctionne avec une liste d'autorisation et ne peut plus être activé depuis fin juillet 2026.",
  "why": [
   "Je contrôle la découvrabilité, pas l'accès – et je suis prévu pour la durée d'une vérification.",
   "J'exclus du site toutes les personnes qui ne font pas partie d'un groupe.",
   "Je fonctionne avec une liste d'au maximum 100 sites autorisés."
  ],
  "reviewReason": null
 },
 "admin-dagreports-001": {
  "product": "SharePoint Advanced Management",
  "question": "Qui suis-je ?",
  "clues": [
   "Je rends visible où l'on partage trop dans SharePoint – moi-même, je ne modifie rien.",
   "Mes instantanés te montrent la structure des autorisations sur tous les sites SharePoint et OneDrive.",
   "Mes rapports d'activité couvrent les 28 derniers jours, par exemple les nouveaux liens de partage ou les partages avec « Tout le monde sauf les utilisateurs externes ».",
   "Tu me trouves dans le Centre d'administration SharePoint, sous Rapports."
  ],
  "answers": [
   "Rapports de gouvernance de l'accès aux données",
   "Évaluation des risques liés aux données dans DSPM for AI",
   "Rapport d'utilisation de Copilot",
   "Rapport d'historique des modifications"
  ],
  "explanation": "Les rapports de gouvernance de l'accès aux données de SharePoint Advanced Management combinent des instantanés (par exemple les autorisations des sites ou les étiquettes de confidentialité des fichiers) avec des rapports d'activité sur 28 jours concernant les liens de partage et « Tout le monde sauf les utilisateurs externes ». L'évaluation des risques dans DSPM for AI ne vérifie au contraire par défaut que les 100 sites les plus utilisés. Le rapport d'historique des modifications n'aide qu'ensuite, pour trouver la cause d'un changement d'autorisation.",
  "why": [
   "Je fournis des instantanés et des rapports d'activité sur 28 jours concernant les partages, dans le Centre d'administration SharePoint.",
   "J'évalue automatiquement chaque semaine uniquement les 100 premiers sites.",
   "Je mesure combien d'utilisateurs utilisent activement Copilot."
  ],
  "reviewReason": null
 },
 "admin-sitelifecycle-001": {
  "product": "SharePoint Advanced Management",
  "question": "Qui suis-je ?",
  "clues": [
   "Je veille à ce que les sites ne tombent pas simplement dans l'oubli.",
   "Je connais trois types de stratégies : propriété, inactivité et attestation régulière.",
   "Je contacte les propriétaires de sites avec des messages Outlook interactifs et je peux d'abord tourner en mode simulation.",
   "Si personne ne répond, je passe le site en lecture seule ou je l'archive – je ne le supprime jamais directement."
  ],
  "answers": [
   "Gestion du cycle de vie des sites",
   "Stratégie de rétention dans Microsoft Purview",
   "Restricted Content Discovery",
   "Rapports de gouvernance de l'accès aux données"
  ],
  "explanation": "La gestion du cycle de vie des sites dans SharePoint Advanced Management automatise les stratégies de propriété, d'inactivité et d'attestation et peut, après plusieurs notifications restées sans réponse, passer des sites en lecture seule ou les archiver. Cela réduit le volume de contenu orphelin sur lequel Copilot s'appuierait sinon. Une stratégie de rétention Purview conserverait ou supprimerait au contraire le contenu après un délai, sans interroger les propriétaires.",
  "why": [
   "J'automatise les contrôles de propriété, d'inactivité et d'attestation avec notifications et application.",
   "Je supprime le contenu à échéance après une période de rétention.",
   "Je masque seulement des sites dans Copilot et la recherche."
  ],
  "reviewReason": null
 },
 "admin-semanticindex-001": {
  "product": "Index sémantique",
  "question": "Qui suis-je ?",
  "clues": [
   "Je travaille de façon invisible en arrière-plan et n'ai besoin d'aucune activation par les administrateurs.",
   "Je comprends le sens plutôt que seulement les mots exacts – grâce aux vecteurs.",
   "Au niveau du locataire, je suis construit à partir des fichiers SharePoint textuels, mais je ne montre que ce à quoi l'utilisateur a déjà accès.",
   "Tu ne peux pas me désactiver ; si tu masques un site des résultats de recherche, il disparaît en même temps de Microsoft Search et de moi."
  ],
  "answers": [
   "Index sémantique",
   "Connecteur Copilot",
   "Restricted SharePoint Search",
   "Insights sur les éléments (Item insights)"
  ],
  "explanation": "L'index sémantique est créé automatiquement par Microsoft, ne peut pas être désactivé et respecte les autorisations de l'utilisateur à chaque requête. Le seul moyen d'exclure un site est de régler « Autoriser ce site à apparaître dans les résultats de recherche » sur Non – ce qui agit toujours en même temps sur Microsoft Search et sur l'index. Un connecteur Copilot apporterait au contraire du contenu externe supplémentaire dans Microsoft Graph.",
  "why": [
   "Je suis un index vectoriel créé automatiquement, qui respecte les autorisations et ne peut pas être désactivé.",
   "J'importe des données de systèmes tiers dans Microsoft Graph.",
   "Je limite Copilot à une liste de sites autorisés."
  ],
  "reviewReason": null
 },
 "admin-commcompliance-001": {
  "product": "Microsoft Purview",
  "question": "Qui suis-je ?",
  "clues": [
   "Je fais attention à la manière dont on communique dans ton organisation – y compris avec l'IA.",
   "Harcèlement, menaces ou informations confidentielles dans les prompts et les réponses attirent mon attention.",
   "J'affiche par défaut les noms d'utilisateur sous forme pseudonymisée, et les réviseurs doivent être explicitement désignés.",
   "J'ai un modèle dédié à Copilot : « Detect Microsoft Copilot interactions »."
  ],
  "answers": [
   "Communication Compliance",
   "Insider Risk Management",
   "Audit (Standard)",
   "Data Loss Prevention"
  ],
  "explanation": "Communication Compliance dans Microsoft Purview analyse les prompts et les réponses à la recherche de contenus inappropriés ou risqués et propose pour cela le modèle « Detect Microsoft Copilot interactions » ; pour Microsoft 365 Copilot, il n'y a pas de facturation à l'usage. Les correspondances sont transmises aux réviseurs désignés. La DLP bloquerait au contraire les prompts contenant des données sensibles, mais n'examine pas les manquements de comportement comme le harcèlement.",
  "why": [
   "Je détecte les manquements de comportement et de règles dans les prompts et réponses et les transmets aux réviseurs.",
   "Je bloque les prompts en temps réel avant que Copilot réponde.",
   "J'enregistre seulement qui a utilisé Copilot et quand."
  ],
  "reviewReason": null
 },
 "admin-insiderrisk-001": {
  "product": "Microsoft Purview",
  "question": "Qui suis-je ?",
  "clues": [
   "Je m'occupe des risques qui viennent de l'intérieur – pas des attaquants extérieurs.",
   "Je relie de nombreux signaux et j'évalue le risque de chaque utilisateur.",
   "Mon modèle « Risky AI usage » détecte par exemple des tentatives d'injection de prompt et des accès à du contenu protégé.",
   "Mes informations sur les risques liés à l'IA alimentent aussi Microsoft Defender XDR."
  ],
  "answers": [
   "Insider Risk Management",
   "Communication Compliance",
   "Data Loss Prevention",
   "Microsoft Defender for Cloud Apps"
  ],
  "explanation": "Insider Risk Management utilise le modèle « Risky AI usage » pour détecter un usage risqué de l'IA, comme l'injection de prompt ou l'accès à du contenu protégé, et l'intègre au risque de chaque utilisateur ; les signaux apparaissent aussi dans Defender XDR. Communication Compliance vérifie au contraire le contenu des messages à la recherche de manquements de comportement, sans calculer de risque utilisateur. La DLP bloque des données sensibles, mais n'évalue pas un comportement dans la durée.",
  "why": [
   "Je transforme les signaux d'IA en risque utilisateur – avec un modèle dédié à l'usage risqué de l'IA.",
   "Je vérifie seulement les messages à la recherche de harcèlement et de menaces.",
   "Je bloque les données sensibles directement dans le prompt."
  ],
  "reviewReason": null
 },
 "admin-dspmai-001": {
  "product": "Microsoft Purview",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis le point d'entrée central pour rendre l'usage de l'IA visible et sûr.",
   "Chez moi, tu actives des stratégies préconfigurées en un clic – les résultats arrivent au plus tôt après 24 heures.",
   "Sans aucune action de ta part, je vérifie chaque semaine les 100 sites SharePoint les plus utilisés pour détecter un éventuel surpartage.",
   "Dans mon explorateur d'activités, tu vois même les termes de recherche web utilisés par Copilot."
  ],
  "answers": [
   "DSPM for AI",
   "Rapports de gouvernance de l'accès aux données",
   "Compliance Manager",
   "Copilot Analytics"
  ],
  "explanation": "DSPM for AI (Data Security Posture Management for AI) réunit dans Microsoft Purview des stratégies en un clic, des rapports, l'explorateur d'activités et des évaluations des risques liés aux données ; l'évaluation par défaut s'exécute chaque semaine pour les 100 sites SharePoint les plus utilisés. Cette version est désormais marquée « classic » et remplacée par la nouvelle expérience DSPM. Les rapports de gouvernance de l'accès aux données montrent aussi le surpartage, mais uniquement du point de vue de SharePoint et sans les interactions avec l'IA.",
  "why": [
   "Je suis l'endroit central de Purview pour les informations sur l'IA, les stratégies en un clic et les évaluations hebdomadaires des risques.",
   "J'évalue uniquement la conformité à des modèles réglementaires.",
   "Je mesure l'adoption de Copilot par service."
  ],
  "reviewReason": null
 },
 "admin-aisecdashboard-001": {
  "product": "Microsoft Security Dashboard for AI",
  "question": "Qui suis-je ?",
  "clues": [
   "Je m'adresse aux RSSI et aux responsables des risques liés à l'IA.",
   "Je réunis dans une seule vue les signaux de Microsoft Defender, Microsoft Entra et Microsoft Purview.",
   "Je vois non seulement Copilot, mais aussi les agents Copilot Studio, les applications Foundry et l'IA fantôme non gérée.",
   "Tu me trouves sur ai.security.microsoft.com – actuellement en préversion et sans rôle dédié."
  ],
  "answers": [
   "Microsoft Security Dashboard for AI",
   "Tableau de bord de sécurité Copilot dans le Centre d'administration Microsoft 365",
   "DSPM for AI",
   "Copilot Analytics"
  ],
  "explanation": "Le Microsoft Security Dashboard for AI (en préversion) offre une vue transversale des risques liés à l'IA à partir de Defender, Entra et Purview – y compris les agents, les applications Foundry et l'IA non gérée – et utilise les autorisations existantes. Le tableau de bord de sécurité Copilot du Centre d'administration Microsoft 365 se concentre au contraire sur la protection des données, le surpartage et la conformité de Microsoft Copilot, pour la gouvernance quotidienne des données Copilot.",
  "why": [
   "Je suis la vue transversale des risques liés à l'IA, construite à partir de Defender, Entra et Purview.",
   "Je montre uniquement les signaux Purview concernant Microsoft Copilot.",
   "Je mesure l'utilisation et la valeur métier de Copilot."
  ],
  "reviewReason": null
 },
 "admin-alarm-rss-001": {
  "product": "SharePoint Advanced Management",
  "question": "Alerte gouvernance : quel est le vrai problème ici ?",
  "clues": [
   "L'équipe projet veut déployer Copilot en décembre 2026 et, pour se protéger du surpartage, activer Restricted SharePoint Search avec une liste d'autorisation des 100 sites les plus importants."
  ],
  "answers": [
   "Outil en fin de vie : Restricted SharePoint Search ne peut plus être activé depuis le 31 juillet 2026 – miser sur Restricted Content Discovery et un vrai nettoyage",
   "La liste d'autorisation est trop petite – avec 500 sites, la protection serait complète",
   "Restricted SharePoint Search retire durablement des autorisations aux utilisateurs – cela perturbe l'activité",
   "Aucun problème – Restricted SharePoint Search est une limite de sécurité et la solution durable recommandée"
  ],
  "explanation": "Restricted SharePoint Search est en cours de retrait : depuis le 31 juillet 2026, aucune nouvelle activation n'est possible et Microsoft renvoie vers Restricted Content Discovery. De plus, RSS n'a jamais été une limite de sécurité – le contenu récemment utilisé ou partagé directement apparaît quand même – et il est limité à 100 sites. Une liste plus longue ne résoudrait donc rien ; la solution durable passe par le nettoyage avec SharePoint Advanced Management et la protection avec Microsoft Purview.",
  "why": [
   "RSS est une solution provisoire en fin de vie, sans limite de sécurité ; son successeur est Restricted Content Discovery.",
   "Plus de sites dans la liste d'autorisation combleraient la faille.",
   "RSS modifie les autorisations SharePoint des utilisateurs."
  ],
  "reviewReason": null
 },
 "admin-alarm-audittext-001": {
  "product": "Microsoft Purview",
  "question": "Alerte gouvernance : quel est le vrai problème ici ?",
  "clues": [
   "Le service conformité signale : « Purview Audit est cassé – nous voyons les interactions Copilot avec l'heure, l'application et les fichiers utilisés, mais nulle part le texte des prompts. »"
  ],
  "answers": [
   "Rien n'est cassé : les entrées d'audit ne contiennent pas le texte des prompts – utiliser eDiscovery ou DSPM for AI",
   "L'audit n'est pas activé – sinon le texte du prompt figurerait dans l'entrée",
   "Le texte des prompts exige d'abord une stratégie de rétention d'au moins un an",
   "Copilot n'enregistre jamais les prompts – ils ne sont récupérables nulle part"
  ],
  "explanation": "Purview Audit journalise automatiquement les interactions Copilot – qui, quand, où et quelles ressources ont été utilisées – mais pas le texte des prompts et des réponses. Ce texte se trouve dans un dossier masqué de la boîte aux lettres de l'utilisateur et peut être consulté via eDiscovery ou l'explorateur d'activités de DSPM for AI. L'idée que les prompts ne sont pas du tout enregistrés est fausse : on peut même les gérer de façon ciblée avec une stratégie de rétention.",
  "why": [
   "L'audit fournit des métadonnées ; eDiscovery ou DSPM for AI montrent le texte.",
   "Ce n'est qu'une fois l'audit activé que le texte du prompt est écrit dans le journal.",
   "Les prompts n'existent que pendant la session en cours."
  ],
  "reviewReason": null
 },
 "admin-alarm-extract-001": {
  "product": "Microsoft Purview",
  "question": "Alerte gouvernance : quel est le vrai problème ici ?",
  "clues": [
   "Après le déploiement, des collaborateurs se plaignent : pour les documents étiquetés « Confidentiel – Lecture seule », Copilot ne résume rien et affiche seulement un lien. Quand un tel document est ouvert, Copilot n'est pas utilisable dans l'application."
  ],
  "answers": [
   "Pas un bug : l'étiquette chiffre sans le droit EXTRACT (copie) – Copilot le respecte",
   "Il manque aux utilisateurs une licence supplémentaire pour le contenu chiffré",
   "L'index sémantique n'a pas encore traité ces documents",
   "Restricted Content Discovery est actif pour le site"
  ],
  "explanation": "Pour le contenu chiffré, l'utilisateur a besoin, en plus de VIEW, du droit d'utilisation EXTRACT (« Copy and extract content » dans le portail Purview) pour que Copilot en restitue du texte. Sans EXTRACT, Copilot fournit seulement un lien, et Copilot n'est pas disponible dans le document ouvert. Restricted Content Discovery empêcherait au contraire le fichier d'apparaître dans les résultats de Copilot – il n'y aurait même pas de lien.",
  "why": [
   "Sans le droit EXTRACT, Copilot renvoie seulement un lien au lieu d'un résumé.",
   "Les documents chiffrés nécessitent leur propre licence Copilot.",
   "Les nouveaux documents mettent des semaines avant que Copilot les voie."
  ],
  "reviewReason": null
 },
 "admin-decide-rcdrac-001": {
  "product": "SharePoint Advanced Management",
  "question": "À toi de choisir : limiter la découvrabilité ou bloquer l'accès ?",
  "clues": [
   "Un site RH est largement partagé. Pendant la vérification, son contenu ne doit plus apparaître dans les réponses de Copilot ni dans la recherche à l'échelle de l'organisation.",
   "Les personnes qui travaillent aujourd'hui directement dans le site via des liens doivent pouvoir continuer sans être dérangées."
  ],
  "answers": [
   "Restricted Content Discovery pour le site",
   "Restricted Access Control avec un groupe de sécurité RH",
   "Faire supprimer manuellement le site de l'index sémantique",
   "Retirer la licence Copilot à tous les utilisateurs jusqu'à la fin de la vérification"
  ],
  "explanation": "Restricted Content Discovery limite la découvrabilité dans Copilot et la recherche à l'échelle de l'organisation sans modifier les autorisations – l'accès direct est conservé. Restricted Access Control limite au contraire l'accès lui-même aux membres des groupes définis ; tous les autres seraient bloqués, même via leurs liens. Retirer des licences ne ferait que masquer le problème au lieu de le résoudre.",
  "why": [
   "L'exigence porte sur moins de découvrabilité, pas sur moins de droits d'accès.",
   "Seul un blocage d'accès empêche Copilot de trouver le contenu.",
   "L'index sémantique peut être vidé site par site."
  ],
  "reviewReason": null
 },
 "admin-decide-websearch-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "À toi de choisir : quel paramètre de recherche web convient ?",
  "clues": [
   "Le service juridique exige : pas de contenu web dans le mode Travail (Work) de Microsoft Copilot – la recherche web est acceptable dans le mode Web et dans Copilot Chat.",
   "L'équipe de recherche demande si Researcher pourra toujours chercher sur le web ensuite."
  ],
  "answers": [
   "Régler « Allow web search in Copilot » sur « Désactivé en mode Travail, activé en mode Web et dans Copilot Chat » – et dire à l'équipe que Researcher et Cowork n'auront alors plus de recherche web",
   "Choisir la même option – Researcher conserve la recherche web grâce à son propre bouton",
   "Désactiver les « expériences connectées facultatives supplémentaires » – cela ne concerne que la recherche web",
   "Ne pas configurer la stratégie et demander aux utilisateurs de désactiver eux-mêmes le bouton Web"
  ],
  "explanation": "La stratégie « Allow web search in Copilot » du Cloud Policy service propose exactement l'option « Disabled in Microsoft Copilot Work mode; Enabled in Web mode and Copilot Chat ». Selon la documentation, cela désactive toutefois aussi la recherche web dans Researcher et Cowork – tu dois le dire clairement à l'équipe. Désactiver les expériences connectées facultatives limiterait au contraire de nombreuses autres fonctions de Microsoft 365, et un bouton laissé au choix de l'utilisateur ne garantit pas une exigence contraignante.",
  "why": [
   "L'option adaptée répond à l'exigence, mais prive Researcher et Cowork de la recherche web.",
   "Researcher ignore la stratégie d'administration grâce à son propre bouton.",
   "Les expériences connectées ne concernent que la recherche web de Copilot."
  ],
  "reviewReason": null
 },
 "admin-nba-dagreview-001": {
  "product": "SharePoint Advanced Management",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Le rapport « Site permissions across your organization » montre 40 sites partagés avec « Tout le monde sauf les utilisateurs externes ». Les propriétaires de sites connaissent le mieux leur contenu, et l'activité doit être perturbée le moins possible."
  ],
  "answers": [
   "Lancer une révision de l'accès aux sites pour que les propriétaires vérifient et ajustent leurs autorisations",
   "Supprimer immédiatement les 40 sites",
   "Activer Restricted SharePoint Search avec une liste d'autorisation",
   "Relancer le rapport chaque mois et ne rien faire pour l'instant"
  ],
  "explanation": "Pour une correction collaborative, la documentation recommande la révision de l'accès aux sites : les propriétaires vérifient et mettent à jour eux-mêmes les autorisations, ce qui équilibre sécurité et productivité. Pour les cas urgents avec un contenu très sensible, Restricted Access Control serait la mesure immédiate. Supprimer les sites ou se contenter d'observer détruirait du travail ou laisserait le risque en place.",
  "why": [
   "Impliquer les propriétaires est la voie prévue pour un nettoyage peu perturbant.",
   "Seule une suppression immédiate élimine le risque à coup sûr.",
   "Il faut un mois d'observation avant d'avoir assez de données pour agir."
  ],
  "reviewReason": null
 },
 "admin-nba-blueprint-001": {
  "product": "Surpartage",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Vous lancez le déploiement de Copilot en suivant le plan « Secure and Govern Microsoft 365 Copilot ». Il n'existe encore aucune vue d'ensemble des sites et contenus particulièrement à risque."
  ],
  "answers": [
   "Identifier les sites et contenus à haut risque, puis appliquer des protections provisoires pour Copilot",
   "Remplir d'abord les modèles Compliance Manager pour les réglementations sur l'IA",
   "Attribuer largement des licences Copilot et attendre les retours",
   "Masquer immédiatement tous les sites avec Restricted Content Discovery"
  ],
  "explanation": "Le plan commence par le pilier « Corriger le surpartage » : identifier les sites et contenus à haut risque, appliquer des protections provisoires pour Copilot, puis corriger les accès et autorisations – l'exposition baisse ainsi avant même la fin du nettoyage. Les réglementations sur l'IA n'arrivent qu'au troisième pilier. Masquer tous les sites en bloc priverait au contraire Copilot de beaucoup de connaissances utiles au lieu de réduire le risque de manière ciblée.",
  "why": [
   "D'abord savoir où se trouve le risque, puis le contenir de manière ciblée.",
   "Les modèles réglementaires passent toujours avant le nettoyage.",
   "Un déploiement large révèle les risques le plus rapidement."
  ],
  "reviewReason": null
 },
 "admin-odd-copilotdlp-001": {
  "product": "Microsoft Purview",
  "question": "L'intrus : que ne peut PAS faire la DLP pour Copilot ?",
  "clues": [
   "Tu prépares une stratégie DLP pour l'emplacement « Microsoft Copilot, Copilot Chat et Copilot Cowork ». Trois de ces options y existent, une non."
  ],
  "answers": [
   "Analyser le contenu des fichiers que les utilisateurs chargent directement dans le prompt",
   "Bloquer les prompts contenant des types d'informations sensibles",
   "Empêcher la recherche web lorsque le prompt contient des types d'informations sensibles",
   "Exclure du traitement les fichiers et e-mails portant certaines étiquettes de confidentialité"
  ],
  "explanation": "La DLP pour Copilot peut bloquer les prompts contenant des types d'informations sensibles, empêcher la recherche web pour ces prompts et exclure du traitement les fichiers et e-mails étiquetés. En revanche, la DLP ne peut pas analyser les fichiers chargés directement dans le prompt – seul le texte saisi est vérifié. Intègre cette lacune à ton évaluation des risques au lieu de compter uniquement sur la DLP.",
  "why": [
   "La DLP n'analyse pas les fichiers chargés, seulement le texte du prompt.",
   "La DLP ne peut pas influencer la recherche web de Copilot.",
   "Les étiquettes ne s'appliquent que par le chiffrement, pas par la DLP."
  ],
  "reviewReason": null
 },
 "admin-myth-containerlabel-001": {
  "product": "Microsoft Purview",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Une étiquette de confidentialité appliquée à une équipe n'est pas héritée par ses fichiers et messages de canal – quand Copilot Chat résume des messages de canal d'une équipe étiquetée Confidentiel, il n'affiche aucune étiquette pour eux. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "C'est vrai : selon la documentation Purview, les étiquettes appliquées à des conteneurs comme Teams, les sites SharePoint ou les groupes ne sont pas héritées par les éléments qu'ils contiennent ; Copilot n'affiche donc aucune étiquette pour ces messages de canal et n'en transmet pas non plus au nouveau contenu. Une idée reçue répandue veut que l'étiquette du conteneur protège automatiquement tout ce qu'il contient. Pour protéger des fichiers individuels, il faut les étiqueter eux-mêmes.",
  "why": [
   "Les étiquettes de conteneur protègent le conteneur, pas chaque élément.",
   "Les étiquettes de conteneur sont copiées automatiquement sur tout le contenu après 24 heures.",
   "Copilot lit et affiche toujours l'étiquette du site parent."
  ],
  "reviewReason": null
 },
 "admin-myth-bingquery-001": {
  "product": "Confidentialité des données",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Les requêtes Bing que Copilot Chat dérive des prompts ne comportent que quelques mots et ne sont liées ni au compte ni à l'organisation. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Selon le Support Microsoft, les requêtes Bing déclenchées par Copilot Chat se composent de quelques mots dérivés du prompt et ne sont liées ni au compte ni à l'organisation. Les prompts, ces requêtes et les réponses sont malgré tout journalisés, afin que le service informatique puisse les consulter avec des outils de recherche et d'audit. Il serait donc faux de croire que le prompt complet est envoyé à Bing avec le compte utilisateur.",
  "why": [
   "Bing reçoit seulement de courts termes de recherche, rattachés à personne.",
   "Bing reçoit le prompt complet, nom d'utilisateur compris.",
   "Les requêtes de recherche ne sont journalisées nulle part."
  ],
  "reviewReason": null
 },
 "admin-usecase-teamsmeeting-001": {
  "product": "Copilot dans Teams",
  "question": "Quel paramètre convient le mieux ?",
  "clues": [
   "La direction veut utiliser Copilot dans des réunions Teams confidentielles pour les notes et les tâches – mais sans qu'une transcription ou un enregistrement soit créé."
  ],
  "answers": [
   "Option de réunion Copilot « Uniquement pendant la réunion »",
   "Option Copilot « Pendant et après la réunion » avec transcription",
   "Désactiver Copilot pour ces réunions",
   "Activer la transcription et la supprimer après la réunion"
  ],
  "explanation": "Avec « Uniquement pendant la réunion », Copilot crée des notes et des tâches en direct, sans transcription ni enregistrement ; après la réunion, Copilot n'est pas disponible dans le récapitulatif. Important pour les administrateurs : selon les stratégies de rétention Purview, les prompts et réponses peuvent malgré tout être conservés et retrouvés via eDiscovery. Désactiver complètement Copilot empêcherait au contraire précisément l'aide souhaitée.",
  "why": [
   "Copilot travaille en direct pendant la réunion – sans transcription.",
   "Copilot ne fonctionne en réunion qu'avec une transcription enregistrée.",
   "Sans transcription, Purview n'a rien à conserver."
  ],
  "reviewReason": null
 },
 "admin-usecase-externalmail-001": {
  "product": "Microsoft Purview",
  "question": "Quel contrôle convient le mieux ?",
  "clues": [
   "L'équipe sécurité craint que des e-mails externes contiennent des instructions cachées (injection de prompt). Copilot ne doit plus s'appuyer que sur des sources internes – mais les utilisateurs doivent pouvoir continuer à lire leurs e-mails."
  ],
  "answers": [
   "Stratégie DLP pour Copilot avec la condition « E-mail reçu d'utilisateurs externes »",
   "Règle de transport qui met en quarantaine les e-mails externes",
   "Étiquette de confidentialité « Externe » avec chiffrement sur tous les e-mails entrants",
   "Restricted Content Discovery pour les boîtes aux lettres"
  ],
  "explanation": "La condition DLP « Email is received from > External users » (en préversion) exclut de l'ancrage, des résumés et des citations de Copilot les e-mails d'expéditeurs hors des domaines acceptés – l'accès de l'utilisateur à l'e-mail lui-même n'est pas affecté. Seules les métadonnées de l'expéditeur sont évaluées, pas le contenu. Une règle de transport avec quarantaine bloquerait au contraire la remise elle-même, et Restricted Content Discovery ne s'applique qu'aux sites SharePoint.",
  "why": [
   "L'exclusion agit uniquement sur Copilot, pas sur la boîte aux lettres.",
   "Seule une quarantaine empêche de façon fiable l'injection de prompt.",
   "Le chiffrement supprime les instructions cachées des e-mails."
  ],
  "reviewReason": null
 },
 "admin-tool-connector-001": {
  "product": "Centre d'administration Microsoft 365",
  "question": "Où interviens-tu ?",
  "clues": [
   "Un connecteur amène dans Copilot Chat des données provenant d'une source externe. Copilot n'y reconnaît pas leurs étiquettes de confidentialité ni leur chiffrement – en attendant de clarifier la situation, la source doit être désactivée pour les utilisateurs."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Copilot Chat ne reconnaît pas les étiquettes de confidentialité ni le chiffrement des données provenant de sources externes via des plug-ins ou des connecteurs. Selon la documentation Purview, tu désactives ces plug-ins pour les utilisateurs dans le Centre d'administration Microsoft 365 et tu déconnectes le connecteur. Une stratégie Purview n'aiderait pas ici, car les étiquettes de ces données ne sont pas du tout reconnues.",
  "why": [
   "Les plug-ins et connecteurs se désactivent dans le Centre d'administration Microsoft 365.",
   "Purview reconnaît les étiquettes externes et les bloque automatiquement.",
   "SharePoint Advanced Management contrôle toutes les sources de données de Copilot."
  ],
  "reviewReason": null
 },
 "admin-tool-usagetrend-001": {
  "product": "Rapport d'utilisation de Copilot",
  "question": "Où interviens-tu ?",
  "clues": [
   "La direction veut voir chaque mois comment évoluent l'utilisation de Copilot et le taux d'utilisation des licences, afin de réattribuer des licences – sans évaluer de personnes individuellement. Un collègue propose d'analyser les journaux d'audit pour cela."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Le guide d'adoption pour les administrateurs informatiques recommande de suivre l'utilisation et les licences dans le temps et d'en tirer des décisions de licences et d'accompagnement, sans évaluer de personnes individuellement – c'est à cela que servent le rapport d'utilisation de Copilot et Copilot Analytics. Les journaux d'audit de Purview servent au contraire la sécurité et la conformité ; des chiffres d'utilisation construits à partir d'eux peuvent différer des rapports officiels.",
  "why": [
   "Les tendances d'utilisation et de licences viennent des rapports Copilot, pas du journal d'audit.",
   "Les journaux d'audit sont la source officielle des chiffres d'utilisation.",
   "Les décisions de licences se prennent dans le Centre d'administration Power Platform."
  ],
  "reviewReason": null
 },
 "admin-tool-promptdlp-001": {
  "product": "Microsoft Purview",
  "question": "Où interviens-tu ?",
  "clues": [
   "Des collaborateurs collent des numéros de carte de crédit dans des prompts Copilot. Dans ces cas, Copilot ne doit pas répondre ni utiliser les données pour l'ancrage ou la recherche web."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "La protection contre la perte de données (DLP) de Microsoft Purview protège les interactions avec Copilot en détectant les informations sensibles dans le prompt et en empêchant Copilot ou les agents de répondre, de s'ancrer sur des données ou de chercher sur le web. Désactiver simplement la recherche web dans les paramètres de Copilot n'empêcherait au contraire pas la réponse au prompt sensible.",
  "why": [
   "La DLP pour Copilot détecte les données sensibles dans le prompt et bloque le traitement.",
   "On ne peut contrôler les prompts qu'en retirant des licences.",
   "SharePoint Advanced Management vérifie le contenu des prompts."
  ],
  "reviewReason": null
 },
 "admin-tool-departinguser-001": {
  "product": "Microsoft Purview",
  "question": "Où interviens-tu ?",
  "clues": [
   "Une collaboratrice quitte l'entreprise et son compte va être supprimé. Le service juridique exige que ses prompts et réponses Copilot restent retrouvables pour une procédure en cours."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Les interactions Copilot sont stockées dans un dossier masqué de la boîte aux lettres Exchange. Si le compte est supprimé, elles passent dans une boîte aux lettres inactive, restent soumises aux stratégies de rétention appliquées auparavant et peuvent être recherchées avec eDiscovery – deux éléments que tu pilotes dans Microsoft Purview. Une modification de licence dans le Centre d'administration Microsoft 365 ne sécuriserait au contraire pas les données pour la procédure.",
  "why": [
   "La rétention et l'eDiscovery des interactions Copilot passent par Purview.",
   "Les prompts Copilot sont stockés dans SharePoint et sauvegardés là-bas.",
   "Une licence qui reste attribuée sécurise automatiquement les données."
  ],
  "reviewReason": null
 },
 "admin-tool-rac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Où interviens-tu ?",
  "clues": [
   "Le site du service de recherche contient des dossiers à l'héritage rompu et d'anciens liens de partage. Indépendamment de cela, seuls les membres du groupe de recherche doivent pouvoir accéder au site – y compris via Copilot."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Restricted Access Control (RAC) de SharePoint Advanced Management se configure au niveau du site : même si des fichiers ou dossiers individuels sont surpartagés, seuls les utilisateurs des groupes autorisés obtiennent l'accès, et Copilot respecte la stratégie. Une stratégie DLP Purview limiterait au contraire seulement le traitement par Copilot, pas l'accès au site.",
  "why": [
   "RAC limite l'accès au site à des groupes – et Copilot le respecte.",
   "Les étiquettes Purview remplacent automatiquement les anciens liens de partage.",
   "Aucune restriction n'est possible sans nettoyer chaque dossier un par un."
  ],
  "reviewReason": null
 },
 "admin-tool-webtoggle-001": {
  "product": "Accompagnement",
  "question": "Où interviens-tu ?",
  "clues": [
   "Un utilisateur signale que Copilot Chat ne fournit plus d'informations web actuelles. L'organisation autorise la recherche web ; en discutant, il apparaît qu'il a modifié quelque chose dans les paramètres de personnalisation."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Si l'organisation autorise la recherche web, chaque utilisateur peut l'activer ou la désactiver lui-même dans Copilot Chat sous Paramètres > Personnalisation > Avancé. Ici, il suffit de montrer ce bouton à l'utilisateur – aucune mesure d'administration n'est nécessaire. Ce n'est que si l'organisation avait désactivé la recherche web qu'il faudrait ajuster la stratégie.",
  "why": [
   "L'utilisateur a désactivé son propre bouton de recherche web.",
   "La recherche web doit être activée par utilisateur dans le centre d'administration.",
   "La licence Copilot de l'utilisateur a expiré."
  ],
  "reviewReason": null
 },
 "admin-copilotdashboard-201": {
  "product": "Copilot Analytics",
  "question": "Qui suis-je ?",
  "clues": [
   "J'aide les dirigeants à rendre visible la valeur de l'IA au quotidien.",
   "Je classe mes indicateurs en préparation, adoption, impact et ressenti.",
   "J'estime combien d'heures Copilot a fait gagner et je les convertis par défaut en valeur à 72 dollars US de l'heure.",
   "Personne n'a besoin d'une licence Viva Insights payante ni d'une licence Copilot pour me consulter."
  ],
  "answers": [
   "Microsoft Copilot Dashboard (Viva Insights)",
   "Rapport d'utilisation de Copilot",
   "AI Adoption Score",
   "Rapport de préparation de Copilot"
  ],
  "explanation": "Le Copilot Dashboard dans Viva Insights couvre la préparation, l'adoption, l'impact et le ressenti, et estime avec les « Copilot assisted hours » le temps assisté et sa valeur monétaire (taux horaire modifiable). Pour le consulter, il ne faut ni licence Viva Insights payante ni licence Copilot ; les fonctionnalités affichées dépendent toutefois du nombre de licences attribuées. Le rapport d'utilisation de Copilot dans le centre d'administration montre en revanche les utilisateurs actifs et licenciés, sans estimation d'impact.",
  "why": [
   "Seul le Copilot Dashboard combine l'utilisation avec des données d'impact et de ressenti et estime les heures assistées.",
   "Le rapport d'utilisation fournit les mêmes valeurs monétaires, il se trouve simplement dans le centre d'administration plutôt que dans Viva Insights.",
   "L'AI Adoption Score convertit directement les jours actifs Copilot en francs économisés."
  ],
  "reviewReason": null
 },
 "admin-advancedreporting-201": {
  "product": "Copilot Analytics",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis conçu pour les questions auxquelles un rapport standard ne répond pas.",
   "Je propose des modèles Power BI préconfigurés et plus de 100 indicateurs Copilot.",
   "Si tu importes des données métier comme la taille des contrats ou les délais de résolution des tickets, je les mets en relation avec l'utilisation de Copilot.",
   "Seules les personnes ayant le rôle Insights Analyst peuvent créer des requêtes personnalisées chez moi."
  ],
  "answers": [
   "Agent Dashboard",
   "Advanced Reporting dans Viva Insights",
   "Microsoft Copilot Dashboard",
   "Rapport d'utilisation de Copilot"
  ],
  "explanation": "Advanced Reporting dans Viva Insights fait partie de Copilot Analytics et offre des modèles Power BI préconfigurés, plus de 100 indicateurs Copilot et l'import de données métier, par exemple pour le Copilot business impact report. Seul le rôle Insights Analyst peut créer des requêtes personnalisées. Le Copilot Dashboard fournit en revanche des analyses prêtes à l'emploi, mais pas de requêtes librement personnalisables avec tes propres indicateurs métier.",
  "why": [
   "Advanced Reporting associe des indicateurs Copilot librement choisis à des données métier importées.",
   "Le Copilot Dashboard permet à tous les managers de créer n'importe quelle requête Power BI.",
   "Le rapport d'utilisation importe directement les indicateurs métier depuis le CRM."
  ],
  "reviewReason": null
 },
 "admin-consumptiondashboard-201": {
  "product": "Copilot Analytics",
  "question": "Qui suis-je ?",
  "clues": [
   "Ce qui m'intéresse, ce n'est pas tant la fréquence d'utilisation de Copilot que son coût.",
   "Je montre comment les Copilot Credits sont consommés par agent, service et utilisateur.",
   "Je rends visibles les équipes qui font grimper la consommation.",
   "Je t'avertis des utilisateurs et des stratégies de dépenses proches de leur limite."
  ],
  "answers": [
   "AI Adoption Score",
   "Rapport de préparation de Copilot",
   "Consumption Dashboard",
   "Agent Dashboard"
  ],
  "explanation": "Le Consumption Dashboard de Copilot Analytics montre comment les Copilot Credits sont consommés par agent, service et utilisateur, et met en évidence les utilisateurs et stratégies de dépenses qui approchent de leur limite. Y ont accès les Insights Analysts disposant d'un accès global, les managers et les administrateurs généraux. L'Agent Dashboard montre en revanche comment les agents sont utilisés et adoptés – pas d'abord les coûts.",
  "why": [
   "Le Consumption Dashboard est centré sur la consommation de Copilot Credits et les limites de dépenses proches.",
   "L'Agent Dashboard est l'endroit central pour surveiller les limites de dépenses par utilisateur.",
   "Le rapport de préparation montre quelles équipes consomment le plus de crédits."
  ],
  "reviewReason": null
 },
 "admin-champions-201": {
  "product": "Copilot Champions",
  "question": "Qui suis-je ?",
  "clues": [
   "Je ne suis ni un outil ni un paramètre du centre d'administration.",
   "J'allie compétences techniques et sens du relationnel.",
   "Je soulage l'équipe projet principale et je fais remonter des retours à l'équipe projet et aux sponsors.",
   "Microsoft m'offre ma propre communauté avec accès à des experts – et je n'ai pas besoin d'un diplôme en informatique."
  ],
  "answers": [
   "AI Administrator",
   "Copilot Success Kit",
   "Helpdesk",
   "Copilot Champions"
  ],
  "explanation": "Les Champions stimulent l'engagement et le changement en alliant compétences techniques et sens du relationnel, en aidant leurs collègues et en faisant remonter des retours à l'équipe projet. Grâce à la Microsoft Champions Community, ils accèdent à des experts et à des ressources ; aucun diplôme en informatique n'est requis. L'AI Administrator est en revanche un rôle d'administration pour les paramètres – pas un réseau d'ambassadeurs dans les équipes.",
  "why": [
   "Les Champions sont des personnes qui font avancer l'adoption dans leurs équipes et soulagent l'équipe projet.",
   "L'AI Administrator assume automatiquement cette tâche dès qu'il a des droits Copilot.",
   "Le Success Kit est une communauté avec un accès direct aux experts Microsoft."
  ],
  "reviewReason": null
 },
 "admin-successkit-201": {
  "product": "Copilot Success Kit",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis un pack à télécharger, pas un portail.",
   "Pour les pros de l'informatique, je contiens un guide de préparation technique.",
   "Pour l'accompagnement, j'apporte un User Enablement Guide et une checklist de planification de l'adoption.",
   "Je contiens même un guide d'attribution des licences."
  ],
  "answers": [
   "Copilot Success Kit",
   "Agent Success Kit",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery"
  ],
  "explanation": "Le Copilot Success Kit sur adoption.microsoft.com regroupe des ressources par rôle : Technical Readiness Guide et guide d'attribution des licences pour l'informatique, User Enablement Guide et checklist de planification de l'adoption pour l'accompagnement. L'Agent Success Kit se concentre en revanche sur la préparation aux agents. La Scenario Library est une collection interactive de cas d'usage, pas un pack de déploiement.",
  "why": [
   "Le Success Kit réunit des guides pour la préparation technique, l'accompagnement, la planification de l'adoption et l'attribution des licences.",
   "L'Agent Success Kit est le seul endroit avec un guide d'attribution des licences.",
   "La Prompt Gallery contient la checklist de planification de l'adoption."
  ],
  "reviewReason": null
 },
 "admin-scenariolibrary-201": {
  "product": "Microsoft Scenario Library",
  "question": "Qui suis-je ?",
  "clues": [
   "J'apporte de l'inspiration plutôt que des paramètres.",
   "Tu me parcours par fonction – par exemple finance, ressources humaines ou juridique.",
   "Des secteurs comme la santé, l'industrie ou l'administration publique ont leurs propres rubriques chez moi.",
   "En téléchargement, je propose des kits de scénarios par fonction et des guides « Day in the Life »."
  ],
  "answers": [
   "Microsoft Copilot Dashboard",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery",
   "Copilot Success Kit"
  ],
  "explanation": "La Microsoft Scenario Library sur adoption.microsoft.com aide à transposer l'IA dans des scénarios métier concrets : tu filtres par fonction ou par secteur et tu télécharges des kits de scénarios, des guides de scénarios et des guides « Day in the Life ». La Prompt Gallery propose en revanche des prompts individuels prêts à l'emploi, mais pas de scénarios élaborés par secteur.",
  "why": [
   "La Scenario Library classe les scénarios d'IA par fonction et par secteur et propose des téléchargements.",
   "La Prompt Gallery est organisée par secteurs comme l'industrie ou la santé.",
   "Le Copilot Dashboard suggère des scénarios adaptés à chaque secteur."
  ],
  "reviewReason": null
 },
 "admin-envrouting-201": {
  "product": "Centre d'administration Power Platform",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis une fonctionnalité de gouvernance premium du centre d'administration Power Platform.",
   "Je veille à ce que tous les créateurs ne construisent plus dans l'environnement par défaut.",
   "Grâce à moi, quiconque ouvre Copilot Studio, Power Apps ou Power Automate arrive dans son propre environnement de développement.",
   "Mes environnements sont gérés et n'autorisent au départ le partage qu'avec cinq personnes au maximum, sans groupes de sécurité."
  ],
  "answers": [
   "Stratégies de données (DLP)",
   "Registre des agents",
   "Routage des environnements",
   "Groupes d'environnements"
  ],
  "explanation": "Le routage des environnements dirige automatiquement les créateurs, nouveaux ou existants, qui ouvrent Copilot Studio, Power Apps ou Power Automate vers un environnement de développement personnel et géré au lieu de l'environnement par défaut. Celui-ci est préconfiguré avec des limites de partage (pas de groupes de sécurité, cinq personnes) et peut être rattaché directement à un groupe d'environnements. Les groupes d'environnements, à eux seuls, organisent et régissent les environnements, mais n'envoient personne automatiquement dans son propre espace.",
  "why": [
   "Le routage des environnements envoie automatiquement les créateurs dans leurs propres environnements de développement gérés.",
   "Les groupes d'environnements créent automatiquement un environnement distinct pour chaque créateur.",
   "Les stratégies de données déterminent dans quel environnement arrive un créateur."
  ],
  "reviewReason": null
 },
 "admin-agent365-201": {
  "product": "Agent 365",
  "question": "Qui suis-je ?",
  "clues": [
   "Je suis une plateforme pour garder une vue d'ensemble des agents IA, pas un simple rapport.",
   "Je repose sur quatre piliers : gestion, gouvernance, sécurité et valeur métier.",
   "Je montre les agents de Microsoft, des partenaires et de tes propres équipes – y compris ceux créés sur d'autres plateformes.",
   "Je suis licencié par utilisateur ; au moins une personne doit disposer d'une licence éligible pour que je puisse être activé."
  ],
  "answers": [
   "Copilot Studio",
   "Microsoft Purview",
   "Agent Store",
   "Microsoft Agent 365"
  ],
  "explanation": "Microsoft Agent 365 offre une vue commune de tous les agents de l'organisation – qu'ils viennent de Microsoft, de partenaires ou de tes propres équipes – et repose sur la gestion, la gouvernance, la sécurité et la valeur métier. Il est licencié par utilisateur ; au moins un utilisateur doit disposer d'une licence Agent 365 éligible. Copilot Studio est en revanche un outil pour créer des agents, et l'Agent Store est l'endroit où les utilisateurs trouvent et installent des agents.",
  "why": [
   "Agent 365 est la plateforme globale pour gérer, gouverner et sécuriser tous les agents et en mesurer la valeur.",
   "Copilot Studio affiche aussi les agents créés sur d'autres plateformes, avec leurs risques.",
   "L'Agent Store est l'outil d'administration pour la gouvernance et la sécurité."
  ],
  "reviewReason": null
 },
 "admin-pilotkit-201": {
  "product": "Mesures d'adoption",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "La semaine prochaine, le premier groupe pilote Copilot démarre. Pour l'instant, il n'existe qu'une liste Excel indiquant qui reçoit une licence."
  ],
  "answers": [
   "Créer un pack de déploiement avec vérifications préalables, attribution progressive des licences, tests de protection des données, guide pour le support, passage de relais aux Champions et critères go/no-go",
   "Attribuer une licence à tous les collaborateurs en même temps pour que personne ne soit désavantagé",
   "Lancer simplement le pilote et ne faire les tests de protection des données qu'en cas de plainte",
   "Renoncer aux critères de réussite, puisque la valeur de l'IA ne se mesure de toute façon pas"
  ],
  "explanation": "La page pour les administrateurs IT sur adoption.microsoft.com recommande pour la mise en œuvre un pack de déploiement pas à pas : vérifications préalables, attribution progressive des licences, tests de protection des données, guide pour le support, passage de relais aux Champions et critères go/no-go clairs – chaque tâche avec un responsable. Une simple liste de licences ne couvre qu'une petite partie. Attribuer des licences à tout le monde d'un coup compromettrait en revanche un déploiement contrôlé et progressif.",
  "why": [
   "En plus des licences, un pilote a besoin de tests, de support, de Champions et de critères de décision clairs.",
   "Un pilote est plus équitable si tout le monde démarre en même temps.",
   "Les tests de protection des données ne valent la peine qu'une fois un problème signalé."
  ],
  "reviewReason": null
 },
 "admin-deploytracking-201": {
  "product": "Mesures d'adoption",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Après trois mois de déploiement, la direction veut savoir s'il faut acheter davantage de licences. Un chef d'équipe propose de lister nommément les collaborateurs qui utilisent peu Copilot."
  ],
  "answers": [
   "Retirer immédiatement toutes les licences inutilisées et arrêter le déploiement",
   "Analyser dans le temps l'utilisation, les licences, le support et la gouvernance et en tirer des recommandations de licences et d'accompagnement – sans évaluer les individus",
   "Envoyer à tous les chefs d'équipe un classement nominatif des petits utilisateurs",
   "Compter les prompts par personne dans le journal d'audit Purview et s'en servir comme indicateur de performance"
  ],
  "explanation": "Adoption.microsoft.com recommande de suivre le déploiement dans le temps à travers l'utilisation, les licences, le support et la gouvernance pour voir ce qui fonctionne et où subsistent des lacunes – et d'en tirer des décisions de licences et d'accompagnement sans évaluer les individus. Un classement nominatif ferait exactement cela et coûterait de la confiance. Compter les prompts par personne serait aussi une évaluation de performance plutôt qu'une base de décision pour le déploiement.",
  "why": [
   "Décide des licences et de l'accompagnement sur la base des tendances et des lacunes, pas en évaluant des individus.",
   "Les classements nominatifs motivent le plus vite et sont la méthode recommandée.",
   "Des licences inutilisées prouvent que Copilot a échoué."
  ],
  "reviewReason": null
 },
 "admin-community-201": {
  "product": "Copilot Champions",
  "question": "Quelle est la prochaine étape judicieuse ?",
  "clues": [
   "Après le lancement, beaucoup de questions surgissent et les bons exemples se perdent dans des conversations privées. Ton organisation utilise déjà Viva Engage."
  ],
  "answers": [
   "Envoyer un message organisationnel unique avec un lien vers la documentation et clore le sujet",
   "Acheter davantage de licences pour que plus de personnes puissent poser des questions",
   "Créer une communauté d'adoption avec le modèle de communauté Copilot dans Viva Engage et y rassembler et partager les réussites",
   "Introduire un système de tickets séparé uniquement pour les questions sur Copilot"
  ],
  "explanation": "La page Champions sur adoption.microsoft.com recommande une communauté d'apprentissage : elle suscite l'enthousiasme, permet de partager les enseignements et soutient les futurs Champions. Pour les entreprises qui utilisent Viva Engage, le modèle de communauté Copilot est recommandé ; les plus petites organisations peuvent aussi utiliser Teams. Un message unique ou un système de tickets répond certes à des questions isolées, mais ne crée pas d'échange durable.",
  "why": [
   "Une communauté rassemble questions et réussites et entretient l'apprentissage.",
   "Un système de tickets remplace une communauté, car chaque question reçoit une réponse individuelle.",
   "Un seul message suffit, car les utilisateurs étudient la documentation par eux-mêmes."
  ],
  "reviewReason": null
 },
 "admin-sentiment-201": {
  "product": "Copilot Analytics",
  "question": "À toi de choisir : comment intègres-tu le ressenti des collaborateurs sur Copilot dans le Copilot Dashboard ?",
  "clues": [
   "En plus des chiffres d'utilisation, la direction veut voir comment les collaborateurs vivent l'impact de Copilot – au même endroit que les autres analyses Copilot."
  ],
  "answers": [
   "Un formulaire Forms dont les résultats sont diffusés par e-mail",
   "Filtrer le rapport d'utilisation de Copilot par prompts par utilisateur",
   "Utiliser le nombre d'utilisateurs actifs quotidiens comme indicateur de ressenti",
   "Une enquête Viva Pulse qui alimente le Microsoft Copilot Dashboard"
  ],
  "explanation": "Selon le Support Microsoft, Viva Pulse est intégré au Microsoft Copilot Dashboard pour que les dirigeants voient comment Copilot influence leurs équipes ; le tableau de bord lui-même fournit des analyses respectueuses de la vie privée sur l'impact sur les activités clés. Un formulaire séparé recueille certes des avis, mais ils ne se retrouvent pas à côté des analyses du tableau de bord. Les chiffres d'utilisation comme les utilisateurs actifs ou les prompts en disent peu sur la valeur perçue.",
  "why": [
   "Viva Pulse est relié au Copilot Dashboard et place le ressenti là où la direction regarde déjà.",
   "Un formulaire Forms alimente automatiquement le Copilot Dashboard.",
   "Beaucoup de prompts prouvent que les collaborateurs sont satisfaits."
  ],
  "reviewReason": null
 },
 "admin-payg-201": {
  "product": "Copilot Chat",
  "question": "À toi de choisir : de quoi as-tu besoin pour que les collaborateurs sans licence Copilot puissent utiliser cet agent ?",
  "clues": [
   "Copilot Chat est disponible pour tous. Un agent doit répondre à des questions sur les directives RH stockées sur un site SharePoint interne – aussi pour les collaborateurs sans licence Copilot."
  ],
  "answers": [
   "Configurer la facturation à l'usage (pay-as-you-go) pour que la consommation de ces agents soit facturée",
   "Rien – tous les agents sont inclus dans Copilot Chat sans coût supplémentaire",
   "Publier l'agent uniquement dans Teams, il n'y a alors aucun coût",
   "Créer une stratégie DLP dans le centre d'administration Power Platform"
  ],
  "explanation": "Les agents basés uniquement sur des instructions et des sites web publics sont inclus dans Copilot Chat. Les agents qui utilisent des données partagées du tenant comme SharePoint sont facturés à la consommation pour les utilisateurs sans licence Copilot et sont désactivés par défaut ; tu configures pour cela le pay-as-you-go dans le centre d'administration Microsoft 365 ou dans celui de Power Platform. Une stratégie DLP régit en revanche les connecteurs, pas la facturation.",
  "why": [
   "Les agents utilisant des données du tenant comme SharePoint ne sont accessibles aux utilisateurs sans licence Copilot qu'avec une facturation à l'usage.",
   "Tous les agents de Copilot Chat sont gratuits, quelles que soient leurs sources de données.",
   "Le canal de publication détermine si un agent est payant."
  ],
  "reviewReason": null
 },
 "admin-frontier-201": {
  "product": "Centre d'administration Microsoft 365",
  "question": "Quel paramètre convient le mieux ?",
  "clues": [
   "Une équipe innovation de 30 personnes doit tester tôt les nouvelles fonctionnalités en préversion de Copilot. Le reste de l'organisation ne doit pas encore les voir."
  ],
  "answers": [
   "Créer un groupe d'environnements dans le centre d'administration Power Platform",
   "Activer Copilot Frontier pour un groupe dans les paramètres Copilot",
   "Autoriser les achats en libre-service de Copilot pour tous",
   "Épingler Copilot Chat dans toutes les apps Microsoft 365"
  ],
  "explanation": "Sous Copilot > Paramètres dans le centre d'administration Microsoft 365, « Copilot Frontier » te permet de choisir quels utilisateurs ou groupes accèdent aux fonctionnalités en préversion éligibles (en préversion) – idéal pour un petit groupe de test. Les achats en libre-service contrôlent en revanche uniquement si les utilisateurs peuvent acheter eux-mêmes des licences ou des essais. Un groupe d'environnements n'agit que sur les environnements Power Platform, pas sur Copilot dans Microsoft 365.",
  "why": [
   "Copilot Frontier ouvre les fonctionnalités en préversion de manière ciblée à des utilisateurs ou groupes choisis.",
   "Les achats en libre-service donnent automatiquement accès aux préversions.",
   "Épingler Copilot Chat active de nouvelles fonctionnalités en préversion."
  ],
  "reviewReason": null
 },
 "admin-agentkit-201": {
  "product": "Agent Success Kit",
  "question": "Quelle offre d'adoption.microsoft.com convient le mieux ?",
  "clues": [
   "Tu veux préparer ton tenant aux agents et permettre aux collaborateurs de créer et d'utiliser des agents – avec des informations sur les contrôles d'administration, les modèles de licence et de paiement ainsi que des modèles d'e-mails d'onboarding."
  ],
  "answers": [
   "Microsoft Scenario Library",
   "Microsoft Champions Community",
   "Agent Success Kit",
   "Copilot Prompt Gallery"
  ],
  "explanation": "L'Agent Success Kit sur adoption.microsoft.com est conçu exactement pour cela : il prépare le tenant aux agents et permet aux utilisateurs de les créer et de les utiliser – avec un IT controls guide, des informations sur les licences et les modes de paiement, du matériel de formation et des modèles d'e-mails d'onboarding. Une collection de prompts ou une bibliothèque de scénarios apporte en revanche des idées d'utilisation, mais aucune information sur les contrôles d'administration ou la facturation.",
  "why": [
   "L'Agent Success Kit associe contrôles d'administration, informations sur les licences et le paiement, et matériel d'accompagnement.",
   "La Prompt Gallery contient un IT controls guide pour les agents.",
   "La Champions Community fournit des modèles de paiement pour les agents."
  ],
  "reviewReason": null
 },
 "admin-scoremyth-201": {
  "product": "AI Adoption Score",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Un AI adoption score de 50 signifie que la moitié des utilisateurs licenciés utilisent Copilot régulièrement. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "L'AI adoption score est une moyenne : chaque utilisateur licencié obtient une valeur calculée à partir de ses jours actifs sur les 28 derniers jours divisés par 12, et le score du tenant est la moyenne de tous. Un score de 50 signifie donc que les utilisateurs licenciés sont actifs en moyenne 6 jours sur 28 (environ 1,5 jour par semaine). Le même score peut apparaître si tout le monde utilise un peu Copilot et personne régulièrement – ce n'est pas une part d'utilisateurs réguliers.",
  "why": [
   "Le score fait la moyenne de la progression de tous les utilisateurs licenciés vers trois jours actifs par semaine.",
   "Le score ne compte que les utilisateurs ayant atteint le seuil de trois jours.",
   "Le score indique la part d'utilisateurs ayant envoyé au moins un prompt."
  ],
  "reviewReason": null
 },
 "admin-coworkbilling-201": {
  "product": "Copilot Cowork",
  "question": "Mythe ou réalité ?",
  "clues": [
   "« Pour Copilot Cowork, une licence Microsoft Copilot seule ne suffit pas : l'utilisation est en plus facturée à l'usage en Copilot Credits. »"
  ],
  "answers": [
   "Mythe",
   "Fait"
  ],
  "explanation": "Selon la page Copilot sur adoption.microsoft.com, Cowork est disponible pour les comptes professionnels et scolaires disposant d'une licence Microsoft Copilot et d'une facturation à l'usage ; l'utilisation est facturée en Copilot Credits, et la disponibilité varie selon l'organisation et la région. Une idée reçue courante veut que Cowork soit simplement inclus dans la licence Copilot – qui l'introduit doit donc aussi prévoir budgets et contrôles de coûts. Copilot Chat est en revanche déjà utilisable avec une licence Microsoft 365.",
  "why": [
   "En plus de la licence Copilot, Cowork nécessite une facturation à l'usage en Copilot Credits.",
   "Comme Copilot Chat, Cowork est inclus dans chaque licence Microsoft 365 sans coût supplémentaire.",
   "Les Copilot Credits concernent uniquement les agents de Copilot Studio, pas Cowork."
  ],
  "reviewReason": null
 },
 "admin-championcharter-201": {
  "product": "Copilot Champions",
  "question": "L'intrus : quelle tâche ne fait pas partie du rôle d'un Champion Copilot ?",
  "clues": [
   "Tu rédiges une description de rôle d'une page pour tes Champions. Trois tâches y ont leur place, une en est explicitement exclue."
  ],
  "answers": [
   "Accorder les validations de sécurité et de conformité",
   "Montrer l'exemple d'une utilisation responsable de Copilot",
   "Partager des exemples concrets et des prompts réutilisables",
   "Recueillir des retours et orienter les collègues vers des ressources"
  ],
  "explanation": "Selon adoption.microsoft.com, les tâches des Champions incluent montrer l'exemple d'une utilisation responsable, partager des exemples de workflows, recueillir des retours et orienter les collègues vers des ressources. Sont explicitement hors du rôle le support informatique, les licences, les validations de sécurité et de conformité, la formation formelle et la stratégie d'adoption – les Champions complètent ces équipes au lieu de les remplacer. La description de rôle doit donc aussi prévoir des voies d'escalade pour ces sujets.",
  "why": [
   "Les validations de sécurité et de conformité sont hors du rôle de Champion.",
   "Partager des prompts n'est pas une tâche de Champion, cela revient uniquement à l'informatique.",
   "Recueillir des retours est le travail de l'équipe licences, pas des Champions."
  ],
  "reviewReason": null
 },
 "admin-sharinglimits-201": {
  "product": "Centre d'administration Power Platform",
  "question": "Alerte gouvernance : quel est le problème et comment le résous-tu ?",
  "clues": [
   "Dans les environnements de développement des métiers, des créateurs partagent des agents Copilot Studio inachevés, qui exigent une connexion, avec des groupes de sécurité entiers."
  ],
  "answers": [
   "Absence d'étiquettes de confidentialité – chiffrer les agents avec Purview",
   "Absence de licences – retirer aux créateurs leur licence Copilot Studio",
   "Absence de limites de partage – dans les Managed Environments (ou via un groupe d'environnements), restreindre le partage aux personnes individuelles et limiter le nombre de lecteurs",
   "Absence de stratégie de données – bloquer tous les connecteurs dans ces environnements"
  ],
  "explanation": "Tu configures les limites de partage des agents comme contrôle des Managed Environments dans le centre d'administration Power Platform – par environnement ou à grande échelle via des groupes d'environnements et des règles. Avec « Partager uniquement avec des personnes », le partage avec des groupes de sécurité est bloqué et tu peux limiter le nombre de lecteurs. Les règles s'appliquent au prochain partage (jusqu'à une heure de délai), mais ne retirent pas les accès existants et ne concernent que les agents avec authentification. Une stratégie de données régit en revanche les connecteurs, pas le cercle des destinataires.",
  "why": [
   "Le risque vient d'un partage trop large – les limites de partage des Managed Environments agissent précisément là.",
   "Bloquer tous les connecteurs empêche le partage des agents.",
   "Les étiquettes de confidentialité limitent le nombre de personnes avec qui un agent est partagé."
  ],
  "reviewReason": null
 },
 "admin-ownerless-201": {
  "product": "Agent 365",
  "question": "Alerte gouvernance : quel est le problème et comment procèdes-tu ?",
  "clues": [
   "Après une réorganisation, de nombreux comptes utilisateurs ont été supprimés. Depuis, des dizaines d'agents partagés restent disponibles sans que personne n'en soit responsable."
  ],
  "answers": [
   "Absence de stratégie de données – verrouiller les connecteurs des agents dans le centre d'administration Power Platform",
   "Utilisation trop faible – envoyer un message organisationnel sur ces agents",
   "Problème de licence – réattribuer une licence aux comptes supprimés",
   "Agents sans propriétaire – les filtrer via « Agents sans propriétaire » dans le registre des agents, les examiner, puis les bloquer ou les supprimer"
  ],
  "explanation": "Les agents partagés deviennent sans propriétaire lorsque le compte de leur créateur est supprimé. Le registre des agents du centre d'administration Microsoft 365 compte les agents sans propriétaire, les filtre en un clic et permet ensuite de les bloquer ou de les supprimer. Un message organisationnel favoriserait même leur utilisation au lieu de résoudre le problème de responsabilité.",
  "why": [
   "Les agents sans propriétaire sont un risque de gouvernance que le registre des agents met spécifiquement en évidence.",
   "Les agents sans propriétaire disparaissent automatiquement dès que le compte est supprimé.",
   "Relicencier des comptes supprimés en refait des propriétaires valides."
  ],
  "reviewReason": null
 },
 "admin-selfservice-201": {
  "product": "Centre d'administration Microsoft 365",
  "question": "Par où commences-tu ?",
  "clues": [
   "Des collaborateurs achètent eux-mêmes des licences Copilot en libre-service. Désormais, seuls les essais doivent être possibles, plus les achats."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Sous Copilot > Paramètres > Accès utilisateur dans le centre d'administration Microsoft 365, tu contrôles les achats en libre-service de Microsoft Copilot : autoriser essais et achats, autoriser uniquement les essais ou empêcher complètement le libre-service. Un rôle d'administration adapté comme AI Administrator suffit pour cela. Purview ou le centre d'administration Power Platform n'ont rien à voir avec les achats de licences par les utilisateurs.",
  "why": [
   "Les achats en libre-service sont un paramètre Copilot du centre d'administration Microsoft 365.",
   "Les achats de licences se bloquent via des stratégies de données dans le centre d'administration Power Platform.",
   "Seule une formation sur le processus de licences peut résoudre ce problème."
  ],
  "reviewReason": null
 },
 "admin-auditkpi-201": {
  "product": "Rapport d'utilisation de Copilot",
  "question": "Par où commences-tu ?",
  "clues": [
   "L'équipe sécurité propose de calculer les KPI d'adoption pour la direction à partir du journal d'audit Purview – par exemple les prompts et les utilisateurs actifs par mois."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Microsoft souligne explicitement que les données du journal d'audit sont destinées à la sécurité et à la conformité, et non à servir de base aux rapports d'utilisation ; des indicateurs construits soi-même, comme le nombre de prompts ou d'utilisateurs actifs, peuvent diverger des chiffres officiels. Pour des chiffres d'utilisation fiables, utilise le rapport d'utilisation de Copilot dans le centre d'administration Microsoft 365 ou le Copilot Dashboard dans Viva Insights. Purview reste le bon outil pour l'audit et l'eDiscovery – pas pour les KPI d'adoption.",
  "why": [
   "Les chiffres d'utilisation officiels proviennent du rapport d'utilisation ou du Copilot Dashboard, pas des journaux d'audit.",
   "Le journal d'audit est la source la plus précise pour les KPI d'adoption, car il contient chaque interaction.",
   "SharePoint Advanced Management fournit le nombre mensuel de prompts."
  ],
  "reviewReason": null
 },
 "admin-envgroups-201": {
  "product": "Centre d'administration Power Platform",
  "question": "Par où commences-tu ?",
  "clues": [
   "Les mêmes limites de partage et paramètres d'IA doivent s'appliquer à 40 environnements de service – définis de manière centrale et impossibles à contourner pour les administrateurs locaux."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Les groupes d'environnements du centre d'administration Power Platform regroupent des environnements gérés comme des dossiers ; les règles de groupe publiées, par exemple sur le partage ou les fonctionnalités d'IA, s'appliquent à tous les membres et sont en lecture seule localement. Les exceptions par environnement ne sont actuellement pas possibles, et seuls des environnements gérés peuvent être membres. Le centre d'administration Microsoft 365 contrôle en revanche les paramètres Copilot et agents dans Microsoft 365, pas les environnements Power Platform.",
  "why": [
   "Les groupes d'environnements avec règles publiées fixent les paramètres de manière centrale et les verrouillent localement.",
   "Les paramètres Copilot du centre d'administration Microsoft 365 s'appliquent automatiquement à tous les environnements Power Platform.",
   "Les stratégies Purview définissent les limites de partage des environnements."
  ],
  "reviewReason": null
 },
 "admin-agentaudit-201": {
  "product": "Microsoft Purview",
  "question": "Par où commences-tu ?",
  "clues": [
   "L'audit interne exige que les activités des agents du tenant soient enregistrées de façon traçable afin que vous soyez prêts pour les contrôles."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Dans Microsoft Agent 365, Microsoft Purview prend en charge la partie de la gouvernance qui enregistre l'activité des agents afin que l'organisation soit prête pour les audits ; Purview aide aussi à empêcher le surpartage et la fuite de données par les agents. Le registre des agents du centre d'administration Microsoft 365 montre propriété, utilisation et risques, mais ce n'est pas un journal d'audit. Les rapports d'utilisation comptent l'activité, mais ne fournissent pas de preuve auditable.",
  "why": [
   "Purview enregistre l'activité des agents pour les audits.",
   "Le rapport d'utilisation est un journal auditable de toutes les actions des agents.",
   "Le centre d'administration Power Platform journalise tous les agents Microsoft 365 pour l'audit."
  ],
  "reviewReason": null
 },
 "admin-satisfaction-201": {
  "product": "Copilot Analytics",
  "question": "Par où commences-tu ?",
  "clues": [
   "Dans le Copilot Dashboard, le service financier affiche une forte utilisation mais un faible taux de satisfaction (pouce levé/baissé). Les licences et les paramètres sont corrects."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Selon la documentation du Copilot Dashboard, une forte utilisation associée à une faible satisfaction indique que les collaborateurs utilisent activement Copilot mais rencontrent des difficultés – un cas d'accompagnement ciblé pour ce groupe. Le taux de satisfaction n'apparaît qu'à partir de 30 retours d'au moins cinq personnes sur 28 jours. Un nouveau paramètre dans le centre d'administration ne résoudrait rien, puisque tout est techniquement correct.",
  "why": [
   "Une forte utilisation avec une faible satisfaction révèle des difficultés d'usage – donc de l'accompagnement plutôt que de la configuration.",
   "Une faible satisfaction signifie qu'un paramètre Copilot est mal configuré.",
   "Purview doit vérifier si les réponses contiennent des données confidentielles."
  ],
  "reviewReason": null
 },
 "admin-chatenable-201": {
  "product": "Copilot Chat",
  "question": "Par où commences-tu ?",
  "clues": [
   "Copilot Chat est disponible pour tous depuis des semaines et épinglé dans les apps, mais il est à peine utilisé. Beaucoup ne savent pas à quoi s'en servir."
  ],
  "answers": [
   "Centre d'administration Microsoft 365 – paramètres et licences",
   "Rapport d'utilisation de Copilot / Copilot Analytics",
   "Centre d'administration Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Aucune mesure d'administration – accompagnement"
  ],
  "explanation": "Quand la technique fonctionne, c'est généralement l'accompagnement qui manque. Le Copilot Chat Success Kit sur adoption.microsoft.com fournit pour cela des modèles d'e-mails d'onboarding, un kit de formateur, un document « 4 steps to adoption » et des scénarios par fonction comme la finance, les RH ou la vente. D'autres paramètres dans le centre d'administration ne combleraient en revanche pas le manque de connaissances.",
  "why": [
   "L'obstacle est le manque de connaissance des cas d'usage – l'onboarding, la formation et les scénarios y remédient.",
   "Copilot Chat doit en plus être activé dans Purview.",
   "Sans licence Copilot, Copilot Chat ne peut pas du tout être utilisé."
  ],
  "reviewReason": null
 }
};
