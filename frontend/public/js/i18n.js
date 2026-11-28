/**
 * DYG-BTP — Traduction FR / EN de tout le texte visible.
 * Les originaux français sont mémorisés, EN les remplace, FR les restaure.
 */
(function () {
  'use strict';

  var DICT = {
    'À propos': 'About',
    'Références': 'Projects',
    'Carrière': 'Careers',
    'Nous contacter': 'Contact us',
    'Discuter d\'un projet': 'Discuss a project',
    'Demander un devis': 'Request a quote',
    'Fermer le menu': 'Close menu',
    'Menu': 'Menu',
    'Accueil': 'Home',
    'Bâtiment, travaux publics, conception architecturale': 'Building, public works, architectural design',
    'Bâtiment, travaux publics,': 'Building, public works,',
    'conception architecturale': 'architectural design',
    'Construire,': 'Building,',
    'ensemble': 'together',
    'ensemble.': 'together.',
    'Depuis 2020,': 'Since 2020,',
    ', agréé par l\'État, accompagne ses clients dans leurs projets d\'infrastructure en Bâtiment, Routes, Topographie et Assainissement.': ', state-approved, supports clients on infrastructure projects in buildings, roads, surveying and sanitation.',
    'Nos Références': 'Our projects',
    'Raison Sociale': 'Company name',
    'Création': 'Founded',
    'Septembre': 'September',
    'Expérience': 'Experience',
    'ans': 'years',
    'Siège Social': 'Head office',
    'Immeuble DYG-BTP — Lomé, TOGO.': 'DYG-BTP building — Lomé, TOGO.',
    'VAKPOSSITO, Rue AGOE NYIVE, Lomé — TOGO.': 'VAKPOSSITO, AGOE NYIVE Street, Lomé — TOGO.',
    'VAKPOSSITO, Rue AGOE NYIVE, Lomé — TOGO': 'VAKPOSSITO, AGOE NYIVE Street, Lomé — TOGO',
    'Bâtir Durablement': 'Build to last',
    '... pour bâtir aujourd\'hui,': '... to build today,',
    'garantir demain.': 'and secure tomorrow.',
    'Penser les ouvrages de demain': 'Designing tomorrow\'s structures',
    'Un engagement au service des projets ambitieux, alliant sécurité parasismique, résilience climatique et respect de l\'environnement.': 'A commitment to ambitious projects, combining seismic safety, climate resilience and respect for the environment.',
    'Excellence et Innovation en Génie Civil': 'Excellence and innovation in civil engineering',
    'À propos de DYG-BTP': 'About DYG-BTP',
    'VOIR PLUS': 'READ MORE',
    's\'impose comme un acteur clé du développement des infrastructures au Togo. Animés par une vision d\'excellence, nous considérons que chaque projet que nous réalisons doit non seulement répondre aux normes de qualité les plus exigeantes, mais aussi contribuer activement à l\'amélioration du cadre de vie des populations.': 'has become a key player in infrastructure development in Togo. Driven by a vision of excellence, we believe every project must meet the most demanding quality standards and actively improve people\'s living conditions.',
    'Quatre pôles d\'expertise': 'Four areas of expertise',
    'Construction de bâtiments, routes, hydraulique et topographie —': 'Building, road, hydraulic and surveying construction —',
    'Hydraulique': 'Hydraulics',
    'Ouvrages · Assainissement · Eau': 'Structures · sanitation · water',
    'Construction d\'ouvrages hydrauliques': 'Construction of hydraulic works',
    'Réseaux d\'assainissement et drainage': 'Sanitation and drainage networks',
    'Collecteurs d\'eaux pluviales et usées': 'Stormwater and wastewater collectors',
    'Protection contre les inondations': 'Flood protection',
    'Gestion des ressources en eau': 'Water resource management',
    'est agréé par l\'État et construit sur quatre domaines : bâtiments, routes, hydraulique et topographie, de l\'étude jusqu\'à la réalisation.': 'is state-approved and builds across four fields: buildings, roads, hydraulics and surveying, from design through to construction.',
    'Les grands domaines d\'intervention de': 'The main fields of work of',
    'Bâtiments': 'Buildings',
    'Ingénierie Civile · Architecture': 'Civil engineering · Architecture',
    'Immeubles, villas et résidences': 'Buildings, villas and residences',
    'Hôtels, hôpitaux, habitats planifiés': 'Hotels, hospitals and planned housing',
    'Pôles industriels, stades, centres culturels': 'Industrial hubs, stadiums and cultural centres',
    'Écoles, universités, équipements publics': 'Schools, universities and public facilities',
    'Terminaux de transport': 'Transport terminals',
    'Infrastructures routières': 'Road infrastructure',
    'Routes · VRD · Ouvrages d\'Art': 'Roads · utilities · engineering structures',
    'Ponts, chaussées, voiries urbaines': 'Bridges, pavements and urban roads',
    'Drainage et assainissement': 'Drainage and sanitation',
    'Ouvrages d\'art et de franchissement': 'Bridges and crossing structures',
    'Protection, signalisation, sécurité': 'Protection, signage and safety',
    'Postes de péage, équipements routiers': 'Toll stations and road equipment',
    'Topographie': 'Surveying',
    'Relevés · Mesures · Implantations': 'Surveys · measurements · setting-out',
    'Relevés topographiques de précision': 'Precision topographic surveys',
    'Implantations de chantiers': 'Site setting-out',
    'Calculs de volumes et cubatures': 'Volume and earthwork calculations',
    'Contrôles de nivellement': 'Levelling checks',
    'Levés de plans et bornages': 'Plan surveys and boundary marking',
    'Nos Services': 'Our services',
    'Grâce à une solide expérience et un savoir-faire reconnu,': 'With solid experience and recognised know-how,',
    'se positionne comme un acteur incontournable dans le secteur du Bâtiment et des Travaux Publics.': 'is a leading player in the building and public works sector.',
    'Construction de Bâtiments': 'Building construction',
    'Nous réalisons des infrastructures modernes et durables, adaptées aux besoins des entreprises, des collectivités et des particuliers. Nos constructions allient esthétique, solidité et conformité aux exigences techniques et environnementales.': 'We deliver modern, durable infrastructure for companies, public authorities and private clients. Our buildings combine design, strength and compliance with technical and environmental requirements.',
    'Travaux Publics': 'Public works',
    'Nous participons activement au développement des infrastructures publiques en construisant des routes, des ponts, des réseaux d\'assainissement et d\'autres ouvrages essentiels pour l\'essor des territoires.': 'We help develop public infrastructure by building roads, bridges, sanitation networks and other works essential to local growth.',
    'Conception Architecturale': 'Architectural design',
    'Notre équipe d\'experts conçoit des plans et des solutions architecturales sur mesure, intégrant à la fois fonctionnalité, design et innovation pour répondre aux attentes spécifiques de chaque client.': 'Our specialists design bespoke plans and architectural solutions that combine function, design and innovation for each client.',
    'Études et Réalisation': 'Studies and delivery',
    'Nous assurons une prise en charge complète des projets, de la phase d\'étude jusqu\'à leur mise en œuvre effective. Nos ingénieurs veillent à optimiser chaque étape pour garantir des résultats performants et durables.': 'We handle projects from the study phase through to delivery. Our engineers optimise every step to secure lasting, high-performing results.',
    'Location d\'Engins': 'Plant hire',
    'Nous mettons à disposition des entreprises et professionnels du BTP un parc d\'engins modernes et performants — pelles, bulldozers, compacteurs, camions — pour assurer la réussite de leurs chantiers.': 'We provide construction companies with a modern fleet — excavators, bulldozers, compactors and trucks — to keep sites moving.',
    'Relevés topographiques de précision, implantations de chantiers, calculs de volumes et nivellements pour tous types de projets d\'infrastructure et d\'aménagement du territoire.': 'Precision surveys, site setting-out, volume calculations and levelling for every kind of infrastructure and land-development project.',
    'Travaux d\'Assainissement': 'Sanitation works',
    'Conception et réalisation de réseaux d\'assainissement, collecteurs d\'eaux pluviales et usées, fosses septiques et systèmes de drainage pour l\'amélioration du cadre de vie des populations.': 'Design and construction of sewer networks, stormwater and wastewater collectors, septic tanks and drainage systems that improve living conditions.',
    'Hydraulique': 'Hydraulics',
    'Études et réalisation d\'ouvrages hydrauliques — aménagements de cours d\'eau, ouvrages de retenue, protection contre les inondations et gestion durable des ressources en eau.': 'Studies and construction of hydraulic works — river training, retention structures, flood protection and sustainable water management.',
    'Études et réalisation d\'ouvrages hydrauliques — aménagements de cours d\'eau, ouvrages de retenue, protection contre les inondations et gestion des ressources en eau.': 'Studies and construction of hydraulic works — river training, retention structures, flood protection and water-resource management.',
    'Témoignages': 'Testimonials',
    'Quelques avis de nos clients et partenaires': 'What our clients and partners say',
    '« DYG-BTP a réalisé notre immeuble commercial dans les délais et avec une qualité remarquable. Leur rigueur technique et leur professionnalisme nous ont pleinement satisfaits. Je les recommande sans hésitation pour tout projet de construction. »': '“DYG-BTP delivered our commercial building on time and to a remarkable standard. Their technical rigour and professionalism fully satisfied us. I recommend them without hesitation.”',
    '« DYG-BTP a réalisé notre immeuble commercial dans les délais et avec une qualité remarquable. Leur rigueur technique et leur professionnalisme nous ont pleinement satisfaits. »': '“DYG-BTP delivered our commercial building on time and to a remarkable standard. Their technical rigour and professionalism fully satisfied us.”',
    'Promoteur immobilier, Lomé': 'Property developer, Lomé',
    '« Nous avons fait appel à DYG-BTP pour la réhabilitation d\'une route communale. Leur équipe a su s\'adapter aux contraintes du terrain tout en livrant un ouvrage solide et bien fini. Un partenaire de confiance pour les collectivités. »': '“We called on DYG-BTP to rehabilitate a municipal road. The team adapted to site constraints and delivered a solid, well-finished structure. A trusted partner for local authorities.”',
    '« Nous avons fait appel à DYG-BTP pour la réhabilitation d\'une route communale. Un partenaire de confiance pour les collectivités. »': '“We called on DYG-BTP to rehabilitate a municipal road. A trusted partner for local authorities.”',
    'Responsable Travaux, Mairie d\'Agoe': 'Works manager, Agoe municipality',
    '« La prestation de DYG-BTP en topographie pour notre projet d\'aménagement a été irréprochable. Précision, réactivité et sens du détail — leur équipe maîtrise parfaitement son métier. Nous travaillons avec eux depuis trois ans. »': '“DYG-BTP’s surveying work on our development was faultless. Precision, responsiveness and attention to detail — the team truly masters its craft. We have worked with them for three years.”',
    '« La prestation de DYG-BTP en topographie a été irréprochable. Précision, réactivité et sens du détail — leur équipe maîtrise parfaitement son métier. »': '“DYG-BTP’s surveying work was faultless. Precision, responsiveness and attention to detail — the team truly masters its craft.”',
    'Directeur Technique, BTP Invest': 'Technical director, BTP Invest',
    '« Grâce à DYG-BTP, notre réseau d\'assainissement a été conçu et réalisé avec un soin exceptionnel. Leur rigueur, leur transparence et leur respect des engagements font de cette entreprise un partenaire de confiance. »': '“Thanks to DYG-BTP, our sanitation network was designed and built with exceptional care. Their rigour, transparency and reliability make them a trusted partner.”',
    'Chef de projet, ONG Eau & Vie': 'Project lead, NGO Eau & Vie',
    'NOS ÉQUIPES': 'OUR TEAMS',
    'Nous vous présentons nos équipes': 'Meet our teams',
    'Administration': 'Administration',
    'Voir l\'équipe →': 'Meet the team →',
    'Gestion et suivi administratif des projets de construction : coordination des équipes, préparation des dossiers et optimisation des ressources.': 'Administrative management of construction projects: team coordination, file preparation and resource optimisation.',
    'Gestion et suivi administratif des projets de construction : coordination des équipes, préparation des dossiers, gestion des contrats et respect des délais, coûts et qualité.': 'Administrative management of construction projects: coordination, contracts, and control of time, cost and quality.',
    'TRAVAUX': 'WORKS',
    'Notre équipe allie expertise technique et rigueur opérationnelle pour garantir des réalisations à la hauteur de vos attentes.': 'Our team combines technical expertise and operational rigour to deliver work that meets your expectations.',
    'Hygiène, Santé, Sécurité et Environnement (HSSE / QHSE)': 'Health, safety and environment (HSSE / QHSE)',
    'Nous plaçons l\'Hygiène, la Santé, la Sécurité et l\'Environnement au cœur de nos activités pour garantir des chantiers sûrs et durables.': 'We put health, safety and the environment at the heart of our work so every site stays safe and sustainable.',
    'Nos Réalisations': 'Our projects',
    'Nous vous présentons quelques unes de nos réalisations': 'A selection of our completed works',
    'PONT AUTOROUTIER': 'MOTORWAY BRIDGE',
    'CONSTRUCTION D\'UN IMMEUBLE': 'COMMERCIAL BUILDING',
    'RÉSIDENCE HÔTELIÈRE': 'HOTEL RESIDENCE',
    'PROJET RÉSIDENCE HÔTELIÈRE': 'HOTEL RESIDENCE',
    'AUTOROUTE URBAINE': 'URBAN HIGHWAY',
    'INFRASTRUCTURE ROUTIÈRE': 'ROAD INFRASTRUCTURE',
    'OUVRAGE D\'ART': 'ENGINEERING STRUCTURE',
    'NOS PARTENAIRES': 'OUR PARTNERS',
    'Ils nous font confiance': 'They trust us',
    'ACTUALITÉS': 'NEWS',
    'La vie de DYG-BTP': 'Life at DYG-BTP',
    'Nos actualités, projets et opportunités.': 'Our news, projects and opportunities.',
    'Notre Expertise': 'Our expertise',
    'Les domaines': 'Strategic',
    'stratégiques': 'fields',
    'DYG-BTP intervient dans la conception, le contrôle et la supervision de projets d\'infrastructure au Togo.': 'DYG-BTP designs, inspects and supervises infrastructure projects in Togo.',
    'Bâtiments & Immobiliers': 'Buildings & real estate',
    'Études et contrôle d\'entretien, d\'aménagement, de réhabilitation et de construction de bâtiments résidentiels, commerciaux et industriels.': 'Studies and supervision of maintenance, refurbishment, rehabilitation and construction of residential, commercial and industrial buildings.',
    'Construction': 'Construction',
    'Réhabilitation': 'Rehabilitation',
    'Contrôle': 'Inspection',
    'Topographie & Métrés': 'Surveying & quantities',
    'Relevés topographiques de précision, implantations de chantiers, calculs de volumes et métrés pour tous types de projets d\'infrastructure.': 'Precision surveys, site setting-out, volume calculations and quantity take-off for every type of infrastructure project.',
    'Relevés': 'Surveys',
    'Implantation': 'Setting-out',
    'Métrés': 'Quantities',
    'Infrastructures Routières': 'Road infrastructure',
    'Études et contrôle de travaux d\'infrastructure routière — entretien, construction, aménagement de routes, ponts et ouvrages d\'art.': 'Studies and supervision of road works — maintenance, construction and upgrading of roads, bridges and structures.',
    'Ponts': 'Bridges',
    'Chaussées': 'Pavements',
    'Conception de plans et solutions architecturales sur mesure — fonctionnalité, esthétique et innovation pour des ouvrages modernes et durables.': 'Bespoke plans and architectural solutions — function, aesthetics and innovation for modern, lasting structures.',
    'Plans': 'Drawings',
    'Design': 'Design',
    'Conception et réalisation de réseaux d\'assainissement, collecteurs d\'eaux pluviales et usées, fosses septiques et systèmes de drainage urbain et rural.': 'Design and construction of sanitation networks, storm and wastewater collectors, septic tanks and urban or rural drainage.',
    'Réseaux': 'Networks',
    'Collecteurs': 'Collectors',
    'Drainage': 'Drainage',
    'Cours d\'eau': 'Watercourses',
    'Retenue': 'Retention',
    'Inondations': 'Flooding',
    'Questions': 'Questions',
    'fréquentes': 'asked',
    'Vous avez un projet ou souhaitez mieux comprendre les prestations de': 'Have a project, or want to understand the services of',
    '? Voici les réponses aux questions les plus fréquemment posées.': '? Here are answers to the questions we hear most often.',
    'Quels types de projets DYG-BTP peut-il prendre en charge ?': 'What kinds of projects can DYG-BTP take on?',
    'intervient sur l\'ensemble des projets d\'infrastructure, tant en nouvelle construction qu\'en réaménagement. Bâtiments (IGH, ERP, villas, hôtels, hôpitaux, usines), infrastructures routières (ponts, chaussées, ouvrages d\'art), topographie et assainissement.': 'covers the full range of infrastructure projects, new build and refurbishment alike: buildings (high-rise, public, villas, hotels, hospitals, factories), roads (bridges, pavements, structures), surveying and sanitation.',
    'Intervenez-vous en dehors du Togo ?': 'Do you work outside Togo?',
    'Oui.': 'Yes.',
    'est actif localement et développe des partenariats stratégiques pour une présence accrue dans la région et un rayonnement à l\'international.': 'is active locally and is building strategic partnerships for a stronger regional and international presence.',
    'Comment se déroule une mission de contrôle de travaux ?': 'How does a works-supervision assignment unfold?',
    'La mission couvre la vérification de conformité technique, le suivi de l\'avancement, le contrôle qualité et financier. Des rapports périodiques rendent compte de l\'évolution jusqu\'à la réception des travaux.': 'The assignment covers technical compliance, progress monitoring, and quality and cost control. Regular reports follow the works through to handover.',
    'Travaillez-vous avec des bailleurs de fonds internationaux ?': 'Do you work with international funders?',
    'Oui. Nos réalisations s\'appuient sur des fonds nationaux, régionaux et internationaux.': 'Yes. Our projects are financed by national, regional and international funds.',
    'accompagne également des initiatives portées par des financements privés avec la même exigence de qualité.': 'also supports privately funded initiatives with the same quality standard.',
    'Quels logiciels et équipements utilisez-vous ?': 'What software and equipment do you use?',
    's\'appuie sur un plateau technique moderne : stations totales, GPS RTK, logiciels BIM, AutoCAD, MS Project et drones photogrammétriques pour des relevés et études de précision.': 'relies on a modern technical platform: total stations, RTK GPS, BIM software, AutoCAD, MS Project and photogrammetry drones for precise surveys and studies.',
    'Comment soumettre un projet ou demander un devis ?': 'How do I submit a project or request a quote?',
    'Utilisez le formulaire de contact ci-dessous, ou contactez-nous directement par téléphone, WhatsApp ou e-mail. Nous revenons vers vous rapidement avec une proposition adaptée.': 'Use the contact form below, or reach us by phone, WhatsApp or email. We come back quickly with a proposal tailored to you.',
    'Quelles sont vos qualifications officielles ?': 'What are your official qualifications?',
    'est agréé par l\'État et intervient sur trois domaines : Bâtiments, Hydraulique & Assainissement et Infrastructures routières, avec des standards de qualité élevés.': 'is state-approved and works in three fields: buildings, hydraulics & sanitation, and road infrastructure, to high quality standards.',
    'Contacter DYG-BTP': 'Contact DYG-BTP',
    'Donnons vie à votre': 'Let\'s bring your',
    'projet': 'project',
    'Parlons-en — nous revenons vers vous rapidement.': 'Let\'s talk — we will get back to you quickly.',
    'Adresse': 'Address',
    'VAKPOSSITO, Rue AGOE NYIVE': 'VAKPOSSITO, AGOE NYIVE Street',
    'Lomé, Région Maritime': 'Lomé, Maritime Region',
    'République Togolaise': 'Togolese Republic',
    'Téléphone & WhatsApp': 'Phone & WhatsApp',
    'Téléphone': 'Phone',
    'Localisation': 'Location',
    'Itinéraire Google Maps →': 'Google Maps directions →',
    'Soumettre une demande': 'Submit a request',
    'Type de demande': 'Request type',
    'Demande de devis': 'Quote request',
    'Demande de service': 'Service request',
    'Décrivez votre besoin, nous revenons vers vous rapidement.': 'Describe your need and we will get back to you quickly.',
    'Prénom': 'First name',
    'Nom': 'Last name',
    'Organisation & rôle': 'Organisation & role',
    'Prestation recherchée': 'Service required',
    'Sélectionner une prestation': 'Select a service',
    'Conseils': 'Advisory',
    'Conception / Planification': 'Design / planning',
    'Études de Faisabilité / Exécution': 'Feasibility / detailed studies',
    'Maîtrise d\'Œuvre': 'Project management',
    'Contrôle / Suivi': 'Inspection / monitoring',
    'Expertise / Évaluation': 'Expert assessment',
    'Domaine': 'Field',
    'Sélectionner un domaine': 'Select a field',
    'Hydraulique & Assainissement': 'Hydraulics & sanitation',
    'Autre': 'Other',
    'Description du projet': 'Project description',
    'Vos données sont traitées de manière confidentielle pour la gestion de votre demande.': 'Your data is handled confidentially and used only to process your request.',
    'Envoyer la demande': 'Send request',
    'Carrière · DYG-BTP': 'Careers · DYG-BTP',
    'Construire l\'avenir,': 'Building the future,',
    'avec vous': 'with you',
    'Ingénieurs, techniciens, projeteurs, professionnels du métier : rejoignez': 'Engineers, technicians, designers and tradespeople: join',
    'pour contribuer à l\'essor des infrastructures nouvelles.': 'and help deliver new infrastructure.',
    'pour contribuer à l\'essor des infrastructures nouvelles au Togo et en Afrique de l\'Ouest.': 'and help deliver new infrastructure in Togo and West Africa.',
    'Découvrir nos opportunités': 'See our openings',
    'Voir plus': 'See more',
    'Offre en cours': 'Current opening',
    'Chef de Chantier': 'Site supervisor',
    'CDI · Travaux · Lomé, Togo': 'Permanent · Works · Lomé, Togo',
    'Supervision et coordination des travaux de construction et d’infrastructure.': 'Supervision and coordination of construction and infrastructure works.',
    'Ingénieur Topographe': 'Surveying engineer',
    'Technicien en Génie Civil': 'Civil engineering technician',
    'Candidature spontanée': 'Open application',
    'Les offres publiées apparaissent ici.': 'Published openings appear here.',
    'Aucune offre publiée pour le moment.': 'No opening is published at the moment.',
    'Photos': 'Photos',
    'Vidéos': 'Videos',
    'Réalisations': 'Projects',
    'Les chantiers en images et en vidéo.': 'Our sites in photos and video.',
    'Aucune photo publiée pour le moment.': 'No photo is published at the moment.',
    'Aucune vidéo publiée pour le moment. Ajoutez une adresse YouTube, Vimeo ou un fichier depuis l’administration.': 'No video is published yet. Add a YouTube, Vimeo or file address from the admin page.',
    'Construisons l\'avenir,': 'Let\'s build the future,',
    'Ingénieurs Conseils': 'Consulting engineers',
    'Études et contrôle en Génie civil': 'Civil engineering studies and supervision',
    'Votre partenaire de confiance.': 'Your trusted partner.',
    'Domaines': 'Fields',
    'Informations': 'Information',
    'Équipe': 'Team',
    'Équipes': 'Teams',
    'Contact': 'Contact',
    'Fixe : +228 99 33 96 58': 'Landline: +228 99 33 96 58',
    'Mobile : +228 99 33 96 58': 'Mobile: +228 99 33 96 58',
    'WhatsApp : +228 99 33 96 58': 'WhatsApp: +228 99 33 96 58',
    'VAKPOSSITO, AGOE NYIVE, Lomé': 'VAKPOSSITO, AGOE NYIVE, Lomé',
    '© 2026 DYG-BTP — Ingénieurs Conseils': '© 2026 DYG-BTP — Consulting engineers',
    '© 2020 DYG-BTP — Ingénieurs Conseils en Génie Civil': '© 2020 DYG-BTP — Civil engineering consultants',
    'Mentions légales': 'Legal notice',
    'Politique de confidentialité': 'Privacy policy',
    'Gérer les cookies': 'Manage cookies',
    'Haut de page': 'Back to top',
    'Confidentialité': 'Privacy',
    'DYG-BTP SARLU': 'DYG-BTP',
    '— Bâtiment et travaux publics. Siège : VAKPOSSITO, Rue AGOE NYIVE, Lomé, Togo.': '— Building and public works. Head office: VAKPOSSITO, AGOE NYIVE Street, Lomé, Togo.',
    'Directeur : YANA Douguemaga. Contact :': 'Managing director: YANA Douguemaga. Contact:',
    'Les informations envoyées via les formulaires (contact, devis, candidature) servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées à des tiers.': 'Information sent through our forms (contact, quotes, applications) is used only to answer you. It is never sold or shared.',
    'Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à': 'You may request access, correction or deletion of your data by writing to',
    'Vous pouvez demander l\'accès, la rectification ou la suppression de vos données en écrivant à': 'You may request access, correction or deletion of your data by writing to',
    'Précédent': 'Previous',
    'Suivant': 'Next',
    'Agrandir': 'Enlarge',
    'Voir détail': 'View details',
    'Fermer': 'Close',
    'Qui sommes-nous ?': 'Who we are',
    'Nos valeurs': 'Our values',
    'Excellence': 'Excellence',
    'Innovation': 'Innovation',
    'Engagement': 'Commitment',
    'Responsabilité': 'Responsibility',
    'Esprit d\'équipe': 'Team spirit',
    'Bâtisseurs': 'Builders',
    'Notre Politique Qualité': 'Our quality policy',
    'Notre Politique SST': 'Our OHS policy',
    'Nos engagements': 'Our commitments',
    'Nos objectifs SST': 'Our OHS objectives',
    'Pourquoi DYG-BTP ?': 'Why DYG-BTP?',
    'Basé à Lomé': 'Based in Lomé',
    'Ans d\'expérience': 'Years of experience',
    'Années d\'expérience': 'Years of experience',
    'Ans d\'existence': 'Years in business',
    'Projets livrés': 'Projects delivered',
    'Projets d\'envergure': 'Major projects',
    'Impact réel sur les infrastructures': 'A real impact on infrastructure',
    'Équipe passionnée': 'A committed team',
    'Environnement stimulant': 'A stimulating workplace',
    'Formation continue': 'Ongoing training',
    'Postes ouverts': 'Open positions',
    'Offres en cours': 'Current openings',
    'Nos opportunités': 'Our openings',
    'Cliquez sur une offre pour la sélectionner et remplir le formulaire automatiquement': 'Click an opening to select it and fill in the form automatically',
    'Candidature Spontanée': 'Open application',
    'Toujours ouvert': 'Always open',
    'Profil libre': 'Open profile',
    'Vous ne trouvez pas le poste idéal ? Envoyez-nous votre candidature spontanée. Nous étudions tous les profils qualifiés avec attention.': 'Can\'t find the right role? Send an open application. We review every qualified profile carefully.',
    'Déposer votre candidature': 'Submit your application',
    'Remplissez le formulaire ci-dessous. Nous vous recontactons sous 48h.': 'Fill in the form below. We will contact you within 48 hours.',
    'Poste visé': 'Position',
    'Sélectionner un poste ou une offre ci-dessus': 'Select a position or an opening above',
    'Sélectionner': 'Select',
    'Autre poste': 'Other position',
    'Chef de Chantier': 'Site supervisor',
    'Chef de Chantier (DYG-2026-01)': 'Site supervisor (DYG-2026-01)',
    'Ingénieur Topographe': 'Survey engineer',
    'Ingénieur Topographe (DYG-2026-02)': 'Survey engineer (DYG-2026-02)',
    'Technicien en Génie Civil': 'Civil engineering technician',
    'Technicien en Génie Civil (DYG-2026-03)': 'Civil engineering technician (DYG-2026-03)',
    'Tous départements': 'All departments',
    'Département Travaux': 'Works department',
    'Département Études': 'Studies department',
    'Département Topographie': 'Survey department',
    'Lettre de motivation': 'Cover letter',
    'Joindre une lettre de motivation': 'Attach a cover letter',
    'Word ou PDF — max 5 Mo': 'Word or PDF — max 5 MB',
    'Choisissez un fichier Word ou PDF de 5 Mo maximum.': 'Choose a Word or PDF file of 5 MB maximum.',
    'Curriculum Vitae (CV)': 'Curriculum vitae (CV)',
    'Cliquez pour uploader votre CV': 'Click to upload your CV',
    'PDF, DOC, DOCX — max 5 Mo': 'PDF, DOC, DOCX — max 5 MB',
    'Disponibilité': 'Availability',
    'Immédiate': 'Immediate',
    'Dans 1 mois': 'Within 1 month',
    'Dans 2 à 3 mois': 'Within 2 to 3 months',
    'Plus de 3 mois': 'More than 3 months',
    'Formation / Diplôme': 'Education / diploma',
    'Tout niveau': 'Any level',
    'Moins d\'1 an (Junior)': 'Less than 1 year (junior)',
    '1 à 3 ans': '1 to 3 years',
    '3 à 5 ans': '3 to 5 years',
    '5 à 10 ans': '5 to 10 years',
    'Plus de 10 ans': 'More than 10 years',
    'Envoyer ma candidature': 'Submit my application',
    'Vos données sont traitées de manière confidentielle, uniquement pour l\'examen de votre candidature.': 'Your data is handled confidentially and used only to review your application.',
    'Offre sélectionnée': 'Selected opening',
    'Candidature directe': 'Direct application',
    'Envoyez votre CV directement à :': 'Send your CV directly to:',
    'Contactez-nous directement :': 'Contact us directly:',
    'Lomé, Togo': 'Lomé, Togo',
    'Supervision et coordination des travaux de construction et d\'infrastructure. Gestion des équipes et suivi des délais et de la qualité.': 'Supervision and coordination of construction and infrastructure works. Team management and control of time and quality.',
    'Réalisation de relevés topographiques, implantations de chantiers, calculs de volumes et utilisation d\'équipements modernes (GPS RTK, station totale).': 'Topographic surveys, site setting-out, volume calculations and use of modern equipment (RTK GPS, total station).',
    'Assistance aux ingénieurs pour les études techniques, préparation de plans d\'exécution et suivi des travaux sur les chantiers de construction.': 'Support to engineers for technical studies, working drawings and site supervision.',
    'Parce que la performance d\'une entreprise repose sur l\'épanouissement de ses talents, DYG-BTP offre un environnement de travail stimulant où chaque collaborateur trouve des opportunités de croissance.': 'Because performance depends on people thriving, DYG-BTP offers a stimulating workplace where every colleague can grow.',
    'Directeur Général': 'Managing director',
    'Direction Générale': 'General management',
    'Responsable Administrative': 'Administrative manager',
    'Administration & RH': 'Administration & HR',
    'Chef de Projet': 'Project manager',
    'Gestion de Projets': 'Project management',
    'Chef Approvisionnement': 'Procurement lead',
    'Achats & Logistique': 'Purchasing & logistics',
    'Directeur des Travaux': 'Works director',
    'Direction Technique': 'Technical management',
    'Conduite de Travaux': 'Site management',
    'Ingénieur Structure': 'Structural engineer',
    'Études & Calculs': 'Studies & calculations',
    'Ingénieur Voirie & Réseaux': 'Roads & utilities engineer',
    'Responsable HSSE / QHSE': 'HSSE / QHSE manager',
    'Qualité, Hygiène, Sécurité': 'Quality, health and safety',
    'Inspecteur Sécurité': 'Safety inspector',
    'Responsable Environnement': 'Environment manager',
    'Responsable Qualité': 'Quality manager',
    'Chargé HSE Terrain': 'Site HSE officer',
    'Hygiène, Santé, Sécurité': 'Health and safety',
    'et Environnement': 'and environment',
    '(HSSE / QHSE)': '(HSSE / QHSE)',
    'Rechercher une question': 'Search a question',
    '← Retour à nos équipes': '← Back to our teams',
    'Aucune question ne correspond à votre recherche.': 'No question matches your search.',
    'Comment postuler à une offre DYG-BTP ?': 'How do I apply for a DYG-BTP opening?',
    'Ouvrez la page Carrière, choisissez une offre publiée puis envoyez le formulaire. Votre candidature arrive directement dans l\'administration. Sans offre correspondante, utilisez la candidature spontanée.': 'Open the Careers page, choose a published opening and send the form. Your application goes straight to the admin desk. If none of the roles fit, use the open application.',
    'Aucune offre publiée pour le moment. Vous pouvez envoyer une candidature spontanée.': 'No opening is published right now. You can still send an open application.',
    'Emploi': 'Job',
    'Stage': 'Internship',
    'Aucun membre publié pour le moment.': 'No published team member yet.',
    '← Retour à la page À propos': '← Back to About',
    'Il incarne le leadership et la vision stratégique de DYG-BTP. Son engagement envers l\'excellence guide chaque décision pour le développement durable de l\'entreprise.': 'He embodies DYG-BTP’s leadership and strategic vision. His commitment to excellence guides every decision for the company’s sustainable growth.',
    'Elle assure la coordination administrative de l\'ensemble des projets, veillant au respect des délais et à la qualité des livrables documentaires.': 'She coordinates the administration of every project, keeping deadlines and the quality of documents on track.',
    'Coordinateur principal des projets, il garantit la bonne exécution des missions et le respect des engagements contractuels auprès de nos clients.': 'As lead coordinator, he ensures assignments are delivered and contractual commitments to clients are met.',
    'Responsable de la chaîne d\'approvisionnement, il optimise les achats et la logistique pour garantir la disponibilité des ressources sur nos chantiers.': 'He runs the supply chain, optimising purchasing and logistics so sites always have what they need.',
    'Il supervise l\'ensemble des opérations de construction, coordonne les équipes sur le terrain et garantit la conformité aux normes techniques.': 'He supervises all construction operations, coordinates site teams and ensures technical compliance.',
    'Responsable de l\'exécution quotidienne des travaux, il coordonne les équipes d\'ouvriers et veille au respect des plannings et des normes qualité.': 'He runs day-to-day works, coordinates crews and keeps programmes and quality standards on track.',
    'Spécialiste des calculs de structure, il conçoit des solutions techniques robustes et durables adaptées à chaque projet de construction.': 'A structural specialist, he designs robust, durable technical solutions for each construction project.',
    'Experte en infrastructures routières et réseaux d\'assainissement, elle pilote les études et travaux de voirie avec précision et efficacité.': 'An expert in roads and sanitation networks, she leads highway studies and works with precision.',
    'Il pilote la politique SST de l\'entreprise, assure la conformité aux normes et coordonne les audits de sécurité sur tous les chantiers DYG-BTP.': 'He leads the company’s OHS policy, ensures compliance and coordinates safety audits on every DYG-BTP site.',
    'Il effectue les inspections régulières sur les chantiers, identifie les risques et met en place des mesures préventives pour garantir la sécurité de tous.': 'He inspects sites regularly, identifies risks and puts preventive measures in place to keep everyone safe.',
    'Spécialiste en gestion environnementale, il veille à minimiser l\'impact écologique de nos activités et à respecter les réglementations en vigueur.': 'An environmental specialist, he works to reduce our ecological impact and to meet current regulations.',
    'Elle gère le système de management de la qualité, coordonne les processus d\'amélioration continue et prépare la certification ISO 9001:2015.': 'She runs the quality management system, coordinates continual improvement and prepares ISO 9001:2015 certification.',
    'Zéro accident': 'Zero accidents',
    'Zéro accident sur tous nos chantiers.': 'Zero accidents on all our sites.',
    '100% visites médicales': '100% medical checks',
    '100% des visites médicales réalisées.': '100% of medical checks completed.',
    'Impact écologique minimal': 'Minimal ecological impact',
    'ISO 45001 en cours': 'ISO 45001 in progress',
    'Protection Environnementale': 'Environmental protection',
    'Contrôle & Prévention': 'Control & prevention',
    'Management de la Qualité': 'Quality management',
    'Notre équipe travaux allie expertise technique et rigueur opérationnelle pour garantir des réalisations de qualité. Animée par le sens du détail et l\'efficacité, elle assure le suivi optimal de chaque chantier.': 'Our works team combines technical expertise and operational rigour. Attention to detail and efficiency keep every site on track.',
    'Nous plaçons l\'Hygiène, la Santé, la Sécurité et l\'Environnement au cœur de nos activités. Chaque chantier est conduit dans le respect strict des normes HSE afin de protéger nos équipes, nos partenaires et préserver l\'environnement.': 'Health, safety and the environment sit at the centre of our work. Every site follows strict HSE rules to protect our teams, our partners and the environment.',
    'est une entreprise évoluant dans le secteur du Bâtiment et des Travaux Publics. Elle intervient dans la construction et la rénovation des bâtiments, des ponts et chaussées, et de l\'assainissement. Elle regroupe plusieurs métiers d\'ingénierie, de techniciens et d\'ouvriers spécialisés.': 'is a building and public-works company. It builds and renovates buildings, bridges, roads and sanitation networks, bringing together engineers, technicians and skilled workers.',
    'est spécialisé dans la construction et la rénovation de bâtiments, de ponts et chaussées, et dans les travaux d\'assainissement. Notre ambition est de devenir, d\'ici 2027, une très grande entreprise BTP de référence en Afrique de l\'Ouest.': 'specialises in building and renovating buildings, bridges, roads and sanitation works. Our ambition is to become, by 2027, a leading construction company in West Africa.',
    ', nous visons à devenir une très grande entreprise BTP de référence dans la sous-région ouest-africaine, en fournissant des solutions en génie civil, des projets réussis à nos clients, et en créant une valeur durable pour toutes les parties prenantes.': ', we aim to become a leading construction company in West Africa, delivering civil-engineering solutions, successful projects and lasting value for every stakeholder.',
    'Nos équipes d\'experts en construction de bâtiments, travaux publics, conception architecturale, étude et réalisation travaillent avec rigueur pour offrir des solutions sur mesure, adaptées aux réalités locales.': 'Our specialists in buildings, public works, architectural design and project delivery work rigorously to offer tailored solutions suited to local conditions.',
    'Nos réalisations reposent sur des valeurs fondamentales qui guident chacune de nos actions et détiennent notre identité en tant qu\'entreprise de référence dans le secteur du BTP.': 'Our work rests on values that guide every action and define us as a reference company in construction.',
    'Nous visons l\'excellence dans chaque projet, en garantissant des ouvrages durables, respectant les normes de qualité et les attentes de nos clients.': 'We aim for excellence on every project, delivering durable works that meet quality standards and client expectations.',
    'Nous intégrons les meilleures technologies et pratiques du secteur pour proposer des solutions modernes, efficaces et adaptées aux réalités locales.': 'We use the best technologies and practices in the sector to offer modern, effective solutions adapted to local realities.',
    'Nous croyons en la force de la collaboration. Ensemble, nous bâtissons des projets ambitieux grâce à une synergie entre nos experts, nos clients et nos partenaires.': 'We believe in collaboration. Together we build ambitious projects through the synergy of our experts, clients and partners.',
    'Notre engagement va au-delà de la construction — nous contribuons activement au développement économique et social des communautés où nous opérons.': 'Our commitment goes beyond construction — we contribute to the economic and social development of the communities where we work.',
    'Conscients des enjeux environnementaux et sociaux, nous adoptons une approche responsable en optimisant nos ressources et en minimisant notre impact écologique.': 'Aware of environmental and social issues, we work responsibly, optimising resources and reducing our ecological impact.',
    'Conscients des défis environnementaux, nous adoptons une approche responsable en optimisant nos ressources et en veillant à minimiser notre impact écologique.': 'Aware of environmental challenges, we work responsibly, optimising resources and limiting our ecological impact.',
    'Nous plaçons l\'innovation au cœur de nos réalisations en intégrant des technologies modernes, tout en restant ancrés dans les spécificités du territoire africain.': 'We put innovation at the heart of our work, using modern technology while staying rooted in the realities of the African context.',
    'La sécurité de nos équipes, de nos partenaires et des usagers est une priorité absolue. Nous appliquons des normes strictes pour garantir des environnements de travail sûrs.': 'The safety of our teams, partners and users is an absolute priority. We apply strict standards so workplaces stay safe.',
    '« Offrir à nos clients des services BTP de distinction et de qualité dans les délais requis et conformément aux lois, réglementations et normes applicables. »': '“To offer clients distinctive, high-quality construction services, on time and in line with applicable laws, regulations and standards.”',
    'Des services BTP de distinction et de qualité, dans les délais requis et conformément aux lois et normes applicables.': 'Distinctive, high-quality construction services, on time and in line with applicable laws and standards.',
    'En ma qualité de Directeur Général, je m\'engage à mobiliser les ressources nécessaires pour satisfaire à ces engagements et améliorer en permanence notre système de management de la qualité.': 'As managing director, I commit to providing the resources needed to meet these commitments and to continually improve our quality management system.',
    'Cette politique qualité est communiquée à l\'ensemble du personnel et revue régulièrement pour en garantir la pertinence.': 'This quality policy is shared with all staff and reviewed regularly so it stays relevant.',
    'Nous plaçons la': 'We place',
    'santé, la sécurité au travail (SST)': 'occupational health and safety',
    'et la protection de l\'environnement au centre de nos priorités. Nous croyons que tous les accidents sont évitables et qu\'aucune activité ne mérite d\'être réalisée si elle ne peut pas être menée en toute sécurité.': 'and environmental protection at the centre of our priorities. We believe every accident is preventable and that no activity should proceed if it cannot be done safely.',
    'Une culture de la santé, de la sécurité au travail et de la protection de l\'environnement au cœur de notre performance.': 'A culture of occupational health, safety and environmental protection at the heart of our performance.',
    '« Aucun objectif ne peut être atteint au détriment de la sécurité et de la santé. »': '“No objective is worth achieving at the expense of safety and health.”',
    'Cette politique SST est revue chaque année lors de la revue de direction. Elle est communiquée à tous les employés, sous-traitants, visiteurs et disponible sur demande.': 'This OHS policy is reviewed each year by management. It is shared with employees, subcontractors and visitors, and is available on request.',
    'Chaque collaborateur est encouragé à s\'approprier cette politique et à contribuer à sa mise en œuvre effective.': 'Every colleague is encouraged to own this policy and to help put it into practice.',
    'Fournir des conditions de travail sûres et saines pour prévenir les blessures et les problèmes de santé liés au travail.': 'Provide safe and healthy working conditions to prevent work-related injuries and ill health.',
    'Identifier, évaluer, éliminer les dangers et prévenir les risques en hiérarchisant les contrôles.': 'Identify, assess and eliminate hazards, and prevent risks by prioritising controls.',
    'Assurer la consultation et la participation active des travailleurs à tous les niveaux.': 'Ensure workers are consulted and actively involved at every level.',
    'Mettre en place un système de gestion SST conforme à la norme ISO 45001:2018 et aux exigences légales.': 'Put in place an OHS management system aligned with ISO 45001:2018 and legal requirements.',
    'Améliorer continuellement notre système de gestion intégré par des audits réguliers.': 'Continually improve our integrated management system through regular audits.',
    '100% des actions planifiées exécutées, dans le respect des exigences réglementaires.': '100% of planned actions completed, in line with regulatory requirements.',
    'Réduction de l\'impact environnemental par une gestion efficace des déchets.': 'A smaller environmental footprint through effective waste management.',
    'Accroître les compétences et motiver le personnel dans un environnement sain.': 'Build skills and motivate staff in a healthy environment.',
    'Améliorer l\'organisation interne et obtenir la certification ISO 9001:2015.': 'Improve internal organisation and obtain ISO 9001:2015 certification.',
    'Offrir des services et produits de distinction et de qualité dans le délai requis.': 'Deliver distinctive, high-quality services and products on time.',
    'Améliorer la gestion du matériel et des équipements.': 'Improve the management of plant and equipment.',
    'Axe I': 'Axis I',
    'Axe II': 'Axis II',
    'Axe III': 'Axis III',
    'Axe IV': 'Axis IV',
    'Santé': 'Health',
    'Sécurité': 'Safety',
    'Environnement': 'Environment',
    'Système': 'System',
    'Urgent': 'Urgent',
    'D\'ici': 'By',
    'Postuler': 'Apply',
    'Réf: DYG-2026-01': 'Ref: DYG-2026-01',
    'Réf: DYG-2026-02': 'Ref: DYG-2026-02',
    'Réf: DYG-2026-03': 'Ref: DYG-2026-03',
    'Réf: DYG-SPON': 'Ref: DYG-SPON',
    'Administration — DYG-BTP': 'Administration — DYG-BTP',
    'Équipe Travaux — DYG-BTP': 'Works team — DYG-BTP',
    'HSSE / QHSE — DYG-BTP': 'HSSE / QHSE — DYG-BTP',
    'À Propos — DYG-BTP · Ingénieurs Conseils en Génie Civil': 'About — DYG-BTP · Civil engineering consultants',
    'Carrière — DYG-BTP · Rejoignez notre équipe': 'Careers — DYG-BTP · Join our team',
    'DYG-BTP — Ingénieurs Conseils & Experts · Génie Civil & Infrastructure': 'DYG-BTP — Consulting engineers · Civil engineering & infrastructure',
    '01 / À PROPOS · DYG-BTP SARLU': '01 / ABOUT · DYG-BTP',
    '02 / NOS DOMAINES · DYG-BTP SARLU': '02 / OUR FIELDS · DYG-BTP',
    '03 / NOS SERVICES · DYG-BTP SARLU': '03 / OUR SERVICES · DYG-BTP',
    '04 / TÉMOIGNAGES · DYG-BTP SARLU': '04 / TESTIMONIALS · DYG-BTP',
    '05 / NOS ÉQUIPES · DYG-BTP SARLU': '05 / OUR TEAMS · DYG-BTP',
    '06 / NOS RÉALISATIONS · DYG-BTP SARLU': '06 / OUR PROJECTS · DYG-BTP',
    '07 / EXPERTISE · DYG-BTP SARLU': '07 / EXPERTISE · DYG-BTP',
    '08 / FAQ · DYG-BTP SARLU': '08 / FAQ · DYG-BTP',
    '09 / CONTACT · DYG-BTP SARLU': '09 / CONTACT · DYG-BTP',
    'Gestion équipe': 'Team management',
    'Suivi chantier': 'Site supervision',
    'Suivi travaux': 'Works supervision',
    'Béton': 'Concrete',
    'Routes': 'Roads',
    'Services': 'Services',
    'Expertise': 'Expertise',
    'WhatsApp': 'WhatsApp',
    'Email': 'Email',
    'FAQ': 'FAQ',
    'CDI': 'Permanent',
    'CDD': 'Fixed-term',
    'Togo': 'Togo'
  };

  var PLACEHOLDERS = {
    'Votre prénom': 'Your first name',
    'Votre nom': 'Your last name',
    'Société · fonction': 'Company · role',
    'vous@organisation.com': 'you@organization.com',
    'Quelques lignes sur votre projet, sa localisation et son calendrier...': 'A few lines about your project, its location and its schedule...',
    'Écrivez votre message…': 'Write your message…',
    '+228 ...': '+228 ...'
  };

  var TITLES = {
    'DYG-BTP — Ingénieurs Conseils & Experts · Génie Civil & Infrastructure': 'DYG-BTP — Consulting engineers · Civil engineering & infrastructure',
    'À Propos — DYG-BTP · Ingénieurs Conseils en Génie Civil': 'About — DYG-BTP · Civil engineering consultants',
    'Carrière — DYG-BTP · Rejoignez notre équipe': 'Careers — DYG-BTP · Join our team',
    'Administration — DYG-BTP': 'Administration — DYG-BTP',
    'Équipe Travaux — DYG-BTP': 'Works team — DYG-BTP',
    'HSSE / QHSE — DYG-BTP': 'HSSE / QHSE — DYG-BTP'
  };

  function norm(value) {
    return String(value || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  var current = 'fr';
  var textMemory = new WeakMap();
  var attrMemory = new WeakMap();
  var applying = false;

  function lookup(text) {
    var key = norm(text);
    if (!key || !DICT[key]) return null;
    return DICT[key];
  }

  var REVERSE = {};
  Object.keys(DICT).forEach(function (fr) {
    var en = norm(DICT[fr]);
    if (en && !REVERSE[en]) REVERSE[en] = fr;
  });
  Object.keys(PLACEHOLDERS).forEach(function (fr) {
    var en = norm(PLACEHOLDERS[fr]);
    if (en && !REVERSE[en]) REVERSE[en] = fr;
  });
  Object.keys(TITLES).forEach(function (fr) {
    var en = norm(TITLES[fr]);
    if (en && !REVERSE[en]) REVERSE[en] = fr;
  });

  function frenchOf(stored, live) {
    var key = norm(stored);
    if (DICT[key] || PLACEHOLDERS[key]) return stored;
    return REVERSE[norm(stored)] || REVERSE[norm(live || '')] || stored;
  }

  function translateText(node) {
    if (!textMemory.has(node)) textMemory.set(node, node.nodeValue);
    var original = frenchOf(textMemory.get(node), node.nodeValue);
    if (original !== textMemory.get(node)) textMemory.set(node, original);
    if (current === 'fr') {
      if (node.nodeValue !== original) node.nodeValue = original;
      return;
    }
    var translated = lookup(original);
    if (!translated) return;
    var lead = original.match(/^\s*/)[0];
    var trail = original.match(/\s*$/)[0];
    var next = lead + translated + trail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (name) {
      if (!el.hasAttribute(name)) return;
      var store = attrMemory.get(el) || {};
      if (store[name] == null) store[name] = el.getAttribute(name);
      attrMemory.set(el, store);
      var source = frenchOf(store[name], el.getAttribute(name));
      if (source !== store[name]) {
        store[name] = source;
        attrMemory.set(el, store);
      }
      if (current === 'fr') {
        if (el.getAttribute(name) !== source) el.setAttribute(name, source);
        return;
      }
      var map = name === 'placeholder' ? PLACEHOLDERS : DICT;
      var value = map[norm(source)] || DICT[norm(source)];
      if (value) el.setAttribute(name, value);
    });
  }

  function walk(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        var tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        if (parent.closest('.lang-switch')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) translateText(node);
    root.querySelectorAll('input, textarea, select, button, a, img, [aria-label], [title]').forEach(translateAttrs);
  }

  function paintButtons() {
    document.querySelectorAll('.lang-opt').forEach(function (btn) {
      var on = btn.dataset.lang === current;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  var reapplyTimer = 0;

  function setLang(lang) {
    clearTimeout(reapplyTimer);
    current = lang === 'en' ? 'en' : 'fr';
    try {
      localStorage.setItem('dyg-lang', current);
      localStorage.setItem('dyg_lang', current);
    } catch (e) {}
    document.documentElement.lang = current;
    applying = true;
    walk(document.body);
    if (TITLES[document.title] && current === 'en') document.title = TITLES[document.title];
    if (current === 'fr') {
      Object.keys(TITLES).forEach(function (fr) {
        if (document.title === TITLES[fr]) document.title = fr;
      });
    }
    paintButtons();
    applying = false;
    document.body.classList.toggle('is-en', current === 'en');
    window.dispatchEvent(new CustomEvent('dyg:lang', { detail: { lang: current } }));
    window.dispatchEvent(new CustomEvent('dyg:langchange', { detail: { lang: current } }));
  }

  window.DYG_setLang = setLang;
  window.DYG = window.DYG || {};
  window.DYG.Language = { switchLanguage: setLang };

  function boot() {
    var saved = 'fr';
    try { saved = localStorage.getItem('dyg-lang') || localStorage.getItem('dyg_lang') || 'fr'; } catch (e) {}
    setLang(saved === 'en' ? 'en' : 'fr');
    document.addEventListener('click', function (event) {
      var btn = event.target.closest('.lang-opt');
      if (!btn) return;
      setLang(btn.dataset.lang);
    });
    ['dyg:testimonials-updated', 'dyg:projects-updated', 'dyg:equipe-updated'].forEach(function (name) {
      window.addEventListener(name, function () {
        if (current === 'en') setLang('en');
      });
    });
    new MutationObserver(function () {
      if (applying || current !== 'en') return;
      clearTimeout(reapplyTimer);
      reapplyTimer = setTimeout(function () {
        if (current === 'en') setLang('en');
      }, 80);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
